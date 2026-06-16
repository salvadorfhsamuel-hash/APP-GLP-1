import { useMemo, useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Scale, Plus } from 'lucide-react';
import { useStore } from '../store/AppStore';
import { PageHeader, Card, ClinicalDisclaimer, SectionTitle } from '../components/ui';
import { shortDate } from '../lib/date';

export function Progress() {
  const { state, addWeight } = useStore();
  const [newWeight, setNewWeight] = useState('');

  // Tendência de peso.
  const weightData = useMemo(
    () =>
      [...state.weight]
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14)
        .map((w) => ({ date: shortDate(w.date), kg: w.kg })),
    [state.weight],
  );

  // Severidade média de sintomas por dia.
  const symptomTrend = useMemo(() => {
    const byDate = new Map<string, number[]>();
    state.symptoms.forEach((s) => {
      const arr = byDate.get(s.date) ?? [];
      arr.push(s.severity);
      byDate.set(s.date, arr);
    });
    return Array.from(byDate.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-14)
      .map(([date, arr]) => ({
        date: shortDate(date),
        media: Math.round((arr.reduce((x, y) => x + y, 0) / arr.length) * 10) / 10,
      }));
  }, [state.symptoms]);

  // Hidratação ao longo do tempo.
  const waterData = useMemo(
    () =>
      [...state.water]
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(-14)
        .map((w) => ({ date: shortDate(w.date), copos: w.cups })),
    [state.water],
  );

  const firstWeight = weightData[0]?.kg ?? 0;
  const lastWeight = weightData[weightData.length - 1]?.kg ?? 0;
  const weightDelta = Math.round((lastWeight - firstWeight) * 10) / 10;

  const handleAddWeight = () => {
    const kg = parseFloat(newWeight.replace(',', '.'));
    if (!isNaN(kg) && kg > 0) {
      addWeight(kg);
      setNewWeight('');
    }
  };

  return (
    <div className="pb-4">
      <PageHeader title="Progresso" subtitle="A tua evolução ao longo do tempo" />

      <div className="space-y-5 px-5">
        {/* Peso */}
        <Card>
          <div className="mb-2 flex items-center justify-between">
            <SectionTitle>Peso (opcional)</SectionTitle>
            <span
              className={`pill ${
                weightDelta <= 0 ? 'bg-gold-50 text-gold-600' : 'bg-navy-50 text-navy/60'
              }`}
            >
              {weightDelta > 0 ? '+' : ''}
              {weightDelta} kg
            </span>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={weightData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFBD03" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#FFBD03" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#141B4D80' }} />
              <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fontSize: 10, fill: '#141B4D80' }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 12, border: 'none' }} />
              <Area
                type="monotone"
                dataKey="kg"
                stroke="#141B4D"
                strokeWidth={2.5}
                fill="url(#wg)"
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-navy-50 bg-cloud px-3 py-2">
              <Scale className="h-4 w-4 text-navy/40" />
              <input
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                inputMode="decimal"
                placeholder="Registar peso de hoje (kg)"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
            <button onClick={handleAddWeight} className="btn-primary px-3 py-2">
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </Card>

        {/* Sintomas */}
        <Card>
          <SectionTitle>Sintomas (severidade média/dia)</SectionTitle>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={symptomTrend} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#141B4D80' }} />
              <YAxis domain={[0, 3]} ticks={[0, 1, 2, 3]} tick={{ fontSize: 10, fill: '#141B4D80' }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 12, border: 'none' }} />
              <Line
                type="monotone"
                dataKey="media"
                stroke="#FFBD03"
                strokeWidth={3}
                dot={{ r: 2, fill: '#141B4D' }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-navy/55">
            Tendência geral a melhorar ao longo das semanas (dados fictícios).
          </p>
        </Card>

        {/* Hidratação */}
        <Card>
          <SectionTitle>Hidratação (copos/dia)</SectionTitle>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={waterData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#141B4D80' }} />
              <YAxis tick={{ fontSize: 10, fill: '#141B4D80' }} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 12, border: 'none' }} />
              <Bar dataKey="copos" fill="#141B4D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Adesão */}
        <Card>
          <SectionTitle>Adesão à terapêutica</SectionTitle>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-50">
              <span className="font-heading text-2xl font-bold text-navy">
                {state.doseLog.length}
              </span>
            </div>
            <div>
              <p className="font-semibold text-navy">
                {state.doseLog.length} tomas registadas
              </p>
              <p className="text-xs text-navy/55">
                Sequência de adesão semanal (dados fictícios).
              </p>
            </div>
          </div>
        </Card>

        <ClinicalDisclaimer className="px-1" />
      </div>
    </div>
  );
}
