// ============================================================================
// Deutschland Kompass AI — shared type contract
// Every component, page, adapter and data file imports from here.
// ============================================================================

// ----- Preference vocabulary -------------------------------------------------

export type TripMode = "fixed" | "flexible";

export type MoodTag =
  | "Mountains"
  | "Lakes"
  | "Forest"
  | "Waterfalls"
  | "Castles"
  | "Old towns"
  | "Big city vibe"
  | "History"
  | "Museums"
  | "Beach / island"
  | "Villages"
  | "Hiking"
  | "Scenic train journey"
  | "Romantic escape"
  | "Quiet nature"
  | "Family-friendly"
  | "Hidden gems"
  | "Must-see classics";

export type GroupType =
  | "Solo"
  | "Couple"
  | "Friends"
  | "Family"
  | "Family with children"
  | "Senior-friendly"
  | "Workation / slow travel";

export type TransportPreference =
  | "Deutschlandticket / regional trains only"
  | "ICE / long-distance train allowed"
  | "Car"
  | "Flight inside Germany"
  | "Bus"
  | "Mixed transport"
  | "Cheapest reasonable option"
  | "Most convenient option";

export type DistanceComfort =
  | "Under 1 hour"
  | "1–2 hours"
  | "2–4 hours"
  | "4–6 hours"
  | "I can travel far for something special";

// Physical comfort is multi-select: one tolerance level + optional constraints.
export type PhysicalToken =
  | "very-easy"
  | "moderate"
  | "medium-hike"
  | "serious-hike"
  | "avoid-steep"
  | "avoid-heights"
  | "stroller-friendly"
  | "accessible";

export type BudgetFeeling =
  | "Very low budget"
  | "Comfortable budget"
  | "Premium but reasonable"
  | "Special experience allowed";

export type WeatherSensitivity =
  | "Avoid rain-heavy plans"
  | "Indoor backup needed"
  | "Outdoor-first"
  | "Weather does not matter much";

export type ResultStyle =
  | "Balanced plan"
  | "Nature-heavy plan"
  | "Culture-heavy plan"
  | "Hidden-gem plan"
  | "Relaxed slow plan"
  | "Maximum sightseeing plan"
  | "Family-safe plan"
  | "Budget-first plan";

export type TripLength =
  | "Day trip"
  | "2 days"
  | "3 days"
  | "4–5 days"
  | "1 week"
  | "Not sure";

export type Season = "spring" | "summer" | "autumn" | "winter";

export type HikingDifficulty = "none" | "easy" | "moderate" | "hard";
export type HeightExposure = "none" | "low" | "moderate" | "high";
export type BudgetLevel = "low" | "moderate" | "premium" | "luxury";
export type CrowdLevel = "quiet" | "moderate" | "busy";

export type DestinationType =
  | "nature"
  | "city"
  | "coast"
  | "alps"
  | "old-town"
  | "wine-region"
  | "lake";

// ----- Images & attribution --------------------------------------------------

export interface ImageAttribution {
  imageUrl: string;
  author: string;
  license: string;
  sourceName: string; // e.g. "Wikimedia Commons"
  sourceLink: string;
}

// ----- Points of interest ----------------------------------------------------

