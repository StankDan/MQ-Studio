import '../styles/components/Logo.css';

interface LogoMarkProps {
  className?: string;
  title?: string;
}

/** Vector version of the MQ Studio mark - crisp on every screen and browser. */
export function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 220"
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="6" y="6" width="20" height="188" />
      <rect x="6" y="5" width="152" height="2.5" />
      <polygon points="26,7 48,7 104,160 94,178" />
      <rect x="6" y="192.5" width="168" height="2.5" />
      <rect x="153.5" y="150" width="2.5" height="64" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  stacked?: boolean;
}

/** Full logo: the mark plus the "MQ Studio" wordmark (side by side, or stacked). */
export default function Logo({ className = '', stacked = false }: LogoProps) {
  return (
    <span className={`logo ${stacked ? 'logo--stacked' : ''} ${className}`}>
      <LogoMark className="logo__mark" />
      <span className="logo__word">MQ Studio</span>
    </span>
  );
}
