import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles } from 'lucide-react';
import { useStore } from '../store/AppStore';
import { Card, ClinicalDisclaimer, SectionTitle } from '../components/ui';
import { ProductCard } from '../components/ProductCard';
import { getRecommendations, PRODUCTS } from '../data/products';
import { PHASE_LABELS } from '../data/content';

export function ProductsPage() {
  const navigate = useNavigate();
  const { state } = useStore();
  const recs = getRecommendations(state.profile, state.symptoms.slice(0, 14));

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2 px-4 pt-4">
        <button onClick={() => navigate(-1)} className="rounded-full p-1 text-navy/60">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <h1 className="font-heading text-xl font-bold text-navy">Para a tua fase</h1>
      </div>

      <div className="space-y-5 px-5 pt-3">
        <p className="text-sm text-navy/60">
          Sugestões contextuais para a fase{' '}
          <span className="font-semibold text-navy">
            {PHASE_LABELS[state.profile.phase]}
          </span>
          . São complementos alimentares, não substituem a alimentação nem a terapêutica.
        </p>

        <div>
          <div className="mb-2 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-gold-600" />
            <SectionTitle>Sugeridos para ti</SectionTitle>
          </div>
          <div className="space-y-3">
            {recs.length > 0 ? (
              recs.map((r) => <ProductCard key={r.product.id} rec={r} />)
            ) : (
              <Card>
                <p className="text-sm text-navy/60">
                  Sem sugestões contextuais neste momento. Regista sintomas ou atualiza a
                  tua fase para veres sugestões.
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Multivitamínico — em avaliação */}
        <div>
          <SectionTitle>Em avaliação no ecossistema</SectionTitle>
          <ProductCard
            rec={{
              product: PRODUCTS.multivitaminico,
              reason:
                'Fórmula multivitamínica (ex.: 150–200% VRN). Em avaliação — pode integrar o ecossistema no futuro.',
              context: 'em avaliação',
            }}
          />
        </div>

        <ClinicalDisclaimer className="px-1" />
      </div>
    </div>
  );
}
