'use client';

import { useState } from 'react';
import { TrendChart } from '@/components/trend-chart';
import { ExpertInsight } from '@/components/expert-insight';
import { ForecastGauge } from '@/components/forecast-gauge';
import { MarketTable } from '@/components/market-table';

const commodities = ['White Maize', 'Arabica Coffee', 'KTDA Tea', 'Grains', 'Fertilizers'];

const sampleMarkets = [
  {
    id: '1',
    name: 'Nairobi Central',
    subname: 'Wakulima Market',
    price: '4,850.00',
    change: '+1.2%',
    isPositiveChange: true,
    volume: '12,450',
    trend: [12, 15, 18, 10, 8, 14, 10, 12, 4, 6],
    status: 'stable' as const,
  },
  {
    id: '2',
    name: 'Mombasa',
    subname: 'Mombasa Old Town',
    price: '4,720.00',
    change: '+0.8%',
    isPositiveChange: true,
    volume: '8,230',
    trend: [10, 12, 14, 16, 15, 18, 14, 16, 12, 14],
    status: 'rising' as const,
  },
  {
    id: '3',
    name: 'Kisumu',
    subname: 'Kisumu Market',
    price: '4,650.00',
    change: '-0.5%',
    isPositiveChange: false,
    volume: '6,780',
    trend: [18, 16, 14, 12, 14, 16, 18, 14, 16, 18],
    status: 'falling' as const,
  },
  {
    id: '4',
    name: 'Nakuru',
    subname: 'Nakuru Central',
    price: '4,520.00',
    change: '+2.1%',
    isPositiveChange: true,
    volume: '9,540',
    trend: [8, 10, 12, 14, 16, 18, 16, 14, 12, 10],
    status: 'rising' as const,
  },
];

export default function MarketPricesPage() {
  const [selectedCommodity, setSelectedCommodity] = useState('White Maize');
  const [selectedPeriod, setSelectedPeriod] = useState('1M');

  const periods = ['1W', '1M', '1Y'];

  return (
    <div className="space-y-section-gap">
      {/* Contextual Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant pb-1">
        {commodities.map((commodity) => (
          <button
            key={commodity}
            onClick={() => setSelectedCommodity(commodity)}
            className={`px-6 py-2.5 rounded-t-xl font-label-md transition-all ${
              selectedCommodity === commodity
                ? 'bg-primary text-white'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {commodity}
          </button>
        ))}
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-bento-gap">
        {/* Main Trend Chart */}
        <div className="md:col-span-8 md:row-span-2 bento-card p-8 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-label-sm text-secondary uppercase tracking-widest">Commodity Analysis</span>
              <h2 className="text-headline-md text-primary">{selectedCommodity} Price Trend</h2>
            </div>
            <div className="flex gap-2">
              {periods.map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 rounded-full text-label-sm font-semibold transition-all ${
                    selectedPeriod === period
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-surface-container-high hover:bg-surface-container-low'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <TrendChart
            commodityName={selectedCommodity}
            currentPrice="KSH 4,850"
            avgPrice="KSH 4,620"
            volume="1.2M Tons"
            changePercent="+4.8%"
            isPositive={true}
          />

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-outline-variant">
            <div className="flex gap-8">
              <div>
                <p className="text-caption text-on-surface-variant">Avg. Price</p>
                <p className="text-body-md font-bold text-primary">KSH 4,620</p>
              </div>
              <div>
                <p className="text-caption text-on-surface-variant">Market Vol.</p>
                <p className="text-body-md font-bold text-primary">1.2M Tons</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-success font-bold">
              <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
              <span className="text-label-md">+4.8% vs last month</span>
            </div>
          </div>
        </div>

        {/* AI Expert Insights */}
        <div className="md:col-span-4 bento-card p-6">
          <ExpertInsight
            expert={{
              name: 'Dr. Kibaki',
              title: 'AgroAI Chief Economist',
            }}
            quote="The delayed short rains in the Rift Valley are squeezing local supplies. Expect a 12% price hike in White Maize by mid-November as milling demand peaks."
          />
        </div>

        {/* Forecast Confidence */}
        <div className="md:col-span-4 bento-card p-6">
          <ForecastGauge
            accuracy={94.2}
            label="Forecast Confidence"
            subtitle="Real-time satellite & sensor fusion data"
          />
        </div>

        {/* Market Table */}
        <div className="md:col-span-12 bento-card overflow-hidden">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright px-8">
            <h2 className="text-headline-md text-primary">Regional Market Comparison</h2>
            <button className="flex items-center gap-2 text-primary font-bold hover:underline text-label-md">
              <span className="material-symbols-outlined">download</span>
              Export CSV
            </button>
          </div>
          <MarketTable markets={sampleMarkets} />
        </div>
      </div>
    </div>
  );
}
