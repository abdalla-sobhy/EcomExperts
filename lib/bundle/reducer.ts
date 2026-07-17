import { DEFAULT_VARIANT, type Catalog, type Selections, selectionKey } from "./types";

export interface BundleState {
  selections: Selections;
  activeVariant: Record<string, string>;
  openStepId: string | null;
}

export type BundleAction =
  | { type: "setQty"; productId: string; variantId: string; qty: number }
  | { type: "selectVariant"; productId: string; variantId: string }
  | { type: "toggleStep"; stepId: string }
  | { type: "openStep"; stepId: string }
  | { type: "restore"; state: BundleState };

const MAX_QTY = 99;

export function initialState(catalog: Catalog): BundleState {
  const activeVariant: Record<string, string> = {};
  for (const product of catalog.products) {
    if (product.variants?.length) {
      const seeded = product.variants.find(
        (v) => (catalog.seed.selections[selectionKey(product.id, v.id)] ?? 0) > 0,
      );
      activeVariant[product.id] = (seeded ?? product.variants[0]).id;
    } else {
      activeVariant[product.id] = DEFAULT_VARIANT;
    }
  }

  return {
    selections: { ...catalog.seed.selections },
    activeVariant,
    openStepId: catalog.seed.openStepId,
  };
}

export function bundleReducer(state: BundleState, action: BundleAction): BundleState {
  switch (action.type) {
    case "setQty": {
      const qty = Math.min(Math.max(0, action.qty), MAX_QTY);
      const key = selectionKey(action.productId, action.variantId);
      const selections = { ...state.selections };

      if (qty === 0) delete selections[key];
      else selections[key] = qty;

      return { ...state, selections };
    }

    case "selectVariant":
      return {
        ...state,
        activeVariant: { ...state.activeVariant, [action.productId]: action.variantId },
      };

    case "toggleStep":
      return {
        ...state,
        openStepId: state.openStepId === action.stepId ? null : action.stepId,
      };

    case "openStep":
      return { ...state, openStepId: action.stepId };

    case "restore":
      return action.state;

    default:
      return state;
  }
}
