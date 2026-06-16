// Utilitários de data — sem dependências externas.

export const isoDate = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const todayIso = (): string => isoDate(new Date());

export const WEEKDAYS = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
];

export const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// Próxima ocorrência do dia/hora da dose semanal, a partir de agora.
export function nextDoseDate(weekday: number, time: string): Date {
  const [h, m] = time.split(':').map(Number);
  const now = new Date();
  const result = new Date(now);
  result.setHours(h, m, 0, 0);
  let diff = (weekday - now.getDay() + 7) % 7;
  if (diff === 0 && result.getTime() <= now.getTime()) {
    diff = 7;
  }
  result.setDate(now.getDate() + diff);
  return result;
}

export function formatRelative(target: Date): string {
  const now = new Date();
  const ms = target.getTime() - now.getTime();
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `em ${days} ${days === 1 ? 'dia' : 'dias'} e ${hours}h`;
  if (hours > 0) return `em ${hours}h`;
  const mins = Math.max(0, Math.floor(ms / (1000 * 60)));
  return `em ${mins} min`;
}

export const shortDate = (iso: string): string => {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
};
