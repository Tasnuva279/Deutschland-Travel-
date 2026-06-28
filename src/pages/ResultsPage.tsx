import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, MapPin, RefreshCw, Sparkles } from "lucide-react";
import type { Recommendation } from "@/types";
import { useApp } from "@/context/AppContext";
import RecommendationCard from "@/components/RecommendationCard";
import PlanComparison from "@/components/PlanComparison";

export default function ResultsPage() {
  const navigate = useNavigate();
  const { recommendations, preferences, selectRecommendation } = useApp();
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const toggleCompare = (id: string) =>
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id].slice(-3),
    );

  const open = (rec: Recommendation) => {
    selectRecommendation(rec);
    navigate(`/itinerary/${rec.id}`);
  };

  const compareRecs = useMemo(
    () => recommendations.filter((r) => compareIds.includes(r.id)),
    [recommendations, compareIds],
  );

  if (recommendations.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mahogany text-cream">
          <Compass size={30} />
        </span>
        <h1 className="mt-6 font-display text-3xl font-semibold text-mahogany">
          Let's shape your trip first
        </h1>
        <p className="mt-3 text-charcoal-soft">
          Answer a few gentle questions and we will design three Germany-only journeys for you.
        </p>
        <Link to="/plan" className="btn-primary mt-6">
          Start my AI trip plan
        </Link>
      </div>
    );
  }

  const moods = preferences?.moodTags?.slice(0, 3).join(", ").toLowerCase();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="eyebrow">Your Germany journeys</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mahogany sm:text-4xl">
          Three journeys, shaped around you
        </h1>
        {preferences && (
          <p className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-charcoal-soft">
            <span className="inline-flex items-center gap-1">
              <MapPin size={15} className="text-terracotta" />
              From {preferences.startingCity}
            </span>
            <span>·</span>
            <span>{preferences.days} days</span>
            {moods && (
              <>
                <span>·</span>
                <span>leaning into {moods}</span>
              </>
            )}
          </p>
        )}
      </motion.div>

      <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-2xl border border-sand bg-cream/60 px-5 py-4 text-sm text-charcoal-soft">
        <Sparkles size={18} className="mt-0.5 shrink-0 text-gold" />
        <p>
          We balanced your mood, the season, travel comfort and budget. The first is the closest
          all-round match. The second leans into quieter, lesser-known corners. The third keeps the
          journey easy and well connected. Tap <strong>Compare</strong> on any two to weigh them
          side by side.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {recommendations.map((rec, i) => (
          <RecommendationCard
            key={rec.id}
            rec={rec}
            index={i}
            onOpen={() => open(rec)}
            onToggleCompare={() => toggleCompare(rec.id)}
            comparing={compareIds.includes(rec.id)}
          />
        ))}
      </div>

      {compareRecs.length >= 2 && (
        <div className="mt-10">
          <PlanComparison recs={compareRecs} onOpen={open} />
        </div>
      )}

      <div className="mt-12 flex justify-center">
        <Link to="/plan" className="btn-secondary">
          <RefreshCw size={16} />
          Adjust my answers
        </Link>
      </div>
    </div>
  );
}
