import type { GermanCity } from "@/types";

// Starting cities offered in the flow + coordinates for distance estimation.
export const GERMAN_CITIES: GermanCity[] = [
  { name: "Berlin", coordinates: { lat: 52.52, lng: 13.405 } },
  { name: "Munich", coordinates: { lat: 48.137, lng: 11.575 } },
  { name: "Hamburg", coordinates: { lat: 53.551, lng: 9.993 } },
  { name: "Cologne", coordinates: { lat: 50.938, lng: 6.96 } },
  { name: "Frankfurt", coordinates: { lat: 50.11, lng: 8.682 } },
  { name: "Stuttgart", coordinates: { lat: 48.776, lng: 9.182 } },
  { name: "Düsseldorf", coordinates: { lat: 51.228, lng: 6.773 } },
  { name: "Hannover", coordinates: { lat: 52.376, lng: 9.732 } },
  { name: "Leipzig", coordinates: { lat: 51.34, lng: 12.375 } },
  { name: "Dresden", coordinates: { lat: 51.05, lng: 13.738 } },
  { name: "Nuremberg", coordinates: { lat: 49.452, lng: 11.077 } },
  { name: "Bremen", coordinates: { lat: 53.079, lng: 8.802 } },
  { name: "Freiburg", coordinates: { lat: 47.999, lng: 7.842 } },
  { name: "Heidelberg", coordinates: { lat: 49.398, lng: 8.672 } },
  { name: "Münster", coordinates: { lat: 51.96, lng: 7.626 } },
];

export function findCity(name?: string): GermanCity | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  return (
    GERMAN_CITIES.find((c) => c.name.toLowerCase() === n) ??
    GERMAN_CITIES.find((c) => c.name.toLowerCase().includes(n) || n.includes(c.name.toLowerCase()))
  );
}
