import { FlaskConical } from 'lucide-react';

// Badge "DEMO · Dados fictícios" — persistente e visível em toda a app (guardrail 1.3).
export function DemoBadge() {
  return (
    <div className="flex items-center justify-center gap-1.5 bg-navy px-3 py-1 text-center">
      <FlaskConical className="h-3 w-3 text-gold" />
      <span className="text-[11px] font-bold uppercase tracking-wide text-white">
        DEMO · Dados fictícios
      </span>
    </div>
  );
}
