interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info';
  title: string;
  message: string;
  time: string;
}

const alerts: Alert[] = [
  {
    id: '1',
    type: 'danger',
    title: 'Price Ceiling Reached',
    message: 'Central Region maize has hit 4,500/bag.',
    time: '2 mins ago',
  },
  {
    id: '2',
    type: 'warning',
    title: 'Weather Alert',
    message: 'Heavy rain forecast for Narok region next 48h.',
    time: '1 hour ago',
  },
  {
    id: '3',
    type: 'info',
    title: 'System Update',
    message: 'Yield modeling engine v3.2 is now active.',
    time: '5 hours ago',
  },
];

export function AlertsPanel() {
  return (
    <div className="space-y-4">
      {alerts.map((alert) => (
        <div key={alert.id} className="flex items-start space-x-3">
          <div className={`mt-1 w-2 h-2 rounded-full ${
            alert.type === 'danger' ? 'bg-danger' :
            alert.type === 'warning' ? 'bg-tertiary-fixed-dim' :
            'bg-secondary'
          }`}></div>
          <div>
            <p className="text-label-md font-semibold text-on-surface">{alert.title}</p>
            <p className="text-caption text-secondary">{alert.message}</p>
            <p className="text-[10px] text-outline mt-1">{alert.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
