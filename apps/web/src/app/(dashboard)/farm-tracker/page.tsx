'use client';

import { FarmStatCard } from '@/components/farm-stat-card';
import { PlotItem } from '@/components/plot-item';
import { WeatherWidget } from '@/components/weather-widget';
import { TaskList } from '@/components/task-list';
import { YieldPrediction } from '@/components/yield-prediction';

const samplePlots = [
  {
    id: '1',
    name: 'Block A - White Maize',
    crop: 'White Maize',
    plantingDate: 'Mar 12, 2024',
    lastCheck: '2h ago',
    status: 'healthy' as const,
  },
  {
    id: '2',
    name: 'Block B - Arabica Coffee',
    crop: 'Arabica Coffee',
    plantingDate: 'Oct 05, 2023',
    lastCheck: '5h ago',
    status: 'needs-attention' as const,
  },
  {
    id: '3',
    name: 'Block C - Sweet Potatoes',
    crop: 'Sweet Potatoes',
    plantingDate: 'Jan 20, 2024',
    lastCheck: '45m ago',
    status: 'harvest-ready' as const,
  },
];

const sampleTasks = [
  {
    id: '1',
    title: 'Fertilization: Block B',
    dueDate: 'Due Today, 2:00 PM',
  },
  {
    id: '2',
    title: 'Drip Irrigation Check',
    dueDate: 'Due Tomorrow',
  },
  {
    id: '3',
    title: 'Tractor Maintenance',
    dueDate: 'Friday, May 24',
  },
];

export default function FarmTrackerPage() {
  return (
    <div className="space-y-section-gap">
      {/* Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-bento-gap">
        <FarmStatCard
          icon="grass"
          iconBg="bg-primary-fixed"
          label="Total Cultivated"
          value="124.8 acres"
          badge={{ text: '+2.4%', variant: 'success' }}
        />
        <FarmStatCard
          icon="category"
          iconBg="bg-secondary-container"
          label="Active Crops"
          value="8 Varieties"
          badge={{ text: 'Diversified', variant: 'info' }}
        />
        <FarmStatCard
          icon="event_upcoming"
          iconBg="bg-gold-glint"
          label="Next Harvest"
          value="12 Days"
        />
        <FarmStatCard
          icon="water_drop"
          iconBg="bg-primary-fixed"
          label="Water Usage"
          value="4.2k Gal/d"
          badge={{ text: 'Alert', variant: 'danger' }}
        />
      </div>

      {/* Complex Layout Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-bento-gap">
        {/* Farm Plot Status */}
        <div className="lg:col-span-8 bento-card p-component-padding bg-surface-container-lowest rounded-[16px] border border-outline-variant shadow-sm flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-headline-md font-bold">Farm Plot Status</h2>
              <p className="text-secondary font-label-sm">Operational health of specific blocks</p>
            </div>
            <div className="flex bg-surface-container-low p-1 rounded-lg border border-outline-variant">
              <button className="px-4 py-1.5 bg-white text-primary font-semibold rounded-md shadow-sm transition-all text-label-md">
                List View
              </button>
              <button className="px-4 py-1.5 text-secondary hover:text-primary transition-all text-label-md">
                Map Toggle
              </button>
            </div>
          </div>
          <div className="space-y-3">
            {samplePlots.map((plot) => (
              <PlotItem
                key={plot.id}
                name={plot.name}
                crop={plot.crop}
                plantingDate={plot.plantingDate}
                lastCheck={plot.lastCheck}
                status={plot.status}
              />
            ))}
          </div>
        </div>

        {/* Weather & Tasks */}
        <div className="lg:col-span-4 flex flex-col gap-bento-gap">
          <WeatherWidget
            location="Nakuru, KE"
            condition="Partly Cloudy"
            temperature={24}
            feelsLike={26}
            soilMoisture={68}
            uvIndex="4 (Moderate)"
          />
          <TaskList tasks={sampleTasks} />
        </div>
      </div>

      {/* AI Yield Prediction */}
      <YieldPrediction
        growthPercent={14.5}
        description="Our neural network has analyzed soil nutrition levels and local climate patterns. Based on current trends, your projected yield is increasing."
      />

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-50 group">
        <span className="material-symbols-outlined group-hover:rotate-90 transition-transform">add</span>
        <span className="absolute right-16 bg-primary text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-label-md whitespace-nowrap shadow-md">
          Add Plot Record
        </span>
      </button>
    </div>
  );
}
