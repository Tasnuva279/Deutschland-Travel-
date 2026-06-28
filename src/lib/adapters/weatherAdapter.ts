// ============================================================================
// Weather adapter — DWD / Bright Sky style
// Weather-aware planning. Falls back to a deterministic seasonal mock so the
// prototype always shows a believable, stable forecast (labelled "demo").
// ============================================================================
import type { Destination, Season, WeatherDay, WeatherInsight } from "@/types";

const BRIGHT_SKY = "https://api.brightsky.dev/weather"; // placeholder

export function isWeatherLive(): boolean {
  return Boolean(import.meta.env.VITE_BRIGHTSKY_ENABLED);
}

// Small deterministic hash so the same destination always gets the same demo.
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const SEASON_PROFILE: Record<
  Season,
  { high: number; low: number; rainBias: number; conditions: WeatherDay["condition"][] }
> = {
  spring: { high: 16, low: 6, rainBias: 35, conditions: ["partly-cloudy", "sunny", "light-rain"] },
  summer: { high: 25, low: 14, rainBias: 22, conditions: ["sunny", "partly-cloudy", "light-rain"] },
  autumn: { high: 14, low: 6, rainBias: 45, conditions: ["cloudy", "light-rain", "partly-cloudy"] },
  winter: { high: 4, low: -2, rainBias: 50, conditions: ["cloudy", "snow", "light-rain"] },
};

const DAY_LABELS = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];

export function currentSeason(month: number): Season {
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

export async function getWeatherInsight(
  destination: Destination,
  days: number,
  season?: Season,
): Promise<WeatherInsight> {
  const useSeason: Season = season ?? destination.bestSeasons[0] ?? "summer";
  const profile = SEASON_PROFILE[useSeason];
  const seed = hash(destination.id + useSeason);
  const sensitivity = destination.weatherSensitivity;

  const forecast: WeatherDay[] = [];
  const count = Math.max(2, Math.min(days, 5));
  for (let i = 0; i < count; i++) {
    const r = (seed >> (i * 3)) % 100;
    const rainChance = Math.min(
      90,
      Math.max(5, Math.round(profile.rainBias + (r - 50) * 0.5)),
    );
    const condition =
      rainChance > 60
        ? useSeason === "winter"
          ? "snow"
          : "rain"
        : profile.conditions[(seed + i) % profile.conditions.length];
    forecast.push({
      dayLabel: DAY_LABELS[i],
      condition,
      tempHigh: profile.high + ((r % 5) - 2),
      tempLow: profile.low + ((r % 4) - 1),
      rainChance,
    });
  }

  const wettest = [...forecast].sort((a, b) => b.rainChance - a.rainChance)[0];
  const driest = [...forecast].sort((a, b) => a.rainChance - b.rainChance)[0];

  const packSuggestion = buildPackList(useSeason, sensitivity);
  const warning =
    wettest && wettest.rainChance > 65
      ? `Heavier rain likely around ${wettest.dayLabel}. Keep the indoor route handy.`
      : undefined;

  return {
    destinationName: destination.name,
    season: useSeason,
    forecast,
    bestOutdoorWindow: driest
      ? `${driest.dayLabel} looks brightest — save the big outdoor highlight for then.`
      : "Mornings tend to be calmest for outdoor highlights.",
    rainBackup:
      destination.rainyDayOptions[0] ??
      "A cosy café and a small museum keep a wet afternoon gentle.",
    warning,
    packSuggestion,
    isDemo: !isWeatherLive(),
  };
}

function buildPackList(season: Season, sensitivity: number): string[] {
  const base: string[] = [];
  if (season === "winter") base.push("Warm layers", "Waterproof boots", "Gloves");
  else if (season === "autumn") base.push("Light rain jacket", "Warm layer", "Comfortable shoes");
  else if (season === "spring") base.push("Light jacket", "Compact umbrella", "Walking shoes");
  else base.push("Sun protection", "Light layer for evenings", "Refillable water bottle");
  if (sensitivity > 60) base.push("A flexible indoor backup plan");
  return base;
}

export const weatherMeta = {
  name: "Weather (DWD / Bright Sky)",
  purpose: "Weather-aware planning with best outdoor windows and rain backups.",
  api: BRIGHT_SKY,
};
