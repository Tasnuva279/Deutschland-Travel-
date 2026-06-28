// ============================================================================
// Transport adapter — GTFS / Transitous / MOTIS / DB style
// Germany-wide public transport routing. The prototype returns realistic route
// summaries from seed data (clearly labelled "demo estimate"). It never claims
// exact live train times unless a real routing API is connected.
// ============================================================================
import type { Destination, TransportOption, TransportPreference } from "@/types";
import { findCity } from "@/data/germanCities";
import { estimateTravelMinutes, formatDuration, haversineKm } from "@/lib/geo";

const MOTIS_ENDPOINT = "https://api.transitous.org/api/v1/plan"; // placeholder

export function isTransportLive(): boolean {
  return Boolean(import.meta.env.VITE_TRANSITOUS_ENABLED);
}

export function getTransportDistanceKm(startingCity: string, destination: Destination): number {
  const city = findCity(startingCity);
  if (!city) return 220; // gentle default
  return haversineKm(city.coordinates, destination.coordinates);
}

export async function getTransportOptions(
  startingCity: string,
  destination: Destination,
  preference?: TransportPreference,
): Promise<TransportOption[]> {
  const km = getTransportDistanceKm(startingCity, destination);
  const baseMin = estimateTravelMinutes(km);
  const ptFriendly = destination.publicTransportFriendlyScore >= 60;

  const regionalMin = Math.round(baseMin * (km > 200 ? 1.7 : 1.25));
  const regionalChanges = km < 90 ? 1 : km < 220 ? 2 : 3;

  const options: TransportOption[] = [
    {
      id: "regional",
      mode: "regional",
      label: "Regional trains (Deutschlandticket)",
      summary: `${startingCity} → ${destination.name} on regional lines, calm and affordable.`,
      durationLabel: `≈ ${formatDuration(regionalMin)}`,
      changes: regionalChanges,
      convenience: ptFriendly ? 4 : 3,
      complexity: regionalChanges >= 3 ? 4 : 2,
      costEstimate: "Included with the €58 Deutschlandticket",
      deutschlandticketFriendly: true,
      note: ptFriendly
        ? "Well connected — the regional route is genuinely pleasant here."
        : "Doable, but expect a couple of changes on the way.",
      isDemo: !isTransportLive(),
    },
    {
      id: "ice",
      mode: km > 120 ? "ice" : "regional",
      label: km > 120 ? "ICE / fast train" : "Direct regional connection",
      summary:
        km > 120
          ? `Fewer changes and more legroom on the long-distance route.`
          : `A quick, near-direct hop — no need for the fast train.`,
      durationLabel: `≈ ${formatDuration(baseMin)}`,
      changes: km > 120 ? 1 : 0,
      convenience: 5,
      complexity: 1,
      costEstimate: km > 120 ? "≈ €39–89 with Sparpreis (book early)" : "≈ €12–24 regional fare",
      deutschlandticketFriendly: km <= 120,
      note: "The smoothest door-to-door option for this distance.",
      isDemo: !isTransportLive(),
    },
    {
      id: "car",
      mode: "car",
      label: "By car",
      summary: `Freedom to reach quieter corners around ${destination.region}.`,
      durationLabel: `≈ ${formatDuration(Math.round(baseMin * 0.95))}`,
      changes: 0,
      convenience: 4,
      complexity: 2,
      costEstimate: `≈ €${Math.round(km * 0.22 * 2)} fuel return + parking`,
      deutschlandticketFriendly: false,
      note: "Best if you want spontaneous stops or are travelling as a family.",
      isDemo: !isTransportLive(),
    },
  ];

  if (preference === "Deutschlandticket / regional trains only") {
    return options.filter((o) => o.deutschlandticketFriendly);
  }
  if (preference === "Car") {
    return [options[2], options[1]];
  }
  return options;
}

export const transportMeta = {
  name: "Public transport (GTFS / Transitous / MOTIS / DB)",
  purpose: "Germany-wide routing with regional, fast-train and car comparisons.",
  endpoint: MOTIS_ENDPOINT,
  note: "Prototype values are demo estimates, not live timetable data.",
};
