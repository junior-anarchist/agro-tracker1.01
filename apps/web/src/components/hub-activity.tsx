interface HubActivityProps {
  newFarmers: number;
  trendingTopic: string;
  questionsAnswered: number;
}

export function HubActivity({ newFarmers, trendingTopic, questionsAnswered }: HubActivityProps) {
  const activities = [
    { icon: 'group_add', iconColor: 'text-info', value: `${newFarmers} new farmers`, label: 'joined this week.', sublabel: 'Growing community' },
    { icon: 'local_fire_department', iconColor: 'text-warning', value: trendingTopic, label: 'is the top trending topic.', sublabel: 'High market interest' },
    { icon: 'check_circle', iconColor: 'text-success', value: `${questionsAnswered}+ questions`, label: 'answered today.', sublabel: 'Active peer support' },
  ];

  return (
    <div className="bg-white rounded-xl border border-outline-variant p-lg">
      <h3 className="font-label-md text-primary font-bold mb-md uppercase tracking-wide">Hub Activity</h3>
      <ul className="space-y-md">
        {activities.map((activity, index) => (
          <li key={index} className="flex items-start gap-sm">
            <span className={`material-symbols-outlined ${activity.iconColor} mt-xs text-[20px]`}>{activity.icon}</span>
            <div>
              <p className="font-body-sm text-on-surface">
                <span className="font-semibold">{activity.value}</span> {activity.label}
              </p>
              <p className="font-caption text-on-surface-variant">{activity.sublabel}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
