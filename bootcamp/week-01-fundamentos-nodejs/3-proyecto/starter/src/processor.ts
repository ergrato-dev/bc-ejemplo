import type { Item, Summary } from "./types.js";

// TODO (RF-02): total, disponibles/no disponibles, y el ítem de menor stock.
export function summarize(_items: Item[]): Summary {
  throw new Error("summarize no implementado");
}

// TODO (RF-03): ítems con stock <= umbral (default 5).
export function findLowStock(_items: Item[], _umbral = 5): Item[] {
  throw new Error("findLowStock no implementado");
}
