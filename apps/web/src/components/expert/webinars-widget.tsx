interface Webinar {
  month: string;
  day: string;
  title: string;
  location: string;
  isOnline?: boolean;
  time?: string;
}

interface WebinarsWidgetProps {
  webinars: Webinar[];
}

export function WebinarsWidget({ webinars }: WebinarsWidgetProps) {
  return (
    <div className="bg-surface-container p-5 rounded-2xl border border-outline-variant">
      <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">
        Webinars & Field Days
      </h3>
      <div className="space-y-4">
        {webinars.map((webinar, index) => (
          <div key={index} className="flex gap-3">
            <div className="bg-white w-10 h-10 rounded-lg flex flex-col items-center justify-center border border-outline-variant shrink-0">
              <span className="text-[10px] font-bold text-danger uppercase leading-none">
                {webinar.month}
              </span>
              <span className="text-sm font-bold text-on-surface leading-none">
                {webinar.day}
              </span>
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface leading-tight">
                {webinar.title}
              </p>
              <p className="text-[10px] text-on-surface-variant mt-1">
                {webinar.location}
                {webinar.isOnline && ` • ${webinar.time}`}
              </p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-5 bg-white border border-outline-variant text-primary py-2 rounded-lg text-[11px] font-bold hover:bg-surface-container-low transition-all">
        VIEW CALENDAR
      </button>
    </div>
  );
}
