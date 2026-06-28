import { useMemo } from "react";
import { Navigation } from "lucide-react";
import type { Coordinates, Destination } from "@/types";

interface Props {
  destination: Destination;
  startCity?: { name: string; coordinates: Coordinates };
}

const W = 640;
const H = 420;
const PAD = 60;

export default function JourneyMapCard({ destination, startCity }: Props) {
  const { stops, gems, project } = useMemo(() => {
    const stops = destination.topPOIs
      .filter((p) => p.coordinates)
      .slice(0, 6)
      .map((p) => ({ name: p.name, c: p.coordinates! }));
    const gems = destination.hiddenGems
      .filter((p) => p.coordinates)
      .slice(0, 4)
      .map((p) => ({ name: p.name, c: p.coordinates! }));

    const pts: Coordinates[] = [
      destination.coordinates,
      ...stops.map((s) => s.c),
      ...gems.map((g) => g.c),
    ];
    const lats = pts.map((p) => p.lat);
    const lngs = pts.map((p) => p.lng);
    let minLat = Math.min(...lats);
    let maxLat = Math.max(...lats);
    let minLng = Math.min(...lngs);
    let maxLng = Math.max(...lngs);
    // guard against zero span
    if (maxLat - minLat < 0.02) { minLat -= 0.02; maxLat += 0.02; }
    if (maxLng - minLng < 0.02) { minLng -= 0.02; maxLng += 0.02; }

    const project = (c: Coordinates) => {
      const x = PAD + ((c.lng - minLng) / (maxLng - minLng)) * (W - 2 * PAD);
      const y = PAD + ((maxLat - c.lat) / (maxLat - minLat)) * (H - 2 * PAD);
      return { x, y };
    };
    return { stops, gems, project };
  }, [destination]);

  const stopPts = stops.map((s) => project(s.c));
  const routeD = stopPts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div className="surface-elevated overflow-hidden">
      <div className="border-b border-sand px-5 py-4">
        <h3 className="font-display text-xl font-semibold text-mahogany">Your journey, mapped</h3>
        <p className="text-sm text-charcoal-soft">
          The shape of the route through {destination.name}.
        </p>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Map of ${destination.name}`}>
          <defs>
            <linearGradient id="map-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFE3D4" />
              <stop offset="100%" stopColor="#E8D8C5" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#map-bg)" />

          {/* soft grid */}
          <g stroke="#D8C3A6" strokeWidth="1" opacity="0.6">
            {[1, 2, 3, 4].map((i) => (
              <line key={`v${i}`} x1={(W / 5) * i} y1="0" x2={(W / 5) * i} y2={H} />
            ))}
            {[1, 2, 3].map((i) => (
              <line key={`h${i}`} x1="0" y1={(H / 4) * i} x2={W} y2={(H / 4) * i} />
            ))}
          </g>

          {/* faux rivers / terrain accents */}
          <path
            d={`M0 ${H * 0.7} Q ${W * 0.3} ${H * 0.6} ${W * 0.55} ${H * 0.78} T ${W} ${H * 0.72}`}
            fill="none"
            stroke="#A9C3C0"
            strokeWidth="6"
            opacity="0.5"
          />

          {/* route */}
          {stopPts.length > 1 && (
            <path
              d={routeD}
              fill="none"
              stroke="#7A4532"
              strokeWidth="3"
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
          )}

          {/* hidden gems */}
          {gems.map((g, i) => {
            const p = project(g.c);
            return <circle key={`g${i}`} cx={p.x} cy={p.y} r="5" fill="#586B4D" opacity="0.8" />;
          })}

          {/* start city */}
          {startCity && (
            <g>
              {(() => {
                const p = project(startCity.coordinates);
                return (
                  <>
                    <circle cx={p.x} cy={p.y} r="8" fill="#C49A5A" stroke="#F7F1EA" strokeWidth="2" />
                    <text x={p.x} y={p.y - 12} textAnchor="middle" className="fill-mahogany" fontSize="12" fontWeight="700">
                      {startCity.name}
                    </text>
                  </>
                );
              })()}
            </g>
          )}

          {/* numbered stops */}
          {stops.map((s, i) => {
            const p = stopPts[i];
            return (
              <g key={`s${i}`}>
                <circle cx={p.x} cy={p.y} r="13" fill="#4B2B20" />
                <text x={p.x} y={p.y + 4} textAnchor="middle" fill="#F7F1EA" fontSize="13" fontWeight="700">
                  {i + 1}
                </text>
                <text
                  x={p.x}
                  y={p.y + 28}
                  textAnchor="middle"
                  className="fill-charcoal"
                  fontSize="11"
                  fontWeight="600"
                >
                  {s.name.length > 22 ? s.name.slice(0, 20) + "…" : s.name}
                </text>
              </g>
            );
          })}

          {/* compass */}
          <g transform={`translate(${W - 38}, 38)`}>
            <circle r="18" fill="#F7F1EA" stroke="#D8C3A6" />
            <polygon points="0,-12 4,0 0,3 -4,0" fill="#B86B4B" />
            <polygon points="0,12 4,0 0,-3 -4,0" fill="#586B4D" />
            <text y="-20" textAnchor="middle" fontSize="9" fontWeight="700" className="fill-mahogany">N</text>
          </g>
        </svg>

        <span className="absolute bottom-1.5 left-3 text-[10px] text-charcoal-muted">
          Map sketch · © OpenStreetMap contributors
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-sand px-5 py-3 text-xs text-charcoal-soft">
        <span className="inline-flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-mahogany text-[9px] font-bold text-cream">1</span>
          Must-see stop
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-moss" />
          Hidden gem
        </span>
        {startCity && (
          <span className="inline-flex items-center gap-1.5">
            <Navigation size={13} className="text-gold" />
            Your starting city
          </span>
        )}
      </div>
    </div>
  );
}
