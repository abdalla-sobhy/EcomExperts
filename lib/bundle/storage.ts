import type { BundleState } from "./reducer";

const KEY = "wyze-bundle-builder";
const VERSION = 1;

interface Saved {
  version: number;
  selections: BundleState["selections"];
  activeVariant: BundleState["activeVariant"];
  openStepId: BundleState["openStepId"];
}

function isSaved(value: unknown): value is Saved {
  if (typeof value !== "object" || value === null) return false;
  const saved = value as Partial<Saved>;

  return (
    saved.version === VERSION &&
    typeof saved.selections === "object" &&
    saved.selections !== null &&
    Object.values(saved.selections).every((qty) => typeof qty === "number") &&
    typeof saved.activeVariant === "object" &&
    saved.activeVariant !== null
  );
}

export function saveBundle(state: BundleState): boolean {
  try {
    const payload: Saved = {
      version: VERSION,
      selections: state.selections,
      activeVariant: state.activeVariant,
      openStepId: state.openStepId,
    };
    window.localStorage.setItem(KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function loadBundle(): BundleState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isSaved(parsed)) return null;

    return {
      selections: parsed.selections,
      activeVariant: parsed.activeVariant,
      openStepId: parsed.openStepId ?? null,
    };
  } catch {
    return null;
  }
}
