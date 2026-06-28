import type { Destination, SampleItinerary, TripPreferences } from "@/types";
import { buildItinerary } from "@/lib/itineraryBuilder";

/**
 * Sample itineraries are generated on demand from each destination's curated
 * POIs, so every destination has a coherent plan that adapts to the chosen
 * number of days and the traveller's mood.
 */
export function buildSampleItinerary(
  destination: Destination,
  days: number,
  prefs?: TripPreferences,
): SampleItinerary {
  const itineraryDays = buildItinerary(destination, days, prefs);
  return {
    id: `itin-${destination.id}-${days}d`,
    destinationId: destination.id,
    title: `${destination.name} · ${itineraryDays.length}-day plan`,
    summary: destination.tagline,
    totalDays: itineraryDays.length,
    days: itineraryDays,
  };
}
