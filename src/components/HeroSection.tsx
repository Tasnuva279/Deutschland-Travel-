import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Star } from "lucide-react";
import SceneryImage from "./SceneryImage";
import { DESTINATION_PHOTOS } from "@/data/destinationPhotos";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-warm-grain" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-10 pt-14 md:grid-cols-[1.05fr_0.95fr] md:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sand bg-cream/70 px-3.5 py-1.5 text-xs font-semibold text-mahogany shadow-soft">
            <Sparkles size={14} className="text-gold" />
            Germany-only · weather-aware · quietly personal
          </span>

          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-mahogany text-balance sm:text-5xl md:text-6xl">
            Where should Germany take you next?
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-charcoal-soft text-pretty">
            Answer a few gentle questions. Get a Germany-only trip plan shaped around your time,
            mood, weather, comfort level, and travel style.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/plan" className="btn-primary text-base">
              Start my AI trip plan
              <ArrowRight size={18} />
            </Link>
            <a href="#how" className="btn-secondary text-base">
              Explore how it works
            </a>
          </div>

          <p className="mt-6 text-sm text-charcoal-muted">
            No account needed for your first plans. Saved locally on your device.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
          className="relative"
        >
          <div className="surface-elevated overflow-hidden rounded-[2rem] p-2 shadow-lift">
            <SceneryImage
              type="nature"
              seed="black-forest"
              photoUrl={DESTINATION_PHOTOS["black-forest"]?.imageUrl}
              className="h-72 w-full rounded-[1.6rem] sm:h-96"
            >
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1 text-xs font-bold text-mahogany shadow-soft">
                    <Star size={12} className="text-gold" fill="#C49A5A" /> 92% match
                  </span>
                </div>
                <div>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-mahogany">
                    <MapPin size={13} className="text-terracotta" /> A calm 3-day idea
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-cream drop-shadow">
                    Black Forest Slow Nature Escape
                  </h3>
                  <p className="mt-1 max-w-sm text-sm text-cream/90">
                    Quiet forests, lake walks, village charm, and a soft 3-day reset.
                  </p>
                </div>
              </div>
            </SceneryImage>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
