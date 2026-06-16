import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  AppState,
  DoseConfig,
  MealEntry,
  Profile,
  Severity,
  SymptomEntry,
  SymptomType,
  WeightEntry,
} from '../data/types';
import { buildSeed } from './seed';
import { todayIso } from '../lib/date';

const STORAGE_KEY = 'glp1-demo-state-v1';
const uid = () => Math.random().toString(36).slice(2, 10);

interface Store {
  state: AppState;
  completeOnboarding: (profile: Partial<Profile>) => void;
  addSymptom: (type: SymptomType, severity: Severity, note?: string) => void;
  addMeal: (label: string, protein: number) => void;
  addWater: (delta: number) => void;
  addWeight: (kg: number) => void;
  setDose: (dose: DoseConfig) => void;
  logDoseToday: () => void;
  resetDemo: () => void;
  // selectores úteis
  waterToday: number;
  proteinToday: number;
  symptomsToday: SymptomEntry[];
}

const AppContext = createContext<Store | null>(null);

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    // ignora — demo
  }
  return buildSeed();
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignora — demo
    }
  }, [state]);

  const completeOnboarding = useCallback((profile: Partial<Profile>) => {
    setState((s) => ({ ...s, onboarded: true, profile: { ...s.profile, ...profile } }));
  }, []);

  const addSymptom = useCallback(
    (type: SymptomType, severity: Severity, note?: string) => {
      const entry: SymptomEntry = { id: uid(), date: todayIso(), type, severity, note };
      setState((s) => ({ ...s, symptoms: [entry, ...s.symptoms] }));
    },
    [],
  );

  const addMeal = useCallback((label: string, protein: number) => {
    const entry: MealEntry = { id: uid(), date: todayIso(), label, protein };
    setState((s) => ({ ...s, meals: [entry, ...s.meals] }));
  }, []);

  const addWater = useCallback((delta: number) => {
    const day = todayIso();
    setState((s) => {
      const existing = s.water.find((w) => w.date === day);
      const cups = Math.max(0, (existing?.cups ?? 0) + delta);
      const water = existing
        ? s.water.map((w) => (w.date === day ? { ...w, cups } : w))
        : [{ date: day, cups }, ...s.water];
      return { ...s, water };
    });
  }, []);

  const addWeight = useCallback((kg: number) => {
    const day = todayIso();
    setState((s) => {
      const existing = s.weight.find((w) => w.date === day);
      const entry: WeightEntry = { date: day, kg };
      const weight = existing
        ? s.weight.map((w) => (w.date === day ? entry : w))
        : [...s.weight, entry];
      return { ...s, weight };
    });
  }, []);

  const setDose = useCallback((dose: DoseConfig) => {
    setState((s) => ({ ...s, dose }));
  }, []);

  const logDoseToday = useCallback(() => {
    const day = todayIso();
    setState((s) => {
      if (s.doseLog.some((d) => d.date === day)) return s;
      return { ...s, doseLog: [{ id: uid(), date: day, taken: true }, ...s.doseLog] };
    });
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = buildSeed();
    setState(fresh);
  }, []);

  const today = todayIso();
  const waterToday = useMemo(
    () => state.water.find((w) => w.date === today)?.cups ?? 0,
    [state.water, today],
  );
  const proteinToday = useMemo(
    () =>
      state.meals
        .filter((m) => m.date === today)
        .reduce((sum, m) => sum + m.protein, 0),
    [state.meals, today],
  );
  const symptomsToday = useMemo(
    () => state.symptoms.filter((s) => s.date === today),
    [state.symptoms, today],
  );

  const value: Store = {
    state,
    completeOnboarding,
    addSymptom,
    addMeal,
    addWater,
    addWeight,
    setDose,
    logDoseToday,
    resetDemo,
    waterToday,
    proteinToday,
    symptomsToday,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore(): Store {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useStore deve ser usado dentro de AppProvider');
  return ctx;
}
