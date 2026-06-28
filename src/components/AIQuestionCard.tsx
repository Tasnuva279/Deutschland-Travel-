import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import type { QuestionStep, TripPreferences } from "@/types";
import { GERMAN_CITIES } from "@/data/germanCities";
import PreferenceChips from "./PreferenceChips";

interface Props {
  step: QuestionStep;
  draft: Partial<TripPreferences>;
  onChange: (patch: Partial<TripPreferences>) => void;
}

const IDEA_SUGGESTIONS = [
  "Black Forest",
  "Saxon Switzerland",
  "Baden-Württemberg",
  "Moselle Valley",
  "Rügen",
  "Heidelberg",
  "Harz",
  "Bavarian Alps",
];

// Gentle Germany-only guard for the free-text idea field.
const NON_GERMANY = [
  "switzerland",
  "austria",
  "france",
  "paris",
  "netherlands",
  "amsterdam",
  "italy",
  "rome",
  "venice",
  "poland",
  "czech",
  "prague",
  "denmark",
  "copenhagen",
  "spain",
  "belgium",
  "london",
  "uk",
];

function isNonGermany(text?: string): boolean {
  if (!text) return false;
  const t = text.toLowerCase();
  return NON_GERMANY.some((c) => t.includes(c));
}

const TODAY = new Date().toISOString().slice(0, 10);

function daysBetween(start?: string, end?: string): number {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 0;
  return Math.round((e - s) / 86400000) + 1;
}

export default function AIQuestionCard({ step, draft, onChange }: Props) {
  const single = (field: keyof TripPreferences, value: string) =>
    onChange({ [field]: value } as Partial<TripPreferences>);

  const toggleMulti = (field: "moodTags" | "physicalComfort", value: string) => {
    const list = ((draft[field] as string[] | undefined) ?? []).slice();
    const idx = list.indexOf(value);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(value);
    onChange({ [field]: list } as Partial<TripPreferences>);
  };

  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="surface-elevated p-7 sm:p-9"
    >
      <h2 className="font-display text-2xl font-semibold text-mahogany sm:text-3xl">
        {step.title}
        {step.optional && (
          <span className="ml-2 align-middle text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
            optional
          </span>
        )}
      </h2>
      {step.helper && <p className="mt-2 text-charcoal-soft">{step.helper}</p>}

      <div className="mt-7">
        {step.kind === "dates" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-charcoal-soft">Start date</span>
              <input
                type="date"
                className="field-input"
                min={TODAY}
                value={draft.startDate ?? ""}
                onChange={(e) => {
                  const startDate = e.target.value;
                  // keep end on/after the new start
                  const patch: Partial<TripPreferences> = { startDate };
                  if (draft.endDate && startDate && draft.endDate < startDate) {
                    patch.endDate = startDate;
                  }
                  onChange(patch);
                }}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-charcoal-soft">End date</span>
              <input
                type="date"
                className="field-input"
                min={draft.startDate || TODAY}
                value={draft.endDate ?? ""}
                onChange={(e) => onChange({ endDate: e.target.value })}
              />
            </label>
            <div className="sm:col-span-2">
              {daysBetween(draft.startDate, draft.endDate) > 0 ? (
                <span className="pill">
                  <CalendarDays size={14} />
                  {daysBetween(draft.startDate, draft.endDate)} days planned
                </span>
              ) : (
                <span className="text-sm text-charcoal-muted">
                  Pick both dates and we will count the days for you.
                </span>
              )}
            </div>
          </div>
        )}

        {step.kind === "city" && (
          <div>
            <div className="relative">
              <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-terracotta" />
              <input
                list="german-cities"
                className="field-input pl-11"
                placeholder="e.g. Berlin, Munich, Stuttgart…"
                value={draft.startingCity ?? ""}
                onChange={(e) => onChange({ startingCity: e.target.value })}
              />
              <datalist id="german-cities">
                {GERMAN_CITIES.map((c) => (
                  <option key={c.name} value={c.name} />
                ))}
              </datalist>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {GERMAN_CITIES.slice(0, 8).map((c) => (
                <button
                  key={c.name}
                  type="button"
                  className={`chip ${draft.startingCity === c.name ? "chip-active" : ""}`}
                  onClick={() => onChange({ startingCity: c.name })}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {step.kind === "idea" && (
          <div>
            <input
              className="field-input"
              placeholder="A region, a town, a bucket-list place…"
              value={draft.existingIdea ?? ""}
              onChange={(e) => onChange({ existingIdea: e.target.value })}
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {IDEA_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`chip ${draft.existingIdea === s ? "chip-active" : ""}`}
                  onClick={() => onChange({ existingIdea: s })}
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                className={`chip ${draft.existingIdea === "" ? "chip-active" : ""}`}
                onClick={() => onChange({ existingIdea: "" })}
              >
                I don't know yet
              </button>
            </div>
            {isNonGermany(draft.existingIdea) && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-mahogany"
              >
                Deutschland Kompass AI currently plans journeys only inside Germany. Let's find
                something beautiful within Germany instead.
              </motion.p>
            )}
          </div>
        )}

        {step.kind === "mood" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.moodTags ?? []}
            onToggle={(v) => toggleMulti("moodTags", v)}
            multi
          />
        )}

        {step.kind === "physical" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.physicalComfort ?? []}
            onToggle={(v) => toggleMulti("physicalComfort", v)}
            multi
            columns
          />
        )}

        {step.kind === "transport" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.transportPreference ? [draft.transportPreference] : []}
            onToggle={(v) => single("transportPreference", v)}
            columns
          />
        )}

        {step.kind === "group" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.groupType ? [draft.groupType] : []}
            onToggle={(v) => single("groupType", v)}
          />
        )}

        {step.kind === "distance" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.distanceComfort ? [draft.distanceComfort] : []}
            onToggle={(v) => single("distanceComfort", v)}
          />
        )}

        {step.kind === "budget" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.budget ? [draft.budget] : []}
            onToggle={(v) => single("budget", v)}
          />
        )}

        {step.kind === "weather" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.weatherSensitivity ? [draft.weatherSensitivity] : []}
            onToggle={(v) => single("weatherSensitivity", v)}
          />
        )}

        {step.kind === "result-style" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.resultStyle ? [draft.resultStyle] : []}
            onToggle={(v) => single("resultStyle", v)}
          />
        )}

        {step.kind === "trip-length" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.tripLength ? [draft.tripLength] : []}
            onToggle={(v) => single("tripLength", v)}
          />
        )}

        {step.kind === "date-window" && (
          <input
            className="field-input"
            placeholder="“This weekend”, “in June”, “any 3 days in July”…"
            value={draft.dateWindow ?? ""}
            onChange={(e) => onChange({ dateWindow: e.target.value })}
          />
        )}

        {step.kind === "hidden-gem-appetite" && step.options && (
          <PreferenceChips
            options={step.options}
            selected={draft.hiddenGemAppetite ? [draft.hiddenGemAppetite] : []}
            onToggle={(v) => single("hiddenGemAppetite", v)}
          />
        )}
      </div>
    </motion.div>
  );
}
