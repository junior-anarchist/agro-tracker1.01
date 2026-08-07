interface ForecastGaugeProps {
  accuracy: number;
  label: string;
  subtitle: string;
}

export function ForecastGauge({ accuracy, label, subtitle }: ForecastGaugeProps) {
  const circumference = 2 * Math.PI * 58;
  const offset = circumference - (accuracy / 100) * circumference;

  return (
    <div className="flex flex-col justify-center items-center text-center h-full">
      <div className="relative w-32 h-32 mb-4">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            className="text-surface-container-high"
            cx="64"
            cy="64"
            fill="transparent"
            r="58"
            stroke="currentColor"
            strokeWidth="8"
          />
          <circle
            className="text-success transition-all duration-1000"
            cx="64"
            cy="64"
            fill="transparent"
            r="58"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-headline-md font-bold text-primary">{accuracy}%</span>
          <span className="text-[10px] text-secondary font-bold">ACCURACY</span>
        </div>
      </div>
      <h3 className="font-headline-md text-primary mb-1">{label}</h3>
      <p className="text-caption text-on-surface-variant mb-4">{subtitle}</p>
      <div className="flex items-center gap-2 px-3 py-1 bg-success/10 text-success rounded-full">
        <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
        <span className="text-[11px] font-bold">LIVE SYNC: 12S AGO</span>
      </div>
    </div>
  );
}
