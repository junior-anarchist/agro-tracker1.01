'use client';

import { useState, useEffect } from 'react';
import { useMarketTrends, useAIConfig } from '@/hooks/useAI';

interface ExpertInsightProps {
  commodity?: string;
  region?: string;
}

const FALLBACK_EXPERT = {
  name: 'Dr. Kibaki',
  title: 'AgroAI Chief Economist',
  quote:
    'The delayed short rains in the Rift Valley are squeezing local supplies. Expect a 12% price hike in White Maize by mid-November as milling demand peaks.',
};

export function ExpertInsight({ commodity = 'Maize', region = 'Rift Valley' }: ExpertInsightProps) {
  const { isConfigured } = useAIConfig();
  const [insight, setInsight] = useState(FALLBACK_EXPERT);
  const trendsMutation = useMarketTrends();

  useEffect(() => {
    if (isConfigured) {
      trendsMutation.mutateAsync(
        { commodity, region, prices: [] },
        {
          onSuccess: (data) => {
            if (data.success && data.data?.content) {
              setInsight({
                name: 'AI Analyst',
                title: 'Qwen Market Intelligence',
                quote: extractQuote(data.data.content),
              });
            }
          },
        }
      );
    }
  }, [isConfigured, commodity, region]);

  const isLoading = trendsMutation.isPending;

  return (
    <div className="bg-gradient-to-br from-forest-deep to-primary text-white flex flex-col justify-between overflow-hidden relative h-full">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full border-2 border-gold-leaf bg-primary-fixed flex items-center justify-center">
            {isLoading ? (
              <span className="material-symbols-outlined text-primary animate-spin">sync</span>
            ) : (
              <span className="text-primary font-bold">{insight.name.charAt(0)}</span>
            )}
          </div>
          <div>
            <h3 className="font-bold text-body-md leading-none flex items-center gap-2">
              {insight.name}
              {isConfigured && (
                <span className="material-symbols-outlined text-gold-leaf text-[12px]">verified</span>
              )}
            </h3>
            <p className="text-[11px] text-gold-glint font-medium opacity-80">{insight.title}</p>
          </div>
        </div>
        <p className="text-body-md leading-relaxed italic mb-4">"{insight.quote}"</p>
      </div>
      <div className="mt-auto relative z-10">
        <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-label-sm font-semibold transition-all">
          Read Full Report
        </button>
      </div>
      <span className="material-symbols-outlined absolute -right-6 top-10 text-[180px] opacity-[0.03] rotate-12 pointer-events-none">
        psychology
      </span>
    </div>
  );
}

function extractQuote(content: string): string {
  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 20);
  if (sentences.length > 0) {
    return sentences[0].trim();
  }
  return FALLBACK_EXPERT.quote;
}
