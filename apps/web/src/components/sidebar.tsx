'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { href: '/dashboard/market-prices', label: 'Market Prices', icon: 'trending_up' },
  { href: '/dashboard/analytics', label: 'Analytics', icon: 'analytics' },
  { href: '/dashboard/farm-tracker', label: 'Farm Tracker', icon: 'agriculture' },
  { href: '/dashboard/forum', label: 'Forum', icon: 'forum' },
  { href: '/dashboard/knowledge-base', label: 'Knowledge Base', icon: 'menu_book' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant flex flex-col p-5 space-y-6 z-50">
      <div className="flex flex-col space-y-1">
        <h1 className="font-bold text-headline-md text-primary">Agro-Tracker</h1>
        <span className="font-label-md text-label-md text-secondary opacity-70">Precision Intelligence</span>
      </div>

      <nav className="flex-grow space-y-1 mt-8">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar-item ${
              pathname === item.href ? 'sidebar-item-active' : 'sidebar-item-inactive'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-label-md text-label-md">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="pt-4 border-t border-outline-variant space-y-1">
        <button className="w-full gradient-gold text-primary font-semibold py-3 rounded-lg text-label-md shadow-sm active:scale-95 transition-transform">
          Upgrade to Pro
        </button>
        <Link
          href="/dashboard/settings"
          className="sidebar-item sidebar-item-inactive"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-md text-label-md">Settings</span>
        </Link>
        <Link
          href="/dashboard/support"
          className="sidebar-item sidebar-item-inactive"
        >
          <span className="material-symbols-outlined">contact_support</span>
          <span className="font-label-md text-label-md">Support</span>
        </Link>
      </div>
    </aside>
  );
}
