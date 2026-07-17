import "server-only";
import catalogJson from "@/data/catalog.json";
import type { Catalog } from "./types";

export function getCatalog(): Catalog {
  return catalogJson as Catalog;
}
