"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { bundleReducer, initialState, type BundleAction, type BundleState } from "@/lib/bundle/reducer";
import { loadBundle, saveBundle } from "@/lib/bundle/storage";
import { DEFAULT_VARIANT, type Catalog } from "@/lib/bundle/types";

interface BundleContextValue {
  catalog: Catalog;
  state: BundleState;
  dispatch: (action: BundleAction) => void;
  activeVariantOf: (productId: string) => string;
  save: () => void;
  savedAt: number | null;
}

const BundleContext = createContext<BundleContextValue | null>(null);

export function BundleProvider({
  catalog,
  children,
}: {
  catalog: Catalog;
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(bundleReducer, catalog, initialState);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => {
    const saved = loadBundle();
    if (saved) dispatch({ type: "restore", state: saved });
  }, []);

  const value = useMemo<BundleContextValue>(
    () => ({
      catalog,
      state,
      dispatch,
      activeVariantOf: (productId) => state.activeVariant[productId] ?? DEFAULT_VARIANT,
      save: () => {
        if (saveBundle(state)) setSavedAt(Date.now());
      },
      savedAt,
    }),
    [catalog, state, savedAt],
  );

  return <BundleContext.Provider value={value}>{children}</BundleContext.Provider>;
}

export function useBundle() {
  const context = useContext(BundleContext);
  if (!context) throw new Error("useBundle must be used inside a BundleProvider");
  return context;
}
