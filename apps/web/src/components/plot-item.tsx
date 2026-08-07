interface PlotItemProps {
  name: string;
  crop: string;
  plantingDate: string;
  lastCheck: string;
  status: 'healthy' | 'needs-attention' | 'harvest-ready';
}

export function PlotItem({ name, crop, plantingDate, lastCheck, status }: PlotItemProps) {
  const statusStyles = {
    healthy: 'bg-success/10 text-success',
    'needs-attention': 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant',
    'harvest-ready': 'bg-primary/10 text-primary',
  };

  const statusLabels = {
    healthy: 'Healthy',
    'needs-attention': 'Needs Attention',
    'harvest-ready': 'Harvest Ready',
  };

  const iconBg = {
    healthy: 'bg-primary-fixed',
    'needs-attention': 'bg-gold-glint',
    'harvest-ready': 'bg-secondary-container',
  };

  const icons: Record<string, string> = {
    healthy: 'nutrition',
    'needs-attention': 'coffee',
    'harvest-ready': 'potted_plant',
  };

  const iconColors: Record<string, string> = {
    healthy: 'text-primary',
    'needs-attention': 'text-on-tertiary-container',
    'harvest-ready': 'text-secondary',
  };

  return (
    <div className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl border border-transparent hover:border-outline-variant transition-all cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-lg ${iconBg[status]} flex items-center justify-center`}>
          <span className={`material-symbols-outlined ${iconColors[status]}`}>{icons[status]}</span>
        </div>
        <div>
          <p className="font-bold text-body-md">{name}</p>
          <p className="text-secondary text-caption">Planting Date: {plantingDate}</p>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <div className="text-right hidden sm:block">
          <p className="text-secondary text-caption">Last Soil Check</p>
          <p className="font-semibold text-label-md">{lastCheck}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-label-sm font-bold ${statusStyles[status]}`}>
          {statusLabels[status]}
        </span>
        <span className="material-symbols-outlined text-outline">chevron_right</span>
      </div>
    </div>
  );
}
