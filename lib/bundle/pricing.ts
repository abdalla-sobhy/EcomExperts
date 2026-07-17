import {
  type Catalog,
  type Category,
  type Product,
  type Selections,
  type Variant,
  parseSelectionKey,
} from "./types";

export interface LineItem {
  key: string;
  product: Product;
  variant?: Variant;
  qty: number;
  price: number;
  compareAtPrice?: number;
}

export interface CategoryGroup {
  category: Category;
  lines: LineItem[];
}

export interface Totals {
  total: number;
  compareAtTotal: number;
  savings: number;
  financingMonthly: number;
}

const cents = (n: number) => Math.round(n * 100);
const dollars = (n: number) => n / 100;

export function findProduct(catalog: Catalog, id: string) {
  return catalog.products.find((p) => p.id === id);
}

export function findVariant(product: Product, variantId: string) {
  return product.variants?.find((v) => v.id === variantId);
}

export function getLineItems(catalog: Catalog, selections: Selections): LineItem[] {
  const order = new Map(catalog.products.map((p, i) => [p.id, i]));

  return Object.entries(selections)
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]): LineItem | null => {
      const { productId, variantId } = parseSelectionKey(key);
      const product = findProduct(catalog, productId);
      if (!product) return null;

      return {
        key,
        product,
        variant: findVariant(product, variantId),
        qty,
        price: dollars(cents(product.price) * qty),
        compareAtPrice:
          product.compareAtPrice === undefined
            ? undefined
            : dollars(cents(product.compareAtPrice) * qty),
      };
    })
    .filter((line): line is LineItem => line !== null)
    .sort((a, b) => (order.get(a.product.id) ?? 0) - (order.get(b.product.id) ?? 0));
}

export function groupByCategory(catalog: Catalog, lines: LineItem[]): CategoryGroup[] {
  return catalog.categoryOrder
    .map((category) => ({
      category,
      lines: lines.filter((line) => line.product.category === category),
    }))
    .filter((group) => group.lines.length > 0);
}

export function getTotals(catalog: Catalog, lines: LineItem[]): Totals {
  const total = lines.reduce((sum, line) => sum + cents(line.price), 0);
  const compareAtTotal = lines.reduce(
    (sum, line) => sum + cents(line.compareAtPrice ?? line.price),
    0,
  );

  return {
    total: dollars(total),
    compareAtTotal: dollars(compareAtTotal),
    savings: dollars(compareAtTotal - total),
    financingMonthly: dollars(Math.round(total * catalog.financing.monthlyFactor)),
  };
}

export function countSelectedInStep(
  stepProductIds: string[],
  selections: Selections,
): number {
  return stepProductIds.filter((productId) =>
    getProductQty(productId, selections) > 0,
  ).length;
}

export function getProductQty(productId: string, selections: Selections): number {
  return Object.entries(selections).reduce(
    (sum, [key, qty]) =>
      parseSelectionKey(key).productId === productId ? sum + qty : sum,
    0,
  );
}

export function formatMoney(amount: number, suffix = ""): string {
  return `$${amount.toFixed(2)}${suffix}`;
}

export function formatTemplate(template: string, amount: string): string {
  return template.replace("{amount}", amount);
}
