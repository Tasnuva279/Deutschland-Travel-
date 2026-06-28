import { motion } from "framer-motion";
import {
  Building2,
  Castle,
  Check,
  Clock,
  Eye,
  Landmark,
  Mountain,
  Plus,
  TreePine,
  Users,
  Waves,
} from "lucide-react";
import type { CrowdLevel, PointOfInterest } from "@/types";

interface Props {
  poi: PointOfInterest;
  variant?: "gem" | "must-see";
  added?: boolean;
  onAdd?: () => void;
  index?: number;
}

function typeIcon(type: string): typeof Castle {
  const t = type.toLowerCase();
  if (t.includes("castle") || t.includes("palace") || t.includes("schloss")) return Castle;
  if (t.includes("view") || t.includes("look")) return Eye;
  if (t.includes("mountain") || t.includes("peak") || t.includes("summit")) return Mountain;
  if (t.includes("lake") || t.includes("water") || t.includes("sea") || t.includes("river") || t.includes("beach"))
    return Waves;
  if (t.includes("forest") || t.includes("park") || t.includes("garden") || t.includes("nature") || t.includes("trail"))
    return TreePine;
  if (t.includes("museum") || t.includes("gallery") || t.includes("church") || t.includes("cathedral"))
    return Landmark;
  return Building2;
}

const CROWD_LABEL: Record<CrowdLevel, string> = {
  quiet: "Usually quiet",
  moderate: "Moderately busy",
  busy: "Can get busy",
};

const CROWD_TONE: Record<CrowdLevel, string> = {
  quiet: "text-moss-deep bg-moss/10",
  moderate: "text-mahogany bg-gold/10",
  busy: "text-terracotta bg-terracotta/10",
};

export default function HiddenGemCard({ poi, variant = "gem", added, onAdd, index = 0 }: Props) {
  const Icon = typeIcon(poi.type);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="surface flex flex-col p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mahogany text-cream">
          <Icon size={20} />
        </span>
        <span className="rounded-full bg-sand/70 px-2.5 py-1 text-[11px] font-semibold text-mahogany">
          {poi.type}
        </span>
      </div>

      <h4 className="mt-3 font-display text-lg font-semibold text-mahogany">{poi.name}</h4>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-charcoal-soft">{poi.why}</p>

      <div className="mt-3 space-y-1.5 text-xs">
        {variant === "gem" && poi.bestTime && (
          <p className="inline-flex items-center gap-1.5 text-charcoal-soft">
            <Clock size={13} className="text-terracotta" />
            Best time: {poi.bestTime}
          </p>
        )}
        {variant === "must-see" && poi.practicalNote && (
          <p className="inline-flex items-center gap-1.5 text-charcoal-soft">
            <Clock size={13} className="text-terracotta" />
            {poi.practicalNote}
          </p>
        )}
        {poi.crowdLevel && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold ${CROWD_TONE[poi.crowdLevel]}`}
          >
            <Users size={12} />
            {CROWD_LABEL[poi.crowdLevel]}
          </span>
        )}
      </div>

      {variant === "gem" && onAdd && (
        <button
          onClick={onAdd}
          className={`mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
            added
              ? "border-transparent bg-moss text-cream"
              : "border-mahogany/25 text-mahogany hover:bg-sand/60"
          }`}
        >
          {added ? <Check size={15} /> : <Plus size={15} />}
          {added ? "Added to your plan" : "Add to my plan"}
        </button>
      )}
    </motion.div>
  );
}
