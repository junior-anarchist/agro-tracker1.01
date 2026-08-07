interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  colSpan?: string;
}

export function BentoCard({ children, className = '', colSpan = 'col-span-12' }: BentoCardProps) {
  return (
    <div className={`${colSpan} bento-card p-component-padding ${className}`}>
      {children}
    </div>
  );
}
