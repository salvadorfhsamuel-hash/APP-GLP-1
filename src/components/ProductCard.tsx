import * as Icons from 'lucide-react';
import type { Recommendation } from '../data/products';
import { PRODUCT_DISCLAIMER } from '../data/content';

// Card de cross-sell CONTEXTUAL. Linguagem descritiva, sem claims terapêuticos.
export function ProductCard({ rec }: { rec: Recommendation }) {
  const { product, reason, context } = rec;
  const Icon = (Icons[product.icon as keyof typeof Icons] ??
    Icons.Pill) as Icons.LucideIcon;
  const inReview = product.status === 'em-avaliacao';

  return (
    <div className="card overflow-hidden">
      <div className="flex gap-3 p-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lavender-100 text-navy">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-heading text-base font-bold text-navy">{product.name}</h3>
            {inReview ? (
              <span className="pill bg-lavender-50 text-navy/70">em avaliação</span>
            ) : (
              <span className="pill bg-gold-50 text-gold-600">{context}</span>
            )}
          </div>
          {/* Descritor categórico (Reg. CE 1924/2006) */}
          <p className="text-xs font-medium text-navy/50">{product.descriptor}</p>
          <p className="mt-1.5 text-sm text-navy/70">{reason}</p>
        </div>
      </div>
      <div className="border-t border-navy-50 bg-cloud px-4 py-2.5">
        <p className="flex items-start gap-1.5 text-[11px] leading-snug text-navy/55">
          <Icons.Info className="mt-0.5 h-3 w-3 shrink-0" />
          <span>{PRODUCT_DISCLAIMER}</span>
        </p>
      </div>
    </div>
  );
}
