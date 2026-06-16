import { Outlet } from 'react-router-dom';
import { DemoBadge } from './DemoBadge';
import { BottomNav } from './BottomNav';

// Estrutura interna do telemóvel: badge DEMO persistente, conteúdo com scroll, nav inferior.
export function AppShell() {
  return (
    <div className="flex h-full flex-col bg-cloud">
      <div className="shrink-0 pt-2 sm:pt-6">
        <DemoBadge />
      </div>
      <main className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-4">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
