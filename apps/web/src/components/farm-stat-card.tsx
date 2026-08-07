interface FarmStatCardProps {
  icon: string;
  iconBg: string;
  iconColor?: string;
  label: string;
  value: string;
  badge?: {
    text: string;
    variant: 'success' | 'warning' | 'danger' | 'info';
  };
}

export function FarmStatCard({ icon, iconBg, label, value, badge, iconColor = 'text-primary' }: FarmStatCardProps) {
  const badgeStyles = {
    success: 'bg-success/10 text-success',
    warning: 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant',
    danger: 'bg-danger/10 text-danger',
    info: 'bg-primary/10 text-primary',
  };

  return (
    <div className="bento-card p-component-padding bg-surface-container-lowest rounded-[16px] border border-outline-variant shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <span className={`p-2 ${iconBg} rounded-lg`}>
          <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
        </span>
        {badge && (
          <span className={`px-3 py-1 rounded-full text-label-sm font-bold ${badgeStyles[badge.variant]}`}>
            {badge.text}
          </span>
        )}
      </div>
      <p className="text-secondary font-label-sm">{label}</p>
      <h3 className="font-headline-md font-bold">{value}</h3>
    </div>
  );
}
