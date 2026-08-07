import OpenAI from 'openai';

const QWEN_CONFIG = {
  apiKey: process.env.QWEN_API_KEY || '',
  baseURL: process.env.QWEN_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  model: process.env.QWEN_MODEL || 'qwen3.7-plus',
};

let qwenClient: OpenAI | null = null;

function getQwenClient(): OpenAI | null {
  if (!QWEN_CONFIG.apiKey) {
    return null;
  }

  if (!qwenClient) {
    qwenClient = new OpenAI({
      apiKey: QWEN_CONFIG.apiKey,
      baseURL: QWEN_CONFIG.baseURL,
    });
  }

  return qwenClient;
}

export interface MarketAnalysisRequest {
  type: 'market_summary' | 'price_forecast' | 'risk_analysis' | 'yield_prediction';
  data: {
    commodity?: string;
    region?: string;
    historicalPrices?: number[];
    yields?: number[];
    weatherData?: string;
    soilData?: string;
    [key: string]: unknown;
  };
}

export interface AIResponse {
  success: boolean;
  data?: {
    content: string;
    reasoning?: string;
    confidence?: number;
  };
  error?: string;
  fallback: boolean;
}

const SYSTEM_PROMPTS = {
  market_summary: `You are an agricultural market analyst specializing in Kenyan markets. Provide concise, data-driven market summaries. Focus on price trends, supply factors, and actionable insights for farmers.`,

  price_forecast: `You are a commodities price forecaster for East African agricultural markets. Analyze historical price data and provide 7/30/90 day forecasts with confidence levels. Consider seasonal patterns, weather, and market fundamentals.`,

  risk_analysis: `You are a risk assessment specialist for African agriculture. Identify potential risks (drought, pests, price volatility) and opportunities. Provide specific, localized recommendations.`,

  yield_prediction: `You are a crop yield prediction specialist for Kenyan agriculture. Analyze farm data, weather patterns, and soil conditions to predict yields. Provide confidence intervals and explanations.`,

  general: `You are an agricultural advisor for Kenyan farmers. Provide practical, actionable advice based on the context provided. Be concise and specific.`,
};

export async function generateAIResponse(
  type: MarketAnalysisRequest['type'],
  userMessage: string,
  contextData?: MarketAnalysisRequest['data']
): Promise<AIResponse> {
  const client = getQwenClient();

  if (!client) {
    return {
      success: false,
      error: 'Qwen AI not configured. Set QWEN_API_KEY environment variable.',
      fallback: true,
    };
  }

  try {
    const systemPrompt = SYSTEM_PROMPTS[type] || SYSTEM_PROMPTS.general;

    let fullMessage = userMessage;
    if (contextData) {
      fullMessage += `\n\nContext Data:\n${JSON.stringify(contextData, null, 2)}`;
    }

    const response = await client.chat.completions.create({
      model: QWEN_CONFIG.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: fullMessage },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content || '';

    return {
      success: true,
      data: {
        content,
        confidence: 0.85,
      },
      fallback: false,
    };
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Qwen AI error:', errorMessage);

    return {
      success: false,
      error: errorMessage,
      fallback: true,
    };
  }
}

export async function analyzeMarketTrends(
  commodity: string,
  region: string,
  historicalPrices: number[]
): Promise<AIResponse> {
  return generateAIResponse(
    'market_summary',
    `Analyze the market trends for ${commodity} in ${region}. What are the key insights for farmers?`,
    { commodity, region, historicalPrices }
  );
}

export async function generatePriceForecast(
  commodity: string,
  region: string,
  historicalPrices: number[],
  forecastDays: 7 | 30 | 90
): Promise<AIResponse> {
  return generateAIResponse(
    'price_forecast',
    `Provide a ${forecastDays}-day price forecast for ${commodity} in ${region}. Include expected price range and key factors.`,
    { commodity, region, historicalPrices }
  );
}

export async function analyzeRisks(
  commodity: string,
  region: string,
  weatherData?: string
): Promise<AIResponse> {
  return generateAIResponse(
    'risk_analysis',
    `Identify current risks and opportunities for ${commodity} farming in ${region}. What should farmers watch out for?`,
    { commodity, region, weatherData }
  );
}

export async function predictYield(
  crop: string,
  farmData: { size: number; soilType?: string; irrigationType?: string },
  historicalYields?: number[],
  weatherPattern?: string
): Promise<AIResponse> {
  return generateAIResponse(
    'yield_prediction',
    `Predict expected yield for ${crop} based on farm characteristics provided.`,
    { crop, ...farmData, historicalYields, weatherPattern }
  );
}

export function isAIConfigured(): boolean {
  return Boolean(QWEN_CONFIG.apiKey);
}
