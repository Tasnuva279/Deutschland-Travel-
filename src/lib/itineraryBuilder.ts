import type {
  Destination,
  ItineraryDay,
  PointOfInterest,
  TripPreferences,
  WalkingLevel,
} from "@/types";

function pick<T>(arr: T[], i: number): T | undefined {
  if (arr.length === 0) return undefined;
  return arr[i % arr.length];
}

function walkingForDay(d: Destination, dayIndex: number, total: number): WalkingLevel {
  if (dayIndex === 0) return d.hikingDifficulty === "hard" ? "moderate" : "light";
  if (dayIndex === total - 1) return "moderate";
  switch (d.hikingDifficulty) {
    case "hard":
      return "demanding";
    case "moderate":
      return "active";
    case "easy":
      return "moderate";
    default:
      return "light";
  }
}

function lunchLine(d: Destination, dayIndex: number): string {
  const ideas = [
    `A relaxed lunch in a ${d.region} café — try something regional and warm.`,
    `Pause at a bakery or Gasthaus near the centre; nothing rushed.`,
    `Pack a small picnic for a bench with a view, or find a quiet local spot.`,
    `A long, easy lunch — this is a day to slow down, not to tick boxes.`,
  ];
  return ideas[dayIndex % ideas.length];
}

function eveningLine(d: Destination, dayIndex: number): string {
  const ideas = [
    `Wind down with a gentle stroll through ${d.name} as the light softens.`,
    `Dinner somewhere unhurried, then an early, restful evening.`,
    `Catch the last of the day from a quiet viewpoint before dinner.`,
    `A calm evening — a glass of something local and an early night.`,
  ];
  return ideas[dayIndex % ideas.length];
}

function travelNote(d: Destination, dayIndex: number): string {
  if (dayIndex === 0) {
    return d.publicTransportFriendlyScore >= 60
      ? `Arrival day — the centre is easy to reach and walkable once you are here.`
      : `Arrival day — settle in first; a car or local bus helps for the wider sights.`;
  }
  return d.publicTransportFriendlyScore >= 60
    ? `Short local hops only — regional connections keep the day calm.`
    : `Keep distances short today; cluster nearby stops together.`;
}

/**
 * Builds a believable, warm day-by-day itinerary for any destination,
 * adapting to the requested number of days and the traveller's mood.
 */
export function buildItinerary(
  d: Destination,
  days: number,
  prefs?: TripPreferences,
): ItineraryDay[] {
  const total = Math.max(1, Math.min(days || d.idealDays[0] || 3, 7));
  const highlights: PointOfInterest[] = [];
  const maxLen = Math.max(d.topPOIs.length, d.hiddenGems.length);
  for (let i = 0; i < maxLen; i++) {
    if (d.topPOIs[i]) highlights.push(d.topPOIs[i]);
    if (d.hiddenGems[i]) highlights.push(d.hiddenGems[i]);
  }
  const wantsHidden =
    prefs?.hiddenGemAppetite === "hidden" || prefs?.resultStyle === "Hidden-gem plan";
  const ordered = wantsHidden ? [...d.hiddenGems, ...d.topPOIs] : highlights;

  const out: ItineraryDay[] = [];
  for (let i = 0; i < total; i++) {
    const morningPoi = pick(ordered, i * 2);
    const afternoonPoi = pick(ordered, i * 2 + 1);
    const backupGem = pick(d.hiddenGems, i + 1);

    const title =
      i === 0
        ? `Arrive & ease into ${d.name}`
        : i === total - 1
          ? `A gentle last morning`
          : morningPoi
            ? `${morningPoi.name} & around`
            : `Explore ${d.region}`;

    out.push({
      day: i + 1,
      title,
      morning: morningPoi
        ? `Start at ${morningPoi.name} — ${morningPoi.why}`
        : `An easy morning wandering the heart of ${d.name}.`,
      lunch: lunchLine(d, i),
      afternoon: afternoonPoi
        ? `In the afternoon, head to ${afternoonPoi.name}. ${afternoonPoi.why}`
        : `Free afternoon to follow whatever caught your eye in the morning.`,
      evening: eveningLine(d, i),
      optionalBackup: backupGem
        ? `If you have energy: ${backupGem.name} — ${backupGem.why}`
        : `Optional: a slow café hour and some people-watching.`,
      rainBackup:
        d.rainyDayOptions[i % Math.max(1, d.rainyDayOptions.length)] ??
        `A small museum and a long café stop keep a wet afternoon cosy.`,
      walkingLevel: walkingForDay(d, i, total),
      travelNotes: travelNote(d, i),
      whyThisMatters:
        i === 0
          ? `The first day stays light on purpose, so the trip starts calm rather than rushed.`
          : morningPoi
            ? `${morningPoi.name} is one of the moments that makes this route feel like ${d.name}, not just anywhere.`
            : `A breathing-room day — the kind that makes a short trip feel longer.`,
    });
  }
  return out;
}
