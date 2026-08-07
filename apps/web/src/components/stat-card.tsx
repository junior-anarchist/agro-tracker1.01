interface StatCardProps {
  label: string;
  value: string;
  trend?: {
    direction: 'up' | 'down';
    value: string;
  };
  variant?: 'default' | 'primary';
}

export function StatCard({ label, value, trend, variant = 'default' }: StatCardProps) {
  const isPrimary = variant === 'primary';

  return (
    <div className={`bento-card p-component-padding flex flex-col justify-between ${isPrimary ? 'bg-primary text-white border-none' : ''}`}>
      <div>
        <p className={`font-label-sm text-label-sm uppercase tracking-wider ${isPrimary ? 'text-white/80' : 'text-secondary'}`}>
          {label}
        </p>
        <h3 className={`font-headline-md font-bold mt-2 ${isPrimary ? '' : 'text-primary'}`}>
          {value}
        </h3>
      </div>
      {trend && (
        <div className={`mt-4 flex items-center ${
          trend.direction === 'up' ? 'text-success' : 'text-danger'
        }`}>
          <span className="material-symbols-outlined">
            {trend.direction === 'up' ? 'trending_up' : 'trending_down'}
          </span>
          <span className="font-label-md text-label-md ml-1">{trend.value}</span>
        </div>
      )}
    </div>
  );
}
