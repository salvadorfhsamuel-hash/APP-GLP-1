import { Link } from 'react-router-dom';
import {
  Activity,
  Salad,
  Droplets,
  CalendarClock,
  ChevronRight,
  Syringe,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../store/AppStore';
import { Card, ClinicalDisclaimer, SectionTitle } from '../components/ui';
import { ProductCard } from '../components/ProductCard';
import { getRecommendations } from '../data/products';
import { PHASE_LABELS } from '../data/content';
import { nextDoseDate, formatRelative, WEEKDAYS, todayIso } from '../lib/date';

export function Dashboard() {
  const { state, waterToday, proteinToday, symptomsToday } = useStore();
  const { profile, dose } = state;

  const next = nextDoseDate(dose.weekday, dose.time);
  const takenToday = state.doseLog.some((d) => d.date === todayIso());
  const recs = getRecommendations(profile, state.symptoms.slice(0, 12)).slice(0, 2);

  const streak = state.doseLog.length;

  return (
    <div className="space-y-5 px-5 pt-4">
      {/* Saudação */}
      <div>
        <p className="text-sm text-navy/50">Olá, {profile.name} 👋</p>
        <h1 className="font-heading text-2xl font-bold text-navy">
          Como te sentes hoje?
        </h1>
        <span className="pill mt-1 bg-lavender-100 text-navy">
          Fase: {PHASE_LABELS[profile.phase]}
        </span>
      </div>

      {/* Próxima dose */}
      <Link to="/dose">
        <div className="card flex items-center gap-3 bg-navy p-4 text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <Syringe className="h-5 w-5 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-wide text-white/50">
              Próxima dose
            </p>
            <p className="font-heading text-lg font-bold">
              {dose.medication} · {WEEKDAYS[dose.weekday]}
            </p>
            <p className="text-xs text-gold">
              {takenToday ? 'Toma registada esta semana ✓' : formatRelative(next)}
            </p>
          </div>
          <ChevronRight className="h-5 w-5 text-white/40" />
        </div>
      </Link>

      {/* Resumo do dia */}
      <div>
        <SectionTitle>Resumo de hoje</SectionTitle>
        <div className="grid grid-cols-3 gap-3">
          <SummaryStat
            icon={<Activity className="h-4 w-4" />}
            value={`${symptomsToday.length}`}
            label="Sintomas"
          />
          <SummaryStat
            icon={<Droplets className="h-4 w-4" />}
            value={`${waterToday}/${profile.waterGoal}`}
            label="Hidratação"
          />
          <SummaryStat
            icon={<CheckCircle2 className="h-4 w-4" />}
            value={`${streak}`}
            label="Adesão (sem.)"
          />
        </div>
      </div>

      {/* Atalhos para módulos */}
      <div>
        <SectionTitle>Registar agora</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <ShortcutCard
            to="/sintomas"
            icon={<Activity className="h-5 w-5" />}
            title="Sintomas"
            sub="Náusea, fadiga…"
          />
          <ShortcutCard
            to="/nutricao"
            icon={<Salad className="h-5 w-5" />}
            title="Refeição"
            sub={`${proteinToday}g proteína hoje`}
          />
          <ShortcutCard
            to="/nutricao"
            icon={<Droplets className="h-5 w-5" />}
            title="Água"
            sub={`${waterToday} copos hoje`}
          />
          <ShortcutCard
            to="/dose"
            icon={<CalendarClock className="h-5 w-5" />}
            title="Dose"
            sub="Lembrete semanal"
          />
        </div>
      </div>

      {/* Para a tua fase — cross-sell contextual */}
      {recs.length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-gold-600" />
            <SectionTitle>Para a tua fase</SectionTitle>
          </div>
          <div className="space-y-3">
            {recs.map((r) => (
              <ProductCard key={r.product.id} rec={r} />
            ))}
            <Link
              to="/produtos"
              className="flex items-center justify-center gap-1 text-sm font-semibold text-navy/60"
            >
              Ver todas as sugestões <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      <ClinicalDisclaimer className="px-1 pb-2" />
    </div>
  );
}

function SummaryStat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <Card className="flex flex-col items-center gap-1 px-2 py-3 text-center">
      <div className="text-navy/40">{icon}</div>
      <div className="font-heading text-xl font-bold text-navy">{value}</div>
      <div className="text-[10px] font-medium text-navy/50">{label}</div>
    </Card>
  );
}

function ShortcutCard({
  to,
  icon,
  title,
  sub,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <Link to={to}>
      <Card className="flex items-center gap-3 p-3.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-navy">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-navy">{title}</p>
          <p className="truncate text-xs text-navy/50">{sub}</p>
        </div>
      </Card>
    </Link>
  );
}
