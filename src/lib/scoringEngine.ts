// ============================================================================
// Deutschland Kompass AI — transparent matching engine
// Weights: mood 30 · travel convenience 20 · days fit 15 · weather 15 ·
//          group 10 · budget 5 · gem/classic balance 5
// ============================================================================
import type {
  Destination,
  MoodTag,
  PlanType,
  Recommendation,
  ScoreBreakdown,
  Season,
  TripPreferences,
  WalkingLevel,
} from "@/types";
import { findCity } from "@/data/germanCities";
import {
  distanceComfortToMinutes,
  estimateTravelMinutes,
  formatDuration,
  haversineKm,
} from "@/lib/geo";

const MONTHS: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};

function seasonFromMonth(m: number): Season {
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

export function seasonFromPreferences(prefs: TripPreferences): Season {
  if (prefs.startDate) {
    const m = new Date(prefs.startDate).getMonth() + 1;
    if (!Number.isNaN(m)) return seasonFromMonth(m);
  }
  if (prefs.dateWindow) {
    const w = prefs.dateWindow.toLowerCase();
    for (const key of Object.keys(MONTHS)) {
      if (w.includes(key)) return seasonFromMonth(MONTHS[key]);
    }
    if (w.includes("weekend") || w.includes("now")) {
      return seasonFromMonth(new Date().getMonth() + 1);
    }
  }
  return seasonFromMonth(new Date().getMonth() + 1);
}

// --- Mood affinity ----------------------------------------------------------

function natureish(d: Destination): number {
  return d.natureScore / 100;
}

function moodAffinity(d: Destination, tag: MoodTag): number {
  if (d.moodTags.includes(tag)) return 1;
  switch (tag) {
    case "Mountains":
      return d.destinationType === "alps" ? 0.7 : natureish(d) * 0.4;
    case "Lakes":
      return d.destinationType === "lake" ? 0.7 : natureish(d) * 0.35;
    case "Forest":
    case "Quiet nature":
    case "Hiking":
    case "Waterfalls":
      return natureish(d) * 0.55;
    case "Castles":
    case "History":
      return (d.historyScore / 100) * 0.55;
    case "Museums":
      return (d.cultureScore / 100) * 0.5;
    case "Old towns":
    case "Villages":
      return (d.cultureScore / 100) * 0.5;
    case "Big city vibe":
      return (d.cityVibeScore / 100) * 0.6;
    case "Beach / island":
      return d.destinationType === "coast" ? 0.7 : 0.05;
    case "Scenic train journey":
      return (d.publicTransportFriendlyScore / 100) * 0.5;
    case "Romantic escape":
      return (d.cultureScore / 100) * 0.35 + natureish(d) * 0.2;
    case "Family-friendly":
      return (d.familyFriendlyScore / 100) * 0.5;
    case "Hidden gems":
      return (d.hiddenGemScore / 100) * 0.7;
    case "Must-see classics":
      return (d.mustSeeScore / 100) * 0.7;
    default:
      return 0.2;
  }
}

// --- Component scores --------------------------------------------------------

function scoreMood(d: Destination, prefs: TripPreferences): number {
  const tags = prefs.moodTags ?? [];
  if (tags.length === 0) return 0.6 * 30;
  const avg = tags.reduce((sum, t) => sum + moodAffinity(d, t), 0) / tags.length;
  return avg * 30;
}

export function travelMinutesFor(d: Destination, startingCity: string): number {
  const city = findCity(startingCity);
  if (!city) return estimateTravelMinutes(220);
  return estimateTravelMinutes(haversineKm(city.coordinates, d.coordinates));
}

export function travelKmFor(d: Destination, startingCity: string): number {
  const city = findCity(startingCity);
  if (!city) return 220;
  return haversineKm(city.coordinates, d.coordinates);
}

function scoreTravel(d: Destination, prefs: TripPreferences): number {
  const travelMin = travelMinutesFor(d, prefs.startingCity);
  const comfortMin = distanceComfortToMinutes(prefs.distanceComfort);
  const timeScore =
    travelMin <= comfortMin
      ? 1
      : Math.max(0, 1 - (travelMin - comfortMin) / (comfortMin || 60));
  const wantsTransit =
    prefs.transportPreference === "Deutschlandticket / regional trains only" ||
    prefs.transportPreference === "Cheapest reasonable option";
  const ptWeight = wantsTransit ? 0.4 : 0.2;
  const ptScore = d.publicTransportFriendlyScore / 100;
  const blended = timeScore * (1 - ptWeight) + ptScore * ptWeight;
  return blended * 20;
}

function scoreDays(d: Destination, prefs: TripPreferences): number {
  const days = prefs.days || 3;
  if (d.idealDays.includes(days)) return 15;
  const nearest = d.idealDays.reduce(
    (best, x) => Math.min(best, Math.abs(x - days)),
    99,
  );
  return Math.max(0, 1 - nearest * 0.28) * 15;
}

function scoreWeather(d: Destination, prefs: TripPreferences): number {
  const season = seasonFromPreferences(prefs);
  const seasonOk = d.bestSeasons.includes(season) ? 1 : 0.5;
  let sensitivityScore = 1;
  if (prefs.weatherSensitivity === "Avoid rain-heavy plans") {
    sensitivityScore = 1 - (d.weatherSensitivity / 100) * 0.6;
  } else if (prefs.weatherSensitivity === "Indoor backup needed") {
    sensitivityScore = d.rainyDayOptions.length >= 2 ? 1 : 0.7;
  } else if (prefs.weatherSensitivity === "Outdoor-first") {
    sensitivityScore = d.bestSeasons.includes(season) ? 1 : 0.6;
  } else {
    sensitivityScore = 0.9; // weather doesn't matter much
  }
  return ((seasonOk * 0.6 + sensitivityScore * 0.4)) * 15;
}

function scoreGroup(d: Destination, prefs: TripPreferences): number {
  let base: number;
  switch (prefs.groupType) {
    case "Family":
    case "Family with children":
      base = d.familyFriendlyScore;
      break;
    case "Solo":
    case "Workation / slow travel":
      base = d.soloFriendlyScore;
      break;
    case "Senior-friendly":
      base =
        (d.hikingDifficulty === "none" || d.hikingDifficulty === "easy" ? 80 : 45) +
        (d.heightExposure === "none" || d.heightExposure === "low" ? 15 : 0);
      break;
    case "Couple":
      base = 70 + (d.cultureScore + d.natureScore) / 20;
      break;
    case "Friends":
      base = 65 + d.cityVibeScore / 6;
      break;
    default:
      base = 70;
  }
  return Math.min(100, base) / 100 * 10;
}

function scoreBudget(d: Destination, prefs: TripPreferences): number {
  const wanted =
    prefs.budget === "Very low budget"
      ? "low"
      : prefs.budget === "Comfortable budget"
        ? "moderate"
        : prefs.budget === "Premium but reasonable"
          ? "premium"
          : prefs.budget === "Special experience allowed"
            ? "luxury"
            : "moderate";
  const order = ["low", "moderate", "premium", "luxury"];
  const diff = Math.abs(order.indexOf(wanted) - order.indexOf(d.estimatedBudget));
  return Math.max(0, 1 - diff * 0.34) * 5;
}

function scoreGemBalance(d: Destination, prefs: TripPreferences): number {
  const appetite =
    prefs.hiddenGemAppetite ??
    (prefs.resultStyle === "Hidden-gem plan"
      ? "hidden"
      : prefs.resultStyle === "Maximum sightseeing plan"
        ? "famous"
        : "balanced");
  if (appetite === "hidden") return (d.hiddenGemScore / 100) * 5;
  if (appetite === "famous") return (d.mustSeeScore / 100) * 5;
  return ((d.hiddenGemScore + d.mustSeeScore) / 200) * 5;
}

// Physical-comfort penalties (respect constraints the user asked for).
function physicalPenalty(d: Destination, prefs: TripPreferences): number {
  let penalty = 0;
  const p = prefs.physicalComfort ?? [];
  const wantsEasy = p.includes("very-easy") || p.includes("moderate");
  const hardHike = d.hikingDifficulty === "hard";
  const moderateHike = d.hikingDifficulty === "moderate";
  if ((p.includes("avoid-steep") || p.includes("accessible")) && hardHike) penalty += 14;
  if (p.includes("avoid-heights") && d.heightExposure === "high") penalty += 12;
  if (p.includes("stroller-friendly") && hardHike) penalty += 10;
  if (p.includes("accessible") && d.heightExposure === "high") penalty += 8;
  if (wantsEasy && hardHike) penalty += 8;
  if (wantsEasy && moderateHike) penalty += 3;
  return penalty;
}

function ideaBoost(d: Destination, prefs: TripPreferences): number {
  if (!prefs.existingIdea) return 0;
  const q = prefs.existingIdea.trim().toLowerCase();
  if (q.length < 3 || q.includes("don't know") || q.includes("dont know")) return 0;
  const haystack = `${d.name} ${d.region} ${d.federalState}`.toLowerCase();
  if (haystack.includes(q) || q.includes(d.name.toLowerCase())) return 22;
  if (q.includes(d.region.toLowerCase()) || q.includes(d.federalState.toLowerCase())) return 12;
  return 0;
}

// --- Public API --------------------------------------------------------------

export function scoreDestination(d: Destination, prefs: TripPreferences): ScoreBreakdown {
  const moodMatch = scoreMood(d, prefs);
  const travelConvenience = scoreTravel(d, prefs);
  const daysFit = scoreDays(d, prefs);
  const weatherFit = scoreWeather(d, prefs);
  const groupSuitability = scoreGroup(d, prefs);
  const budgetFit = scoreBudget(d, prefs);
  const gemBalance = scoreGemBalance(d, prefs);
  const raw =
    moodMatch + travelConvenience + daysFit + weatherFit + groupSuitability + budgetFit + gemBalance;
  const total = Math.max(
    0,
    Math.min(100, raw - physicalPenalty(d, prefs) + ideaBoost(d, prefs)),
  );
  return {
    moodMatch: round(moodMatch),
    travelConvenience: round(travelConvenience),
    daysFit: round(daysFit),
    weatherFit: round(weatherFit),
    groupSuitability: round(groupSuitability),
    budgetFit: round(budgetFit),
    gemBalance: round(gemBalance),
    total: round(total),
  };
}

function round(n: number): number {
  return Math.round(n * 10) / 10;
}

function walkingFromDifficulty(d: Destination): WalkingLevel {
  switch (d.hikingDifficulty) {
    case "none":
      return "light";
    case "easy":
      return "moderate";
    case "moderate":
      return "active";
    default:
      return "demanding";
  }
}

function weatherFitLabel(score: number): Recommendation["weatherFit"] {
  if (score >= 12) return "excellent";
  if (score >= 9) return "good";
  return "fair";
}

function buildWhy(d: Destination, prefs: TripPreferences, s: ScoreBreakdown): string[] {
  const why: string[] = [];
  if (s.moodMatch >= 22 && prefs.moodTags.length)
    why.push(`It leans into your mood: ${prefs.moodTags.slice(0, 3).join(", ").toLowerCase()}.`);
  if (s.travelConvenience >= 15)
    why.push(`The journey from ${prefs.startingCity} stays comfortable for ${prefs.days} days.`);
  if (s.daysFit >= 12) why.push(`${prefs.days} days is a natural fit here — not rushed, not thin.`);
  if (s.weatherFit >= 11) why.push(`The season suits it, with easy indoor backups if rain rolls in.`);
  if (
    (prefs.groupType === "Family with children" || prefs.groupType === "Senior-friendly") &&
    s.groupSuitability >= 7
  )
    why.push(`It is gentle and well-suited to a ${prefs.groupType.toLowerCase()} group.`);
  if (prefs.physicalComfort?.includes("avoid-steep") && d.hikingDifficulty !== "hard")
    why.push(`No steep or stressful climbs — the walking stays kind.`);
  if (prefs.existingIdea && ideaBoost(d, prefs) > 0)
    why.push(`It matches the area you had in mind: ${prefs.existingIdea}.`);
  if (why.length < 3) why.push(d.tagline);
  return why.slice(0, 5);
}

function titleFor(d: Destination, planType: PlanType, prefs: TripPreferences): string {
  const days = prefs.days || d.idealDays[0] || 3;
  const pace =
    prefs.resultStyle === "Relaxed slow plan" || prefs.moodTags.includes("Quiet nature")
      ? "Slow"
      : prefs.resultStyle === "Maximum sightseeing plan"
        ? "Highlights"
        : "";
  const flavour =
    planType === "hidden-gem"
      ? "Hidden-Gem"
      : planType === "comfort"
        ? "Easy"
        : d.natureScore >= d.cultureScore
          ? "Nature"
          : "Culture";
  return [`${d.name}`, pace, flavour, `${days}-Day Escape`].filter(Boolean).join(" ");
}

export function buildRecommendation(
  d: Destination,
  prefs: TripPreferences,
  planType: PlanType,
  planTypeLabel: string,
  index = 0,
  scoreOverride?: ScoreBreakdown,
): Recommendation {
  const s = scoreOverride ?? scoreDestination(d, prefs);
  const travelMin = travelMinutesFor(d, prefs.startingCity);
  const mode =
    prefs.transportPreference === "Car"
      ? "by car"
      : travelKmFor(d, prefs.startingCity) > 120
        ? "by fast train"
        : "by regional train";
  return {
    id: `rec-${planType}-${d.id}-${index}`,
    destination: d,
    planType,
    planTypeLabel,
    title: titleFor(d, planType, prefs),
    emotionalReason: d.tagline,
    bestForTags: d.bestFor.slice(0, 3),
    days: prefs.days || d.idealDays[0] || 3,
    travelMinutes: travelMin,
    travelDistanceLabel: `≈ ${formatDuration(travelMin)} ${mode}`,
    mainMoodMatch: prefs.moodTags[0] ?? d.moodTags[0] ?? "Balanced",
    weatherFit: weatherFitLabel(s.weatherFit),
    budgetLevel: d.estimatedBudget,
    difficulty: walkingFromDifficulty(d),
    hiddenGemScore: d.hiddenGemScore,
    mustSeeScore: d.mustSeeScore,
    score: s,
    whyHighlights: buildWhy(d, prefs, s),
  };
}

export function generateRecommendations(
  prefs: TripPreferences,
  destinations: Destination[],
): Recommendation[] {
  const scored = destinations
    .map((d) => ({ d, s: scoreDestination(d, prefs) }))
    .sort((a, b) => b.s.total - a.s.total);

  if (scored.length === 0) return [];

  const best = scored[0];
  const pool = scored.slice(0, Math.min(8, scored.length));

  const hidden =
    pool.find((x) => x.d.id !== best.d.id && x.d.hiddenGemScore >= 60) ??
    pool.find((x) => x.d.id !== best.d.id) ??
    best;

  const comfort =
    pool.find(
      (x) =>
        x.d.id !== best.d.id &&
        x.d.id !== hidden.d.id &&
        x.d.publicTransportFriendlyScore >= 55 &&
        (x.d.hikingDifficulty === "none" || x.d.hikingDifficulty === "easy"),
    ) ??
    pool.find((x) => x.d.id !== best.d.id && x.d.id !== hidden.d.id) ??
    best;

  const chosen: { d: Destination; s: ScoreBreakdown; type: PlanType; label: string }[] = [
    { ...best, type: "best-match", label: "Best Match" },
    { ...hidden, type: "hidden-gem", label: "Hidden Gem Route" },
    { ...comfort, type: "comfort", label: "Comfort & Convenience" },
  ];

  return chosen.map(({ d, s, type, label }, i) =>
    buildRecommendation(d, prefs, type, label, i, s),
  );
}

const PLAN_LABELS: Record<PlanType, string> = {
  "best-match": "Best Match",
  "hidden-gem": "Hidden Gem Route",
  comfort: "Comfort & Convenience",
};

/** Default preferences when a plan is opened directly (e.g. after a refresh). */
export function defaultPreferencesFor(d: Destination): TripPreferences {
  return {
    mode: "flexible",
    days: d.idealDays[0] ?? 3,
    startingCity: d.startingCityFit[0] ?? "Berlin",
    moodTags: d.moodTags.slice(0, 3),
    physicalComfort: ["moderate"],
    tripLength: "3 days",
  };
}

/** Resolve a destination + recommendation from a recommendation id alone. */
export function recommendationFromId(
  id: string,
  destinations: Destination[],
  prefs?: TripPreferences,
): Recommendation | null {
  const d = destinations.find((x) => id.includes(x.id));
  if (!d) return null;
  const type: PlanType = id.includes("hidden-gem")
    ? "hidden-gem"
    : id.includes("comfort")
      ? "comfort"
      : "best-match";
  const p = prefs ?? defaultPreferencesFor(d);
  return buildRecommendation(d, p, type, PLAN_LABELS[type], 0);
}
