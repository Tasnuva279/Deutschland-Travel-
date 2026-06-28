import type { Destination } from "@/types";
import batch1 from "./destinations/batch-1.json";
import batch2 from "./destinations/batch-2.json";
import batch3 from "./destinations/batch-3.json";
import batch4 from "./destinations/batch-4.json";
import batch5 from "./destinations/batch-5.json";
import batch6 from "./destinations/batch-6.json";
import { DESTINATION_PHOTOS } from "./destinationPhotos";

// Curated Germany-only destination dataset (36 places across moods & regions).
// Authored as JSON batches; cast to the Destination contract here.
const RAW = [
  ...batch1,
  ...batch2,
  ...batch3,
  ...batch4,
  ...batch5,
  ...batch6,
] as unknown as Destination[];

// Attach real, freely-licensed Wikimedia Commons photos (with attribution).
// Destinations without a fetched photo keep their generated scenery.
export const DESTINATIONS: Destination[] = RAW.map((d) => {
  const photo = DESTINATION_PHOTOS[d.id];
  return photo ? { ...d, heroImage: photo } : d;
});

export function getDestinationById(id: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}
