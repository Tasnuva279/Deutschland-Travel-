import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import type { Recommendation } from "@/types";
import SceneryImage from "./SceneryImage";
import SourceAttribution from "./SourceAttribution";

interface Props {
  rec: Recommendation;
}

export default function DestinationHero({ rec }: Props) {
  const d = rec.destination;
  return (
    <section>
      <div className="relative overflow-hidden rounded-b-[2.5rem]">
        <SceneryImage
          type={d.destinationType}
          seed={d.id}
          photoUrl={d.heroImage.imageUrl}
          className="h-[58vh] min-h-[420px] w-full"
        >
          <div className="mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-9">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-mahogany shadow-soft">
                <Sparkles size={12} className="text-gold" />
                {rec.planTypeLabel} · {rec.score.total.toFixed(0)}% match
              </span>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cream/90">
                <MapPin size={15} />
                {d.region}, {d.federalState}
              </p>
              <h1 className="mt-1 font-display text-4xl font-semibold leading-tight text-cream drop-shadow-sm sm:text-5xl">
                {d.name}
              </h1>
              <p className="mt-3 max-w-xl text-lg text-cream/90 text-pretty">{d.tagline}</p>
            </motion.div>
          </div>
        </SceneryImage>
        <div className="absolute bottom-3 right-4">
          <SourceAttribution attribution={d.heroImage} variant="badge" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-7">
        <div className="flex flex-wrap gap-2">
          {d.moodTags.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-charcoal-soft">{d.summary}</p>
      </div>
    </section>
  );
}
