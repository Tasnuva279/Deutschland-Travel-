import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  CloudSun,
  Footprints,
  Gem,
  Scale,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import type { Recommendation } from "@/types";
import SceneryImage from "./SceneryImage";

interface Props {
  rec: Recommendation;
  onOpen: () => void;
  onToggleCompare: () => void;
  comparing: boolean;
  index?: number;
}

export const BUDGET_LABEL: Record<string, string> = {
  low: "Budget-friendly",
  moderate: "Comfortable",
  premium: "Premium",
  luxury: "Special",
};

export const DIFFICULTY_LABEL: Record<string, string> = {
  light: "Very easy on foot",
  moderate: "Easy walking",
  active: "Some hiking",
  demanding: "Active hiking",
};

const WEATHER_LABEL: Record<string, string> = {
  excellent: "Excellent fit",
  good: "Good fit",
  fair: "Fair fit",
};

const PLAN_ACCENT: Record<string, string> = {
  "best-match": "bg-mahogany text-cream",
  "hidden-gem": "bg-moss text-cream",
  comfort: "bg-terracotta text-cream",
};

export default function RecommendationCard({ rec, onOpen, onToggleCompare, comparing, index = 0 }: Props) {
  const d = rec.destination;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="surface-elevated flex flex-col overflow-hidden"
    >
      <SceneryImage type={d.destinationType} seed={d.id} photoUrl={d.heroImage.imageUrl} className="h-44 w-full">
        <div className="flex h-full items-start justify-between p-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-soft ${PLAN_ACCENT[rec.planType]}`}
          >
            <Sparkles size={12} />
            {rec.planTypeLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-cream/90 px-2.5 py-1 text-xs font-bold text-mahogany">
            <Star size={12} className="text-gold" fill="#C49A5A" />
            {rec.score.total.toFixed(0)}%
          </span>
        </div>
      </SceneryImage>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
          {d.federalState}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-mahogany">
          {rec.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{rec.emotionalReason}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {rec.bestForTags.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
          <Stat icon={Clock} label={`${rec.days} days · ${rec.travelDistanceLabel}`} />
          <Stat icon={CloudSun} label={WEATHER_LABEL[rec.weatherFit]} />
          <Stat icon={Footprints} label={DIFFICULTY_LABEL[rec.difficulty]} />
          <Stat icon={Wallet} label={BUDGET_LABEL[rec.budgetLevel]} />
          <Stat icon={Gem} label={`Hidden gem ${rec.hiddenGemScore}`} />
          <Stat icon={Star} label={`Must-see ${rec.mustSeeScore}`} />
        </dl>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <button className="btn-primary flex-1" onClick={onOpen}>
            Open this plan
            <ArrowRight size={16} />
          </button>
          <button
            className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-3 text-sm font-semibold transition-all ${
              comparing
                ? "border-transparent bg-moss text-cream"
                : "border-mahogany/25 text-mahogany hover:bg-sand/60"
            }`}
            onClick={onToggleCompare}
            aria-pressed={comparing}
          >
            <Scale size={16} />
            {comparing ? "Comparing" : "Compare"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function Stat({ icon: Icon, label }: { icon: typeof Clock; label: string }) {
  return (
    <div className="flex items-center gap-2 text-charcoal-soft">
      <Icon size={15} className="shrink-0 text-terracotta" />
      <span className="truncate">{label}</span>
    </div>
  );
}
