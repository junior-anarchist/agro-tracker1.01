interface FeaturedArticleProps {
  type: string;
  typeColor?: string;
  readTime?: string;
  title: string;
  description: string;
  author: string;
  authorAvatar?: string;
  isPremium?: boolean;
  imageUrl?: string;
}

export function FeaturedArticle({
  type,
  typeColor = 'bg-primary-container text-on-primary-container',
  readTime,
  title,
  description,
  author,
  authorAvatar,
  isPremium = false,
}: FeaturedArticleProps) {
  return (
    <div className="group bg-white rounded-xl border border-outline-variant overflow-hidden hover:shadow-xl transition-all relative">
      {isPremium && (
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1.5 rounded-full text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 bg-gradient-to-r from-amber-500 to-amber-600">
            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            Premium
          </span>
        </div>
      )}
      <div className="p-lg flex flex-col justify-between">
        <div>
          <div className="flex gap-2 mb-md">
            <span className={`${typeColor} px-2 py-0.5 rounded text-[10px] font-bold uppercase`}>{type}</span>
            {readTime && <span className="text-on-surface-variant text-[10px] font-bold uppercase">{readTime}</span>}
          </div>
          <h4 className="font-h3 text-primary mb-md group-hover:text-forest-green-muted transition-colors">{title}</h4>
          <p className="font-body-sm text-on-surface-variant line-clamp-3">{description}</p>
        </div>
        <div className="mt-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
              {authorAvatar ? (
                <img src={authorAvatar} alt={author} className="w-full h-full object-cover" />
              ) : (
                <span className="flex items-center justify-center w-full h-full text-xs font-bold">{author.charAt(0)}</span>
              )}
            </div>
            <span className="font-caption font-bold">{author}</span>
          </div>
          <button className="material-symbols-outlined text-primary hover:scale-110 transition-transform">arrow_forward</button>
        </div>
      </div>
    </div>
  );
}
