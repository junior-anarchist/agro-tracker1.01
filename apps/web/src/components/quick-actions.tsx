export function QuickActions() {
  const actions = [
    { label: 'Buy Options', icon: 'shopping_cart' },
    { label: 'Run Market Report', icon: 'description' },
    { label: 'Set Price Alert', icon: 'notifications_active' },
  ];

  return (
    <div className="space-y-3">
      {actions.map((action) => (
        <button
          key={action.label}
          className="w-full flex items-center justify-between p-3 border border-outline-variant rounded-lg hover:border-primary hover:bg-surface-container-lowest transition-all"
        >
          <span className="flex items-center space-x-3">
            <span className="material-symbols-outlined text-primary">{action.icon}</span>
            <span className="font-label-md">{action.label}</span>
          </span>
          <span className="material-symbols-outlined text-secondary">chevron_right</span>
        </button>
      ))}
    </div>
  );
}
