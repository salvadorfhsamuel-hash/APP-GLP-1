import { FlaskConical } from 'lucide-react';
import { Logo } from './Logo';

// Header de marca Tecnimede + chip "DEMO · Dados fictícios" persistente.
// (Mantém o guardrail 1.3: badge DEMO sempre visível em toda a app.)
export function DemoBadge() {
  return (
    <div className="flex items-center justify-between gap-3 bg-navy px-4 py-3">
      <Logo size={42} variant="lockup" tone="white" />
      <span className="pill bg-white/10 text-white">
        <FlaskConical className="h-3 w-3 text-gold" />
        DEMO
      </span>
    </div>
  );
}
