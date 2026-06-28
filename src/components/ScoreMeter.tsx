interface Props {
  label: string;
  value: number; // current contribution
  max: number; // maximum possible
  hint?: string;
}

export default function ScoreMeter({ label, value, max, hint }: Props) {
  const pct = Math.max(4, Math.round((value / max) * 100));
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs">
        <span className="font-medium text-charcoal-soft">{label}</span>
        <span className="font-semibold text-mahogany">
          {value.toFixed(0)}
          <span className="text-charcoal-muted">/{max}</span>
        </span>
      </div>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-sand">
        <div
          className="h-full rounded-full bg-gradient-to-r from-terracotta to-gold transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
      {hint && <p className="mt-1 text-[11px] text-charcoal-muted">{hint}</p>}
    </div>
  );
}
