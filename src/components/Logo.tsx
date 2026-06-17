// Componente Tecnimede — marca (octógono+T) + opcional wordmark.
// O SVG real vive em /public/tecnimede-logo.svg (substituível pelo oficial).

interface LogoProps {
  size?: number;
  variant?: 'mark' | 'lockup'; // só marca | marca + wordmark Tecnimede
  tone?: 'navy' | 'white';
  tagline?: boolean; // mostrar "Consumer Healthcare" no lockup
  className?: string;
}

export function Logo({
  size = 32,
  variant = 'mark',
  tone = 'navy',
  tagline = false,
  className = '',
}: LogoProps) {
  // Em fundo escuro, invertemos o SVG via filtro para aparecer a branco
  // sem precisar de uma segunda versão do ficheiro.
  const markFilter =
    tone === 'white' ? 'brightness(0) invert(1)' : undefined;
  const textColor = tone === 'white' ? 'text-white' : 'text-navy';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="./tecnimede-logo.svg"
        alt="Tecnimede"
        width={size}
        height={size}
        style={{ filter: markFilter }}
        className="shrink-0"
      />
      {variant === 'lockup' && (
        <div className={`flex flex-col leading-tight ${textColor}`}>
          <span
            className="font-extrabold tracking-tecnimede"
            style={{ fontSize: size * 0.55 }}
          >
            TECNIMEDE
          </span>
          {tagline && (
            <span
              className="font-medium opacity-80"
              style={{ fontSize: size * 0.3 }}
            >
              Consumer Healthcare
            </span>
          )}
        </div>
      )}
    </div>
  );
}
