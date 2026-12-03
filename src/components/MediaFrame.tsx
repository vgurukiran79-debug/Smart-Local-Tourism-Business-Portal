import { useState } from 'react';
import { ArtVariant } from '../types';

interface MediaFrameProps {
  src?: string;
  alt: string;
  variant: ArtVariant;
  className?: string;
  aspectClass?: string;
  label?: string;
}

const ART_PALETTES: Record<
  ArtVariant,
  { bg: string; horizon: string; ridge: string; accent: string; badge: string }
> = {
  hampi: {
    bg: 'from-[#f4e7d3] via-[#e8cfa9] to-[#c79d6c]',
    horizon: '#8a5a36',
    ridge: '#5f3b22',
    accent: '#d97706',
    badge: 'Vijayanagara Stone Heritage',
  },
  mysore: {
    bg: 'from-[#1e293b] via-[#2b3b55] to-[#11382b]',
    horizon: '#d4a34c',
    ridge: '#0f281f',
    accent: '#f59e0b',
    badge: 'Royal Indo-Saracenic Facade',
  },
  coorg: {
    bg: 'from-[#d7ebe2] via-[#9fc9b5] to-[#2d6a4f]',
    horizon: '#1b4332',
    ridge: '#11382b',
    accent: '#059669',
    badge: 'Western Ghats Coffee Slopes',
  },
  jog: {
    bg: 'from-[#cbd5e1] via-[#64748b] to-[#11382b]',
    horizon: '#1e3a32',
    ridge: '#0d261e',
    accent: '#38bdf8',
    badge: 'Sharavathi Plunge Canyon',
  },
  gokarna: {
    bg: 'from-[#fce7cf] via-[#7dd3fc] to-[#0f4c5c]',
    horizon: '#0d5c63',
    ridge: '#1b3b44',
    accent: '#f97316',
    badge: 'Konkan Coast Headland Cove',
  },
  badami: {
    bg: 'from-[#f5d0b5] via-[#d97745] to-[#7c2d12]',
    horizon: '#9a3412',
    ridge: '#431407',
    accent: '#ea580c',
    badge: 'Chalukyan Red Sandstone Gorge',
  },
  belur: {
    bg: 'from-[#eae4d7] via-[#c7bca7] to-[#4a4438]',
    horizon: '#5c5344',
    ridge: '#2d2820',
    accent: '#11382b',
    badge: 'Hoysala Star-Plan Sanctuary',
  },
  halebidu: {
    bg: 'from-[#e6e2d8] via-[#b7b1a1] to-[#3f463d]',
    horizon: '#4e564b',
    ridge: '#272c25',
    accent: '#059669',
    badge: 'Dwarasamudra Soapstone Friezes',
  },
  nandi: {
    bg: 'from-[#fde68a] via-[#cbd5e1] to-[#1e3a32]',
    horizon: '#334e44',
    ridge: '#11382b',
    accent: '#f59e0b',
    badge: 'Nandi Durg Dawn Cloud Sea',
  },
  shivanasamudra: {
    bg: 'from-[#dbeafe] via-[#93c5fd] to-[#14532d]',
    horizon: '#166534',
    ridge: '#0b3b1e',
    accent: '#0284c7',
    badge: 'Cauvery Twin Cataracts',
  },
  kabini: {
    bg: 'from-[#d8e8dc] via-[#6b9078] to-[#0f2b21]',
    horizon: '#183f31',
    ridge: '#0a1f18',
    accent: '#10b981',
    badge: 'Nagarhole Forest Backwaters',
  },
  market: {
    bg: 'from-[#fef3c7] via-[#fdba74] to-[#9a3412]',
    horizon: '#7c2d12',
    ridge: '#431407',
    accent: '#eab308',
    badge: 'Heritage Spice & Flower Mandi',
  },
  handicrafts: {
    bg: 'from-[#fef08a] via-[#fca5a5] to-[#14532d]',
    horizon: '#166534',
    ridge: '#11382b',
    accent: '#dc2626',
    badge: 'GI-Tagged Ivory-Wood Craft',
  },
  museum: {
    bg: 'from-[#ece6da] via-[#c7b99e] to-[#3d3124]',
    horizon: '#524231',
    ridge: '#281f17',
    accent: '#b45309',
    badge: 'Karnataka Folklore Archive',
  },
  culture: {
    bg: 'from-[#fde68a] via-[#b91c1c] to-[#11382b]',
    horizon: '#7f1d1d',
    ridge: '#11382b',
    accent: '#f59e0b',
    badge: 'Karavali Living Theatre',
  },
  food: {
    bg: 'from-[#ecfdf5] via-[#a7f3d0] to-[#065f46]',
    horizon: '#064e3b',
    ridge: '#022c22',
    accent: '#d97706',
    badge: 'Authentic Karnataka Kitchen',
  },
  stay: {
    bg: 'from-[#e8ebe4] via-[#9eb5a6] to-[#143d2f]',
    horizon: '#1d4d3c',
    ridge: '#0f2b21',
    accent: '#b45309',
    badge: 'Malnad Timber Courtyard Stay',
  },
  event: {
    bg: 'from-[#fef3c7] via-[#f59e0b] to-[#11382b]',
    horizon: '#92400e',
    ridge: '#11382b',
    accent: '#f59e0b',
    badge: 'Regional Festival Gathering',
  },
};

