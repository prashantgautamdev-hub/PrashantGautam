interface PGLogoProps {
  size?: 'sm' | 'md';
  showWordmark?: boolean;
  subtitle?: string;
}

export function PGLogo({
  size = 'md',
  showWordmark = true,
  subtitle,
}: PGLogoProps) {
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dim} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="10"
          fill="#141414"
          stroke="#2A2A2A"
          strokeWidth="1.5"
        />
        {/* Crisp geometric P (White) */}
        <path
          d="M11.5 34V14H19.4C22.4 14 24.3 15.8 24.3 18.8C24.3 21.8 22.4 23.6 19.4 23.6H15.5V34H11.5ZM15.5 20.1H18.8C19.9 20.1 20.6 19.6 20.6 18.8C20.6 18 19.9 17.5 18.8 17.5H15.5V20.1Z"
          fill="#FFFFFF"
        />
        {/* Crisp geometric G (Neon Red) */}
        <path
          d="M36.5 24.2H29.4V27.6H32.6C32.2 29.5 30.8 30.7 28.8 30.7C26.4 30.7 24.9 28.9 24.9 24C24.9 19.2 26.5 17.3 29.1 17.3C30.8 17.3 32.1 18.2 32.7 19.6L36.3 18.1C35.1 15.2 32.5 13.7 29.1 13.7C25.9 13.7 23.5 15 22.1 17.3C23.5 18.4 24.3 20.1 24.3 22.3C24.3 24.4 23.5 26 22.2 27.1C23.4 31.6 26 34.3 29.2 34.3C33.8 34.3 36.5 31.1 36.5 25.8V24.2Z"
          fill="#E50914"
        />
        {/* Minimalist red base accent */}
        <rect x="11.5" y="36.5" width="7" height="2" rx="1" fill="#FF1E2D" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[17px] font-bold tracking-tight text-white">
            Prashant Gautam
          </span>
          {subtitle && (
            <span className="font-body text-[11px] font-medium text-text-muted tracking-wide">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
