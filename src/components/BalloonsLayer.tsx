import { useEffect, useMemo, useState, type CSSProperties } from 'react';

interface BalloonsLayerProps {
  burstCount: number;
  onBalloonPop?: (wish: string) => void;
}

interface BalloonSpec {
  id: string;
  left: string;
  size: number;
  fill: string;
  highlight: string;
  ribbon: string;
  duration: string;
  delay: string;
  wish: string;
}

const BALLOON_PALETTE = [
  { fill: '#0E5A46', highlight: '#278269', ribbon: '#0A4636' }, // Moroccan Emerald
  { fill: '#C59B43', highlight: '#E4C16E', ribbon: '#9C782B' }, // Champagne Gold
  { fill: '#FAF5EB', highlight: '#FFFFFF', ribbon: '#C7BFB1' }, // Casablanca Pearl Ivory
  { fill: '#C97B78', highlight: '#E5A3A0', ribbon: '#9C5855' }, // Rose Quartz
  { fill: '#1F6E58', highlight: '#3FA084', ribbon: '#13493A' }, // Deep Jade
];

const POP_WISHES = [
  'Santé et sérénité à Casablanca',
  'Merveilleux 14 décembre, Yousra',
  'Que tous vos rêves fleurissent',
  'Douceur, joie et ronrons de bonheur',
  'Une année radieuse et lumineuse',
  'Joyeux anniversaire, reine du jour',
];

function BalloonSVG({
  fill,
  highlight,
  ribbon,
  size,
}: {
  fill: string;
  highlight: string;
  ribbon: string;
  size: number;
}) {
  return (
    <svg
      width={size}
      height={size * 1.65}
      viewBox="0 0 80 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`grad-${fill.replace('#', '')}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="65%" stopColor={fill} />
          <stop offset="100%" stopColor={ribbon} />
        </radialGradient>
      </defs>
      {/* Balloon body */}
      <path
        d="M40 4C19 4 6 21 6 44C6 67 24 85 40 90C56 85 74 67 74 44C74 21 61 4 40 4Z"
        fill={`url(#grad-${fill.replace('#', '')})`}
        stroke={ribbon}
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {/* Soft satin reflection */}
      <ellipse
        cx="26"
        cy="28"
        rx="6"
        ry="13"
        transform="rotate(-18 26 28)"
        fill="white"
        fillOpacity="0.34"
      />
      {/* Knot */}
      <path d="M36 90L44 90L41 96H39L36 90Z" fill={fill} />
      {/* Graceful ribbon */}
      <path
        d="M40 96C34 105 46 112 38 122C34 126 39 130 41 132"
        stroke={ribbon}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

export default function BalloonsLayer({ burstCount, onBalloonPop }: BalloonsLayerProps) {
  const [poppedIds, setPoppedIds] = useState<Record<string, boolean>>({});
  const [burstBalloons, setBurstBalloons] = useState<BalloonSpec[]>([]);

  const ambientBalloons = useMemo<BalloonSpec[]>(() => {
    const positions = ['3%', '11%', '84%', '91%', '6%', '88%', '18%', '76%'];
    return positions.map((left, idx) => {
      const palette = BALLOON_PALETTE[idx % BALLOON_PALETTE.length];
      return {
        id: `ambient-${idx}`,
        left,
        size: 46 + (idx % 3) * 10,
        ...palette,
        duration: `${19 + (idx % 4) * 3}s`,
        delay: `${-(idx * 2.8)}s`,
        wish: POP_WISHES[idx % POP_WISHES.length],
      };
    });
  }, []);

  useEffect(() => {
    if (burstCount === 0) return;

    const batchId = burstCount;
    const spawned: BalloonSpec[] = Array.from({ length: 14 }, (_, idx) => {
      const palette = BALLOON_PALETTE[(idx + burstCount) % BALLOON_PALETTE.length];
      return {
        id: `burst-${batchId}-${idx}`,
        left: `${6 + ((idx * 6.8 + (burstCount * 7) % 10) % 88)}%`,
        size: 44 + (idx % 4) * 9,
        ...palette,
        duration: `${6.2 + (idx % 4) * 0.9}s`,
        delay: `${(idx % 5) * 0.16}s`,
        wish: POP_WISHES[(idx + burstCount) % POP_WISHES.length],
      };
    });

    setBurstBalloons((prev) => [...prev.slice(-14), ...spawned]);

    const timer = window.setTimeout(() => {
      setBurstBalloons((prev) => prev.filter((b) => !b.id.startsWith(`burst-${batchId}-`)));
    }, 9500);

    return () => window.clearTimeout(timer);
  }, [burstCount]);

  const handlePop = (balloon: BalloonSpec) => {
    setPoppedIds((prev) => ({ ...prev, [balloon.id]: true }));
    onBalloonPop?.(balloon.wish);
    if (balloon.id.startsWith('ambient-')) {
      window.setTimeout(() => {
        setPoppedIds((prev) => {
          const next = { ...prev };
          delete next[balloon.id];
          return next;
        });
      }, 6000);
    }
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Gentle ambient birthday balloons along viewport margins */}
      {ambientBalloons.map((b) => {
        if (poppedIds[b.id]) return null;
        return (
          <button
            key={b.id}
            type="button"
            tabIndex={-1}
            onClick={() => handlePop(b)}
            title="Cliquer pour éclater ce ballon"
            style={
              {
                left: b.left,
                '--duration': b.duration,
                '--delay': b.delay,
              } as CSSProperties
            }
            className="pointer-events-auto animate-balloon-ambient absolute top-0 cursor-pointer opacity-80 transition-transform duration-150 hover:scale-110 focus:outline-none hidden sm:block"
          >
            <BalloonSVG
              fill={b.fill}
              highlight={b.highlight}
              ribbon={b.ribbon}
              size={b.size}
            />
          </button>
        );
      })}

      {/* Interactive burst balloons */}
      {burstBalloons.map((b) => {
        if (poppedIds[b.id]) return null;
        return (
          <button
            key={b.id}
            type="button"
            tabIndex={-1}
            onClick={() => handlePop(b)}
            style={
              {
                left: b.left,
                bottom: '-18vh',
                '--duration': b.duration,
                '--delay': b.delay,
              } as CSSProperties
            }
            className="pointer-events-auto animate-balloon-burst absolute cursor-pointer transition-transform duration-150 hover:scale-110 focus:outline-none"
          >
            <BalloonSVG
              fill={b.fill}
              highlight={b.highlight}
              ribbon={b.ribbon}
              size={b.size}
            />
          </button>
        );
      })}

      {/* Delicate golden celebration petals during burst */}
      {burstCount > 0 &&
        Array.from({ length: 16 }, (_, idx) => (
          <span
            key={`petal-${burstCount}-${idx}`}
            style={
              {
                left: `${(idx * 6.4 + 3) % 96}%`,
                '--duration': `${4.2 + (idx % 4) * 0.7}s`,
                '--delay': `${(idx % 6) * 0.14}s`,
                backgroundColor: idx % 2 === 0 ? '#C59B43' : '#0E5A46',
              } as CSSProperties
            }
            className="animate-petal-fall absolute top-0 h-2.5 w-1.5 rounded-xs opacity-80"
          />
        ))}
    </div>
  );
}
