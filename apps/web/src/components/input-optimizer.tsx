'use client';

import { useState } from 'react';
import { useAIConfig, useYieldPrediction } from '@/hooks/useAI';

interface Optimization {
  category: 'fertilizer' | 'irrigation' | 'pest_control' | 'general';
  title: string;
  description: string;
  potential: string;
}

interface InputOptimizerProps {
  crop?: string;
  farmSize?: number;
  soilType?: string;
}

const FALLBACK_OPTIMIZATIONS: Optimization[] = [
  {
    category: 'fertilizer',
    title: 'Optimize Nitrogen Application',
    description: 'Based on current soil data, split your nitrogen application into 3 doses rather than single application for 15% efficiency gain.',
    potential: '+15% efficiency',
  },
  {
    category: 'irrigation',
    title: 'Drip Irrigation Scheduling',
    description: 'For your soil type, running drip for 4 hours every 3 days will optimize water usage while maintaining soil moisture.',
    potential: '30% water savings',
  },
  {
    category: 'pest_control',
    title: 'Integrated Pest Management',
    description: 'Use biological control methods alongside chemical treatments to reduce costs by 20% and improve crop quality.',
    potential: '-20% costs',
  },
];

export function InputOptimizer({
  crop = 'Maize',
  farmSize = 10,
  soilType = 'volcanic',
}: InputOptimizerProps) {
  const { isConfigured } = useAIConfig();
  const [optimizations, setOptimizations] = useState<Optimization[]>(FALLBACK_OPTIMIZATIONS);
  const [isLoading, setIsLoading] = useState(false);

  const yieldMutation = useYieldPrediction();

  const handleOptimize = async () => {
    setIsLoading(true);

    if (!isConfigured) {
      setTimeout(() => {
        setOptimizations(FALLBACK_OPTIMIZATIONS);
        setIsLoading(false);
      }, 1000);
      return;
    }

    try {
      const result = await yieldMutation.mutateAsync({
        crop,
        farmData: { size: farmSize, soilType },
      });

      if (result.success && result.data?.content) {
        setOptimizations(parseOptimizations(result.data.content));
      }
    } catch {
      setOptimizations(FALLBACK_OPTIMIZATIONS);
    } finally {
      setIsLoading(false);
    }
  };

  const getCategoryIcon = (category: Optimization['category']) => {
    switch (category) {
      case 'fertilizer':
        return 'science';
      case 'irrigation':
        return 'water_drop';
      case 'pest_control':
        return 'pest_control';
      case 'general':
        return 'lightbulb';
    }
  };

  const getCategoryColor = (category: Optimization['category']) => {
    switch (category) {
      case 'fertilizer':
        return 'bg-primary-container text-primary';
      case 'irrigation':
        return 'bg-info/20 text-info';
      case 'pest_control':
        return 'bg-warning/20 text-warning';
      case 'general':
        return 'bg-success/20 text-success';
    }
  };

  return (
    <div className="bento-card p-component-padding">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">tune</span>
          <h4 className="font-headline-md text-headline-md text-primary">Input Optimizer</h4>
        </div>
        {isLoading && <span className="material-symbols-outlined text-secondary animate-spin">sync</span>}
      </div>

      <button
        onClick={handleOptimize}
        disabled={isLoading}
        className="w-full py-3 bg-primary text-white rounded-lg font-label-md hover:bg-forest-muted disabled:opacity-50 transition-colors flex items-center justify-center gap-2 mb-4"
      >
        {isLoading ? (
          <>
            <span className="material-symbols-outlined animate-spin">sync</span>
            Analyzing...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined">auto_awesome</span>
            Get AI Recommendations
          </>
        )}
      </button>

      <div className="space-y-3">
        {optimizations.map((opt, index) => (
          <div
            key={index}
            className="p-4 bg-surface-container-low rounded-lg hover:bg-surface-container-high transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getCategoryColor(opt.category)}`}>
                <span className="material-symbols-outlined text-[18px]">{getCategoryIcon(opt.category)}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-label-md font-bold text-on-surface">{opt.title}</span>
                  <span className="text-xs font-bold text-success bg-success/10 px-2 py-0.5 rounded">
                    {opt.potential}
                  </span>
                </div>
                <p className="text-caption text-secondary">{opt.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!isConfigured && (
        <p className="text-xs text-secondary mt-4 text-center">
          Configure QWEN_API_KEY for AI-generated recommendations.
        </p>
      )}
    </div>
  );
}

function parseOptimizations(content: string): Optimization[] {
  const optimizations: Optimization[] = [];

  const categoryPatterns = [
    { pattern: /fertilizer|nitrogen|phosphorus|potassium|can|npk/gi, category: 'fertilizer' as const },
    { pattern: /irrigat|water|drip|moisture|drought/gi, category: 'irrigation' as const },
    { pattern: /pest|insect|acari|weed|fungic/gi, category: 'pest_control' as const },
  ];

  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 40);

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    let category: Optimization['category'] = 'general';

    for (const { pattern, category: cat } of categoryPatterns) {
      if (pattern.test(trimmed)) {
        category = cat;
        break;
      }
    }

    optimizations.push({
      category,
      title: extractTitle(trimmed),
      description: trimmed,
      potential: '+10% efficiency',
    });
  }

  return optimizations.slice(0, 3);
}

function extractTitle(text: string): string {
  const words = text.split(' ').slice(0, 5);
  return words.join(' ') + (text.split(' ').length > 5 ? '...' : '');
}
