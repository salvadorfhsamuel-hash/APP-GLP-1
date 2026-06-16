import type { SymptomType, TreatmentPhase } from './types';

// Disclaimer clínico obrigatório (secção 1.4 do briefing).
export const CLINICAL_DISCLAIMER =
  'Conteúdo ilustrativo. Não constitui aconselhamento médico. Versão de demonstração.';

export const PRODUCT_DISCLAIMER =
  'Fala com o teu farmacêutico ou médico antes de iniciar.';

export interface SymptomMeta {
  type: SymptomType;
  label: string;
  emoji: string;
  // Dicas de gestão — placeholders ilustrativos, sem aconselhamento clínico.
  tips: string[];
}

export const SYMPTOMS: Record<SymptomType, SymptomMeta> = {
  nausea: {
    type: 'nausea',
    label: 'Náusea',
    emoji: '🤢',
    tips: [
      'Refeições mais pequenas e frequentes podem ser mais confortáveis.',
      'Evitar alimentos muito gordurosos ou fritos costuma ajudar.',
      'Comer devagar e parar quando te sentires saciado.',
    ],
  },
  obstipacao: {
    type: 'obstipacao',
    label: 'Obstipação',
    emoji: '🚽',
    tips: [
      'Aumentar gradualmente a ingestão de fibra ao longo do dia.',
      'Manter uma boa hidratação apoia o trânsito intestinal.',
      'Atividade física ligeira e regular pode fazer diferença.',
    ],
  },
  vomitos: {
    type: 'vomitos',
    label: 'Vómitos',
    emoji: '🤮',
    tips: [
      'Preferir alimentos leves e de fácil digestão nesses dias.',
      'Pequenos goles de água ao longo do dia ajudam a manter a hidratação.',
      'Se for persistente, fala com o teu profissional de saúde.',
    ],
  },
  fadiga: {
    type: 'fadiga',
    label: 'Fadiga',
    emoji: '😴',
    tips: [
      'Garantir refeições com fonte de proteína distribuídas pelo dia.',
      'Priorizar o sono e pausas curtas ao longo do dia.',
      'Manter a hidratação regular.',
    ],
  },
  perda_apetite: {
    type: 'perda_apetite',
    label: 'Perda de apetite',
    emoji: '🍽️',
    tips: [
      'Aproveitar os momentos de mais apetite para refeições ricas em proteína.',
      'Optar por alimentos nutricionalmente densos em porções pequenas.',
      'Não saltar refeições mesmo quando o apetite é reduzido.',
    ],
  },
};

export const SYMPTOM_LIST: SymptomType[] = [
  'nausea',
  'obstipacao',
  'vomitos',
  'fadiga',
  'perda_apetite',
];

export const SEVERITY_LABELS = ['Nenhum', 'Ligeiro', 'Moderado', 'Intenso'];

// Insights de nutrição do projeto — usados como EXEMPLOS realistas, marcados ilustrativos.
export const NUTRITION_INSIGHTS = [
  {
    title: 'Proteína',
    value: '≈ 1,2 g/kg/dia',
    note: 'Exemplo ilustrativo de referência para preservar massa muscular durante a perda de peso.',
  },
  {
    title: 'Multivitamínico',
    value: '150–200% VRN',
    note: 'Exemplo ilustrativo. Multivitamínico em avaliação no ecossistema.',
  },
  {
    title: 'Creatina',
    value: '≈ 3 g/dia',
    note: 'Exemplo ilustrativo frequentemente referido para suporte muscular.',
  },
];

export const PHASE_LABELS: Record<TreatmentPhase, string> = {
  inicio: 'Início',
  titulacao: 'Titulação',
  manutencao: 'Manutenção',
  pos: 'Pós-GLP-1',
};

export const PHASE_DESCRIPTIONS: Record<TreatmentPhase, string> = {
  inicio: 'Primeiras semanas. Foco em tolerância e criar rotina de toma.',
  titulacao: 'Ajuste de dose. Sintomas GI podem ser mais frequentes.',
  manutencao: 'Dose estável. Foco em hábitos sustentáveis e massa muscular.',
  pos: 'Após terapêutica. Foco em manter resultados e saciedade.',
};

// Serviços do ecossistema (separador "Mais") — placeholders navegáveis.
export interface EcosystemService {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string; // nome do ícone lucide
}

export const ECOSYSTEM_SERVICES: EcosystemService[] = [
  {
    id: 'qr-hub',
    name: 'QR Educational Hub',
    tagline: 'Conteúdo educativo via QR',
    description:
      'Aceder a conteúdo educativo validado através de códigos QR na farmácia e na embalagem.',
    icon: 'QrCode',
  },
  {
    id: 'care-point',
    name: 'Pharmacy GLP-1 Care Point',
    tagline: 'Apoio na farmácia',
    description:
      'Ponto de aconselhamento dedicado na farmácia para acompanhamento da terapêutica.',
    icon: 'Store',
  },
  {
    id: 'start-kit',
    name: 'GLP-1 Start Kit',
    tagline: 'Arranque do tratamento',
    description:
      'Kit de boas-vindas com material de apoio para as primeiras semanas de terapêutica.',
    icon: 'Package',
  },
  {
    id: 'nutrition-program',
    name: 'Nutrition Support Program',
    tagline: 'Acompanhamento nutricional',
    description:
      'Programa de apoio nutricional estruturado ao longo das diferentes fases.',
    icon: 'Salad',
  },
  {
    id: 'maintenance-program',
    name: 'Maintenance Program',
    tagline: 'Manter resultados',
    description:
      'Acompanhamento na fase de manutenção e após a terapêutica GLP-1.',
    icon: 'Repeat',
  },
  {
    id: 'psychological-support',
    name: 'Psychological Support Service',
    tagline: 'Apoio psicológico',
    description:
      'Serviço de apoio psicológico para acompanhar a relação com a alimentação e o peso.',
    icon: 'HeartHandshake',
  },
];
