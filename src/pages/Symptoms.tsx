import { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { X, Lightbulb, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store/AppStore';
import {
  PageHeader,
  Card,
  ClinicalDisclaimer,
  SectionTitle,
  EmptyState,
} from '../components/ui';
import { ProductCard } from '../components/ProductCard';
import { SYMPTOMS, SYMPTOM_LIST, SEVERITY_LABELS } from '../data/content';
import { productForSymptom } from '../data/products';
import type { Severity, SymptomType } from '../data/types';
import { shortDate } from '../lib/date';

export function Symptoms() {
  const { state, addSymptom } = useStore();
  const [selected, setSelected] = useState<SymptomType>('nausea');
  const [severity, setSeverity] = useState<Severity>(1);
  const [note, setNote] = useState('');
  const [chartType, setChartType] = useState<SymptomType>('nausea');
  const [justLogged, setJustLogged] = useState<SymptomType | null>(null);

  const chartData = useMemo(() => {
    const byDate = new Map<string, number>();
    state.symptoms
      .filter((s) => s.type === chartType)
      .forEach((s) => byDate.set(s.date, s.severity));
    return Array.from(byDate.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-14)
      .map(([date, severity]) => ({ date: shortDate(date), severity }));
  }, [state.symptoms, chartType]);

  const handleSave = () => {
    addSymptom(selected, severity, note.trim() || undefined);
    setJustLogged(selected);
    setNote('');
    setSeverity(1);
  };

  const recentList = state.symptoms.slice(0, 8);

  return (
    <div className="pb-4">
      <PageHeader title="Sintomas" subtitle="Regista como te sentes ao longo do dia" />

      <div className="space-y-5 px-5">
        {/* Registo */}
        <Card>
          <SectionTitle>Que sintoma queres registar?</SectionTitle>
          <div className="grid grid-cols-5 gap-2">
            {SYMPTOM_LIST.map((t) => {
              const meta = SYMPTOMS[t];
              const active = selected === t;
              return (
                <button
                  key={t}
                  onClick={() => setSelected(t)}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-2 transition ${
                    active ? 'border-navy bg-navy-50' : 'border-navy-50 bg-white'
                  }`}
                >
                  <span className="text-lg">{meta.emoji}</span>
                  <span className="text-center text-[9px] font-semibold leading-tight text-navy/70">
                    {meta.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="section-title mb-2 mt-4">Severidade</p>
          <div className="grid grid-cols-4 gap-2">
            {SEVERITY_LABELS.map((label, i) => {
              const active = severity === i;
              return (
                <button
                  key={label}
                  onClick={() => setSeverity(i as Severity)}
                  className={`rounded-xl border py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-gold bg-gold text-navy'
                      : 'border-navy-50 bg-white text-navy/60'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Nota livre (opcional)…"
            rows={2}
            className="mt-3 w-full resize-none rounded-xl border border-navy-50 bg-cloud px-3 py-2 text-sm outline-none focus:border-navy"
          />

          <button onClick={handleSave} className="btn-primary mt-3 w-full">
            Registar sintoma
          </button>
        </Card>

        {/* Tendência */}
        <div>
          <SectionTitle>Tendência (últimos dias)</SectionTitle>
          <Card>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {SYMPTOM_LIST.map((t) => (
                <button
                  key={t}
                  onClick={() => setChartType(t)}
                  className={`pill border ${
                    chartType === t
                      ? 'border-navy bg-navy text-white'
                      : 'border-navy-50 bg-white text-navy/60'
                  }`}
                >
                  {SYMPTOMS[t].label}
                </button>
              ))}
            </div>
            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#141B4D80' }} />
                  <YAxis
                    domain={[0, 3]}
                    ticks={[0, 1, 2, 3]}
                    tick={{ fontSize: 10, fill: '#141B4D80' }}
                  />
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 12, border: 'none' }}
                    formatter={(v: number) => [SEVERITY_LABELS[v], 'Severidade']}
                  />
                  <Line
                    type="monotone"
                    dataKey="severity"
                    stroke="#FFBD03"
                    strokeWidth={3}
                    dot={{ r: 3, fill: '#141B4D' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState
                icon={<Lightbulb className="h-6 w-6" />}
                text="Ainda sem dados suficientes para este sintoma."
              />
            )}
          </Card>
        </div>

        {/* Histórico recente */}
        <div>
          <SectionTitle>Registos recentes</SectionTitle>
          <div className="space-y-2">
            {recentList.map((s) => (
              <Card key={s.id} className="flex items-center gap-3 py-3">
                <span className="text-xl">{SYMPTOMS[s.type].emoji}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-navy">
                    {SYMPTOMS[s.type].label}
                  </p>
                  <p className="text-xs text-navy/50">{shortDate(s.date)}</p>
                </div>
                <span
                  className={`pill ${
                    s.severity >= 2
                      ? 'bg-gold-50 text-gold-600'
                      : 'bg-navy-50 text-navy/60'
                  }`}
                >
                  {SEVERITY_LABELS[s.severity]}
                </span>
              </Card>
            ))}
          </div>
        </div>

        <ClinicalDisclaimer className="px-1" />
      </div>

      {/* Painel de dicas + cross-sell após registar */}
      {justLogged && (
        <TipsPanel type={justLogged} onClose={() => setJustLogged(null)} />
      )}
    </div>
  );
}

function TipsPanel({ type, onClose }: { type: SymptomType; onClose: () => void }) {
  const { state } = useStore();
  const meta = SYMPTOMS[type];
  const rec = productForSymptom(type, state.profile);

  return (
    <div className="absolute inset-0 z-40 flex items-end bg-navy/40" onClick={onClose}>
      <div
        className="max-h-[85%] w-full overflow-y-auto rounded-t-3xl bg-white p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <h2 className="font-heading text-lg font-bold text-navy">
              Sintoma registado
            </h2>
          </div>
          <button onClick={onClose} className="rounded-full p-1 text-navy/40">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-2xl bg-gold-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-gold-600" />
            <h3 className="font-semibold text-navy">
              Dicas de gestão · {meta.label}
            </h3>
          </div>
          <ul className="space-y-1.5">
            {meta.tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-navy/75">
                <span className="text-gold-600">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {rec && (
          <div className="mt-4">
            <SectionTitle>Pode complementar</SectionTitle>
            <ProductCard rec={rec} />
          </div>
        )}

        <ClinicalDisclaimer className="mt-4" />
        <button onClick={onClose} className="btn-primary mt-4 w-full">
          Entendido
        </button>
      </div>
    </div>
  );
}
