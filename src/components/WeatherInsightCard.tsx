import {
  CloudRain,
  Cloud,
  CloudSun,
  Snowflake,
  Sun,
  Umbrella,
  Backpack,
  TriangleAlert,
} from "lucide-react";
import type { WeatherDay, WeatherInsight } from "@/types";

interface Props {
  insight: WeatherInsight;
}

function conditionIcon(c: WeatherDay["condition"]): typeof Sun {
  switch (c) {
    case "sunny":
      return Sun;
    case "partly-cloudy":
      return CloudSun;
    case "cloudy":
      return Cloud;
    case "snow":
      return Snowflake;
    default:
      return CloudRain;
  }
}

const SEASON_LABEL: Record<string, string> = {
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn",
  winter: "Winter",
};

export default function WeatherInsightCard({ insight }: Props) {
  return (
    <div className="surface-elevated overflow-hidden">
      <div className="flex items-center justify-between border-b border-sand px-5 py-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-mahogany">Weather-aware planning</h3>
          <p className="text-sm text-charcoal-soft">
            {SEASON_LABEL[insight.season]} outlook for {insight.destinationName}
          </p>
        </div>
        {insight.isDemo && (
          <span className="rounded-full bg-sand/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted">
            demo estimate
          </span>
        )}
      </div>

      <div className="flex gap-3 overflow-x-auto px-5 py-5 no-scrollbar">
        {insight.forecast.map((day) => {
          const Icon = conditionIcon(day.condition);
          return (
            <div
              key={day.dayLabel}
              className="flex min-w-[88px] flex-col items-center rounded-2xl bg-cream/60 px-3 py-3 text-center"
            >
              <span className="text-xs font-semibold text-charcoal-muted">{day.dayLabel}</span>
              <Icon size={26} className="my-2 text-terracotta" />
              <span className="text-sm font-bold text-mahogany">{day.tempHigh}°</span>
              <span className="text-xs text-charcoal-muted">{day.tempLow}°</span>
              <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] text-charcoal-soft">
                <Umbrella size={10} />
                {day.rainChance}%
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 border-t border-sand px-5 py-4 sm:grid-cols-2">
        <Row icon={Sun} tone="text-gold" label="Best outdoor window" text={insight.bestOutdoorWindow} />
        <Row icon={Umbrella} tone="text-terracotta" label="Rain backup" text={insight.rainBackup} />
        <div className="sm:col-span-2 flex items-start gap-2.5 rounded-2xl bg-cream/60 px-3.5 py-3">
          <Backpack size={16} className="mt-0.5 shrink-0 text-moss" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-muted">
              Pack suggestion
            </p>
            <p className="mt-0.5 text-sm text-charcoal-soft">{insight.packSuggestion.join(" · ")}</p>
          </div>
        </div>
        {insight.warning && (
          <div className="sm:col-span-2 flex items-start gap-2.5 rounded-2xl bg-gold/10 px-3.5 py-3">
            <TriangleAlert size={16} className="mt-0.5 shrink-0 text-gold" />
            <p className="text-sm text-mahogany">{insight.warning}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({
  icon: Icon,
  tone,
  label,
  text,
}: {
  icon: typeof Sun;
  tone: string;
  label: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-2xl bg-cream/60 px-3.5 py-3">
      <Icon size={16} className={`mt-0.5 shrink-0 ${tone}`} />
      <div>
        <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-muted">{label}</p>
        <p className="mt-0.5 text-sm text-charcoal-soft">{text}</p>
      </div>
    </div>
  );
}
