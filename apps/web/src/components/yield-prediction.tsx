interface YieldPredictionProps {
  growthPercent: number;
  description: string;
}

export function YieldPrediction({ growthPercent, description }: YieldPredictionProps) {
  return (
    <div className="bento-card p-6 bg-gradient-to-r from-primary to-primary-container rounded-[16px] text-white border border-forest-muted shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
        <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center shadow-lg animate-pulse">
          <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
        </div>
        <div className="text-center md:text-left">
          <h2 className="font-headline-md font-bold mb-1">AI Yield Prediction</h2>
          <p className="text-on-primary-container opacity-90 max-w-xl">{description}</p>
        </div>
      </div>
      <div className="relative z-10 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center min-w-[180px]">
        <p className="text-on-primary-container text-caption font-bold mb-1">ESTIMATED GROWTH</p>
        <h1 className="text-4xl font-extrabold text-primary-fixed">+{growthPercent}%</h1>
        <p className="text-caption opacity-70">vs Last Cycle</p>
      </div>
    </div>
  );
}
