import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useStore } from '../store/AppStore';
import { PageHeader, Card, SectionTitle } from '../components/ui';
import { ECOSYSTEM_SERVICES, PHASE_LABELS } from '../data/content';

export function More() {
  const { state, resetDemo } = useStore();
  const { profile } = state;

  return (
    <div className="pb-4">
      <PageHeader title="Mais" subtitle="O ecossistema de apoio GLP-1" />

      <div className="space-y-5 px-5">
        {/* Perfil (fictício) */}
        <Card className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-lg font-bold text-gold">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="font-heading text-lg font-bold text-navy">{profile.name}</p>
            <p className="text-xs text-navy/55">
              {state.dose.medication} · Fase {PHASE_LABELS[profile.phase]}
            </p>
          </div>
          <span className="pill bg-gold-50 text-gold-600">Perfil fictício</span>
        </Card>

        {/* Serviços do ecossistema — placeholders navegáveis */}
        <div>
          <SectionTitle>Serviços do ecossistema</SectionTitle>
          <div className="space-y-2.5">
            {ECOSYSTEM_SERVICES.map((s) => {
              const Icon = (Icons[s.icon as keyof typeof Icons] ??
                Icons.Sparkles) as Icons.LucideIcon;
              return (
                <Link key={s.id} to={`/servico/${s.id}`}>
                  <Card className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-navy">{s.name}</p>
                      <p className="truncate text-xs text-navy/55">{s.tagline}</p>
                    </div>
                    <span className="pill bg-gold-50 text-gold-600">em breve</span>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Sugestões de produtos */}
        <Link to="/produtos">
          <Card className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-navy">
              <Icons.Sparkles className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-navy">Para a tua fase</p>
              <p className="text-xs text-navy/55">Sugestões de complementos</p>
            </div>
            <Icons.ChevronRight className="h-5 w-5 text-navy/30" />
          </Card>
        </Link>

        {/* Sobre / repor demo */}
        <div>
          <SectionTitle>Demonstração</SectionTitle>
          <Card>
            <p className="text-sm text-navy/65">
              Este é um protótipo navegável. Não recolhe dados pessoais reais e todo o
              conteúdo é ilustrativo.
            </p>
            <button onClick={resetDemo} className="btn-ghost mt-3 w-full">
              <Icons.RotateCcw className="h-4 w-4" /> Repor dados da demo
            </button>
          </Card>
        </div>

        <div className="rounded-2xl border border-navy-50 bg-cloud p-4">
          <p className="text-[11px] leading-relaxed text-navy/50">
            <strong>Fora de âmbito desta demo:</strong> qualificação como dispositivo
            médico (MDR, Reg. UE 2017/745), base legal e consentimento para dados de saúde
            (RGPD Art. 9), e validação clínica do conteúdo por responsável clínico.
          </p>
        </div>
      </div>
    </div>
  );
}
