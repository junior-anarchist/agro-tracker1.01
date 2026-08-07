import { StatCard } from '@/components/stat-card';
import { BentoCard } from '@/components/bento-card';
import { PriceChart } from '@/components/price-chart';
import { AlertsPanel } from '@/components/alerts-panel';
import { QuickActions } from '@/components/quick-actions';
import { RegionalActivity } from '@/components/regional-activity';
import { MarketSentiment } from '@/components/market-sentiment';
import { useMarkets } from '@/hooks/useMarkets';
import { useFarms } from '@/hooks/useFarms';

export default function DashboardPage() {
  const { useMarketPrices } = useMarkets();
  const { useFarmAnalytics } = useFarms();

  const { data: pricesData } = useMarketPrices({ limit: 10 });
  const { data: analyticsData } = useFarmAnalytics();

  const prices = pricesData?.data || [];

  const whiteMaize = prices.find((p: any) => p.commodityName === 'White Maize');
  const coffee = prices.find((p: any) => p.commodityName === 'Coffee');
  const tea = prices.find((p: any) => p.commodityName === 'Tea');

  return (
    <div className="space-y-section-gap">
      {/* Hero Section */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary">Welcome back, David</h2>
            <p className="font-body-lg text-body-lg text-secondary mt-1 max-w-2xl">
              White maize prices in the Rift Valley have stabilized, while tea exports show a 4.2% uptick this morning.
              Weather forecasts suggest favorable conditions for harvesting in the Central region.
            </p>
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-5 py-2.5 bg-primary text-white rounded-lg font-label-md shadow-md hover:bg-forest-muted transition-colors active:scale-95">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
              <span>New Field Record</span>
            </button>
          </div>
        </div>
      </section>

      {/* Bento Grid Dashboard */}
      <div className="grid grid-cols-12 gap-bento-gap">
        {/* Key Stats Cards */}
        <StatCard
          label="White Maize (90kg)"
          value={whiteMaize ? `KES ${whiteMaize.price.toLocaleString()}` : 'KES 4,200'}
          trend={{ direction: 'up', value: '+2.4% vs 7D' }}
          className="lg:col-span-3"
        />
        <StatCard
          label="Coffee (Grade AA)"
          value={coffee ? `KES ${coffee.price.toLocaleString()}` : 'KES 18,450'}
          trend={{ direction: 'down', value: '-0.8% vs 7D' }}
          className="lg:col-span-3"
        />
        <StatCard
          label="Tea (Avg Auction)"
          value={tea ? `KES ${tea.price.toLocaleString()} /kg` : 'KES 310 /kg'}
          trend={{ direction: 'up', value: '+4.2% vs 7D' }}
          className="lg:col-span-3"
        />
        <StatCard
          label="AI Forecast Accuracy"
          value="92.4%"
          variant="primary"
          trend={{ direction: 'up', value: 'High Confidence' }}
          className="lg:col-span-3"
        />

        {/* Main Interactive Chart */}
        <BentoCard className="lg:col-span-8 h-96">
          <PriceChart
            title="White Maize Price Trends"
            subtitle="Averaged across 45 national depots"
          />
        </BentoCard>

        {/* Quick Actions / Sidebar */}
        <BentoCard className="lg:col-span-4" colSpan="lg:col-span-4">
          <h4 className="font-label-md text-label-md font-bold text-primary mb-4">Quick Actions</h4>
          <QuickActions />
        </BentoCard>

        {/* Recent Alerts */}
        <BentoCard className="lg:col-span-4" colSpan="lg:col-span-4">
          <h4 className="font-label-md text-label-md font-bold text-primary mb-4">Recent Alerts</h4>
          <AlertsPanel />
        </BentoCard>

        {/* Regional Market Density */}
        <BentoCard className="lg:col-span-7" colSpan="lg:col-span-7">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-headline-md text-headline-md text-primary">Regional Trade Activity</h4>
            <span className="px-3 py-1 bg-surface-container-high rounded-full text-caption">Live Updates</span>
          </div>
          <RegionalActivity />
        </BentoCard>

        {/* Market Sentiment Gauge */}
        <BentoCard className="lg:col-span-5" colSpan="lg:col-span-5">
          <h4 className="font-label-md text-label-md font-bold text-primary mb-6">Aggregate Market Sentiment</h4>
          <MarketSentiment />
        </BentoCard>
      </div>
    </div>
  );
}
