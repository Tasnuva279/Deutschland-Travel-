// ============================================================================
// OpenStreetMap / Overpass adapter
// Tourism POIs, museums, viewpoints, castles, parks, lakes, trails, stations.
// We build real Overpass queries but serve cached seed data in the prototype
// to avoid hammering the public Overpass API.
// ============================================================================
import type { Coordinates, Destination, PointOfInterest } from "@/types";

const OVERPASS_ENDPOINT = "https://overpass-api.de/api/interpreter";

type OsmTourismKind =
  | "attraction"
  | "viewpoint"
  | "castle"
  | "museum"
  | "park"
  | "water"
  | "artwork";

/** Build an Overpass QL query for tourism POIs around a coordinate. */
export function buildOverpassQuery(
  center: Coordinates,
  radiusMeters = 4000,
  kinds: OsmTourismKind[] = ["attraction", "viewpoint", "castle", "museum"],
): string {
  const selectors = kinds
    .map((k) => {
      switch (k) {
        case "viewpoint":
          return `node["tourism"="viewpoint"](around:${radiusMeters},${center.lat},${center.lng});`;
        case "castle":
          return `node["historic"="castle"](around:${radiusMeters},${center.lat},${center.lng});`;
        case "museum":
          return `node["tourism"="museum"](around:${radiusMeters},${center.lat},${center.lng});`;
        case "park":
          return `way["leisure"="park"](around:${radiusMeters},${center.lat},${center.lng});`;
        case "water":
          return `way["natural"="water"](around:${radiusMeters},${center.lat},${center.lng});`;
        case "artwork":
          return `node["tourism"="artwork"](around:${radiusMeters},${center.lat},${center.lng});`;
        default:
          return `node["tourism"="attraction"](around:${radiusMeters},${center.lat},${center.lng});`;
      }
    })
    .join("\n  ");
  return `[out:json][timeout:25];\n(\n  ${selectors}\n);\nout body 40;`;
}

/**
 * Prototype: returns cached seed POIs. The query is built (above) so the data
 * path is real, but we don't fire it during the demo for stability.
 */
export async function getCachedOsmPOIs(
  destination: Destination,
): Promise<{ pois: PointOfInterest[]; query: string; source: "cache" }> {
  const query = buildOverpassQuery(destination.coordinates);
  return { pois: destination.topPOIs, query, source: "cache" };
}

export const osmOverpassMeta = {
  name: "OpenStreetMap / Overpass",
  purpose:
    "Tourism POIs, museums, viewpoints, castles, parks, lakes, trails and stations.",
  endpoint: OVERPASS_ENDPOINT,
  attribution: "© OpenStreetMap contributors (ODbL)",
};
