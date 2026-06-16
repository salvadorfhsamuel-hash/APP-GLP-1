import type {
  AppState,
  MealEntry,
  SymptomEntry,
  WaterEntry,
  WeightEntry,
  DoseLogEntry,
} from '../data/types';
import { isoDate } from '../lib/date';

const id = () => Math.random().toString(36).slice(2, 10);

// Constrói ~21 dias de dados FICTÍCIOS para que os gráficos tenham conteúdo na demo.
export function buildSeed(): AppState {
  const symptoms: SymptomEntry[] = [];
  const meals: MealEntry[] = [];
  const water: WaterEntry[] = [];
  const weight: WeightEntry[] = [];
  const doseLog: DoseLogEntry[] = [];

  const today = new Date();

  for (let d = 20; d >= 0; d--) {
    const date = new Date(today);
    date.setDate(today.getDate() - d);
    const day = isoDate(date);

    // Sintomas — mais intensos no início, a melhorar com o tempo (curva fictícia).
    const trend = d / 20; // 1 -> 0
    if (d % 2 === 0) {
      symptoms.push({
        id: id(),
        date: day,
        type: 'nausea',
        severity: Math.max(0, Math.round(trend * 3 - 0.3)) as 0 | 1 | 2 | 3,
      });
    }
    if (d % 3 === 0) {
      symptoms.push({
        id: id(),
        date: day,
        type: 'fadiga',
        severity: Math.max(0, Math.round(trend * 2)) as 0 | 1 | 2 | 3,
      });
    }
    if (d % 4 === 0) {
      symptoms.push({
        id: id(),
        date: day,
        type: 'obstipacao',
        severity: (1 + (d % 2)) as 0 | 1 | 2 | 3,
      });
    }

    // Refeições com proteína (g) — soma ~70-95 g/dia.
    const base = 70 + Math.round((1 - trend) * 20);
    meals.push({ id: id(), date: day, label: 'Pequeno-almoço', protein: 18 });
    meals.push({ id: id(), date: day, label: 'Almoço', protein: Math.round(base * 0.4) });
    meals.push({ id: id(), date: day, label: 'Jantar', protein: Math.round(base * 0.4) });

    // Hidratação (copos).
    water.push({ date: day, cups: 5 + (d % 4) });

    // Peso — descida lenta fictícia.
    weight.push({ date: day, kg: Math.round((92 - (20 - d) * 0.18) * 10) / 10 });
  }

  // Registo de tomas semanais (3 últimas semanas).
  for (let w = 3; w >= 1; w--) {
    const date = new Date(today);
    date.setDate(today.getDate() - w * 7 + 1);
    doseLog.push({ id: id(), date: isoDate(date), taken: true });
  }

  return {
    onboarded: false,
    profile: {
      name: 'Maria',
      monthsOnTreatment: 3,
      phase: 'manutencao',
      sex: 'feminino',
      menopause: true,
      proteinGoal: 90,
      waterGoal: 8,
    },
    symptoms,
    meals,
    water,
    weight,
    dose: {
      medication: 'Semaglutido',
      weekday: 3, // Quarta-feira
      time: '09:00',
    },
    doseLog,
  };
}
