import { useState } from 'react';
import { ArrowRight, FlaskConical, ShieldCheck } from 'lucide-react';
import { useStore } from '../store/AppStore';
import { PHASE_FOR_MONTHS } from '../data/products';
import { PHASE_LABELS } from '../data/content';
import { Logo } from '../components/Logo';
import type { TreatmentPhase } from '../data/types';

// Ecrã de "login" PURAMENTE VISUAL + recolha de perfil fictício. Sem autenticação real.
export function Onboarding() {
  const { state, completeOnboarding } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(state.profile.name);
  const [months, setMonths] = useState(state.profile.monthsOnTreatment);
  const [sex, setSex] = useState(state.profile.sex);
  const [menopause, setMenopause] = useState(state.profile.menopause);

  const phase: TreatmentPhase = months >= 4 ? 'manutencao' : PHASE_FOR_MONTHS(months);

  const finish = () => {
    completeOnboarding({
      name: name.trim() || 'Convidado',
      monthsOnTreatment: months,
      phase,
      sex,
      menopause: sex === 'feminino' ? menopause : false,
    });
  };

  return (
    <div className="flex h-full flex-col bg-navy text-white">
      <div className="flex items-center justify-between bg-navy-900 px-4 py-2.5">
        <Logo size={30} variant="lockup" tone="white" />
        <span className="pill bg-white/10 text-white">
          <FlaskConical className="h-3 w-3 text-gold" />
          DEMO
        </span>
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-6 pb-8 pt-8">
        {step === 0 ? (
          <div className="flex flex-1 flex-col">
            <div className="flex flex-1 flex-col justify-center">
              <div className="mb-6 inline-flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-2 backdrop-blur w-fit">
                <Logo size={36} variant="mark" tone="white" />
                <div className="leading-tight">
                  <p className="text-[10px] uppercase tracking-tecnimede text-white/60">
                    Tecnimede
                  </p>
                  <p className="font-extrabold text-white">GLP-1 Apoio</p>
                </div>
              </div>
              <h1 className="font-heading text-3xl font-bold leading-tight">
                O teu apoio na terapêutica GLP-1
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Acompanha sintomas, nutrição, hidratação e a tua adesão — tudo num só
                lugar. Este é um protótipo de demonstração.
              </p>

              <div className="mt-8 space-y-3">
                <label className="block text-xs font-semibold uppercase tracking-wide text-white/60">
                  Como te chamas?
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="O teu nome (fictício)"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-gold"
                />
              </div>
            </div>

            <button onClick={() => setStep(1)} className="btn-gold mt-6 w-full">
              Continuar <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-white/45">
              <ShieldCheck className="h-3 w-3" />
              Login apenas visual. Não recolhe dados reais.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col">
            <h1 className="font-heading text-2xl font-bold">Conta-nos a tua fase</h1>
            <p className="mt-1 text-sm text-white/60">
              Ajuda-nos a personalizar a demonstração. (Dados fictícios.)
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-white/60">
                  Há quanto tempo em terapêutica?
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={12}
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="flex-1 accent-gold"
                  />
                  <span className="w-20 text-right text-sm font-semibold">
                    {months} {months === 1 ? 'mês' : 'meses'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gold">Fase: {PHASE_LABELS[phase]}</p>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-white/60">
                  Sexo
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['feminino', 'masculino', 'outro'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSex(s)}
                      className={`rounded-xl border px-2 py-2.5 text-sm font-semibold capitalize transition ${
                        sex === s
                          ? 'border-gold bg-gold text-navy'
                          : 'border-white/20 bg-white/10 text-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {sex === 'feminino' && (
                <label className="flex items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3">
                  <span className="text-sm">Já passei pela menopausa</span>
                  <input
                    type="checkbox"
                    checked={menopause}
                    onChange={(e) => setMenopause(e.target.checked)}
                    className="h-5 w-5 accent-gold"
                  />
                </label>
              )}
            </div>

            <div className="mt-auto pt-8">
              <button onClick={finish} className="btn-gold w-full">
                Entrar na demo <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setStep(0)}
                className="mt-2 w-full py-2 text-sm text-white/60"
              >
                Voltar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
