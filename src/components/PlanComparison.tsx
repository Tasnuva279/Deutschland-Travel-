import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Recommendation } from "@/types";
import { BUDGET_LABEL, DIFFICULTY_LABEL } from "./RecommendationCard";

interface Props {
  recs: Recommendation[];
  onOpen: (rec: Recommendation) => void;
}

const WEATHER_LABEL: Record<string, string> = {
  excellent: "Excellent",
  good: "Good",
  fair: "Fair",
};

export default function PlanComparison({ recs, onOpen }: Props) {
  if (recs.length < 2) return null;

  const rows: { label: string; render: (r: Recommendation) => string }[] = [
    { label: "Region", render: (r) => r.destination.federalState },
    { label: "Days", render: (r) => `${r.days}` },
    { label: "Travel", render: (r) => r.travelDistanceLabel },
    { label: "Weather fit", render: (r) => WEATHER_LABEL[r.weatherFit] },
    { label: "On foot", render: (r) => DIFFICULTY_LABEL[r.difficulty] },
    { label: "Budget", render: (r) => BUDGET_LABEL[r.budgetLevel] },
    { label: "Hidden gem", render: (r) => `${r.hiddenGemScore}/100` },
    { label: "Must-see", render: (r) => `${r.mustSeeScore}/100` },
    { label: "Match score", render: (r) => `${r.score.total.toFixed(0)}%` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="surface-elevated overflow-hidden"
    >
      <div className="border-b border-sand px-6 py-4">
        <h3 className="font-display text-xl font-semibold text-mahogany">Compare these plans</h3>
        <p className="text-sm text-charcoal-soft">Side by side, so the right one feels obvious.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-sand">
              <th className="px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                &nbsp;
              </th>
              {recs.map((r) => (
                <th key={r.id} className="px-4 py-3 align-bottom">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                    {r.planTypeLabel}
                  </span>
                  <span className="block font-display text-base font-semibold text-mahogany">
                    {r.destination.name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? "bg-cream/40" : ""}>
                <td className="px-6 py-2.5 font-semibold text-charcoal-soft">{row.label}</td>
                {recs.map((r) => (
                  <td
                    key={r.id}
                    className={`px-4 py-2.5 ${row.label === "Match score" ? "font-bold text-mahogany" : "text-charcoal"}`}
                  >
                    {row.render(r)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-6 py-4" />
              {recs.map((r) => (
                <td key={r.id} className="px-4 py-4">
                  <button className="btn-primary w-full text-xs" onClick={() => onOpen(r)}>
                    Open
                    <ArrowRight size={14} />
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
