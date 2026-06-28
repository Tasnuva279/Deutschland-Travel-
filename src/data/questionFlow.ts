import type { MoodTag, QuestionStep, TripMode } from "@/types";

export const MOOD_TAGS: MoodTag[] = [
  "Mountains",
  "Lakes",
  "Forest",
  "Waterfalls",
  "Castles",
  "Old towns",
  "Big city vibe",
  "History",
  "Museums",
  "Beach / island",
  "Villages",
  "Hiking",
  "Scenic train journey",
  "Romantic escape",
  "Quiet nature",
  "Family-friendly",
  "Hidden gems",
  "Must-see classics",
];

const moodOptions = MOOD_TAGS.map((m) => ({ value: m, label: m }));

const groupOptions = [
  { value: "Solo", label: "Solo" },
  { value: "Couple", label: "Couple" },
  { value: "Friends", label: "Friends" },
  { value: "Family", label: "Family" },
  { value: "Family with children", label: "Family with children" },
  { value: "Senior-friendly", label: "Senior-friendly" },
  { value: "Workation / slow travel", label: "Workation / slow travel" },
];

const transportOptions = [
  {
    value: "Deutschlandticket / regional trains only",
    label: "Deutschlandticket / regional only",
    description: "Calm, affordable, regional trains.",
  },
  {
    value: "ICE / long-distance train allowed",
    label: "ICE / long-distance allowed",
    description: "Faster connections, fewer changes.",
  },
  { value: "Car", label: "Car", description: "Freedom to reach quiet corners." },
  {
    value: "Flight inside Germany",
    label: "Flight inside Germany",
    description: "Only for the longest hops.",
  },
  { value: "Bus", label: "Bus", description: "Budget-friendly coaches." },
  { value: "Mixed transport", label: "Mixed transport", description: "Whatever fits best." },
  {
    value: "Cheapest reasonable option",
    label: "Cheapest reasonable",
    description: "Keep the cost low, comfort sensible.",
  },
  {
    value: "Most convenient option",
    label: "Most convenient",
    description: "Smoothest door-to-door journey.",
  },
];

const distanceOptions = [
  { value: "Under 1 hour", label: "Under 1 hour" },
  { value: "1–2 hours", label: "1–2 hours" },
  { value: "2–4 hours", label: "2–4 hours" },
  { value: "4–6 hours", label: "4–6 hours" },
  {
    value: "I can travel far for something special",
    label: "Far for something special",
  },
];

const physicalOptions = [
  { value: "very-easy", label: "Very easy walking" },
  { value: "moderate", label: "Moderate walking" },
  { value: "medium-hike", label: "Medium hike" },
  { value: "serious-hike", label: "Serious hike" },
  { value: "avoid-steep", label: "Avoid steep routes" },
  { value: "avoid-heights", label: "Avoid exposed heights" },
  { value: "stroller-friendly", label: "Stroller-friendly" },
  { value: "accessible", label: "Accessible / low barrier" },
];

const budgetOptions = [
  { value: "Very low budget", label: "Very low budget" },
  { value: "Comfortable budget", label: "Comfortable budget" },
  { value: "Premium but reasonable", label: "Premium but reasonable" },
  { value: "Special experience allowed", label: "Special experience allowed" },
];

const weatherOptions = [
  { value: "Avoid rain-heavy plans", label: "Avoid rain-heavy plans" },
  { value: "Indoor backup needed", label: "Indoor backup needed" },
  { value: "Outdoor-first", label: "Outdoor-first" },
  { value: "Weather does not matter much", label: "Weather does not matter much" },
];

const resultStyleOptions = [
  { value: "Balanced plan", label: "Balanced plan" },
  { value: "Nature-heavy plan", label: "Nature-heavy plan" },
  { value: "Culture-heavy plan", label: "Culture-heavy plan" },
  { value: "Hidden-gem plan", label: "Hidden-gem plan" },
  { value: "Relaxed slow plan", label: "Relaxed slow plan" },
  { value: "Maximum sightseeing plan", label: "Maximum sightseeing plan" },
  { value: "Family-safe plan", label: "Family-safe plan" },
  { value: "Budget-first plan", label: "Budget-first plan" },
];

const tripLengthOptions = [
  { value: "Day trip", label: "Day trip" },
  { value: "2 days", label: "2 days" },
  { value: "3 days", label: "3 days" },
  { value: "4–5 days", label: "4–5 days" },
  { value: "1 week", label: "1 week" },
  { value: "Not sure", label: "Not sure — surprise me" },
];

