import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookmarkX, Calendar, Compass, MapPin, Trash2 } from "lucide-react";
import type { SavedPlanStatus } from "@/types";
import { useApp } from "@/context/AppContext";
import { getDestinationById } from "@/data/destinations";
import SceneryImage from "@/components/SceneryImage";

const STATUSES: { value: SavedPlanStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "selected", label: "Selected" },
  { value: "completed", label: "Completed" },
];

const STATUS_TONE: Record<SavedPlanStatus, string> = {
  draft: "bg-sand text-mahogany",
  selected: "bg-terracotta text-cream",
  completed: "bg-moss text-cream",
};

export default function SavedPlansPage() {
  const navigate = useNavigate();
  const { savedPlans, updatePlanStatus, removePlan } = useApp();

  if (savedPlans.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mahogany text-cream">
          <BookmarkX size={28} />
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold text-mahogany">No saved plans yet</h1>
        <p className="mt-3 text-charcoal-soft">
          When you find a journey you love, save it here. Everything stays on your device.
        </p>
        <Link to="/plan" className="btn-primary mt-6">
          Start my AI trip plan
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="max-w-2xl">
        <span className="eyebrow">Your collection</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mahogany sm:text-4xl">
          Saved plans
        </h1>
        <p className="mt-3 text-charcoal-soft">
          Your shortlist of Germany journeys. Update where each one stands, or reopen the full plan.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {savedPlans.map((plan, i) => {
          const dest = getDestinationById(plan.destinationId);
          return (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="surface-elevated flex flex-col overflow-hidden"
            >
              <SceneryImage
                type={dest?.destinationType ?? "nature"}
                seed={plan.destinationId}
                photoUrl={dest?.heroImage.imageUrl ?? plan.heroImage.imageUrl}
                className="h-36 w-full"
              >
                <div className="flex h-full items-start justify-between p-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${STATUS_TONE[plan.status]}`}
                  >
                    {plan.status}
                  </span>
                  <button
                    onClick={() => removePlan(plan.id)}
                    className="rounded-full bg-cream/85 p-1.5 text-mahogany transition-colors hover:bg-cream"
                    aria-label="Remove plan"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </SceneryImage>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold text-mahogany">{plan.title}</h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-charcoal-soft">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={13} className="text-terracotta" />
                    {plan.destinationName}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={13} className="text-terracotta" />
                    {plan.days} days · from {plan.startingCity}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-charcoal-muted">
                    Status
                  </p>
                  <div className="flex gap-1.5">
                    {STATUSES.map((s) => (
                      <button
                        key={s.value}
                        onClick={() => updatePlanStatus(plan.id, s.value)}
                        className={`flex-1 rounded-full px-2 py-1.5 text-xs font-semibold transition-all ${
                          plan.status === s.value
                            ? "bg-mahogany text-cream"
                            : "bg-sand/60 text-charcoal-soft hover:bg-sand"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  className="btn-primary mt-5 w-full"
                  onClick={() => navigate(`/itinerary/rec-${plan.planType}-${plan.destinationId}-0`)}
                >
                  Reopen plan
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-sm text-charcoal-muted">
        <Compass size={15} />
        Saved locally in your browser. Clearing site data removes them.
      </div>
    </div>
  );
}
