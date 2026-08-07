'use client';

import { FarmStatCard } from '@/components/farm-stat-card';
import { PlotItem } from '@/components/plot-item';
import { WeatherWidget } from '@/components/weather-widget';
import { TaskList } from '@/components/task-list';
import { YieldPrediction } from '@/components/yield-prediction';
import { CropHealthDiagnostic } from '@/components/crop-health-diagnostic';
import { InputOptimizer } from '@/components/input-optimizer';
import { useFarms } from '@/hooks/useFarms';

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
  const { useFarmList, useFarmAnalytics } = useFarms();

  const { data: farmsData, isLoading: farmsLoading } = useFarmList();
  const { data: analyticsData, isLoading: analyticsLoading } = useFarmAnalytics();

  const farms = farmsData?.data || [];
  const firstFarm = farms[0];

  const plots = firstFarm
    ? [
        {
          id: '1',
          name: `${firstFarm.name} - Plot 1`,
          crop: 'White Maize',
          plantingDate: new Date(firstFarm.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          lastCheck: '2h ago',
          status: 'healthy' as const,
        },
      ]
    : [];

  const totalArea = farms.reduce((sum: number, farm: any) => sum + (farm.size || 0), 0);

  return (
    <div className="space-y-section-gap">
      {/* Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-bento-gap">
        <FarmStatCard
          icon="grass"
          iconBg="bg-primary-fixed"
          label="Total Cultivated"
          value={`${totalArea.toFixed(1)} ${firstFarm?.sizeUnit || 'acres'}`}
          badge={{ text: '+2.4%', variant: 'success' }}
        />
        <FarmStatCard
          icon="category"
          iconBg="bg-secondary-container"
          label="Active Crops"
          value={`${analyticsData?.cropsPlanted?.length || 0} Varieties`}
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
            {plots.map((plot) => (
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
        crop={plots[0]?.crop}
        farmData={{ size: firstFarm?.size || 10 }}
      />

      {/* AI Farm Optimization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-bento-gap">
        <CropHealthDiagnostic crop={plots[0]?.crop} />
        <InputOptimizer
          crop={plots[0]?.crop}
          farmSize={firstFarm?.size}
          soilType={firstFarm?.soilType}
        />
      </div>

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
