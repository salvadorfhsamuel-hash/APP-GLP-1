// Tipos partilhados do protótipo. Todos os dados são FICTÍCIOS (demo).

export type SymptomType =
  | 'nausea'
  | 'obstipacao'
  | 'vomitos'
  | 'fadiga'
  | 'perda_apetite';

export type Severity = 0 | 1 | 2 | 3;

export interface SymptomEntry {
  id: string;
  date: string; // ISO yyyy-mm-dd
  type: SymptomType;
  severity: Severity;
  note?: string;
}

export interface MealEntry {
  id: string;
  date: string; // ISO yyyy-mm-dd
  label: string;
  protein: number; // gramas (ilustrativo)
}

export interface WaterEntry {
  date: string; // ISO yyyy-mm-dd
  cups: number;
}

export interface WeightEntry {
  date: string; // ISO yyyy-mm-dd
  kg: number;
}

export interface DoseConfig {
  medication: string;
  weekday: number; // 0 (Dom) - 6 (Sáb)
  time: string; // "HH:mm"
}

export interface DoseLogEntry {
  id: string;
  date: string; // ISO yyyy-mm-dd
  taken: boolean;
}

export type TreatmentPhase = 'inicio' | 'titulacao' | 'manutencao' | 'pos';

export interface Profile {
  name: string;
  monthsOnTreatment: number;
  phase: TreatmentPhase;
  sex: 'feminino' | 'masculino' | 'outro';
  menopause: boolean;
  proteinGoal: number; // g/dia (ilustrativo)
  waterGoal: number; // copos/dia (ilustrativo)
}

export interface AppState {
  onboarded: boolean;
  profile: Profile;
  symptoms: SymptomEntry[];
  meals: MealEntry[];
  water: WaterEntry[];
  weight: WeightEntry[];
  dose: DoseConfig;
  doseLog: DoseLogEntry[];
}
