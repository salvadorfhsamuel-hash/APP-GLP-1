import type { ReactNode } from 'react';
import { Logo } from './Logo';

// Moldura de telemóvel (~390×844) para desktop. Em ecrãs pequenos, ocupa o ecrã todo.
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center p-0 sm:p-6">
      {/* Legenda lateral só visível em desktop largo — apresenta a marca Tecnimede. */}
      <div className="pointer-events-none fixed left-8 top-1/2 hidden max-w-xs -translate-y-1/2 lg:block">
        <Logo size={68} variant="lockup" tone="white" />
        <p className="mt-8 font-extrabold text-3xl leading-tight text-white">
          GLP-1 Apoio
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          Protótipo de demonstração do ecossistema de apoio a doentes em terapêutica
          com agonistas GLP-1. Todos os dados são fictícios.
        </p>
        <p className="mt-4 text-xs uppercase tracking-tecnimede text-white/40">
          Demo navegável
        </p>
      </div>

      <div className="relative h-[100dvh] w-full sm:h-[844px] sm:w-[390px]">
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-cloud shadow-phone sm:rounded-[2.75rem] sm:border-[10px] sm:border-navy-900">
          {/* Notch (apenas desktop) */}
          <div className="absolute left-1/2 top-0 z-30 hidden h-6 w-36 -translate-x-1/2 rounded-b-2xl bg-navy-900 sm:block" />
          {children}
        </div>
      </div>
    </div>
  );
}
