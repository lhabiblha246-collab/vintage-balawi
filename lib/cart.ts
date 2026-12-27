import type { Product } from "./catalog";

export type CartLine = { ref: string; variant: number; qty: number };

/** Browser storage is untrusted: keep only real products, within stock. Prices always come from the catalog. */
export function cleanCart(raw: unknown, products: Product[]): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const lines = new Map<string, CartLine>();
  for (const l of raw as Partial<CartLine>[]) {
    const stock = products.find((p) => p.ref === l?.ref)?.variants[l?.variant as number]?.stock ?? 0;
    const qty = Math.min(Math.floor(Number(l?.qty)), stock);
    if (qty >= 1) lines.set(`${l.ref}:${l.variant}`, { ref: l.ref!, variant: l.variant!, qty });
  }
  return [...lines.values()];
}

export function totals(lines: CartLine[], products: Product[]) {
  let mad = 0;
  let eur: number | null = 0;
  for (const l of lines) {
    const p = products.find((x) => x.ref === l.ref);
    if (!p) continue;
    mad += p.priceMad * l.qty;
    eur = eur === null || p.priceEur === undefined ? null : eur + p.priceEur * l.qty;
  }
  return { mad, eur };
}

/** One line of plain text: strips control and direction characters and limits length. */
export const cleanInput = (value: string, max = 80) =>
  value.replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
