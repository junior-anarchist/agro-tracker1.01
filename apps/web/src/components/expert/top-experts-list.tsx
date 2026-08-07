interface Expert {
  name: string;
  avatar: string;
  specialty: string;
}

interface TopExpertsListProps {
  experts: Expert[];
}

export function TopExpertsList({ experts }: TopExpertsListProps) {
  return (
    <div className="mb-md">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
          Top Experts
        </h3>
        <button className="text-[10px] font-bold text-primary uppercase">View All</button>
      </div>
      <div className="space-y-3">
        {experts.map((expert, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors group cursor-pointer border border-transparent hover:border-outline-variant"
          >
            <img
              className="w-10 h-10 rounded-full object-cover"
              src={expert.avatar}
              alt={expert.name}
            />
            <div className="flex-1">
              <p className="text-sm font-bold text-on-surface">{expert.name}</p>
              <p className="text-[11px] text-on-surface-variant">{expert.specialty}</p>
            </div>
            <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              verified
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
