import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import type { TripMode, TripPreferences } from "@/types";
import { getQuestionFlow } from "@/data/questionFlow";
import TripModeSelector from "./TripModeSelector";
import AIQuestionCard from "./AIQuestionCard";

interface Props {
  onComplete: (prefs: TripPreferences) => void;
}

function daysBetween(start?: string, end?: string): number {
  if (!start || !end) return 0;
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return 0;
  return Math.round((e - s) / 86400000) + 1;
}

function daysFromTripLength(len?: string): number {
  switch (len) {
    case "Day trip":
      return 1;
    case "2 days":
      return 2;
    case "3 days":
      return 3;
    case "4–5 days":
      return 4;
    case "1 week":
      return 7;
    default:
      return 3;
  }
}

export default function TripArchitectFlow({ onComplete }: Props) {
  const [mode, setMode] = useState<TripMode | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<Partial<TripPreferences>>({});

  const steps = mode ? getQuestionFlow(mode) : [];
  const step = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  const onChange = (patch: Partial<TripPreferences>) =>
    setDraft((d) => ({ ...d, ...patch }));

  const canProceed = (): boolean => {
    if (!step) return false;
    if (step.optional) return true;
    switch (step.kind) {
      case "dates":
        return daysBetween(draft.startDate, draft.endDate) > 0;
      case "city":
        return Boolean(draft.startingCity && draft.startingCity.trim().length > 1);
      case "mood":
        return (draft.moodTags ?? []).length > 0;
      case "physical":
        return (draft.physicalComfort ?? []).length > 0;
      case "group":
        return Boolean(draft.groupType);
      case "transport":
        return Boolean(draft.transportPreference);
      case "distance":
        return Boolean(draft.distanceComfort);
      case "budget":
        return Boolean(draft.budget);
      case "weather":
        return Boolean(draft.weatherSensitivity);
      case "result-style":
        return Boolean(draft.resultStyle);
      case "trip-length":
        return Boolean(draft.tripLength);
      case "hidden-gem-appetite":
        return Boolean(draft.hiddenGemAppetite);
      default:
        return true;
    }
  };

  const finish = () => {
    const days =
      mode === "fixed"
        ? daysBetween(draft.startDate, draft.endDate) || 3
        : daysFromTripLength(draft.tripLength);
    const prefs: TripPreferences = {
      mode: mode!,
      days,
      startingCity: draft.startingCity?.trim() || "Berlin",
      moodTags: draft.moodTags ?? [],
      physicalComfort: draft.physicalComfort ?? [],
      startDate: draft.startDate,
      endDate: draft.endDate,
      dateWindow: draft.dateWindow,
      tripLength: draft.tripLength,
      existingIdea: draft.existingIdea,
      groupType: draft.groupType,
      transportPreference: draft.transportPreference,
      distanceComfort: draft.distanceComfort,
      budget: draft.budget,
      weatherSensitivity: draft.weatherSensitivity,
      resultStyle: draft.resultStyle,
      hiddenGemAppetite: draft.hiddenGemAppetite,
    };
    onComplete(prefs);
  };

  const next = () => {
    if (isLast) finish();
    else setStepIndex((i) => i + 1);
  };

  const back = () => {
    if (stepIndex === 0) {
      setMode(null);
    } else {
      setStepIndex((i) => i - 1);
    }
  };

  if (!mode) {
    return <TripModeSelector onSelect={(m) => { setMode(m); setStepIndex(0); }} />;
  }

  const progress = ((stepIndex + 1) / steps.length) * 100;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-charcoal-muted">
          <span className="inline-flex items-center gap-1.5 text-terracotta">
            <Sparkles size={14} />
            {mode === "fixed" ? "Fixed-date plan" : "Flexible plan"}
          </span>
          <span>
            Question {stepIndex + 1} of {steps.length}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-sand">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-terracotta to-gold"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {step && <AIQuestionCard key={step.id} step={step} draft={draft} onChange={onChange} />}

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button className="btn-ghost" onClick={back}>
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="flex items-center gap-3">
          {step?.optional && (
            <button className="btn-ghost" onClick={next}>
              Skip
            </button>
          )}
          <button className="btn-primary" onClick={next} disabled={!canProceed()}>
            {isLast ? "Design my Germany trip" : "Next"}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