const hiddenGemAppetiteOptions = [
  { value: "famous", label: "Famous must-sees" },
  { value: "balanced", label: "A gentle balance" },
  { value: "hidden", label: "Mostly hidden gems" },
];

const FIXED_STEPS: QuestionStep[] = [
  {
    id: "dates",
    kind: "dates",
    title: "When are you travelling?",
    helper: "Pick your start and end date. We will count the days for you.",
    field: "startDate",
  },
  {
    id: "city",
    kind: "city",
    title: "Where does your journey begin?",
    helper: "Your home base or departure station in Germany.",
    field: "startingCity",
  },
  {
    id: "idea",
    kind: "idea",
    title: "Do you already have a place in mind?",
    helper: "A region, a town, a bucket-list corner — or leave it open.",
    field: "existingIdea",
    optional: true,
  },
  {
    id: "mood",
    kind: "mood",
    title: "What is your travel mood?",
    helper: "Choose everything that feels right. There are no wrong answers.",
    field: "moodTags",
    multi: true,
    options: moodOptions,
  },
  {
    id: "group",
    kind: "group",
    title: "Who is travelling?",
    field: "groupType",
    options: groupOptions,
  },
  {
    id: "transport",
    kind: "transport",
    title: "How would you like to travel?",
    field: "transportPreference",
    options: transportOptions,
  },
  {
    id: "distance",
    kind: "distance",
    title: "How far are you happy to travel?",
    helper: "One-way travel time from your starting city.",
    field: "distanceComfort",
    options: distanceOptions,
  },
  {
    id: "physical",
    kind: "physical",
    title: "What feels comfortable on foot?",
    helper: "Pick your walking level and anything we should respect.",
    field: "physicalComfort",
    multi: true,
    options: physicalOptions,
  },
  {
    id: "budget",
    kind: "budget",
    title: "How does the budget feel?",
    field: "budget",
    options: budgetOptions,
  },
  {
    id: "weather",
    kind: "weather",
    title: "How weather-sensitive is this trip?",
    field: "weatherSensitivity",
    options: weatherOptions,
  },
  {
    id: "result-style",
    kind: "result-style",
    title: "What kind of plan would make you happiest?",
    field: "resultStyle",
    options: resultStyleOptions,
  },
];

const FLEXIBLE_STEPS: QuestionStep[] = [
  {
    id: "city",
    kind: "city",
    title: "Where does your journey begin?",
    helper: "Your home base or departure station in Germany.",
    field: "startingCity",
  },
  {
    id: "date-window",
    kind: "date-window",
    title: "Roughly when could you go?",
    helper: "“This weekend”, “in June”, “any 3 days in July” — keep it loose.",
    field: "dateWindow",
    optional: true,
  },
  {
    id: "trip-length",
    kind: "trip-length",
    title: "How long should the trip be?",
    field: "tripLength",
    options: tripLengthOptions,
  },
  {
    id: "distance",
    kind: "distance",
    title: "How far are you happy to travel?",
    helper: "One-way travel time from your starting city.",
    field: "distanceComfort",
    options: distanceOptions,
  },
  {
    id: "mood",
    kind: "mood",
    title: "What is your travel mood?",
    helper: "Choose everything that feels right.",
    field: "moodTags",
    multi: true,
    options: moodOptions,
  },
  {
    id: "group",
    kind: "group",
    title: "Who is travelling?",
    field: "groupType",
    options: groupOptions,
  },
  {
    id: "budget",
    kind: "budget",
    title: "How does the budget feel?",
    field: "budget",
    options: budgetOptions,
  },
  {
    id: "weather",
    kind: "weather",
    title: "How weather-sensitive is this trip?",
    field: "weatherSensitivity",
    options: weatherOptions,
  },
  {
    id: "hidden-gem-appetite",
    kind: "hidden-gem-appetite",
    title: "Hidden gems or famous places?",
    field: "hiddenGemAppetite",
    options: hiddenGemAppetiteOptions,
  },
  {
    id: "physical",
    kind: "physical",
    title: "What feels comfortable on foot?",
    helper: "Pick your walking level and anything we should respect.",
    field: "physicalComfort",
    multi: true,
    options: physicalOptions,
  },
];

export function getQuestionFlow(mode: TripMode): QuestionStep[] {
  return mode === "fixed" ? FIXED_STEPS : FLEXIBLE_STEPS;
}
