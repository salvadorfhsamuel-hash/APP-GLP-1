// Componente Tecnimede — consome o SVG OFICIAL em /public.
// Quatro ficheiros disponíveis: marca/lockup × navy/branco.

interface LogoProps {
  /** Altura em px (a largura ajusta automaticamente). */
  size?: number;
  /** "mark" = só octógono+T (quadrada); "lockup" = marca + TECNIMEDE + Consumer Healthcare (horizontal). */
  variant?: 'mark' | 'lockup';
  /** Cor sólida da marca. */
  tone?: 'navy' | 'white';
  className?: string;
}

const SOURCES: Record<`${'mark' | 'lockup'}-${'navy' | 'white'}`, string> = {
  'mark-navy': './tecnimede-logo.svg',
  'mark-white': './tecnimede-logo-white.svg',
  'lockup-navy': './tecnimede-lockup.svg',
  'lockup-white': './tecnimede-lockup-white.svg',
};

export function Logo({
  size = 32,
  variant = 'mark',
  tone = 'navy',
  className = '',
}: LogoProps) {
  const src = SOURCES[`${variant}-${tone}`];
  return (
    <img
      src={src}
      alt="Tecnimede"
      style={{ height: size, width: 'auto' }}
      className={`block shrink-0 ${className}`}
    />
  );
}
