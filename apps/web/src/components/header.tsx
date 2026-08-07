'use client';

interface HeaderProps {
  user?: {
    name: string;
    tier: string;
    avatar?: string;
  };
}

export function Header({ user = { name: 'David Maina', tier: 'Premium Tier' } }: HeaderProps) {
  return (
    <header className="flex justify-between items-center h-16 w-full mb-8">
      <div className="relative w-1/3">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-outline">
          <span className="material-symbols-outlined">search</span>
        </span>
        <input
          className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-body-md focus:ring-2 focus:ring-primary/20"
          placeholder="Search Agro-Tracker..."
          type="text"
        />
      </div>

      <div className="flex items-center space-x-6">
        <button className="relative p-2 text-primary hover:bg-surface-container-high rounded-full transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="text-right">
            <p className="font-label-md text-label-md font-semibold text-on-surface">{user.name}</p>
            <p className="text-caption text-secondary">{user.tier}</p>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant group-active:scale-95 transition-transform bg-primary-fixed flex items-center justify-center">
            <span className="text-primary font-bold">{user.name.charAt(0)}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
