interface HubActivityWidgetProps {
  activeNow: string;
  newTopics: string;
  weeklyData: number[];
}

export function HubActivityWidget({
  activeNow,
  newTopics,
  weeklyData,
}: HubActivityWidgetProps) {
  return (
    <div className="bg-primary-container text-white p-6 rounded-2xl mb-md">
      <h3 className="text-xs font-bold uppercase tracking-widest opacity-70 mb-4">
        Hub Activity
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-2xl font-bold">{activeNow}</p>
          <p className="text-[10px] font-medium uppercase tracking-tight">Active Now</p>
        </div>
        <div>
          <p className="text-2xl font-bold">{newTopics}</p>
          <p className="text-[10px] font-medium uppercase tracking-tight">New Topics</p>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-white/20">
        <p className="text-xs font-medium mb-2">Weekly Engagement</p>
        <div className="h-16 flex items-end gap-1">
          {weeklyData.map((value, index) => (
            <div
              key={index}
              className={`bg-primary-fixed w-full rounded-t-sm ${index === weeklyData.length - 1 ? 'bg-white/80' : ''}`}
              style={{ height: `${value}%` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