export interface PointOfInterest {
  name: string;
  type: string; // "Castle", "Viewpoint", "Museum", "Lake", ...
  why: string; // why it matters / why it is special
  practicalNote?: string; // must-see practical info
  bestTime?: string; // hidden gem best time to visit
  crowdLevel?: CrowdLevel;
  image?: ImageAttribution;
  coordinates?: Coordinates;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

// ----- Itineraries -----------------------------------------------------------

export type WalkingLevel = "light" | "moderate" | "active" | "demanding";

export interface ItineraryDay {
  day: number;
  title: string;
  morning: string;
  lunch: string;
  afternoon: string;
  evening: string;
  optionalBackup: string;
  rainBackup: string;
  walkingLevel: WalkingLevel;
  travelNotes: string;
  whyThisMatters: string;
}

export interface SampleItinerary {
  id: string;
  destinationId: string;
  title: string;
  summary: string;
  totalDays: number;
  days: ItineraryDay[];
}

// ----- Destination (seed data shape) ----------------------------------------

export interface Destination {
  id: string;
  name: string;
  federalState: string; // Bundesland
  region: string;
  destinationType: DestinationType;
  tagline: string; // short emotional one-liner
  summary: string; // 2–3 sentence AI-style emotional summary
  moodTags: MoodTag[];
  bestFor: string[];
  avoidIf: string[];
  idealDays: number[]; // e.g. [2,3,4]
  startingCityFit: string[]; // cities this pairs well with
  // 0–100 scores
  publicTransportFriendlyScore: number;
  familyFriendlyScore: number;
  soloFriendlyScore: number;
  hiddenGemScore: number;
  mustSeeScore: number;
  natureScore: number;
  cultureScore: number;
  historyScore: number;
  cityVibeScore: number;
  hikingDifficulty: HikingDifficulty;
  heightExposure: HeightExposure;
  weatherSensitivity: number; // 0 (weatherproof) – 100 (very weather dependent)
  bestSeasons: Season[];
  estimatedBudget: BudgetLevel;
  heroImage: ImageAttribution;
  topPOIs: PointOfInterest[]; // must-see classics
  hiddenGems: PointOfInterest[];
  rainyDayOptions: string[];
  coordinates: Coordinates;
}

// ----- The questionnaire result (user preferences) --------------------------

export interface TripPreferences {
  mode: TripMode;
  // fixed
  startDate?: string;
  endDate?: string;
  // flexible
  dateWindow?: string;
  tripLength?: TripLength;
  // shared
  days: number;
  startingCity: string;
  existingIdea?: string;
  moodTags: MoodTag[];
  groupType?: GroupType;
  transportPreference?: TransportPreference;
  distanceComfort?: DistanceComfort;
  physicalComfort: PhysicalToken[];
  budget?: BudgetFeeling;
  weatherSensitivity?: WeatherSensitivity;
  resultStyle?: ResultStyle;
  hiddenGemAppetite?: "famous" | "balanced" | "hidden"; // flexible flow
}

// ----- Scoring & recommendations --------------------------------------------

export interface ScoreBreakdown {
  moodMatch: number; // already weighted contribution (0–30 etc.)
  travelConvenience: number;
  daysFit: number;
  weatherFit: number;
  groupSuitability: number;
  budgetFit: number;
  gemBalance: number;
  total: number; // 0–100
}

export type PlanType = "best-match" | "hidden-gem" | "comfort";

export interface Recommendation {
  id: string;
  destination: Destination;
  planType: PlanType;
  planTypeLabel: string; // "Best Match", "Hidden Gem Route", "Comfort & Convenience Plan"
  title: string; // route title, e.g. "Black Forest Slow Nature Escape"
  emotionalReason: string;
  bestForTags: string[];
  days: number;
  travelMinutes: number;
  travelDistanceLabel: string; // "≈ 2h 10m by regional train"
  mainMoodMatch: MoodTag | string;
  weatherFit: "excellent" | "good" | "fair";
  budgetLevel: BudgetLevel;
  difficulty: WalkingLevel;
  hiddenGemScore: number;
  mustSeeScore: number;
  score: ScoreBreakdown;
  whyHighlights: string[]; // "Why this scored high"
}

// ----- Weather (demo / adapter) ---------------------------------------------

export interface WeatherDay {
  dayLabel: string;
  condition: "sunny" | "partly-cloudy" | "cloudy" | "light-rain" | "rain" | "snow";
  tempHigh: number;
  tempLow: number;
  rainChance: number; // %
}

export interface WeatherInsight {
  destinationName: string;
  season: Season;
  forecast: WeatherDay[];
  bestOutdoorWindow: string;
  rainBackup: string;
  warning?: string;
  packSuggestion: string[];
  isDemo: boolean;
}

// ----- Transport (adapter) ---------------------------------------------------

export interface TransportOption {
  id: string;
  mode: "regional" | "ice" | "car" | "bus" | "flight" | "mixed";
  label: string; // "Regional trains (Deutschlandticket)"
  summary: string;
  durationLabel: string; // "≈ 2h 45m"
  changes: number;
  convenience: number; // 1–5
  complexity: number; // 1–5
  costEstimate: string; // "€ included with Deutschlandticket"
  deutschlandticketFriendly: boolean;
  note: string;
  isDemo: boolean;
}

// ----- Budget (adapter) ------------------------------------------------------

export interface BudgetLine {
  label: string;
  amount: number;
  note?: string;
}

export interface BudgetEstimate {
  currency: string;
  level: BudgetLevel;
  lines: BudgetLine[];
  total: number;
  savingTip: string;
  isDemo: boolean;
}

// ----- Saved plans (localStorage) -------------------------------------------

export type SavedPlanStatus = "draft" | "selected" | "completed";

export interface SavedPlan {
  id: string;
  destinationId: string;
  destinationName: string;
  planType: PlanType;
  title: string;
  emotionalReason: string;
  heroImage: ImageAttribution;
  days: number;
  startingCity: string;
  status: SavedPlanStatus;
  createdAt: number;
  preferences: TripPreferences;
}

// ----- Account (frontend-only prototype) ------------------------------------

export interface Account {
  name: string;
  email: string;
  createdAt: number;
}

// ----- Cities (for distance estimation) -------------------------------------

export interface GermanCity {
  name: string;
  coordinates: Coordinates;
}

// ----- Question flow definition ---------------------------------------------

export type QuestionKind =
  | "mode"
  | "dates"
  | "city"
  | "idea"
  | "mood"
  | "group"
  | "transport"
  | "distance"
  | "physical"
  | "budget"
  | "weather"
  | "result-style"
  | "date-window"
  | "trip-length"
  | "hidden-gem-appetite";

export interface QuestionOption {
  value: string;
  label: string;
  description?: string;
}

export interface QuestionStep {
  id: string;
  kind: QuestionKind;
  title: string;
  helper?: string;
  field: keyof TripPreferences;
  optional?: boolean;
  multi?: boolean;
  options?: QuestionOption[];
}

// ----- Pricing ---------------------------------------------------------------

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  cta: string;
}
