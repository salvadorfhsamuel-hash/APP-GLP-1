import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Syringe,
  Bell,
  CheckCircle2,
  Flame,
  Clock,
} from 'lucide-react';
import { useStore } from '../store/AppStore';
import { Card, ClinicalDisclaimer, SectionTitle } from '../components/ui';
import { WEEKDAYS, WEEKDAYS_SHORT, nextDoseDate, formatRelative, todayIso } from '../lib/date';

const MEDS = ['Semaglutido', 'Tirzepatida'];

export function DosePage() {
  const navigate = useNavigate();
  const { state, setDose, logDoseToday } = useStore();
  const { dose } = state;
  const [showNotif, setShowNotif] = useState(false);

  const next = nextDoseDate(dose.weekday, dose.time);
  const takenToday = state.doseLog.some((d) => d.date === todayIso());

  const simulateNotification = () => {
    setShowNotif(true);
    window.setTimeout(() => setShowNotif(false), 3500);
  };

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2 px-4 pt-4">
        <button onClick={() => navigate(-1)} className="rounded-full p-1 text-navy/60">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <h1 className="font-heading text-xl font-bold text-navy">Lembrete de dose</h1>
      </div>

      <div className="space-y-5 px-5 pt-3">
        {/* Próxima dose */}
        <div className="card bg-navy p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
              <Syringe className="h-6 w-6 text-gold" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-white/50">
                {dose.medication} · dose semanal
              </p>
              <p className="font-heading text-lg font-bold">
                {WEEKDAYS[dose.weekday]} às {dose.time}
              </p>
              <p className="text-xs text-gold">{formatRelative(next)}</p>
            </div>
          </div>
        </div>

        {/* Registar toma */}
        {takenToday ? (
          <Card className="flex items-center gap-3 border-green-200 bg-green-50">
            <CheckCircle2 className="h-6 w-6 text-green-600" />
            <p className="text-sm font-semibold text-green-800">
              Toma registada esta semana. Bom trabalho!
            </p>
          </Card>
        ) : (
          <button onClick={logDoseToday} className="btn-gold w-full py-4">
            <CheckCircle2 className="h-5 w-5" /> Registar toma de hoje
          </button>
        )}

        {/* Streak */}
        <Card className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-50">
            <Flame className="h-6 w-6 text-gold-600" />
          </div>
          <div>
            <p className="font-heading text-xl font-bold text-navy">
              {state.doseLog.length} semanas
            </p>
            <p className="text-xs text-navy/55">Sequência de adesão (fictícia)</p>
          </div>
        </Card>

        {/* Configurar */}
        <Card>
          <SectionTitle>Configurar lembrete</SectionTitle>

          <p className="mb-2 mt-1 text-xs font-semibold text-navy/50">Medicamento</p>
          <div className="grid grid-cols-2 gap-2">
            {MEDS.map((m) => (
              <button
                key={m}
                onClick={() => setDose({ ...dose, medication: m })}
                className={`rounded-xl border py-2.5 text-sm font-semibold transition ${
                  dose.medication === m
                    ? 'border-navy bg-navy text-white'
                    : 'border-navy-50 bg-white text-navy/60'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <p className="mb-2 mt-4 text-xs font-semibold text-navy/50">Dia da semana</p>
          <div className="grid grid-cols-7 gap-1">
            {WEEKDAYS_SHORT.map((d, i) => (
              <button
                key={d}
                onClick={() => setDose({ ...dose, weekday: i })}
                className={`rounded-lg py-2 text-[11px] font-semibold transition ${
                  dose.weekday === i
                    ? 'bg-gold text-navy'
                    : 'bg-cloud text-navy/50'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <p className="mb-2 mt-4 text-xs font-semibold text-navy/50">Hora</p>
          <div className="flex items-center gap-2 rounded-xl border border-navy-50 bg-cloud px-3 py-2">
            <Clock className="h-4 w-4 text-navy/40" />
            <input
              type="time"
              value={dose.time}
              onChange={(e) => setDose({ ...dose, time: e.target.value })}
              className="bg-transparent text-sm outline-none"
            />
          </div>
        </Card>

        <button onClick={simulateNotification} className="btn-ghost w-full">
          <Bell className="h-4 w-4" /> Simular notificação
        </button>

        <ClinicalDisclaimer className="px-1" />
      </div>

      {/* Notificação simulada */}
      {showNotif && (
        <div className="absolute left-1/2 top-12 z-50 w-[88%] -translate-x-1/2 animate-[fadeIn_0.2s_ease]">
          <div className="card flex items-center gap-3 border-navy-100 p-3 shadow-phone">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy">
              <Syringe className="h-5 w-5 text-gold" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-navy">Hora da tua dose 💉</p>
              <p className="text-xs text-navy/60">
                {dose.medication} · {WEEKDAYS[dose.weekday]} às {dose.time}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
