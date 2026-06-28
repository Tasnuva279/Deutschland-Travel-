import type { BudgetEstimate, BudgetFeeling, Destination, TransportPreference } from "@/types";
import { getTransportDistanceKm } from "@/lib/adapters/transportAdapter";

const LEVEL_DAILY: Record<string, { food: number; tickets: number; optional: number }> = {
  "Very low budget": { food: 28, tickets: 8, optional: 6 },
  "Comfortable budget": { food: 48, tickets: 16, optional: 18 },
  "Premium but reasonable": { food: 78, tickets: 24, optional: 38 },
  "Special experience allowed": { food: 110, tickets: 32, optional: 70 },
};

const SAVING_TIPS = [
  "Travel with the €58 Deutschlandticket and let regional trains carry you the whole way.",
  "Pack a picnic for one lunch — German bakeries make it effortless and cheap.",
  "Many museums have a reduced or free evening slot once a week. Worth a quick check.",
  "Book any fast-train legs early for Sparpreis fares and the trip drops noticeably.",
];

export function estimateBudget(
  destination: Destination,
  days: number,
  startingCity: string,
  budget?: BudgetFeeling,
  transport?: TransportPreference,
): BudgetEstimate {
  const feel = budget ?? "Comfortable budget";
  const daily = LEVEL_DAILY[feel] ?? LEVEL_DAILY["Comfortable budget"];
  const km = getTransportDistanceKm(startingCity, destination);

  let transportCost: number;
  let transportNote: string;
  if (transport === "Deutschlandticket / regional trains only") {
    transportCost = 58;
    transportNote = "One monthly Deutschlandticket covers the whole journey.";
  } else if (transport === "Car") {
    transportCost = Math.round(km * 0.22 * 2);
    transportNote = "Estimated fuel for the return drive, before parking.";
  } else {
    transportCost = km > 120 ? Math.round(60 + km * 0.12) : Math.round(24 + km * 0.18);
    transportNote = km > 120 ? "Return fare with an early-booked Sparpreis." : "Return regional fare.";
  }

  const food = daily.food * days;
  const tickets = daily.tickets * days;
  const optional = daily.optional * days;
  const total = transportCost + food + tickets + optional;

  const tipIndex = (destination.name.length + days) % SAVING_TIPS.length;

  return {
    currency: "€",
    level: destination.estimatedBudget,
    lines: [
      { label: "Transport", amount: transportCost, note: transportNote },
      { label: "Food & cafés", amount: food, note: `≈ €${daily.food}/day` },
      { label: "Tickets & entrances", amount: tickets, note: `≈ €${daily.tickets}/day` },
      { label: "Optional experiences", amount: optional, note: "Skippable extras" },
    ],
    total,
    savingTip: SAVING_TIPS[tipIndex],
    isDemo: true,
  };
}
