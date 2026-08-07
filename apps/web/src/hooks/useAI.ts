'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { generateAIResponse, analyzeMarketTrends, generatePriceForecast, analyzeRisks, predictYield, isAIConfigured, AIResponse } from '@/lib/qwen';

interface UseAIOptions {
  enabled?: boolean;
  cacheTime?: number;
}

const DEFAULT_CACHE_TIME = 15 * 60 * 1000;

export function useAI(options: UseAIOptions = {}) {
  const { enabled = true, cacheTime = DEFAULT_CACHE_TIME } = options;

  const queryClient = useQueryClient();

  const useMarketAnalysis = (
    type: 'market_summary' | 'price_forecast' | 'risk_analysis' | 'yield_prediction',
    message: string,
    contextData?: Record<string, unknown>
  ) => {
    return useQuery({
      queryKey: ['ai', type, message, contextData],
      queryFn: () => generateAIResponse(type, message, contextData as any),
      enabled: enabled && isAIConfigured(),
      staleTime: cacheTime,
      gcTime: cacheTime * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    });
  };

  return { useAI: useMarketAnalysis };
}

export function useMarketTrends() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ commodity, region, prices }: { commodity: string; region: string; prices: number[] }) => {
      return analyzeMarketTrends(commodity, region, prices);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai', 'market_trends'] });
    },
  });
}

export function usePriceForecast() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      commodity,
      region,
      prices,
      days,
    }: {
      commodity: string;
      region: string;
      prices: number[];
      days: 7 | 30 | 90;
    }) => {
      return generatePriceForecast(commodity, region, prices, days);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai', 'price_forecast'] });
    },
  });
}

export function useRiskAnalysis() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ commodity, region, weather }: { commodity: string; region: string; weather?: string }) => {
      return analyzeRisks(commodity, region, weather);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai', 'risk_analysis'] });
    },
  });
}

export function useYieldPrediction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      crop,
      farmData,
      historicalYields,
      weatherPattern,
    }: {
      crop: string;
      farmData: { size: number; soilType?: string; irrigationType?: string };
      historicalYields?: number[];
      weatherPattern?: string;
    }) => {
      return predictYield(crop, farmData, historicalYields, weatherPattern);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai', 'yield_prediction'] });
    },
  });
}

export function useAIConfig() {
  return {
    isConfigured: isAIConfigured(),
  };
}

export { type AIResponse };
