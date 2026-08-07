interface MetricCardProps {
  label: string;
  value: string;
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    value: string;
  };
  variant?: 'default' | 'primary' | 'gold-accent';
  showProgress?: boolean;
  progressValue?: number;
}

function MetricCard({
  label,
  value,
  trend,
  variant = 'default',
  showProgress = false,
  progressValue = 0,
}: MetricCardProps) {
  const isPrimary = variant === 'primary';
  const isGoldAccent = variant === 'gold-accent';

  return (
    <div
      className={`bento-card p-component-padding flex flex-col justify-between ${
        isPrimary ? 'bg-primary text-white' : ''
      } ${isGoldAccent ? 'border-l-4 border-l-gold-leaf' : ''}`}
    >
      <div>
        <p
          className={`font-label-sm text-label-sm uppercase tracking-wider ${
            isPrimary ? 'text-white/80' : 'text-secondary'
          }`}
        >
          {label}
        </p>
        <h3
          className={`font-headline-md font-bold mt-2 ${
            isPrimary ? 'text-white' : 'text-primary'
          }`}
        >
          {value}
        </h3>
      </div>
      {trend && (
        <div className="mt-4 flex items-center gap-2">
          {trend.direction === 'up' && (
            <span className="material-symbols-outlined text-success text-[18px]">
              trending_up
            </span>
          )}
          {trend.direction === 'down' && (
            <span className="material-symbols-outlined text-danger text-[18px]">
              trending_down
            </span>
          )}
          <span
            className={`font-label-sm text-label-sm ${
              trend.direction === 'up'
                ? 'text-success'
                : trend.direction === 'down'
                  ? 'text-danger'
                  : 'text-primary'
            }`}
          >
            {trend.value}
          </span>
        </div>
      )}
      {showProgress && (
        <div className="mt-4 w-full bg-primary-container h-1 rounded-full overflow-hidden">
          <div
            className="bg-gold-leaf h-full rounded-full"
            style={{ width: `${progressValue}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}

export function MarketMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-bento-gap">
      <MetricCard
        label="Total Market Volume"
        value="2.4M Bags"
        trend={{ direction: 'up', value: '+12.5% vs LW' }}
      />
      <MetricCard
        label="Avg Price Index"
        value="$42.80/cwt"
        trend={{ direction: 'down', value: '-2.4% vs LW' }}
        variant="gold-accent"
      />
      <MetricCard
        label="Trading Activity"
        value="High"
        trend={{ direction: 'neutral', value: 'Active Traders' }}
      />
      <MetricCard
        label="Forecast Accuracy"
        value="94%"
        variant="primary"
        showProgress={true}
        progressValue={94}
      />
    </div>
  );
}
