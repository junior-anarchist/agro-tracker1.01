interface ArticleCardProps {
  type: string;
  title: string;
  description: string;
  date: string;
}

export function ArticleCard({ type, title, description, date }: ArticleCardProps) {
  return (
    <article className="bg-white p-lg rounded-xl border border-outline-variant hover:shadow-lg transition-all group cursor-pointer">
      <div className="flex gap-2 mb-md">
        <span className="bg-surface-container-high text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase">{type}</span>
      </div>
      <h4 className="font-label-md font-bold text-primary mb-sm group-hover:text-forest-green-muted transition-colors">{title}</h4>
      <p className="font-caption text-on-surface-variant line-clamp-2">{description}</p>
      <div className="mt-md pt-md border-t border-outline-variant flex justify-between items-center">
        <span className="font-caption text-[11px] text-outline">{date}</span>
        <span className="material-symbols-outlined text-outline">bookmark</span>
      </div>
    </article>
  );
}
