import { useState } from 'react';
import { Plus, Minus, Droplets, Beef, Info } from 'lucide-react';
import { useStore } from '../store/AppStore';
import {
  PageHeader,
  Card,
  ClinicalDisclaimer,
  SectionTitle,
  Progress,
} from '../components/ui';
import { NUTRITION_INSIGHTS } from '../data/content';
import { todayIso, shortDate } from '../lib/date';

const QUICK_MEALS = [
  { label: 'Pequeno-almoço', protein: 18 },
  { label: 'Almoço', protein: 35 },
  { label: 'Jantar', protein: 35 },
  { label: 'Snack proteico', protein: 20 },
];

export function Nutrition() {
  const { state, addMeal, addWater, proteinToday, waterToday } = useStore();
  const { profile } = state;
  const [label, setLabel] = useState('');
  const [protein, setProtein] = useState(20);

  const mealsToday = state.meals.filter((m) => m.date === todayIso());

  const addQuick = (m: { label: string; protein: number }) =>
    addMeal(m.label, m.protein);

  return (
    <div className="pb-4">
      <PageHeader title="Nutrição" subtitle="Foco em proteína e hidratação" />

      <div className="space-y-5 px-5">
        {/* Metas do dia — ILUSTRATIVAS */}
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <SectionTitle>Proteína hoje</SectionTitle>
            <span className="text-xs font-semibold text-navy/50">
              meta exemplo: {profile.proteinGoal} g
            </span>
          </div>
          <div className="mb-1 flex items-end gap-2">
            <span className="font-heading text-3xl font-bold text-navy">
              {proteinToday}
            </span>
            <span className="mb-1 text-sm text-navy/50">g</span>
          </div>
          <Progress value={proteinToday} max={profile.proteinGoal} />
          <p className="mt-2 flex items-start gap-1.5 text-[11px] text-navy/50">
            <Info className="mt-0.5 h-3 w-3 shrink-0" />
            Meta ilustrativa (ex.: ≈ 1,2 g/kg/dia). Não é uma prescrição.
          </p>
        </Card>

        {/* Adicionar refeição */}
        <Card>
          <SectionTitle>Registar refeição</SectionTitle>
          <div className="grid grid-cols-2 gap-2">
            {QUICK_MEALS.map((m) => (
              <button
                key={m.label}
                onClick={() => addQuick(m)}
                className="flex items-center justify-between rounded-xl border border-navy-50 bg-cloud px-3 py-2.5 text-left transition active:scale-[0.98]"
              >
                <span className="text-sm font-semibold text-navy">{m.label}</span>
                <span className="pill bg-gold-50 text-gold-600">{m.protein}g</span>
              </button>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Outra refeição…"
              className="flex-1 rounded-xl border border-navy-50 bg-cloud px-3 py-2.5 text-sm outline-none focus:border-navy"
            />
            <div className="flex items-center rounded-xl border border-navy-50">
              <button
                onClick={() => setProtein((p) => Math.max(0, p - 5))}
                className="px-2 py-2.5 text-navy/60"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm font-semibold">{protein}g</span>
              <button
                onClick={() => setProtein((p) => p + 5)}
                className="px-2 py-2.5 text-navy/60"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
          <button
            onClick={() => {
              if (label.trim()) {
                addMeal(label.trim(), protein);
                setLabel('');
                setProtein(20);
              }
            }}
            className="btn-ghost mt-2 w-full"
          >
            <Beef className="h-4 w-4" /> Adicionar
          </button>
        </Card>

        {/* Hidratação */}
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <SectionTitle>Hidratação</SectionTitle>
            <span className="text-xs font-semibold text-navy/50">
              meta exemplo: {profile.waterGoal} copos
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => addWater(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-50 text-navy/60"
            >
              <Minus className="h-5 w-5" />
            </button>
            <div className="flex flex-1 flex-col items-center">
              <div className="flex items-center gap-1.5">
                <Droplets className="h-6 w-6 text-navy" />
                <span className="font-heading text-3xl font-bold text-navy">
                  {waterToday}
                </span>
                <span className="text-sm text-navy/50">copos</span>
              </div>
              <div className="mt-2 flex gap-1">
                {Array.from({ length: profile.waterGoal }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-6 w-3 rounded-sm ${
                      i < waterToday ? 'bg-navy' : 'bg-navy-50'
                    }`}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={() => addWater(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </Card>

        {/* Refeições de hoje */}
        {mealsToday.length > 0 && (
          <div>
            <SectionTitle>Refeições de hoje</SectionTitle>
            <div className="space-y-2">
              {mealsToday.map((m) => (
                <Card key={m.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-semibold text-navy">{m.label}</p>
                    <p className="text-xs text-navy/50">{shortDate(m.date)}</p>
                  </div>
                  <span className="pill bg-gold-50 text-gold-600">{m.protein}g proteína</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Insights de nutrição — exemplos ilustrativos */}
        <div>
          <SectionTitle>Referências de nutrição (exemplos)</SectionTitle>
          <div className="space-y-2">
            {NUTRITION_INSIGHTS.map((n) => (
              <Card key={n.title} className="py-3">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-navy">{n.title}</p>
                  <span className="font-heading font-bold text-navy">{n.value}</span>
                </div>
                <p className="mt-1 text-xs text-navy/55">{n.note}</p>
              </Card>
            ))}
          </div>
        </div>

        <ClinicalDisclaimer className="px-1" />
      </div>
    </div>
  );
}
