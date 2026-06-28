import type { PricingPlan } from "@/types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: "€0",
    cadence: "forever",
    tagline: "Plan your first Germany escape, gently.",
    features: [
      "3 AI trip plans",
      "Compare up to 3 plans",
      "Basic day-by-day itinerary",
      "Demo weather insight",
      "Save 1 plan",
    ],
    cta: "Start for free",
  },
  {
    id: "plus",
    name: "Plus",
    price: "€5",
    cadence: "per month",
    tagline: "For the traveller who is always quietly planning the next one.",
    highlight: true,
    badge: "Most loved",
    features: [
      "More AI trip plans",
      "Unlimited plan adjustments",
      "Weather-aware alternatives",
      "Hidden gem planner",
      "Save multiple plans",
      "Budget optimizer",
      "Family / solo / safety filters",
    ],
    cta: "Choose Plus",
  },
  {
    id: "yearly",
    name: "Yearly Explorer",
    price: "€35",
    cadence: "per year",
    tagline: "Best value for a whole year of German journeys.",
    badge: "Best value",
    features: [
      "Everything in Plus",
      "Seasonal Germany inspiration",
      "Weekend escape suggestions",
      "Smart trip history",
    ],
    cta: "Go yearly",
  },
];
