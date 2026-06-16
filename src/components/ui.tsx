import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { CLINICAL_DISCLAIMER } from '../data/content';

// Cabeçalho de página dentro da moldura.
export function PageHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
      <div>
        <h1 className="text-2xl font-bold text-navy">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-navy/60">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

// Disclaimer clínico — reutilizado em todo o conteúdo de saúde (guardrail 1.4).
export function ClinicalDisclaimer({ className = '' }: { className?: string }) {
  return (
    <p
      className={`flex items-start gap-1.5 text-[11px] leading-snug text-navy/45 ${className}`}
    >
      <Info className="mt-0.5 h-3 w-3 shrink-0" />
      <span>{CLINICAL_DISCLAIMER}</span>
    </p>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="section-title mb-2">{children}</h2>;
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card p-4 ${className}`}>{children}</div>;
}

// Estado vazio amigável.
export function EmptyState({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-navy-100 bg-cloud px-4 py-8 text-center">
      <div className="text-navy/30">{icon}</div>
      <p className="text-sm text-navy/50">{text}</p>
    </div>
  );
}

// Barra de progresso simples.
export function Progress({ value, max }: { value: number; max: number }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-navy-50">
      <div
        className="h-full rounded-full bg-gold transition-all"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
