import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";

const MESSAGES = [
  "Reading your travel mood…",
  "Checking Germany-only destination fit…",
  "Balancing hidden gems with must-see places…",
  "Looking at weather-friendly options…",
  "Building a trip that feels easy, not overwhelming…",
];

interface Props {
  onDone: () => void;
  duration?: number;
}

export default function LoadingExperience({ onDone, duration = 3200 }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const per = duration / MESSAGES.length;
    const interval = setInterval(() => {
      setIndex((i) => Math.min(i + 1, MESSAGES.length - 1));
    }, per);
    const done = setTimeout(onDone, duration);
    return () => {
      clearInterval(interval);
      clearTimeout(done);
    };
  }, [duration, onDone]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-mahogany text-cream shadow-lift"
      >
        <Compass size={38} strokeWidth={2} />
      </motion.div>

      <h2 className="mt-7 font-display text-2xl font-semibold text-mahogany sm:text-3xl">
        AI is designing your Germany journey
      </h2>

      <div className="mt-4 h-7">
        {MESSAGES.map(
          (m, i) =>
            i === index && (
              <motion.p
                key={m}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-charcoal-soft"
              >
                {m}
              </motion.p>
            ),
        )}
      </div>

      <div className="mt-7 flex w-full max-w-xs gap-1.5">
        {MESSAGES.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
              i <= index ? "bg-terracotta" : "bg-sand"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
