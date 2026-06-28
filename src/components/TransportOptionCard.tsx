import { Car, Check, Clock, Repeat, Train, TramFront } from "lucide-react";
import type { TransportOption } from "@/types";

interface Props {
  option: TransportOption;
  recommended?: boolean;
}

function modeIcon(mode: TransportOption["mode"]): typeof Train {
  switch (mode) {
    case "car":
      return Car;
    case "regional":
      return TramFront;
    default:
      return Train;
  }
}

function Dots({ value, max = 5, label }: { value: number; max?: number; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[11px] font-semibold text-charcoal-muted">{label}</span>
      <span className="flex gap-0.5">
        {Array.from({ length: max }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full ${i < value ? "bg-terracotta" : "bg-sand"}`}
          />
        ))}
      </span>
    </div>
  );
}

export default function TransportOptionCard({ option, recommended }: Props) {
  const Icon = modeIcon(option.mode);
  return (
    <div
      className={`surface flex flex-col p-5 ${recommended ? "ring-2 ring-gold/50" : ""}`}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mahogany text-cream">
          <Icon size={20} />
        </span>
        <div className="flex flex-col items-end gap-1">
          {recommended && (
            <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-mahogany">
              Suggested
            </span>
          )}
          {option.deutschlandticketFriendly && (
            <span className="inline-flex items-center gap-1 rounded-full bg-moss/10 px-2.5 py-0.5 text-[10px] font-semibold text-moss-deep">
              <Check size={11} /> Deutschlandticket
            </span>
          )}
        </div>
      </div>

      <h4 className="mt-3 font-display text-lg font-semibold text-mahogany">{option.label}</h4>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-charcoal-soft">{option.summary}</p>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-charcoal-soft">
        <span className="inline-flex items-center gap-1.5 font-semibold text-mahogany">
          <Clock size={14} className="text-terracotta" />
          {option.durationLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Repeat size={14} className="text-terracotta" />
          {option.changes === 0 ? "Direct" : `${option.changes} change${option.changes > 1 ? "s" : ""}`}
        </span>
      </div>

      <div className="mt-3 flex flex-col gap-1.5">
        <Dots value={option.convenience} label="Convenience" />
        <Dots value={option.complexity} label="Complexity" />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-sand pt-3">
        <span className="text-sm font-semibold text-mahogany">{option.costEstimate}</span>
        {option.isDemo && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted">
            demo estimate
          </span>
        )}
      </div>
      <p className="mt-2 text-xs text-charcoal-muted">{option.note}</p>
    </div>
  );
}