function KarnatakaArtwork({ variant, label }: { variant: ArtVariant; label?: string }) {
  const p = ART_PALETTES[variant] || ART_PALETTES.coorg;

  return (
    <div className={`relative w-full h-full bg-gradient-to-br ${p.bg} overflow-hidden select-none`}>
      <svg
        viewBox="0 0 600 400"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`sun-${variant}`} cx="72%" cy="28%" r="42%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="60%" stopColor={p.accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="600" height="400" fill={`url(#sun-${variant})`} />

        {/* Distant mist / sky arc */}
        <circle cx="430" cy="112" r="44" fill="#ffffff" fillOpacity="0.45" />

        {/* Back mountain or architectural silhouette */}
        <path
          d="M0 245 Q110 175 215 225 T420 195 T600 230 L600 400 L0 400 Z"
          fill={p.horizon}
          fillOpacity="0.55"
        />

        {/* Specific domain silhouette */}
        {(variant === 'gokarna' || variant === 'shivanasamudra' || variant === 'jog') && (
          <>
            <path
              d="M0 275 Q160 240 280 285 T600 265 L600 400 L0 400 Z"
              fill={p.ridge}
              fillOpacity="0.72"
            />
            <path
              d="M40 328 Q190 310 340 336 T580 322"
              stroke="#ffffff"
              strokeOpacity="0.55"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M85 352 Q240 338 390 360 T560 348"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="2"
              fill="none"
            />
          </>
        )}

        {(variant === 'belur' || variant === 'halebidu' || variant === 'badami' || variant === 'museum') && (
          <g fill={p.ridge} fillOpacity="0.88">
            <rect x="175" y="210" width="250" height="12" rx="2" />
            <rect x="200" y="168" width="200" height="42" />
            <polygon points="225,168 300,104 375,168" />
            <rect x="235" y="176" width="16" height="34" fill="#ffffff" fillOpacity="0.3" />
            <rect x="292" y="176" width="16" height="34" fill="#ffffff" fillOpacity="0.3" />
            <rect x="349" y="176" width="16" height="34" fill="#ffffff" fillOpacity="0.3" />
            <path d="M0 280 Q200 250 420 282 T600 272 L600 400 L0 400 Z" />
          </g>
        )}

        {(variant === 'handicrafts' || variant === 'culture' || variant === 'market') && (
          <g>
            <path d="M0 275 Q220 245 430 275 T600 265 L600 400 L0 400 Z" fill={p.ridge} fillOpacity="0.82" />
            <circle cx="240" cy="212" r="28" fill={p.accent} fillOpacity="0.85" />
            <circle cx="300" cy="194" r="36" fill="#ffffff" fillOpacity="0.72" />
            <circle cx="360" cy="216" r="24" fill={p.horizon} fillOpacity="0.88" />
          </g>
        )}

        {(variant === 'nandi' || variant === 'kabini' || variant === 'coorg' || variant === 'stay' || variant === 'hampi' || variant === 'mysore' || variant === 'food' || variant === 'event') && (
          <path
            d="M0 285 Q145 230 295 275 T600 255 L600 400 L0 400 Z"
            fill={p.ridge}
            fillOpacity="0.85"
          />
        )}

        {/* Foreground subtle contour */}
        <path
          d="M0 335 Q180 305 360 342 T600 326 L600 400 L0 400 Z"
          fill="#0b1f17"
          fillOpacity="0.45"
        />
      </svg>

      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-medium text-white/90">
        <span className="truncate">{label || p.badge}</span>
      </div>
    </div>
  );
}

export function MediaFrame({
  src,
  alt,
  variant,
  className = '',
  aspectClass = 'aspect-[4/3]',
  label,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-stone-200 ${aspectClass} ${className}`}>
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <KarnatakaArtwork variant={variant} label={label || alt} />
      )}
    </div>
  );
}
