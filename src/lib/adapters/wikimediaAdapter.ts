// ============================================================================
// Wikidata / Wikimedia Commons adapter
// Structured destination facts + public images with proper attribution.
// Every image carries author, license, source name and source link.
// ============================================================================
import type { ImageAttribution } from "@/types";

const COMMONS_API = "https://commons.wikimedia.org/w/api.php"; // placeholder

export function isWikimediaLive(): boolean {
  return Boolean(import.meta.env.VITE_WIKIMEDIA_ENABLED);
}

/** Build a Commons file page link from a file title. */
export function commonsFileLink(fileTitle: string): string {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileTitle)}`;
}

/** A safe, human-readable one-line credit for an image. */
export function attributionLine(att: ImageAttribution): string {
  return `${att.author} · ${att.license} · ${att.sourceName}`;
}

/**
 * In the prototype the attribution travels with the seed destination. With a
 * live key this would resolve the freshest Commons image + license metadata.
 */
export async function resolveImage(att: ImageAttribution): Promise<ImageAttribution> {
  return att;
}

export const wikimediaMeta = {
  name: "Wikidata / Wikimedia Commons",
  purpose: "Structured destination facts, historical metadata and freely licensed images.",
  api: COMMONS_API,
  note: "No copyrighted, scraped, or Google/Tripadvisor images are used.",
};
