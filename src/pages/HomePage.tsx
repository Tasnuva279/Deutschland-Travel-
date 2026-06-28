import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CloudSun,
  Compass,
  Gem,
  HeartHandshake,
  MapPinned,
  Sparkles,
  Wallet,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";

const trust = [
  { icon: Compass, label: "Germany-only" },
  { icon: CloudSun, label: "Weather-aware" },
  { icon: Gem, label: "Hidden gems + must-sees" },
  { icon: Wallet, label: "Budget-conscious" },
];

const steps = [
  {
    icon: HeartHandshake,
    title: "Tell us your time and mood",
    body: "A few gentle questions about when you can travel, how you feel, and how far you want to go.",
  },
  {
    icon: Sparkles,
    title: "AI designs Germany-only routes",
    body: "We balance hidden gems with must-sees, weather, comfort and budget — then explain our reasoning.",
  },
  {
    icon: MapPinned,
    title: "Compare, adjust, and save",
    body: "Open a full day-by-day plan, ask the AI to refine it, and keep the one that feels right.",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* Trust strip */}
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-sand bg-cream/60 px-6 py-4 text-sm font-semibold text-charcoal-soft">
          {trust.map((t) => (
            <span key={t.label} className="inline-flex items-center gap-2">
              <t.icon size={16} className="text-terracotta" />
              {t.label}
            </span>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-mahogany sm:text-4xl">
            A calm companion, not a search engine
          </h2>
          <p className="mt-3 text-charcoal-soft">
            Three quiet steps between you and a trip that actually fits.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease, delay: i * 0.08 }}
              className="surface relative p-6"
            >
              <span className="absolute right-5 top-5 font-display text-4xl font-semibold text-sand">
                {i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mahogany text-cream shadow-soft">
                <s.icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-mahogany">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{s.body}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/plan" className="btn-primary text-base">
            Start my AI trip plan
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-6xl px-5 pb-8">
        <div className="surface-elevated grid items-center gap-6 overflow-hidden rounded-3xl p-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="eyebrow">Lightweight pricing</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-mahogany sm:text-3xl">
              Start free. Upgrade only if Germany keeps calling.
            </h2>
            <p className="mt-3 max-w-md text-sm text-charcoal-soft">
              Three AI trip plans on the house. Plus is €5/month for unlimited adjustments, hidden
              gem planning and weather-aware alternatives. Yearly Explorer is €35/year.
            </p>
            <Link to="/pricing" className="btn-secondary mt-5">
              See pricing
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex items-end gap-4">
            <div className="flex-1 rounded-2xl border border-sand bg-cream/70 p-4 text-center">
              <p className="font-display text-3xl font-semibold text-mahogany">€0</p>
              <p className="text-xs text-charcoal-muted">Free · 3 plans</p>
            </div>
            <div className="flex-1 rounded-2xl border-2 border-terracotta bg-cream p-4 text-center shadow-soft">
              <p className="font-display text-3xl font-semibold text-mahogany">€5</p>
              <p className="text-xs text-charcoal-muted">Plus · monthly</p>
            </div>
            <div className="flex-1 rounded-2xl border border-sand bg-cream/70 p-4 text-center">
              <p className="font-display text-3xl font-semibold text-mahogany">€35</p>
              <p className="text-xs text-charcoal-muted">Yearly</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
