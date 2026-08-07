import { BentoCard } from '@/components/bento-card';
import { MarketMetrics } from '@/components/analytics/market-metrics';
import { PriceTrendsChart } from '@/components/analytics/price-trends-chart';
import { AIProjections } from '@/components/analytics/ai-projections';
import { RegionalHeatmap } from '@/components/analytics/regional-heatmap';
import { YieldTable } from '@/components/analytics/yield-table';
import { AIInsightsSummary } from '@/components/ai-insights-summary';
import { AIChatWidget } from '@/components/ai-chat-widget';

export default function AnalyticsPage() {
  return (
    <div className="space-y-section-gap">
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary">Analytics Dashboard</h2>
            <p className="font-body-lg text-body-lg text-secondary mt-1 max-w-2xl">
              Comprehensive market intelligence with AI-powered projections and regional insights.
            </p>
          </div>
        </div>
      </section>

      <AIInsightsSummary region="Kenya" />

      <MarketMetrics />

      <div className="grid grid-cols-12 gap-bento-gap">
        <BentoCard className="lg:col-span-8 h-[400px]">
          <PriceTrendsChart />
        </BentoCard>

        <BentoCard className="lg:col-span-4 bg-forest-deep text-white">
          <AIProjections region="Kenya" commodities={['Maize', 'Coffee', 'Tea']} />
        </BentoCard>

        <BentoCard className="lg:col-span-5 h-[450px]">
          <RegionalHeatmap />
        </BentoCard>

        <BentoCard className="lg:col-span-7">
          <YieldTable />
        </BentoCard>
      </div>

      <AIChatWidget region="Kenya" />
    </div>
  );
}
