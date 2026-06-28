import { motion } from "framer-motion";
import { Database, ImageIcon, Leaf, MapPin, ShieldCheck, Train, CloudSun } from "lucide-react";
import { getAdapterStatuses } from "@/lib/adapters";

const ICONS = [Database, MapPin, ImageIcon, CloudSun, Train];

export default function SourcesPage() {
  const adapters = getAdapterStatuses();

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-moss/10 px-3.5 py-1.5 text-xs font-semibold text-moss-deep">
          <Leaf size={14} /> Built for responsible travel planning
        </span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-mahogany sm:text-4xl">
          Where our information comes from
        </h1>
        <p className="mt-3 text-charcoal-soft">
          Deutschland Kompass AI is built on open, attributable data. Where a live API is not
          connected in this prototype, we fall back to curated demo data and label it clearly.
        </p>
      </div>

      <div className="mt-12 space-y-4">
        {adapters.map((a, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="surface flex flex-col gap-3 p-5 sm:flex-row sm:items-center"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mahogany text-cream">
                <Icon size={22} />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-mahogany">{a.name}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      a.status === "live" ? "bg-moss text-cream" : "bg-sand text-mahogany"
                    }`}
                  >
                    {a.status === "live" ? "live" : "demo data"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-charcoal-soft">{a.purpose}</p>
                <p className="mt-1 text-xs text-charcoal-muted">{a.detail}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        <div className="surface p-6">
          <ShieldCheck size={22} className="text-moss" />
          <h3 className="mt-3 font-display text-lg font-semibold text-mahogany">Honest by design</h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
            We never claim exact live train times unless a routing API is connected. Demo estimates
            are marked as such, so you always know what is real and what is illustrative.
          </p>
        </div>
        <div className="surface p-6">
          <ImageIcon size={22} className="text-terracotta" />
          <h3 className="mt-3 font-display text-lg font-semibold text-mahogany">Image attribution</h3>
          <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
            Destination photos come from Wikimedia Commons under open licenses, shown with author
            and license credit. A generated scenic illustration is used as a graceful fallback. We
            never use scraped or copyrighted images from Google or Tripadvisor.
          </p>
        </div>
      </div>
    </div>
  );
}
