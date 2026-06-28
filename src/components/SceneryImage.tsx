import { useMemo, useState, type ReactNode } from "react";
import type { DestinationType } from "@/types";

interface Props {
  type: DestinationType;
  seed: string;
  className?: string;
  children?: ReactNode;
  overlay?: boolean;
  /** Real photo URL; falls back to generated scenery if missing or it fails to load. */
  photoUrl?: string;
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

// Warm sky palettes — every option stays inside the brand world.
const SKIES: [string, string, string][] = [
  ["#F3D9B8", "#E2A87B", "#B86B4B"], // golden hour
  ["#EBD7C2", "#CB9E78", "#7A4532"], // warm dusk
  ["#DDE7E6", "#C9B79C", "#9C7456"], // soft mist morning
  ["#F7E6CE", "#D7B57E", "#A65C3C"], // amber afternoon
];

export default function SceneryImage({
  type,
  seed,
  className,
  children,
  overlay = true,
  photoUrl,
}: Props) {
  const h = useMemo(() => hash(seed + type), [seed, type]);
  const sky = SKIES[h % SKIES.length];
  const uid = useMemo(() => `sc${(h % 99999).toString(36)}`, [h]);
  const sunX = 120 + (h % 5) * 130;
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={sky[0]} />
            <stop offset="55%" stopColor={sky[1]} />
            <stop offset="100%" stopColor={sky[2]} />
          </linearGradient>
          <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBEBC8" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#E9C079" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#E9C079" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="800" height="500" fill={`url(#${uid}-sky)`} />
        <circle cx={sunX} cy="150" r="150" fill={`url(#${uid}-sun)`} />
        <circle cx={sunX} cy="150" r="34" fill="#FBEECF" opacity="0.9" />

        <Scene type={type} h={h} uid={uid} />
      </svg>

      {photoUrl && !photoFailed && (
        <img
          src={photoUrl}
          alt=""
          decoding="async"
          onError={() => setPhotoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-mahogany-deep/70 via-mahogany/15 to-mahogany-deep/10" />
      )}
      {children && <div className="relative h-full w-full">{children}</div>}
    </div>
  );
}

function Scene({ type, h, uid }: { type: DestinationType; h: number; uid: string }) {
  switch (type) {
    case "alps":
      return <Mountains h={h} snow />;
    case "nature":
      return h % 2 === 0 ? <Forest h={h} /> : <Mountains h={h} />;
    case "lake":
      return <Lake h={h} uid={uid} />;
    case "coast":
      return <Coast h={h} uid={uid} />;
    case "city":
      return <City h={h} />;
    case "old-town":
      return <OldTown h={h} />;
    case "wine-region":
      return <Vineyard h={h} />;
    default:
      return <Mountains h={h} />;
  }
}

function Mountains({ h, snow = false }: { h: number; snow?: boolean }) {
  const o = h % 60;
  return (
    <g>
      <path d={`M0 360 L${150 + o} 200 L300 330 L${470 - o} 170 L640 320 L800 220 L800 500 L0 500 Z`} fill="#7A4532" opacity="0.55" />
      <path d={`M0 420 L180 280 L360 400 L${520 + o} 250 L700 390 L800 320 L800 500 L0 500 Z`} fill="#5C382B" opacity="0.8" />
      {snow && (
        <>
          <path d={`M${470 - o} 170 L${445 - o} 205 L${470 - o} 198 L${495 - o} 205 Z`} fill="#F7F1EA" opacity="0.9" />
          <path d="M800 220 L778 250 L800 244 Z" fill="#F7F1EA" opacity="0.85" />
        </>
      )}
      <path d="M0 470 L800 440 L800 500 L0 500 Z" fill="#43523A" opacity="0.9" />
    </g>
  );
}

function Forest({ h }: { h: number }) {
  const trees = Array.from({ length: 16 }, (_, i) => i);
  return (
    <g>
      <path d="M0 380 L260 300 L520 360 L800 300 L800 500 L0 500 Z" fill="#586B4D" opacity="0.7" />
      <g opacity="0.92">
        {trees.map((i) => {
          const x = 30 + i * 50 + ((h >> i) % 16);
          const base = 470 - ((h >> (i + 2)) % 30);
          const th = 70 + ((h >> i) % 40);
          return (
            <polygon
              key={i}
              points={`${x},${base - th} ${x - 18},${base} ${x + 18},${base}`}
              fill={i % 2 === 0 ? "#43523A" : "#586B4D"}
            />
          );
        })}
      </g>
      <rect x="0" y="468" width="800" height="40" fill="#3A2018" opacity="0.85" />
    </g>
  );
}

function Lake({ h, uid }: { h: number; uid: string }) {
  return (
    <g>
      <path d={`M0 320 L${220 + (h % 40)} 250 L420 300 L640 240 L800 290 L800 330 L0 330 Z`} fill="#7A4532" opacity="0.5" />
      <path d="M0 330 L800 320 L800 360 L0 360 Z" fill="#586B4D" opacity="0.7" />
      <rect x="0" y="356" width="800" height="150" fill={`url(#${uid}-sky)`} opacity="0.55" />
      <rect x="0" y="356" width="800" height="150" fill="#3A2018" opacity="0.18" />
      <g opacity="0.4" fill="#F7F1EA">
        <rect x="120" y="390" width="160" height="3" rx="2" />
        <rect x="380" y="420" width="220" height="3" rx="2" />
        <rect x="220" y="455" width="180" height="3" rx="2" />
      </g>
    </g>
  );
}

function Coast({ h, uid }: { h: number; uid: string }) {
  return (
    <g>
      <rect x="0" y="300" width="800" height="120" fill="#586B4D" opacity="0.45" />
      <rect x="0" y="300" width="800" height="120" fill={`url(#${uid}-sky)`} opacity="0.4" />
      <path d={`M0 410 Q200 ${390 - (h % 20)} 400 408 T800 405 L800 500 L0 500 Z`} fill="#E8D8C5" />
      <path d="M0 430 Q200 415 400 430 T800 426 L800 500 L0 500 Z" fill="#D8C3A6" />
      <g opacity="0.5" fill="#F7F1EA">
        <path d="M0 405 Q120 398 240 405" stroke="#F7F1EA" strokeWidth="2" fill="none" />
        <path d="M320 412 Q460 404 600 412" stroke="#F7F1EA" strokeWidth="2" fill="none" />
      </g>
    </g>
  );
}

function City({ h }: { h: number }) {
  const bars = Array.from({ length: 18 }, (_, i) => i);
  return (
    <g>
      <g opacity="0.85">
        {bars.map((i) => {
          const w = 34;
          const x = i * 45;
          const bh = 120 + ((h >> i) % 160);
          return <rect key={i} x={x} y={500 - bh} width={w} height={bh} fill={i % 2 ? "#5C382B" : "#7A4532"} />;
        })}
      </g>
      {/* a spire to keep the German skyline feel */}
      <rect x="380" y="180" width="16" height="320" fill="#3A2018" />
      <polygon points="388,150 378,190 398,190" fill="#3A2018" />
      <g fill="#E9C079" opacity="0.55">
        <rect x="60" y="430" width="8" height="12" />
        <rect x="150" y="400" width="8" height="12" />
        <rect x="510" y="410" width="8" height="12" />
        <rect x="640" y="440" width="8" height="12" />
      </g>
    </g>
  );
}

function OldTown({ h }: { h: number }) {
  const houses = Array.from({ length: 12 }, (_, i) => i);
  return (
    <g>
      <g>
        {houses.map((i) => {
          const x = i * 68;
          const bh = 150 + ((h >> i) % 90);
          const y = 500 - bh;
          return (
            <g key={i}>
              <rect x={x} y={y} width="58" height={bh} fill={i % 2 ? "#8a5238" : "#7A4532"} />
              <polygon points={`${x},${y} ${x + 29},${y - 34} ${x + 58},${y}`} fill="#5C382B" />
            </g>
          );
        })}
      </g>
      <rect x="350" y="150" width="22" height="350" fill="#3A2018" />
      <polygon points="361,120 348,160 374,160" fill="#3A2018" />
      <circle cx="361" cy="200" r="9" fill="#E9C079" opacity="0.7" />
    </g>
  );
}

function Vineyard({ h }: { h: number }) {
  const rows = Array.from({ length: 7 }, (_, i) => i);
  return (
    <g>
      <path d={`M0 300 L${260 + (h % 40)} 240 L520 300 L800 250 L800 500 L0 500 Z`} fill="#7A4532" opacity="0.5" />
      {rows.map((i) => {
        const y = 330 + i * 26;
        return <path key={i} d={`M0 ${y} Q400 ${y - 18} 800 ${y}`} stroke="#586B4D" strokeWidth="6" fill="none" opacity={0.5 + i * 0.06} />;
      })}
      <rect x="0" y="470" width="800" height="40" fill="#43523A" opacity="0.85" />
    </g>
  );
}
