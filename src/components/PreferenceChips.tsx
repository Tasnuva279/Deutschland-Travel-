import { Check } from "lucide-react";
import type { QuestionOption } from "@/types";

interface Props {
  options: QuestionOption[];
  selected: string[];
  onToggle: (value: string) => void;
  multi?: boolean;
  columns?: boolean;
}

export default function PreferenceChips({ options, selected, onToggle, multi, columns }: Props) {
  return (
    <div className={columns ? "grid gap-2.5 sm:grid-cols-2" : "flex flex-wrap gap-2.5"}>
      {options.map((opt) => {
        const active = selected.includes(opt.value);
        if (opt.description) {
          // richer card-style option (used for single-select with descriptions)
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onToggle(opt.value)}
              className={`group flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                active
                  ? "border-transparent bg-mahogany text-cream shadow-soft"
                  : "border-sand bg-cream/70 text-charcoal hover:border-terracotta/60 hover:bg-sand-soft"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  active ? "border-cream bg-cream/20" : "border-charcoal-muted/40"
                }`}
              >
                {active && <Check size={13} className="text-cream" />}
              </span>
              <span>
                <span className="block text-sm font-semibold">{opt.label}</span>
                <span className={`mt-0.5 block text-xs ${active ? "text-cream/80" : "text-charcoal-muted"}`}>
                  {opt.description}
                </span>
              </span>
            </button>
          );
        }
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onToggle(opt.value)}
            className={`chip ${active ? "chip-active" : ""}`}
            aria-pressed={active}
          >
            {active && <Check size={14} />}
            {opt.label}
          </button>
        );
      })}
      {multi && (
        <span className="self-center pl-1 text-xs text-charcoal-muted">
          {selected.length > 0 ? `${selected.length} selected` : "Pick as many as you like"}
        </span>
      )}
    </div>
  );
}
