'use client';

import { useState, useEffect } from 'react';
import { useRiskAnalysis, useAIConfig } from '@/hooks/useAI';

interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info' | 'success';
  title: string;
  description: string;
  timestamp: Date;
}

interface AIAlertGeneratorProps {
  commodity?: string;
  region?: string;
  onAlertClick?: (alert: Alert) => void;
}

const FALLBACK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Price Volatility Detected',
    description: 'Maize prices have fluctuated more than 5% in the past week. Consider locking in current prices.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    type: 'danger',
    title: 'Weather Alert: Heavy Rains Expected',
    description: 'Forecasts indicate heavy rains in Central Province next week. May affect harvest schedules.',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '3',
    type: 'info',
    title: 'Export Opportunity',
    description: 'EU demand for Kenyan coffee is up 15%. Good time to negotiate export contracts.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
  },
];

export function AIAlertGenerator({
  commodity = 'general',
  region = 'Kenya',
  onAlertClick,
}: AIAlertGeneratorProps) {
  const { isConfigured } = useAIConfig();
  const [alerts, setAlerts] = useState<Alert[]>(FALLBACK_ALERTS);
  const [isLoading, setIsLoading] = useState(false);

  const riskMutation = useRiskAnalysis();

  useEffect(() => {
    const fetchAlerts = async () => {
      if (!isConfigured) return;

      setIsLoading(true);
      try {
        const result = await riskMutation.mutateAsync({
          commodity,
          region,
        });

        if (result.success && result.data?.content) {
          const parsedAlerts = parseAlerts(result.data.content);
          if (parsedAlerts.length > 0) {
            setAlerts(parsedAlerts);
          }
        }
      } catch (error) {
        console.error('Failed to fetch AI alerts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAlerts();
    const interval = setInterval(fetchAlerts, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [isConfigured, commodity, region]);

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'danger':
        return 'error';
      case 'warning':
        return 'warning';
      case 'info':
        return 'info';
      case 'success':
        return 'check_circle';
    }
  };

  const getAlertColor = (type: Alert['type']) => {
    switch (type) {
      case 'danger':
        return 'bg-danger/10 border-danger text-danger';
      case 'warning':
        return 'bg-warning/10 border-warning text-warning';
      case 'info':
        return 'bg-info/10 border-info text-info';
      case 'success':
        return 'bg-success/10 border-success text-success';
    }
  };

  const formatTime = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bento-card p-component-padding">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">notifications_active</span>
          <h4 className="font-headline-md text-headline-md text-primary">AI Alerts</h4>
        </div>
        {isLoading && (
          <span className="material-symbols-outlined text-secondary animate-spin">sync</span>
        )}
        {!isConfigured && (
          <span className="text-xs bg-surface-container-high px-2 py-1 rounded text-secondary">
            Demo
          </span>
        )}
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            onClick={() => onAlertClick?.(alert)}
            className={`p-3 rounded-lg border ${getAlertColor(alert.type)} cursor-pointer hover:opacity-80 transition-opacity`}
          >
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-[18px]">{getAlertIcon(alert.type)}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-label-md font-bold">{alert.title}</span>
                  <span className="text-[10px] opacity-70">{formatTime(alert.timestamp)}</span>
                </div>
                <p className="text-caption text-on-surface">{alert.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 bg-surface-container-high hover:bg-surface-container-low text-primary rounded-lg font-label-md transition-colors">
        View All Alerts
      </button>
    </div>
  );
}

function parseAlerts(content: string): Alert[] {
  const alerts: Alert[] = [];
  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 30);

  const typePatterns = [
    { pattern: /risk|danger|warning|threat|drought|pest|shortage/gi, type: 'danger' as const },
    { pattern: /volatility|fluctuat|unstable|uncertain/gi, type: 'warning' as const },
    { pattern: /opportunity|surge|increase|demand|gain/gi, type: 'success' as const },
    { pattern: /info|notice|remind|update/gi, type: 'info' as const },
  ];

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    for (const { pattern, type } of typePatterns) {
      if (pattern.test(trimmed)) {
        alerts.push({
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          type,
          title: extractTitle(trimmed),
          description: trimmed,
          timestamp: new Date(),
        });
        break;
      }
    }
  }

  return alerts.slice(0, 3);
}

function extractTitle(text: string): string {
  const words = text.split(' ').slice(0, 4);
  return words.join(' ') + (text.split(' ').length > 4 ? '...' : '');
}
