interface Expert {
  name: string;
  title: string;
  avatar?: string;
  points: string;
}

interface TopExpertsProps {
  experts: Expert[];
}

export function TopExperts({ experts }: TopExpertsProps) {
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-lg">
      <h3 className="font-label-md text-primary font-bold mb-md uppercase tracking-wide">Top Experts</h3>
      <div className="space-y-md">
        {experts.map((expert, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-sm">
              {expert.avatar ? (
                <img
                  src={expert.avatar}
                  alt={expert.name}
                  className="w-8 h-8 rounded-full object-cover border border-outline-variant"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold border border-outline-variant">
                  {expert.name.split(' ').map(n => n.charAt(0)).join('')}
                </div>
              )}
              <div>
                <p className="font-label-md text-primary font-semibold">{expert.name}</p>
                <p className="font-caption text-on-surface-variant">{expert.title}</p>
              </div>
            </div>
            <span className="px-xs py-xs bg-surface-container-high rounded text-forest-green-muted font-caption font-bold">
              {expert.points}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
