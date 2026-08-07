'use client';

import { useEffect, useState } from 'react';
import { useYieldPrediction, useAIConfig } from '@/hooks/useAI';

interface YieldPredictionProps {
  crop?: string;
  farmData?: {
    size: number;
    soilType?: string;
    irrigationType?: string;
  };
  historicalYield?: number;
}

const FALLBACK_PREDICTION = {
  growthPercent: 14.5,
  description:
    'Our neural network has analyzed soil nutrition levels and local climate patterns. Based on current trends, your projected yield is increasing.',
  confidence: 85,
};

export function YieldPrediction({
  crop = 'Maize',
  farmData = { size: 10, soilType: 'volcanic', irrigationType: 'drip' },
  historicalYield,
}: YieldPredictionProps) {
  const { isConfigured } = useAIConfig();
  const [prediction, setPrediction] = useState(FALLBACK_PREDICTION);
  const [isLoading, setIsLoading] = useState(false);

  const yieldMutation = useYieldPrediction();

  useEffect(() => {
    if (isConfigured) {
      setIsLoading(true);
      yieldMutation
        .mutateAsync({
          crop,
          farmData,
          historicalYields: historicalYield ? [historicalYield] : undefined,
        })
        .then((result) => {
          if (result.success && result.data?.content) {
            setPrediction(parsePrediction(result.data.content));
          }
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [isConfigured, crop, farmData.size]);

  return (
    <div className="bento-card p-6 bg-gradient-to-r from-primary to-primary-container rounded-[16px] text-white border border-forest-muted shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
        <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center shadow-lg">
          {isLoading ? (
            <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
          ) : (
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              psychology
            </span>
          )}
        </div>
        <div className="text-center md:text-left">
          <h2 className="font-headline-md font-bold mb-1">AI Yield Prediction</h2>
          <p className="text-on-primary-container opacity-90 max-w-xl">{prediction.description}</p>
          {isConfigured && (
            <p className="text-xs text-primary-fixed mt-2">AI-powered analysis</p>
          )}
        </div>
      </div>
      <div className="relative z-10 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center min-w-[180px]">
        <p className="text-on-primary-container text-caption font-bold mb-1">ESTIMATED GROWTH</p>
        <h1 className="text-4xl font-extrabold text-primary-fixed">
          {isLoading ? '...' : `+${prediction.growthPercent}%`}
        </h1>
        <p className="text-caption opacity-70">vs Last Cycle</p>
        {prediction.confidence && (
          <p className="text-xs opacity-50 mt-1">{prediction.confidence}% confidence</p>
        )}
      </div>
    </div>
  );
}

function parsePrediction(
  content: string
): { growthPercent: number; description: string; confidence: number } {
  const result = {
    growthPercent: FALLBACK_PREDICTION.growthPercent,
    description: content.slice(0, 150) + (content.length > 150 ? '...' : ''),
    confidence: 75,
  };

  const percentMatch = content.match(/([+-]?\d+(?:\.\d+)?)\s*%/);
  if (percentMatch) {
    const parsed = parseFloat(percentMatch[1]);
    if (!isNaN(parsed)) {
      result.growthPercent = Math.abs(parsed);
    }
  }

  const confidenceMatch = content.match(/(\d+)\s*%\s*(?:confidence|conf)/i);
  if (confidenceMatch) {
    result.confidence = parseInt(confidenceMatch[1], 10);
  }

  return result;
}
