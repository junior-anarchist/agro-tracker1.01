'use client';

import { useState } from 'react';
import { usePriceForecast, useAIConfig } from '@/hooks/useAI';

interface PriceForecastProps {
  commodity: string;
  region?: string;
  currentPrice?: number;
  historicalPrices?: number[];
}

const FALLBACK_FORECAST = {
  7: { price: '4,920', change: '+1.4%', direction: 'up' as const },
  30: { price: '5,050', change: '+4.1%', direction: 'up' as const },
  90: { price: '4,780', change: '-1.4%', direction: 'down' as const },
};

export function PriceForecast({
  commodity,
  region = 'Kenya',
  currentPrice = 4850,
  historicalPrices = [],
}: PriceForecastProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<7 | 30 | 90>(30);
  const { isConfigured } = useAIConfig();
  const forecastMutation = usePriceForecast();

  const forecastMutation2 = usePriceForecast();

  const handleForecast = async () => {
    forecastMutation2.mutateAsync({
      commodity,
      region,
      prices: historicalPrices.length > 0 ? historicalPrices : [currentPrice],
      days: selectedPeriod,
    });
  };

  const isLoading = forecastMutation.isPending;

  const forecast = forecastMutation.data?.success
    ? parseForecast(forecastMutation.data.data?.content || '', selectedPeriod)
    : FALLBACK_FORECAST[selectedPeriod];

  const currentForecast = forecastMutation2.data?.success
    ? parseForecast(forecastMutation2.data.data?.content || '', selectedPeriod)
    : forecast;

  const displayForecast = forecastMutation2.isSuccess ? currentForecast : forecast;

  return (
    <div className="bento-card p-component-padding">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">show_chart</span>
          <h4 className="font-headline-md text-headline-md text-primary">Price Forecast</h4>
        </div>
        {!isConfigured && (
          <span className="text-xs bg-surface-container-high px-2 py-1 rounded text-secondary">
            Demo Mode
          </span>
        )}
      </div>

      <div className="flex gap-2 mb-6">
        {([7, 30, 90] as const).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-4 py-2 rounded-lg font-label-md transition-all ${
              selectedPeriod === period
                ? 'bg-primary text-white shadow-md'
                : 'bg-surface-container-high hover:bg-surface-container-low text-on-surface'
            }`}
          >
            {period}D
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <p className="text-caption text-secondary mb-1">Predicted Price ({selectedPeriod} days)</p>
          <p className="text-3xl font-bold text-primary">
            KSH {displayForecast.price}
          </p>
          <p
            className={`text-label-md font-bold mt-1 ${
              displayForecast.direction === 'up' ? 'text-success' : 'text-danger'
            }`}
          >
            {displayForecast.change} from current
          </p>
        </div>

        <button
          onClick={handleForecast}
          disabled={!isConfigured || isLoading}
          className="w-full py-3 bg-primary text-white rounded-lg font-label-md hover:bg-forest-muted disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="material-symbols-outlined animate-spin">sync</span>
              Analyzing...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined">auto_awesome</span>
              Get AI Forecast
            </>
          )}
        </button>
      </div>

      <div className="mt-6 pt-4 border-t border-outline-variant">
        <p className="text-caption text-secondary">
          AI forecast based on historical data, seasonal patterns, and market indicators.
          {!isConfigured && ' Configure QWEN_API_KEY for real AI predictions.'}
        </p>
      </div>
    </div>
  );
}

function parseForecast(
  content: string,
  period: 7 | 30 | 90
): { price: string; change: string; direction: 'up' | 'down' } {
  const priceMatch = content.match(/KSH?\s*([\d,]+)|([\d,]+)\s*KSH/i);
  const changeMatch = content.match(/([+-]?\d+(?:\.\d+)?)\s*%/);

  const price = priceMatch ? priceMatch[1] || priceMatch[2] : '4,850';
  const changePercent = changeMatch ? parseFloat(changeMatch[1]) : 2.5;
  const direction = changePercent >= 0 ? 'up' : 'down';

  return {
    price,
    change: `${direction === 'up' ? '+' : ''}${changePercent.toFixed(1)}%`,
    direction,
  };
}
