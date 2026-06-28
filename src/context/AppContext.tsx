import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Account, Recommendation, SavedPlan, TripPreferences } from "@/types";
import { DESTINATIONS } from "@/data/destinations";
import { generateRecommendations } from "@/lib/scoringEngine";
import {
  loadAccount,
  loadNotes,
  loadSavedPlans,
  makeId,
  persistAccount,
  persistNotes,
  persistSavedPlans,
} from "@/lib/storage";

interface AppState {
  preferences: TripPreferences | null;
  recommendations: Recommendation[];
  selected: Recommendation | null;
  savedPlans: SavedPlan[];
  account: Account | null;
  runMatching: (prefs: TripPreferences) => Recommendation[];
  selectRecommendation: (rec: Recommendation) => void;
  getRecommendationById: (id: string) => Recommendation | undefined;
  savePlan: (rec: Recommendation, prefs: TripPreferences) => void;
  isSaved: (destinationId: string) => boolean;
  updatePlanStatus: (id: string, status: SavedPlan["status"]) => void;
  removePlan: (id: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  getNote: (key: string) => string;
  setNote: (key: string, text: string) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<TripPreferences | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selected, setSelected] = useState<Recommendation | null>(null);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [account, setAccount] = useState<Account | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    setSavedPlans(loadSavedPlans());
    setAccount(loadAccount());
    setNotes(loadNotes());
  }, []);

  const runMatching = useCallback((prefs: TripPreferences): Recommendation[] => {
    const recs = generateRecommendations(prefs, DESTINATIONS);
    setPreferences(prefs);
    setRecommendations(recs);
    return recs;
  }, []);

  const selectRecommendation = useCallback((rec: Recommendation) => {
    setSelected(rec);
  }, []);

  const getRecommendationById = useCallback(
    (id: string) => recommendations.find((r) => r.id === id),
    [recommendations],
  );

  const savePlan = useCallback((rec: Recommendation, prefs: TripPreferences) => {
    setSavedPlans((prev) => {
      const exists = prev.find(
        (p) => p.destinationId === rec.destination.id && p.title === rec.title,
      );
      if (exists) return prev;
      const plan: SavedPlan = {
        id: makeId(),
        destinationId: rec.destination.id,
        destinationName: rec.destination.name,
        planType: rec.planType,
        title: rec.title,
        emotionalReason: rec.emotionalReason,
        heroImage: rec.destination.heroImage,
        days: rec.days,
        startingCity: prefs.startingCity,
        status: "draft",
        createdAt: Date.now(),
        preferences: prefs,
      };
      const next = [plan, ...prev];
      persistSavedPlans(next);
      return next;
    });
  }, []);

  const isSaved = useCallback(
    (destinationId: string) => savedPlans.some((p) => p.destinationId === destinationId),
    [savedPlans],
  );

  const updatePlanStatus = useCallback((id: string, status: SavedPlan["status"]) => {
    setSavedPlans((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, status } : p));
      persistSavedPlans(next);
      return next;
    });
  }, []);

  const removePlan = useCallback((id: string) => {
    setSavedPlans((prev) => {
      const next = prev.filter((p) => p.id !== id);
      persistSavedPlans(next);
      return next;
    });
  }, []);

  const register = useCallback((name: string, email: string) => {
    const acc: Account = { name: name.trim(), email: email.trim(), createdAt: Date.now() };
    setAccount(acc);
    persistAccount(acc);
  }, []);

  const logout = useCallback(() => {
    setAccount(null);
    persistAccount(null);
  }, []);

  const getNote = useCallback((key: string) => notes[key] ?? "", [notes]);

  const setNote = useCallback((key: string, text: string) => {
    setNotes((prev) => {
      const next = { ...prev, [key]: text };
      persistNotes(next);
      return next;
    });
  }, []);

  const value = useMemo<AppState>(
    () => ({
      preferences,
      recommendations,
      selected,
      savedPlans,
      account,
      runMatching,
      selectRecommendation,
      getRecommendationById,
      savePlan,
      isSaved,
      updatePlanStatus,
      removePlan,
      register,
      logout,
      getNote,
      setNote,
    }),
    [
      preferences,
      recommendations,
      selected,
      savedPlans,
      account,
      runMatching,
      selectRecommendation,
      getRecommendationById,
      savePlan,
      isSaved,
      updatePlanStatus,
      removePlan,
      register,
      logout,
      getNote,
      setNote,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
