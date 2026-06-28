import type { Account, SavedPlan } from "@/types";

const KEY = "dk-ai.saved-plans.v1";
const ACCOUNT_KEY = "dk-ai.account.v1";
const NOTES_KEY = "dk-ai.notes.v1";

export function loadSavedPlans(): SavedPlan[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedPlan[]) : [];
  } catch {
    return [];
  }
}

export function persistSavedPlans(plans: SavedPlan[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(plans));
  } catch {
    // storage may be unavailable (private mode) — fail silently in demo
  }
}

export function loadAccount(): Account | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    return raw ? (JSON.parse(raw) as Account) : null;
  } catch {
    return null;
  }
}

export function persistAccount(account: Account | null): void {
  try {
    if (account) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    else localStorage.removeItem(ACCOUNT_KEY);
  } catch {
    /* ignore */
  }
}

export function loadNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function persistNotes(notes: Record<string, string>): void {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch {
    /* ignore */
  }
}

export function makeId(prefix = "plan"): string {
  return `${prefix}-${Math.floor(performance.now() * 1000).toString(36)}-${Math.floor(
    performance.now() % 1000,
  ).toString(36)}`;
}
