import { FlaskConical } from 'lucide-react';
import { Logo } from './Logo';

// Header de marca Tecnimede + chip "DEMO · Dados fictícios" persistente.
// (Mantém o guardrail 1.3: badge DEMO sempre visível em toda a app.)
export function DemoBadge() {
  return (
    <div className="flex items-center justify-between gap-3 bg-white px-4 py-2.5 border-b border-navy-50">
      <Logo size={34} variant="lockup" tone="navy" />
      <span className="pill bg-navy text-white">
        <FlaskConical className="h-3 w-3 text-gold" />
        DEMO
      </span>
    </div>
  );
}
