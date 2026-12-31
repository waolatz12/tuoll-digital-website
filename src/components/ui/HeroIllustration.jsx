import { useState } from 'react'

export default function HeroIllustration({ className = '' }) {
  const [reduceMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  return (
    <svg
      viewBox="0 0 520 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration showing connected business systems, workflows, and data moving through a digital platform"
    >
      <defs>
        <linearGradient id="hi-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1A2235" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
        <filter id="hi-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* connection lines */}
      <g stroke="#3B82F6" strokeWidth="1.5" strokeOpacity="0.35">
        <path d="M150 130 C 200 130, 210 170, 260 190" />
        <path d="M150 290 C 200 290, 210 250, 260 230" />
        <path d="M380 210 L 430 210" />
        <path d="M320 160 L 320 110" />
      </g>
      {/* signal dots on lines (static when reduced motion is preferred) */}
      {reduceMotion ? (
        <g fill="#60A5FA" fillOpacity="0.7">
          <circle cx="206" cy="152" r="3" />
          <circle cx="206" cy="268" r="3" />
          <circle cx="405" cy="210" r="2.5" fill="#93C5FD" />
        </g>
      ) : (
        <>
          <circle r="3" fill="#60A5FA" filter="url(#hi-glow)" className="hero-dot">
            <animateMotion dur="4s" repeatCount="indefinite" path="M150 130 C 200 130, 210 170, 260 190" />
          </circle>
          <circle r="3" fill="#60A5FA" filter="url(#hi-glow)" className="hero-dot">
            <animateMotion dur="4.5s" repeatCount="indefinite" path="M150 290 C 200 290, 210 250, 260 230" />
          </circle>
          <circle r="2.5" fill="#93C5FD" className="hero-dot">
            <animateMotion dur="3.5s" repeatCount="indefinite" path="M380 210 L 430 210" />
          </circle>
        </>
      )}

      {/* left card: manual/process */}
      <g className="float-slow">
        <rect x="30" y="80" width="140" height="100" rx="14" fill="url(#hi-card)" stroke="#24304A" />
        <rect x="48" y="100" width="60" height="6" rx="3" fill="#334155" />
        <rect x="48" y="114" width="104" height="6" rx="3" fill="#24304A" />
        <rect x="48" y="126" width="88" height="6" rx="3" fill="#24304A" />
        <rect x="48" y="146" width="44" height="18" rx="6" fill="#3B82F6" fillOpacity="0.18" stroke="#3B82F6" strokeOpacity="0.4" />
        <text x="58" y="158" fontSize="8" fill="#60A5FA" fontFamily="DM Sans, sans-serif">Workflow</text>
      </g>

      {/* left card: data source */}
      <g className="float-slower">
        <rect x="30" y="240" width="140" height="100" rx="14" fill="url(#hi-card)" stroke="#24304A" />
        <rect x="48" y="260" width="50" height="6" rx="3" fill="#334155" />
        <circle cx="62" cy="290" r="14" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M56 290 L61 295 L69 285" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="86" y="280" width="64" height="5" rx="2.5" fill="#24304A" />
        <rect x="86" y="292" width="48" height="5" rx="2.5" fill="#24304A" />
      </g>

      {/* center hub */}
      <g>
        <circle cx="320" cy="210" r="62" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.25" />
        <circle cx="320" cy="210" r="62" stroke="#3B82F6" strokeOpacity="0.15" strokeWidth="12" className="pulse-ring" />
        <circle cx="320" cy="210" r="46" fill="url(#hi-card)" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M305 210 L315 220 L337 198" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="320" y="244" textAnchor="middle" fontSize="9" fill="#94A3B8" fontFamily="DM Sans, sans-serif" letterSpacing="1">AUTOMATED</text>
      </g>

      {/* top mini card */}
      <g className="float-slow">
        <rect x="270" y="52" width="100" height="56" rx="12" fill="url(#hi-card)" stroke="#24304A" />
        <rect x="284" y="66" width="28" height="28" rx="8" fill="#3B82F6" fillOpacity="0.15" />
        <path d="M293 80 L298 85 L305 75" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="320" y="70" width="36" height="5" rx="2.5" fill="#334155" />
        <rect x="320" y="82" width="28" height="4" rx="2" fill="#24304A" />
      </g>

      {/* right result card */}
      <g className="float-slower">
        <rect x="410" y="160" width="96" height="100" rx="14" fill="url(#hi-card)" stroke="#24304A" />
        <text x="426" y="184" fontSize="8" fill="#94A3B8" fontFamily="DM Sans, sans-serif">Productivity</text>
        <rect x="426" y="196" width="10" height="36" rx="3" fill="#1E3A5F" />
        <rect x="440" y="188" width="10" height="44" rx="3" fill="#2563EB" fillOpacity="0.7" />
        <rect x="454" y="178" width="10" height="54" rx="3" fill="#3B82F6" />
        <rect x="468" y="170" width="10" height="62" rx="3" fill="#60A5FA" />
        <circle cx="489" cy="176" r="10" fill="#22C55E" fillOpacity="0.15" />
        <path d="M485 176 L488 179 L494 173" stroke="#4ADE80" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* decorative sparkles */}
      <circle cx="120" cy="60" r="2" fill="#60A5FA" fillOpacity="0.6" />
      <circle cx="440" cy="90" r="1.5" fill="#60A5FA" fillOpacity="0.4" />
      <circle cx="480" cy="320" r="2" fill="#60A5FA" fillOpacity="0.5" />
      <circle cx="200" cy="360" r="1.5" fill="#93C5FD" fillOpacity="0.4" />
    </svg>
  )
}
