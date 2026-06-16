import type { Profile, SymptomEntry, SymptomType, TreatmentPhase } from './types';

// PRODUTOS — apenas os "Proceed". Linguagem DESCRITIVA (Reg. CE 1924/2006),
// nunca terapêutica. Multivitamínico marcado "em avaliação". Os produtos
// "Do not proceed" (náusea, hidratação, queda de cabelo) NÃO são incluídos.

export type ProductId =
  | 'proteina'
  | 'glucomanano'
  | 'probiotico-fibra'
  | 'vitamina-dk'
  | 'multivitaminico';

export interface Product {
  id: ProductId;
  name: string;
  // Descrição categórica, sem claims de saúde/terapêuticos.
  descriptor: string;
  blurb: string;
  status: 'proceed' | 'em-avaliacao';
  icon: string; // ícone lucide
}

export const PRODUCTS: Record<ProductId, Product> = {
  proteina: {
    id: 'proteina',
    name: 'Proteína',
    descriptor: 'Fonte de proteína',
    blurb:
      'Suplemento alimentar com proteína, prático para complementar as refeições do dia a dia.',
    status: 'proceed',
    icon: 'Beef',
  },
  glucomanano: {
    id: 'glucomanano',
    name: 'Glucomanano',
    descriptor: 'Fibra alimentar (glucomanano)',
    blurb:
      'Fibra que pode integrar a alimentação como complemento, especialmente fora da terapêutica.',
    status: 'proceed',
    icon: 'Wheat',
  },
  'probiotico-fibra': {
    id: 'probiotico-fibra',
    name: 'Probiótico + Fibra',
    descriptor: 'Probiótico com fibra',
    blurb:
      'Combinação de culturas vivas com fibra, para complementar a alimentação habitual.',
    status: 'proceed',
    icon: 'Sprout',
  },
  'vitamina-dk': {
    id: 'vitamina-dk',
    name: 'Vitamina D (+K)',
    descriptor: 'Fonte de vitamina D e K',
    blurb:
      'Suplemento com vitamina D (e K), nutrientes que muitas vezes complementam a alimentação.',
    status: 'proceed',
    icon: 'Sun',
  },
  multivitaminico: {
    id: 'multivitaminico',
    name: 'Multivitamínico',
    descriptor: 'Multivitamínico',
    blurb:
      'Fórmula multivitamínica de amplo espetro. Atualmente em avaliação no ecossistema.',
    status: 'em-avaliacao',
    icon: 'Pill',
  },
};

export interface Recommendation {
  product: Product;
  reason: string; // motivo contextual, descritivo
  context: string; // etiqueta curta da fase/sintoma
}

const GI_SYMPTOMS: SymptomType[] = ['nausea', 'obstipacao', 'vomitos'];

// Gera sugestões CONTEXTUAIS (sintoma/fase). Sem decisão clínica — apenas sugere e educa.
export function getRecommendations(
  profile: Profile,
  recentSymptoms: SymptomEntry[],
): Recommendation[] {
  const recs: Recommendation[] = [];
  const add = (id: keyof typeof PRODUCTS, reason: string, context: string) => {
    if (!recs.some((r) => r.product.id === id)) {
      recs.push({ product: PRODUCTS[id], reason, context });
    }
  };

  // Perda muscular / fadiga → Proteína (a partir de ~3 meses de tratamento).
  const hasFatigue = recentSymptoms.some((s) => s.type === 'fadiga' && s.severity > 0);
  if (profile.monthsOnTreatment >= 3 || hasFatigue) {
    add(
      'proteina',
      'Na perda de peso é frequente o foco em manter a massa muscular. Uma fonte de proteína pode complementar as refeições.',
      'Massa muscular',
    );
  }

  // Sintomas GI → Probiótico + Fibra.
  const hasGI = recentSymptoms.some(
    (s) => GI_SYMPTOMS.includes(s.type) && s.severity > 0,
  );
  if (hasGI) {
    add(
      'probiotico-fibra',
      'Registaste sintomas gastrointestinais. Um probiótico com fibra pode complementar a alimentação.',
      'Conforto digestivo',
    );
  }

  // Fase de manutenção / pós-GLP-1 → Glucomanano.
  if (profile.phase === 'manutencao' || profile.phase === 'pos') {
    add(
      'glucomanano',
      'Na fase de manutenção, uma fibra como o glucomanano pode integrar a alimentação.',
      'Manutenção',
    );
  }

  // Saúde óssea (esp. mulheres na menopausa) → Vitamina D/K.
  if (profile.sex === 'feminino' && profile.menopause) {
    add(
      'vitamina-dk',
      'A vitamina D e K são nutrientes frequentemente associados à alimentação nesta fase.',
      'Saúde óssea',
    );
  }

  return recs;
}

// Mapeamento direto sintoma → produto (usado no painel de dicas ao registar sintoma).
export function productForSymptom(
  type: SymptomType,
  profile: Profile,
): Recommendation | null {
  if (GI_SYMPTOMS.includes(type)) {
    return {
      product: PRODUCTS['probiotico-fibra'],
      reason:
        'Para sintomas gastrointestinais, um probiótico com fibra pode complementar a alimentação.',
      context: 'Conforto digestivo',
    };
  }
  if (type === 'fadiga' && profile.monthsOnTreatment >= 3) {
    return {
      product: PRODUCTS.proteina,
      reason:
        'Uma fonte de proteína pode complementar as refeições, sobretudo após alguns meses de terapêutica.',
      context: 'Massa muscular',
    };
  }
  return null;
}

export const PHASE_FOR_MONTHS = (months: number): TreatmentPhase => {
  if (months < 1) return 'inicio';
  if (months < 4) return 'titulacao';
  return 'manutencao';
};
