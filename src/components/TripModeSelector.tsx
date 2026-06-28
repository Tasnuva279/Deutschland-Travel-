import { motion } from "framer-motion";
import { CalendarCheck, Wand2 } from "lucide-react";
import type { TripMode } from "@/types";

interface Props {
  onSelect: (mode: TripMode) => void;
}

const cards: { mode: TripMode; icon: typeof CalendarCheck; title: string; body: string }[] = [
  {
    mode: "fixed",
    icon: CalendarCheck,
    title: "Fixed dates",
    body: "I know when I want to travel.",
  },
  {
    mode: "flexible",
    icon: Wand2,
    title: "Flexible",
    body: "I want AI to suggest the best time, place, or trip length.",
  },
];

export default function TripModeSelector({ onSelect }: Props) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <span className="eyebrow">Let's begin</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mahogany sm:text-4xl">
          Is your travel plan already fixed, or are you still flexible?
        </h1>
        <p className="mt-3 text-charcoal-soft">
          There is no wrong answer. We will shape the questions around you either way.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {cards.map((c, i) => (
          <motion.button
            key={c.mode}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelect(c.mode)}
            className="surface-elevated group flex flex-col items-start gap-3 p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mahogany text-cream shadow-soft transition-colors group-hover:bg-chestnut">
              <c.icon size={26} />
            </span>
            <h3 className="font-display text-2xl font-semibold text-mahogany">{c.title}</h3>
            <p className="text-charcoal-soft">{c.body}</p>
            <span className="mt-2 text-sm font-semibold text-terracotta">Choose this →</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
