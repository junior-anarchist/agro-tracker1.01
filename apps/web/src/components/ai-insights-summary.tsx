'use client';

import { useEffect, useState } from 'react';
import { useMarketTrends, useAIConfig } from '@/hooks/useAI';

interface AIInsightsSummaryProps {
  region?: string;
}

const FALLBACK_SUMMARY = {
  totalMarkets: '24 Active Markets',
  avgPrice: 'KSH 4,650/90kg',
  trend: 'Slightly Upward',
  keyInsight: 'Maize prices stabilizing due to improved supply from Rift Valley',
};

export function AIInsightsSummary({ region = 'Kenya' }: AIInsightsSummaryProps) {
  const { isConfigured } = useAIConfig();
  const [summary, setSummary] = useState(FALLBACK_SUMMARY);
  const trendsMutation = useMarketTrends();

  useEffect(() => {
    if (isConfigured) {
      trendsMutation.mutateAsync(
        { commodity: 'general', region, prices: [] },
        {
          onSuccess: (data) => {
            if (data.success && data.data?.content) {
              setSummary(parseMarketSummary(data.data.content));
            }
          },
        }
      );
    }
  }, [isConfigured, region]);

  const isLoading = trendsMutation.isPending;

  return (
    <div className="bento-card p-component-padding bg-gradient-to-r from-primary-container to-primary/10">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-primary">insights</span>
        <h4 className="font-headline-md text-headline-md text-primary">AI Market Summary</h4>
        {isLoading && (
          <span className="ml-auto text-xs text-secondary animate-pulse">Updating...</span>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div>
          <p className="text-caption text-secondary">Active Markets</p>
          <p className="text-body-lg font-bold text-primary">{summary.totalMarkets}</p>
        </div>
        <div>
          <p className="text-caption text-secondary">Avg Price</p>
          <p className="text-body-lg font-bold text-primary">{summary.avgPrice}</p>
        </div>
        <div>
          <p className="text-caption text-secondary">Trend</p>
          <p className="text-body-lg font-bold text-primary">{summary.trend}</p>
        </div>
        <div>
          <p className="text-caption text-secondary">AI Status</p>
          <p className={`text-body-lg font-bold ${isConfigured ? 'text-success' : 'text-secondary'}`}>
            {isConfigured ? 'Connected' : 'Demo Mode'}
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-primary/20">
        <p className="text-body-md text-on-surface">
          <span className="font-bold text-primary">Key Insight:</span> {summary.keyInsight}
        </p>
      </div>
    </div>
  );
}

function parseMarketSummary(content: string): typeof FALLBACK_SUMMARY {
  const summary = { ...FALLBACK_SUMMARY };

  const priceMatch = content.match(/KSH\s*[\d,]+/);
  if (priceMatch) {
    summary.avgPrice = priceMatch[0];
  }

  const trendPatterns = [
    { pattern: /upward|increasing|rising|growth/gi, value: 'Upward' },
    { pattern: /downward|decreasing|falling|dropping/gi, value: 'Downward' },
    { pattern: /stable|steady|unchanged/gi, value: 'Stable' },
  ];

  for (const { pattern, value } of trendPatterns) {
    if (pattern.test(content)) {
      summary.trend = value;
      break;
    }
  }

  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 30);
  if (sentences.length > 0) {
    summary.keyInsight = sentences[0].trim().slice(0, 100) + (sentences[0].length > 100 ? '...' : '');
  }

  return summary;
}
