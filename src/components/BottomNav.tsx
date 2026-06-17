import { NavLink } from 'react-router-dom';
import { Home, Activity, Salad, TrendingUp, Grid3x3 } from 'lucide-react';

const TABS = [
  { to: '/', label: 'Início', icon: Home, end: true },
  { to: '/sintomas', label: 'Sintomas', icon: Activity, end: false },
  { to: '/nutricao', label: 'Nutrição', icon: Salad, end: false },
  { to: '/progresso', label: 'Progresso', icon: TrendingUp, end: false },
  { to: '/mais', label: 'Mais', icon: Grid3x3, end: false },
];

export function BottomNav() {
  return (
    <nav className="shrink-0 border-t border-navy-50 bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-stretch justify-around px-1 pb-1 pt-1">
        {TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                isActive ? 'text-navy' : 'text-navy/40'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute top-0 h-1 w-8 rounded-full bg-gold" />
                )}
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.8} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
