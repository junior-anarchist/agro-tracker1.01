interface Expert {
  name: string;
  avatar: string;
}

interface ExpertSpotlightProps {
  title: string;
  moderator: string;
  expertCount: number;
  participants: Expert[];
  views: string;
  comments: string;
  excerpt: string;
  imageUrl: string;
}

export function ExpertSpotlight({
  title,
  moderator,
  expertCount,
  participants,
  views,
  comments,
  excerpt,
  imageUrl,
}: ExpertSpotlightProps) {
  return (
    <section className="mb-lg">
      <h2 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">
        Featured Expert Spotlight
      </h2>
      <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-sm flex flex-col md:flex-row hover:shadow-md transition-shadow">
        <div className="md:w-1/3 h-48 md:h-auto relative">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url('${imageUrl}')` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <span className="bg-warning text-primary text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              TOP RATED
            </span>
          </div>
        </div>
        <div className="p-6 flex-1">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface leading-tight">
                {title}
              </h3>
              <p className="text-sm text-on-surface-variant mt-1 italic">
                Moderated by {moderator} • {expertCount} Experts Participating
              </p>
            </div>
            <div className="flex -space-x-3">
              {participants.slice(0, 2).map((p, i) => (
                <img
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src={p.avatar}
                  alt={p.name}
                />
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-surface-container-high flex items-center justify-center text-[10px] font-bold text-primary">
                +{participants.length - 2}
              </div>
            </div>
          </div>
          <p className="text-body-lg font-body-lg text-on-surface-variant line-clamp-3 mb-6">
            &ldquo;{excerpt}&rdquo;
          </p>
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <span className="text-xs font-medium text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">visibility</span>
                {views} Views
              </span>
              <span className="text-xs font-medium text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">forum</span>
                {comments} Comments
              </span>
            </div>
            <button className="bg-primary text-white text-sm px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition-all active:scale-[0.98]">
              Join Discussion
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
