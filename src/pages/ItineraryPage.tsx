import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CloudSun,
  Compass,
  Footprints,
  Gem,
  Heart,
  MapPin,
  Sparkles,
  Star,
  Sun,
  Train,
  Users,
  Wallet,
} from "lucide-react";
import type { BudgetEstimate, TransportOption, TripPreferences, WeatherInsight } from "@/types";
import { useApp } from "@/context/AppContext";
import { DESTINATIONS } from "@/data/destinations";
import {
  defaultPreferencesFor,
  recommendationFromId,
  seasonFromPreferences,
} from "@/lib/scoringEngine";
import { buildItinerary } from "@/lib/itineraryBuilder";
import { getWeatherInsight } from "@/lib/adapters/weatherAdapter";
import { getTransportOptions } from "@/lib/adapters/transportAdapter";
import { estimateBudget } from "@/lib/costEstimator";
import { findCity } from "@/data/germanCities";
import DestinationHero from "@/components/DestinationHero";
import ItineraryTimeline from "@/components/ItineraryTimeline";
import HiddenGemCard from "@/components/HiddenGemCard";
import WeatherInsightCard from "@/components/WeatherInsightCard";
import TransportOptionCard from "@/components/TransportOptionCard";
import BudgetBreakdown from "@/components/BudgetBreakdown";
import AIAdjustmentPanel from "@/components/AIAdjustmentPanel";
import JourneyMapCard from "@/components/JourneyMapCard";
import PostSaveModal from "@/components/PostSaveModal";
import { BUDGET_LABEL, DIFFICULTY_LABEL } from "@/components/RecommendationCard";
import type { TripDocData } from "@/lib/wordExport";

const WEATHER_FIT_LABEL: Record<string, string> = {
  excellent: "Excellent fit",
  good: "Good fit",
  fair: "Fair fit",
};

const TRANSPORT_SHORT: Record<string, string> = {
  "Deutschlandticket / regional trains only": "Regional trains",
  "ICE / long-distance train allowed": "ICE / fast train",
  Car: "Car",
  "Flight inside Germany": "Domestic flight",
  Bus: "Bus",
  "Mixed transport": "Mixed transport",
  "Cheapest reasonable option": "Cheapest route",
  "Most convenient option": "Most convenient",
};

