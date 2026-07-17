export type Category = "Cameras" | "Sensors" | "Accessories" | "Plan";

export interface Variant {
  id: string;
  label: string;
  swatch: string;
}

export interface Product {
  id: string;
  category: Category;
  title: string;
  titleHighlight?: string;
  description?: string;
  learnMoreUrl?: string;
  badge?: string;
  image: string;
  imageFit?: "tall" | "contain";
  featured?: boolean;
  price: number;
  compareAtPrice?: number;
  priceSuffix?: string;
  freeLabel?: string;
  required?: boolean;
  variants?: Variant[];
}

export interface Step {
  id: string;
  title: string;
  icon: string;
  nextLabel?: string;
  productIds: string[];
}

export interface ExtraLine {
  id: string;
  title: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  freeLabel?: string;
}

export interface Catalog {
  steps: Step[];
  products: Product[];
  categoryOrder: Category[];
  shipping: ExtraLine;
  financing: { monthlyFactor: number };
  guarantee: { badge: string; title: string; body: string };
  copy: Record<string, string>;
  seed: { selections: Selections; openStepId: string };
}

export type Selections = Record<string, number>;

export const DEFAULT_VARIANT = "default";

export function selectionKey(productId: string, variantId: string = DEFAULT_VARIANT) {
  return `${productId}:${variantId}`;
}

export function parseSelectionKey(key: string): { productId: string; variantId: string } {
  const at = key.lastIndexOf(":");
  return { productId: key.slice(0, at), variantId: key.slice(at + 1) };
}
