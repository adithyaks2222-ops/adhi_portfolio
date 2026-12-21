interface ProjectVisualProps {
  variant:
    | 'hero'
    | 'desk'
    | 'jarvx'
    | 'capx'
    | 'starkforge'
    | 'phisheye'
    | 'geotagger'
    | 'codeburner'
    | 'glitched';
  label?: string;
}

export function ProjectVisual({ variant, label }: ProjectVisualProps) {
  if (variant === 'hero') {
    return (
      <svg
        viewBox="0 0 684 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        role="img"
        aria-label="Technical portrait placeholder for Adithya K. S."
      >
        <rect width="684" height="760" fill="#0d0f12" />
        <defs>
          <pattern id="heroGrid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M 38 0 L 0 0 0 38" fill="none" stroke="#f1f2ec" strokeOpacity="0.06" />
          </pattern>
          <radialGradient id="heroGlow" cx="50%" cy="42%" r="50%">
            <stop offset="0%" stopColor="#c6ff3d" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0d0f12" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="684" height="760" fill="url(#heroGrid)" />
        <rect width="684" height="760" fill="url(#heroGlow)" />
        <circle cx="342" cy="310" r="180" stroke="#c6ff3d" strokeOpacity="0.24" strokeDasharray="6 6" />
        <circle cx="342" cy="310" r="126" stroke="#f1f2ec" strokeOpacity="0.16" />
        <circle cx="342" cy="245" r="56" fill="#14161a" stroke="#f1f2ec" strokeOpacity="0.26" />
        <path
          d="M230 432C230 370 280 326 342 326C404 326 454 370 454 432"
          fill="#14161a"
          stroke="#f1f2ec"
          strokeOpacity="0.26"
        />
        <rect x="266" y="476" width="152" height="28" rx="6" fill="#060708" stroke="#c6ff3d" strokeOpacity="0.45" />
        <text x="342" y="494" textAnchor="middle" fill="#c6ff3d" fontFamily="JetBrains Mono, monospace" fontSize="12">
          ADITHYA K. S.
        </text>
      </svg>
    );
  }

  if (variant === 'desk') {
    return (
      <svg
        viewBox="0 0 317 396"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
        role="img"
        aria-label="Workspace schematic"
      >
        <rect width="317" height="396" fill="#14161a" />
        <rect x="24" y="28" width="269" height="190" rx="10" fill="#060708" stroke="#f1f2ec" strokeOpacity="0.14" />
        <circle cx="42" cy="46" r="4" fill="#c6ff3d" />
        <circle cx="56" cy="46" r="4" fill="#9197a0" fillOpacity="0.4" />
        <circle cx="70" cy="46" r="4" fill="#9197a0" fillOpacity="0.4" />
        <rect x="40" y="72" width="140" height="8" rx="4" fill="#c6ff3d" fillOpacity="0.8" />
        <rect x="40" y="92" width="210" height="6" rx="3" fill="#f1f2ec" fillOpacity="0.22" />
        <rect x="40" y="108" width="180" height="6" rx="3" fill="#f1f2ec" fillOpacity="0.16" />
        <rect x="40" y="124" width="120" height="6" rx="3" fill="#8b7bff" fillOpacity="0.7" />
        <rect x="40" y="154" width="236" height="44" rx="6" fill="#14161a" stroke="#f1f2ec" strokeOpacity="0.1" />
        <text x="54" y="180" fill="#9197a0" fontFamily="JetBrains Mono, monospace" fontSize="11">
          DiST · Angamaly · IMCA
        </text>
        <rect x="24" y="242" width="269" height="118" rx="10" fill="#0b0c0e" stroke="#f1f2ec" strokeOpacity="0.14" />
        <text x="42" y="276" fill="#c6ff3d" fontFamily="JetBrains Mono, monospace" fontSize="12">
          $ uname -a
        </text>
        <text x="42" y="300" fill="#f1f2ec" fontFamily="JetBrains Mono, monospace" fontSize="11">
          Linux · Kali · VMware · VS Code
        </text>
        <text x="42" y="324" fill="#9197a0" fontFamily="JetBrains Mono, monospace" fontSize="11">
          status: building &amp; learning
        </text>
      </svg>
    );
  }

  const accents: Record<string, string> = {
    jarvx: '#c6ff3d',
    capx: '#8b7bff',
    starkforge: '#c6ff3d',
    phisheye: '#ff5d6c',
    geotagger: '#38bdf8',
    codeburner: '#c6ff3d',
    glitched: '#8b7bff',
  };

  const accent = accents[variant] ?? '#c6ff3d';

  return (
    <svg
      viewBox="0 0 546 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      role="img"
      aria-label={label ?? `${variant} project visual`}
    >
      <rect width="546" height="420" fill="#060708" />
      <defs>
        <pattern id={`grid-${variant}`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#f1f2ec" strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="546" height="420" fill={`url(#grid-${variant})`} />
      <circle cx="273" cy="210" r="138" stroke={accent} strokeOpacity="0.22" strokeDasharray="5 5" />
      <circle cx="273" cy="210" r="88" stroke="#f1f2ec" strokeOpacity="0.14" />
      <rect x="118" y="132" width="310" height="156" rx="12" fill="#14161a" stroke="#f1f2ec" strokeOpacity="0.16" />
      <rect x="138" y="154" width="76" height="8" rx="4" fill={accent} />
      <rect x="138" y="176" width="230" height="6" rx="3" fill="#f1f2ec" fillOpacity="0.2" />
      <rect x="138" y="192" width="180" height="6" rx="3" fill="#f1f2ec" fillOpacity="0.14" />
      <text
        x="138"
        y="246"
        fill="#f1f2ec"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="28"
        fontWeight="600"
      >
        {(label ?? variant).toUpperCase()}
      </text>
      <text x="138" y="268" fill="#9197a0" fontFamily="JetBrains Mono, monospace" fontSize="11">
        // candidate · documentation pending
      </text>
    </svg>
  );
}
