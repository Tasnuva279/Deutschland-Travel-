import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { PricingPlan } from "@/types";

interface Props {
  plan: PricingPlan;
  index?: number;
}

export default function PricingCard({ plan, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`relative flex flex-col rounded-3xl border p-7 ${
        plan.highlight
          ? "border-terracotta bg-cream shadow-lift"
          : "border-sand bg-cream/70 shadow-soft"
      }`}
    >
      {plan.badge && (
        <span
          className={`absolute -top-3 left-7 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
            plan.highlight ? "bg-terracotta text-cream" : "bg-gold/20 text-mahogany"
          }`}
        >
          {plan.badge}
        </span>
      )}

      <h3 className="font-display text-xl font-semibold text-mahogany">{plan.name}</h3>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="font-display text-4xl font-semibold text-mahogany">{plan.price}</span>
        <span className="text-sm text-charcoal-muted">{plan.cadence}</span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{plan.tagline}</p>

      <ul className="mt-5 flex-1 space-y-2.5">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-charcoal-soft">
            <Check size={16} className="mt-0.5 shrink-0 text-moss" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        to="/plan"
        className={`mt-6 w-full text-center ${plan.highlight ? "btn-primary" : "btn-secondary"}`}
      >
        {plan.cta}
      </Link>
    </motion.div>
  );
}
