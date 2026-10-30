import { NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Bookmark, Search, Layers } from 'lucide-react';

export const MobileBottomNav = ({ onOpenSearch, bookmarksCount = 0 }) => {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Home', icon: Home, exact: true },
    { to: '/experiments', label: 'Explore', icon: Compass },
    {
      action: onOpenSearch,
      label: 'Search',
      icon: Search,
      isAction: true,
    },
    {
      to: '/saved',
      label: 'Saved',
      icon: Bookmark,
      badge: bookmarksCount,
    },
    { to: '/topics', label: 'Topics', icon: Layers },
  ];

  return (
    <aside
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none no-print"
    >
      <nav className="pointer-events-auto flex items-center justify-between gap-1 px-3 py-2 rounded-full bg-white/90 dark:bg-[#141926]/90 backdrop-blur-xl border border-black/10 dark:border-white/10 shadow-[0_12px_32px_-8px_rgba(21,22,26,0.15)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] w-full max-w-sm">
        {navItems.map((item, index) => {
          const Icon = item.icon;

          if (item.isAction) {
            return (
              <button
                key={index}
                type="button"
                onClick={item.action}
                aria-label={item.label}
                className="flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-2xl text-[#77766F] hover:text-[#15161A] dark:hover:text-white transition-colors cursor-pointer"
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
              </button>
            );
          }

          const isActive = item.exact
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to);

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-2 rounded-2xl transition-all relative ${
                isActive
                  ? 'text-[#3569FF] font-bold'
                  : 'text-[#77766F] hover:text-[#15161A] dark:hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
                {Boolean(item.badge) && item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 min-w-3.5 h-3.5 px-1 bg-[#3569FF] text-white text-[8px] font-bold rounded-full flex items-center justify-center border border-white dark:border-[#141926]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
              {isActive && (
                <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#3569FF]" />
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

