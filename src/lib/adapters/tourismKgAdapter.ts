// ============================================================================
// Open Data Germany Tourism (Knowledge Graph) adapter
// Official German tourism POIs, tours, sights, events, restaurants, hotels.
// Falls back to curated local seed data when no API key is configured.
// ============================================================================
import type { Destination, PointOfInterest } from "@/types";

const API_BASE = "https://open-data-germany.org/api/v1"; // placeholder
const API_KEY = import.meta.env.VITE_GERMANY_TOURISM_KG_API_KEY as string | undefined;

export function isTourismKgLive(): boolean {
  return Boolean(API_KEY);
}

/**
 * Returns curated POIs for a destination. With a real key this would call the
 * Germany Tourism Knowledge Graph; without one it serves the seed data so the
 * prototype stays stable and offline-friendly.
 */
export async function getDestinationPOIs(
  destination: Destination,
): Promise<{ poations: PointOfInterest[]; source: "live" | "seed" }> {
  if (!API_KEY) {
    return { poations: [...destination.topPOIs, ...destination.hiddenGems], source: "seed" };
  }
  try {
    const res = await fetch(
      `${API_BASE}/destinations/${encodeURIComponent(destination.id)}/pois`,
      { headers: { Authorization: `Bearer ${API_KEY}` } },
    );
    if (!res.ok) throw new Error(`tourism-kg ${res.status}`);
    const data = (await res.json()) as { pois: PointOfInterest[] };
    return { poations: data.pois, source: "live" };
  } catch {
    return { poations: [...destination.topPOIs, ...destination.hiddenGems], source: "seed" };
  }
}

export const tourismKgMeta = {
  name: "Open Data Germany Tourism (Knowledge Graph)",
  purpose: "Official German tourism POIs, tours, sights, events, restaurants, hotels.",
  envKey: "VITE_GERMANY_TOURISM_KG_API_KEY",
};
