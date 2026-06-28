import { motion } from "framer-motion";
import {
  CloudRain,
  Coffee,
  Footprints,
  Moon,
  Plus,
  Sun,
  Sunrise,
  Train,
} from "lucide-react";
import type { ItineraryDay } from "@/types";

interface Props {
  days: ItineraryDay[];
}

const WALK_LABEL: Record<string, string> = {
  light: "Light walking",
  moderate: "Moderate walking",
  active: "Active day",
  demanding: "Demanding day",
};

export default function ItineraryTimeline({ days }: Props) {
  return (
    <div className="space-y-5">
      {days.map((day, i) => (
        <motion.div
          key={day.day}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: i * 0.04 }}
          className="surface overflow-hidden"
        >
          <div className="flex items-center gap-4 border-b border-sand bg-cream/50 px-5 py-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-mahogany font-display text-lg font-semibold text-cream">
              {day.day}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold text-mahogany">{day.title}</h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-muted">
                <Footprints size={13} className="text-terracotta" />
                {WALK_LABEL[day.walkingLevel]}
              </span>
            </div>
          </div>

          <div className="grid gap-x-6 gap-y-4 px-5 py-5 sm:grid-cols-2">
            <Slot icon={Sunrise} label="Morning" text={day.morning} />
            <Slot icon={Coffee} label="Lunch / break" text={day.lunch} />
            <Slot icon={Sun} label="Afternoon" text={day.afternoon} />
            <Slot icon={Moon} label="Evening" text={day.evening} />
          </div>

          <div className="grid gap-3 border-t border-sand px-5 py-4 sm:grid-cols-2">
            <Note icon={Plus} tone="moss" label="Optional" text={day.optionalBackup} />
            <Note icon={CloudRain} tone="mist" label="Rain backup" text={day.rainBackup} />
            <Note icon={Train} tone="sand" label="Travel notes" text={day.travelNotes} />
            <Note icon={Sun} tone="gold" label="Why this matters" text={day.whyThisMatters} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Slot({ icon: Icon, label, text }: { icon: typeof Sun; label: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sand text-mahogany">
        <Icon size={16} />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-terracotta">{label}</p>
        <p className="mt-0.5 text-sm leading-relaxed text-charcoal-soft">{text}</p>
      </div>
    </div>
  );
}

const TONE: Record<string, string> = {
  moss: "bg-moss/10 text-moss-deep",
  mist: "bg-mist/50 text-charcoal-soft",
  sand: "bg-sand/50 text-mahogany",
  gold: "bg-gold/10 text-mahogany",
};

function Note({
  icon: Icon,
  tone,
  label,
  text,
}: {
  icon: typeof Sun;
  tone: string;
  label: string;
  text: string;
}) {
  return (
    <div className={`flex items-start gap-2.5 rounded-2xl px-3.5 py-3 ${TONE[tone]}`}>
      <Icon size={16} className="mt-0.5 shrink-0" />
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">{label}</p>
        <p className="mt-0.5 text-sm leading-snug">{text}</p>
      </div>
    </div>
  );
}
