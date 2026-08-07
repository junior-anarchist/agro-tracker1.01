interface CategoryCardProps {
  icon: string;
  title: string;
  description: string;
}

export function CategoryCard({ icon, title, description }: CategoryCardProps) {
  return (
    <div className="group bg-white p-lg rounded-xl border border-outline-variant hover:border-primary hover:shadow-md transition-all cursor-pointer">
      <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center mb-md group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <h4 className="font-label-md font-bold mb-xs">{title}</h4>
      <p className="font-caption text-on-surface-variant">{description}</p>
    </div>
  );
}
