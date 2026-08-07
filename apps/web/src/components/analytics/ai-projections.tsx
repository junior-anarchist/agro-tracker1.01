'use client';

import { useState, useEffect } from 'react';
import { useRiskAnalysis, useAIConfig } from '@/hooks/useAI';

interface Projection {
  type: 'risk' | 'opportunity';
  title: string;
  description: string;
  quarter: string;
}

interface AIProjectionsProps {
  region?: string;
  commodities?: string[];
  weather?: string;
}

const FALLBACK_PROJECTIONS: Projection[] = [
  {
    type: 'risk',
    title: 'Maize Shortage Forecast',
    description: 'Unexpected drought patterns in the Rift Valley suggest a 18% yield decrease by September.',
    quarter: 'Q3 Forecast',
  },
  {
    type: 'opportunity',
    title: 'Coffee Export Surge',
    description: 'New trade agreements with EU markets expected to drive demand up by 30% next quarter.',
    quarter: 'Q4 Forecast',
  },
];

export function AIProjections({ region = 'Kenya', commodities = ['Maize', 'Coffee', 'Tea'] }: AIProjectionsProps) {
  const { isConfigured } = useAIConfig();
  const [projections, setProjections] = useState<Projection[]>(FALLBACK_PROJECTIONS);

  const riskMutation = useRiskAnalysis();

  useEffect(() => {
    if (isConfigured) {
      riskMutation.mutateAsync(
        { commodity: commodities.join(', '), region },
        {
          onSuccess: (data) => {
            if (data.success && data.data?.content) {
              setProjections(parseRiskAnalysis(data.data.content));
            }
          },
        }
      );
    }
  }, [isConfigured, region, commodities.join(',')]);

  const isLoading = riskMutation.isPending;

  return (
    <div className="bg-forest-deep text-white p-component-padding flex flex-col h-full relative">
      <div className="relative z-10 flex-1">
        <div className="flex items-center gap-2 mb-6">
          <span className="material-symbols-outlined text-gold-leaf">auto_awesome</span>
          <h4 className="font-headline-md text-headline-md text-white">AI Projections</h4>
          {isLoading && (
            <span className="ml-auto text-xs text-white/40 animate-pulse">Analyzing...</span>
          )}
        </div>
        <div className="space-y-6">
          {projections.map((projection, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <span
                  className={`font-label-sm text-label-sm px-2 py-0.5 rounded ${
                    projection.type === 'risk'
                      ? 'text-danger bg-danger/20'
                      : 'text-success bg-success/20'
                  }`}
                >
                  {projection.type === 'risk' ? 'Risk Factor' : 'Opportunity'}
                </span>
                <span className="text-white/40 text-[10px]">{projection.quarter}</span>
              </div>
              <h5 className="font-body-lg text-body-lg font-bold mb-1">{projection.title}</h5>
              <p className="text-caption font-caption text-white/60">{projection.description}</p>
            </div>
          ))}
        </div>
        <button className="w-full mt-8 py-3 rounded-lg border border-white/20 text-label-sm font-label-sm hover:bg-white/5 transition-all">
          View Detailed Report
        </button>
      </div>
    </div>
  );
}

function parseRiskAnalysis(content: string): Projection[] {
  const projections: Projection[] = [];

  const riskPatterns = [
    /risk|factor|drought|pest|shortage|warning|threat|decrease|fall|drop/i,
    /opportunity|gain|surge|increase|growth|positive|rise|up|boom/i,
  ];

  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 20);

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (riskPatterns[0].test(trimmed)) {
      projections.push({
        type: 'risk',
        title: extractTitle(trimmed),
        description: trimmed,
        quarter: 'AI Analysis',
      });
    } else if (riskPatterns[1].test(trimmed)) {
      projections.push({
        type: 'opportunity',
        title: extractTitle(trimmed),
        description: trimmed,
        quarter: 'AI Analysis',
      });
    }
  }

  return projections.length > 0 ? projections.slice(0, 2) : FALLBACK_PROJECTIONS;
}

function extractTitle(text: string): string {
  const words = text.split(' ').slice(0, 6);
  return words.join(' ') + (text.split(' ').length > 6 ? '...' : '');
}
