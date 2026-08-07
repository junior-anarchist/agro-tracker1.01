import { NextRequest, NextResponse } from 'next/server';
import { generateAIResponse, isAIConfigured } from '@/lib/qwen';

const RATE_LIMIT = 20;
const RATE_LIMIT_WINDOW = 60 * 1000;

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true, remaining: RATE_LIMIT - 1, resetIn: RATE_LIMIT_WINDOW };
  }

  if (entry.count >= RATE_LIMIT) {
    return {
      allowed: false,
      remaining: 0,
      resetIn: entry.resetTime - now,
    };
  }

  entry.count++;
  return {
    allowed: true,
    remaining: RATE_LIMIT - entry.count,
    resetIn: entry.resetTime - now,
  };
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: 'Rate limit exceeded. Please wait before making another request.',
        retryAfter: Math.ceil(rateLimit.resetIn / 1000),
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil(rateLimit.resetIn / 1000)),
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
      }
    );
  }

  if (!isAIConfigured()) {
    return NextResponse.json(
      {
        success: false,
        error: 'AI service not configured. Please set QWEN_API_KEY environment variable.',
        fallback: true,
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const { type, message, contextData } = body;

    if (!type || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: type and message' },
        { status: 400 }
      );
    }

    const validTypes = ['market_summary', 'price_forecast', 'risk_analysis', 'yield_prediction', 'general'];
    if (!validTypes.includes(type)) {
      return NextResponse.json(
        { success: false, error: `Invalid type. Must be one of: ${validTypes.join(', ')}` },
        { status: 400 }
      );
    }

    const response = await generateAIResponse(type, message, contextData);

    return NextResponse.json(
      {
        ...response,
        rateLimit: {
          remaining: rateLimit.remaining,
          resetIn: rateLimit.resetIn,
        },
      },
      {
        headers: {
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
      }
    );
  } catch (error: unknown) {
    console.error('AI API route error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal server error';

    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    configured: isAIConfigured(),
    message: isAIConfigured()
      ? 'Qwen AI is configured and ready'
      : 'Qwen AI not configured. Set QWEN_API_KEY to enable.',
  });
}