function fmtDate(s?: string): string {
  if (!s) return "";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function ItineraryPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { recommendations, selected, preferences, savePlan, isSaved, getNote } = useApp();

  const rec = useMemo(() => {
    const found =
      recommendations.find((r) => r.id === id) ??
      (selected?.id === id ? selected : undefined);
    if (found) return found;
    return recommendationFromId(id, DESTINATIONS, preferences ?? undefined);
  }, [id, recommendations, selected, preferences]);

  const prefs: TripPreferences = useMemo(
    () => preferences ?? (rec ? defaultPreferencesFor(rec.destination) : ({} as TripPreferences)),
    [preferences, rec],
  );

  const days = rec?.days ?? prefs.days ?? 3;
  const destination = rec?.destination;

  const itinerary = useMemo(
    () => (destination ? buildItinerary(destination, days, prefs) : []),
    [destination, days, prefs],
  );

  const [weather, setWeather] = useState<WeatherInsight | null>(null);
  const [transport, setTransport] = useState<TransportOption[]>([]);
  const [budget, setBudget] = useState<BudgetEstimate | null>(null);
  const [addedGems, setAddedGems] = useState<string[]>([]);
  const [postSaveOpen, setPostSaveOpen] = useState(false);
  const [tempBanner, setTempBanner] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (!destination) return;
    let active = true;
    const season = seasonFromPreferences(prefs);
    getWeatherInsight(destination, days, season).then((w) => active && setWeather(w));
    getTransportOptions(prefs.startingCity, destination, prefs.transportPreference).then(
      (t) => active && setTransport(t),
    );
    setBudget(
      estimateBudget(destination, days, prefs.startingCity, prefs.budget, prefs.transportPreference),
    );
    return () => {
      active = false;
    };
  }, [destination, days, prefs]);

  if (!rec || !destination) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
        <Compass size={40} className="text-mahogany" />
        <h1 className="mt-5 font-display text-2xl font-semibold text-mahogany">
          We couldn't find that plan
        </h1>
        <p className="mt-2 text-charcoal-soft">Let's design a fresh Germany journey for you.</p>
        <Link to="/plan" className="btn-primary mt-6">
          Start my AI trip plan
        </Link>
      </div>
    );
  }

  const saved = isSaved(destination.id);
  const startCity = findCity(prefs.startingCity);
  const bestConvenience = transport.reduce(
    (best, o, i) => (o.convenience > (transport[best]?.convenience ?? 0) ? i : best),
    0,
  );

  const datesLabel =
    prefs.startDate && prefs.endDate
      ? `${fmtDate(prefs.startDate)} – ${fmtDate(prefs.endDate)}`
      : prefs.dateWindow || "Flexible dates";

  const onApply = (kind: string) => {
    if (kind === "cheaper") {
      setBudget(
        estimateBudget(
          destination,
          days,
          prefs.startingCity,
          "Very low budget",
          "Deutschlandticket / regional trains only",
        ),
      );
    } else if (kind === "dticket") {
      getTransportOptions(
        prefs.startingCity,
        destination,
        "Deutschlandticket / regional trains only",
      ).then(setTransport);
    }
  };

  const packing = [
    ...(weather?.packSuggestion ?? []),
    "Comfortable walking shoes",
    "Reusable water bottle",
    "Phone charger / power bank",
    "Any tickets or reservations",
  ];

  const trip: TripDocData = {
    title: rec.title,
    datesLabel,
    startingCity: prefs.startingCity,
    destinationName: destination.name,
    region: `${destination.region}, ${destination.federalState}`,
    planTypeLabel: rec.planTypeLabel,
    summary: destination.summary,
    whyHighlights: rec.whyHighlights,
    days: itinerary,
    hiddenGems: destination.hiddenGems,
    topPOIs: destination.topPOIs,
    weather,
    transport,
    budget,
    packing,
    attribution: destination.heroImage,
    notes: getNote(destination.id),
  };

  const scrollToSection = (key: "budget" | "weather" | "itinerary") => {
    const el = document.getElementById(`sec-${key}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleSave = () => {
    savePlan(rec, prefs);
    setPostSaveOpen(true);
  };

  const handleAction = (kind: "cheaper" | "relaxed" | "rainy" | "duplicate") => {
    setPostSaveOpen(false);
    if (kind === "cheaper") {
      onApply("cheaper");
      setToast("Trimmed to a leaner budget — see the new total below.");
      scrollToSection("budget");
    } else if (kind === "relaxed") {
      setToast("Eased the pace — your days already keep plenty of room to breathe.");
      scrollToSection("itinerary");
    } else if (kind === "rainy") {
      setToast("Rainy-day backups are ready in the weather section and every day's plan.");
      scrollToSection("weather");
    } else if (kind === "duplicate") {
      navigate(recommendations.length ? "/results" : "/plan");
    }
  };

  const overview = [
    { icon: CalendarDays, label: "Dates", value: datesLabel },
    { icon: MapPin, label: "From", value: prefs.startingCity },
    { icon: Sun, label: "Days", value: `${days} days` },
    {
      icon: Train,
      label: "Travel",
      value: prefs.transportPreference
        ? TRANSPORT_SHORT[prefs.transportPreference]
        : "Regional train",
    },
    { icon: Users, label: "Group", value: prefs.groupType ?? "Any group" },
    { icon: Wallet, label: "Budget", value: BUDGET_LABEL[rec.budgetLevel] },
    { icon: Footprints, label: "On foot", value: DIFFICULTY_LABEL[rec.difficulty] },
    { icon: CloudSun, label: "Weather", value: WEATHER_FIT_LABEL[rec.weatherFit] },
  ];

  return (
    <div className="pb-10">
      <DestinationHero rec={rec} />

      {/* Action bar */}
      <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5">
        <button className="btn-ghost" onClick={() => navigate("/results")}>
          <ArrowLeft size={16} />
          Back to results
        </button>
        <button className={saved ? "btn-secondary" : "btn-primary"} onClick={handleSave}>
          {saved ? <BadgeCheck size={16} /> : <Heart size={16} />}
          {saved ? "Saved — open options" : "Save this trip"}
        </button>
      </div>

      {tempBanner && (
        <div className="mx-auto mt-4 max-w-6xl px-5">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start justify-between gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-mahogany"
          >
            <span className="flex items-start gap-2">
              <Sparkles size={16} className="mt-0.5 shrink-0 text-gold" />
              Your trip is saved temporarily in this browser. Create an account anytime if you want
              to keep it safe for later.
            </span>
            <button
              className="shrink-0 font-semibold text-terracotta hover:underline"
              onClick={() => setPostSaveOpen(true)}
            >
              Create account
            </button>
          </motion.div>
        </div>
      )}

      <div className="mx-auto max-w-6xl space-y-12 px-5 pt-8">
        {/* Overview */}
        <section className="surface-elevated p-6">
          <h2 className="font-display text-xl font-semibold text-mahogany">Trip overview</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {overview.map((o) => (
              <div key={o.label} className="flex items-start gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sand text-mahogany">
                  <o.icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal-muted">
                    {o.label}
                  </p>
                  <p className="truncate text-sm font-semibold text-charcoal">{o.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why this fits you */}
        <section>
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-gold" />
            <h2 className="font-display text-2xl font-semibold text-mahogany">Why this trip fits you</h2>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {rec.whyHighlights.map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-2xl border border-sand bg-cream/60 px-4 py-3.5"
              >
                <BadgeCheck size={18} className="mt-0.5 shrink-0 text-moss" />
                <p className="text-sm leading-relaxed text-charcoal-soft">{w}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Map + Weather */}
        <section id="sec-weather" className="grid scroll-mt-24 gap-6 lg:grid-cols-2">
          <JourneyMapCard destination={destination} startCity={startCity} />
          {weather && <WeatherInsightCard insight={weather} />}
        </section>

        {/* Day-by-day */}
        <section id="sec-itinerary" className="scroll-mt-24">
          <h2 className="font-display text-2xl font-semibold text-mahogany">Your day-by-day plan</h2>
          <p className="mt-1 text-charcoal-soft">
            Gentle structure with room to breathe — and a backup for every kind of day.
          </p>
          <div className="mt-6">
            <ItineraryTimeline days={itinerary} />
          </div>
        </section>

        {/* Hidden gems */}
        {destination.hiddenGems.length > 0 && (
          <section>
            <div className="flex items-center gap-2">
              <Gem size={20} className="text-moss" />
              <h2 className="font-display text-2xl font-semibold text-mahogany">Hidden gems</h2>
            </div>
            <p className="mt-1 text-charcoal-soft">Quieter corners worth the small detour.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destination.hiddenGems.map((poi, i) => (
                <HiddenGemCard
                  key={poi.name}
                  poi={poi}
                  variant="gem"
                  index={i}
                  added={addedGems.includes(poi.name)}
                  onAdd={() =>
                    setAddedGems((prev) =>
                      prev.includes(poi.name)
                        ? prev.filter((n) => n !== poi.name)
                        : [...prev, poi.name],
                    )
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* Must-sees */}
        {destination.topPOIs.length > 0 && (
          <section>
            <div className="flex items-center gap-2">
              <Star size={20} className="text-gold" fill="#C49A5A" />
              <h2 className="font-display text-2xl font-semibold text-mahogany">Must-see classics</h2>
            </div>
            <p className="mt-1 text-charcoal-soft">The iconic stops that make the trip feel complete.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destination.topPOIs.map((poi, i) => (
                <HiddenGemCard key={poi.name} poi={poi} variant="must-see" index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Transport */}
        {transport.length > 0 && (
          <section>
            <div className="flex items-center gap-2">
              <Train size={20} className="text-terracotta" />
              <h2 className="font-display text-2xl font-semibold text-mahogany">Getting there</h2>
            </div>
            <p className="mt-1 text-charcoal-soft">
              From {prefs.startingCity}. Demo estimates — not live timetable data.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {transport.map((o, i) => (
                <TransportOptionCard key={o.id} option={o} recommended={i === bestConvenience} />
              ))}
            </div>
          </section>
        )}

        {/* Budget + AI */}
        <section id="sec-budget" className="grid scroll-mt-24 gap-6 lg:grid-cols-2">
          {budget && <BudgetBreakdown budget={budget} days={days} />}
          <AIAdjustmentPanel destinationName={destination.name} onApply={onApply} />
        </section>
      </div>

      <PostSaveModal
        open={postSaveOpen}
        onClose={() => setPostSaveOpen(false)}
        trip={trip}
        destinationId={destination.id}
        onAction={handleAction}
        onContinueWithoutAccount={() => setTempBanner(true)}
        onToast={setToast}
      />

      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-0 bottom-6 z-[60] mx-auto w-fit max-w-[90vw] rounded-full bg-mahogany px-5 py-3 text-center text-sm font-medium text-cream shadow-lift"
        >
          {toast}
        </motion.div>
      )}
    </div>
  );
}
