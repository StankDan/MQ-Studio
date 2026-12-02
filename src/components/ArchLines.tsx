interface ArchLinesProps {
  variant?: 'plan' | 'section' | 'grid';
  light?: boolean;
  opacity?: number;
}

/**
 * Decorative architectural construction lines - thin drafting strokes and the
 * "+" mark from the logo. Purely visual, hidden from assistive technology.
 */
export default function ArchLines({ variant = 'plan', light = false, opacity = 0.09 }: ArchLinesProps) {
  return (
    <div className={`arch-lines ${light ? 'arch-lines--light' : ''}`} aria-hidden="true" style={{ opacity }}>
      {/* "plan" - floor-plan style lines, used in hero/page headers */}
      {variant === 'plan' && (
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1">
          <path className="draw" d="M880 -10V810M1180 -10V810M-10 620H1450M-10 140H1450" />
          <path className="draw" d="M880 140L1180 620M1180 140L880 620" strokeDasharray="4 8" />
          <rect className="draw" x="960" y="260" width="140" height="240" />
          <path className="draw" d="M1260 560h60M1290 530v60M820 80h40M840 60v40" />
          <circle className="draw" cx="880" cy="620" r="70" />
          <path d="M60 700h220M60 694v12M280 694v12" />
        </svg>
      )}
      {/* "section" - interior perspective, used in CTA sections */}
      {variant === 'section' && (
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1">
          {/* one-point perspective of an interior */}
          <path className="draw" d="M700 0L940 290M1440 0L1140 290M700 800L940 430M1440 800L1140 430M700 0V800" />
          <rect className="draw" x="940" y="290" width="200" height="140" />
          <path className="draw" d="M848 800L980 430M996 800L1020 430M1144 800L1060 430M1292 800L1100 430M803.8 640H1310.3M868.6 540H1229.2M907.6 480H1180.5" strokeWidth="0.8" />
          <path d="M848 0L980 290M996 0L1020 290M1144 0L1060 290M1292 0L1100 290" strokeWidth="0.6" strokeDasharray="3 9" />
          <path className="draw" d="M1015 430V345H1065V430" />
          <path className="draw" d="M1290 160L1350 110V560L1290 520Z" strokeWidth="0.8" />
          <path d="M0 360H1440" strokeDasharray="2 10" />
          <circle cx="1040" cy="360" r="5" />
          <path d="M80 720h260M80 712v16M340 712v16M210 714v12" />
          <path className="draw" d="M590 80h40M610 60v40" strokeWidth="1.5" />
        </svg>
      )}
      {/* "grid" - drafting grid, used in the footer */}
      {variant === 'grid' && (
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 120} 0V800`} />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 133}H1440`} />
          ))}
          <path className="draw" d="M240 133L720 666M720 133L1200 666" />
          <path d="M1190 666h20M1200 656v20M230 133h20M240 123v20" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}
