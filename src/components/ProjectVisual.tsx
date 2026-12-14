import type { ResearchProject } from '../data/portfolioData';

interface ProjectVisualProps {
  type: ResearchProject['visualType'];
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === 'condenser') {
    return (
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="nsThermalGlow" cx="62%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#00A8FF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#061521" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#020609" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#nsThermalGlow)" />
        <g opacity="0.14" stroke="#00DFFF" strokeWidth="0.7">
          {[60, 120, 180, 240, 300].map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} />
          ))}
          {[100, 200, 300, 400, 500].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="360" />
          ))}
        </g>
        <path
          d="M 90 95 H 520 C 555 95 555 135 520 135 H 120 C 85 135 85 175 120 175 H 520 C 555 175 555 215 520 215 H 120 C 85 215 85 255 120 255 H 530"
          fill="none"
          stroke="#00DFFF"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {[
          [160, 95],
          [320, 135],
          [460, 175],
          [260, 215],
          [430, 255],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="5" fill="#9CFF00" stroke="#00A8FF" strokeWidth="3" />
        ))}
      </svg>
    );
  }

  if (type === 'refrigerant') {
    return (
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="nsCycleBg" cx="35%" cy="55%" r="70%">
            <stop offset="0%" stopColor="#00DFFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#020609" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#nsCycleBg)" />
        <path
          d="M 110 300 Q 290 60 510 300"
          fill="none"
          stroke="#9CFF00"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <polygon
          points="170,250 170,130 465,130 410,250"
          fill="#00A8FF"
          fillOpacity="0.16"
          stroke="#00A8FF"
          strokeWidth="3.5"
        />
        {[
          [170, 250],
          [170, 130],
          [465, 130],
          [410, 250],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6" fill="#020609" stroke="#9CFF00" strokeWidth="2.5" />
        ))}
        <text x="58" y="88" fill="#00DFFF" opacity="0.22" fontSize="42" fontFamily="monospace">
          CYCLE_D
        </text>
      </svg>
    );
  }

  if (type === 'composite') {
    return (
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <pattern id="nsWeave" width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="#061521" />
            <path d="M0 16 H32 M16 0 V32" stroke="#00A8FF" strokeOpacity="0.2" strokeWidth="1.8" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="url(#nsWeave)" />
        <g transform="translate(150, 95)">
          <polygon points="40,120 300,70 360,115 100,165" fill="#00345B" stroke="#00A8FF" strokeOpacity="0.55" strokeWidth="1.6" />
          <polygon points="40,90 300,40 360,85 100,135" fill="#061521" stroke="#9CFF00" strokeWidth="2.2" />
          <polygon points="40,60 300,10 360,55 100,105" fill="#00345B" stroke="#00DFFF" strokeOpacity="0.7" strokeWidth="1.6" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="nsBotGlow" cx="60%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#9CFF00" stopOpacity="0.28" />
          <stop offset="50%" stopColor="#00A8FF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#020609" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="url(#nsBotGlow)" />
      <g stroke="#00DFFF" strokeOpacity="0.24" strokeWidth="1.2">
        <circle cx="320" cy="180" r="120" fill="none" strokeDasharray="5 5" />
        <circle cx="320" cy="180" r="72" fill="none" stroke="#9CFF00" strokeOpacity="0.32" />
      </g>
      <g transform="translate(220, 115)">
        <rect x="35" y="45" width="130" height="65" rx="10" fill="#061521" stroke="#00A8FF" strokeWidth="2.5" />
        <path d="M 100 45 L 135 12 L 178 24" fill="none" stroke="#9CFF00" strokeWidth="3" strokeLinecap="round" />
        <circle cx="178" cy="24" r="6" fill="#9CFF00" />
        <circle cx="62" cy="118" r="16" fill="#020609" stroke="#00DFFF" strokeWidth="2.5" />
        <circle cx="138" cy="118" r="16" fill="#020609" stroke="#00DFFF" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
