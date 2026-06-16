import { useNavigate, useParams } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ChevronLeft, Bell } from 'lucide-react';
import { Card, ClinicalDisclaimer } from '../components/ui';
import { ECOSYSTEM_SERVICES } from '../data/content';

// Ecrã placeholder de cada serviço do ecossistema — navegável, "em breve".
export function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = ECOSYSTEM_SERVICES.find((s) => s.id === id);

  if (!service) {
    return (
      <div className="p-6">
        <button onClick={() => navigate(-1)} className="btn-ghost">
          <ChevronLeft className="h-4 w-4" /> Voltar
        </button>
        <p className="mt-4 text-sm text-navy/60">Serviço não encontrado.</p>
      </div>
    );
  }

  const Icon = (Icons[service.icon as keyof typeof Icons] ??
    Icons.Sparkles) as Icons.LucideIcon;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-4 pt-4">
        <button onClick={() => navigate(-1)} className="rounded-full p-1 text-navy/60">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <h1 className="font-heading text-lg font-bold text-navy">{service.name}</h1>
      </div>

      <div className="flex flex-1 flex-col items-center px-6 pt-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-navy text-gold">
          <Icon className="h-9 w-9" />
        </div>
        <span className="pill mt-4 bg-gold-50 text-gold-600">em breve</span>
        <h2 className="mt-3 font-heading text-2xl font-bold text-navy">
          {service.tagline}
        </h2>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-navy/60">
          {service.description}
        </p>

        <Card className="mt-8 w-full text-left">
          <p className="text-sm font-semibold text-navy">
            Parte do ecossistema de apoio GLP-1
          </p>
          <p className="mt-1 text-xs text-navy/55">
            Este serviço integra a visão completa do ecossistema. Neste protótipo é
            apresentado como placeholder navegável.
          </p>
        </Card>

        <button className="btn-ghost mt-4 w-full" disabled>
          <Bell className="h-4 w-4" /> Notificar-me quando estiver disponível
        </button>
      </div>

      <div className="px-6 pb-6 pt-4">
        <ClinicalDisclaimer />
      </div>
    </div>
  );
}
