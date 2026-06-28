import { Lightbulb, PiggyBank } from "lucide-react";
import type { BudgetEstimate } from "@/types";

interface Props {
  budget: BudgetEstimate;
  days: number;
}

export default function BudgetBreakdown({ budget, days }: Props) {
  const max = Math.max(...budget.lines.map((l) => l.amount), 1);
  return (
    <div className="surface-elevated overflow-hidden">
      <div className="flex items-center justify-between border-b border-sand px-5 py-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-mahogany">Estimated budget</h3>
          <p className="text-sm text-charcoal-soft">For {days} days, two people travelling.</p>
        </div>
        {budget.isDemo && (
          <span className="rounded-full bg-sand/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted">
            demo estimate
          </span>
        )}
      </div>

      <div className="space-y-3 px-5 py-5">
        {budget.lines.map((line) => (
          <div key={line.label}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold text-charcoal-soft">
                {line.label}
                {line.note && <span className="ml-2 text-xs text-charcoal-muted">{line.note}</span>}
              </span>
              <span className="font-bold text-mahogany">
                {budget.currency}
                {line.amount}
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-sand">
              <div
                className="h-full rounded-full bg-gradient-to-r from-chestnut to-terracotta"
                style={{ width: `${Math.max(6, (line.amount / max) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-sand bg-cream/50 px-5 py-4">
        <span className="font-display text-lg font-semibold text-mahogany">Estimated total</span>
        <span className="font-display text-2xl font-semibold text-mahogany">
          {budget.currency}
          {budget.total}
        </span>
      </div>

      <div className="flex items-start gap-2.5 border-t border-sand px-5 py-4">
        <Lightbulb size={18} className="mt-0.5 shrink-0 text-gold" />
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-charcoal-muted">
            <PiggyBank size={13} /> Budget-saving tip
          </p>
          <p className="mt-0.5 text-sm text-charcoal-soft">{budget.savingTip}</p>
        </div>
      </div>
    </div>
  );
}
