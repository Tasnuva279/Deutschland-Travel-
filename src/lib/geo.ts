import type { Coordinates } from "@/types";

const R = 6371; // earth radius km

export function haversineKm(a: Coordinates, b: Coordinates): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Rough door-to-door travel time in minutes for German public transport.
 * Demo heuristic: average ~95 km/h effective incl. changes + 25 min overhead.
 */
export function estimateTravelMinutes(distanceKm: number): number {
  if (distanceKm <= 0) return 20;
  const effectiveSpeed = distanceKm > 250 ? 130 : 95; // long trips use faster lines
  return Math.round((distanceKm / effectiveSpeed) * 60 + 25);
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function distanceComfortToMinutes(comfort?: string): number {
  switch (comfort) {
    case "Under 1 hour":
      return 60;
    case "1–2 hours":
      return 120;
    case "2–4 hours":
      return 240;
    case "4–6 hours":
      return 360;
    default:
      return 600; // travel far for something special
  }
}
