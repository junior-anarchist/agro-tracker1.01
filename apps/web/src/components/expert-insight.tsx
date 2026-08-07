interface ExpertInsightProps {
  expert: {
    name: string;
    title: string;
    avatar?: string;
  };
  quote: string;
}

export function ExpertInsight({ expert, quote }: ExpertInsightProps) {
  return (
    <div className="bg-gradient-to-br from-forest-deep to-primary text-white flex flex-col justify-between overflow-hidden relative h-full">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full border-2 border-gold-leaf bg-primary-fixed flex items-center justify-center">
            <span className="text-primary font-bold">{expert.name.charAt(0)}</span>
          </div>
          <div>
            <h3 className="font-bold text-body-md leading-none">{expert.name}</h3>
            <p className="text-[11px] text-gold-glint font-medium opacity-80">{expert.title}</p>
          </div>
        </div>
        <p className="text-body-md leading-relaxed italic mb-4">"{quote}"</p>
      </div>
      <div className="mt-auto relative z-10">
        <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-label-sm font-semibold transition-all">
          Read Full Report
        </button>
      </div>
      <span className="material-symbols-outlined absolute -right-6 top-10 text-[180px] opacity-[0.03] rotate-12 pointer-events-none">
        psychology
      </span>
    </div>
  );
}
