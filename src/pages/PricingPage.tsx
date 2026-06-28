import { CloudSun, Compass, Gem, Wallet } from "lucide-react";
import { PRICING_PLANS } from "@/data/pricingPlans";
import PricingCard from "@/components/PricingCard";

const trust = [
  { icon: Compass, label: "Germany-only planning" },
  { icon: CloudSun, label: "Weather-aware" },
  { icon: Gem, label: "Hidden gems + must-sees" },
  { icon: Wallet, label: "Budget-conscious" },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Pricing</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-mahogany sm:text-4xl">
          Start free. Upgrade only if Germany keeps calling.
        </h1>
        <p className="mt-3 text-charcoal-soft">
          Lightweight and value-driven. No pressure, no clutter — just gentle, well-made trip
          planning.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PRICING_PLANS.map((plan, i) => (
          <PricingCard key={plan.id} plan={plan} index={i} />
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-2xl border border-sand bg-cream/60 px-6 py-4 text-sm font-semibold text-charcoal-soft">
        {trust.map((t) => (
          <span key={t.label} className="inline-flex items-center gap-2">
            <t.icon size={16} className="text-terracotta" />
            {t.label}
          </span>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-xl text-center text-xs text-charcoal-muted">
        This is a portfolio prototype. Prices are illustrative and no payment is taken.
      </p>
    </div>
  );
}
