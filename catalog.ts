import catalog from "../data/catalog.json";
import samples from "../data/samples.json";
import { config } from "./config";
import type { Locale } from "./i18n";

export const categories = ["jackets", "tshirts", "hoodies", "denim", "knitwear", "shirts", "coats", "skirts", "pants", "shoes", "accessories"] as const;
export type Category = (typeof categories)[number];
export type Condition = "excellent" | "very-good" | "good";
export type MeasureKey = "chest" | "length" | "sleeve" | "waist" | "rise" | "inseam" | "hip" | "shoulders";
export type Text = { ar: string; ary?: string; fr?: string; en?: string };
export type Variant = { size: string; color: Text; stock: number };
export type Product = {
  ref: string; sample?: boolean; category: Category; gender: "men" | "women" | "unisex";
  name: Text; description: Text; brand?: string;
  priceMad: number; priceEur?: number; oldPriceMad?: number; condition: Condition;
  styles?: ("vintage" | "streetwear")[];
  variants: Variant[]; measurements: { key: MeasureKey; cm: number }[]; images: string[];
  featured?: boolean; popular?: boolean;
};

export const localized = (t: Text, locale: Locale) => t[locale] || t.ar;

/** Returns a list of problems; an empty list means the product data is valid. */
export function validateProducts(list: unknown): string[] {
  if (!Array.isArray(list)) return ["catalog must be a JSON array"];
  const errors: string[] = [];
  const seen = new Set<string>();
  list.forEach((p: Partial<Product>, i) => {
    const id = p?.ref || `item #${i + 1}`;
    const bad = (msg: string) => errors.push(`${id}: ${msg}`);
    if (!p?.ref || !/^[A-Za-z0-9-]+$/.test(p.ref)) bad("ref must use letters, digits and hyphens");
    else if (seen.has(p.ref)) bad("duplicate ref");
    else seen.add(p.ref);
    if (!p.name?.ar) bad("name.ar is required");
    if (!p.description?.ar) bad("description.ar is required");
    if (!categories.includes(p.category as Category)) bad(`category must be one of ${categories.join(", ")}`);
    if (!["men", "women", "unisex"].includes(p.gender ?? "")) bad("gender must be men, women or unisex");
    if (!["excellent", "very-good", "good"].includes(p.condition ?? "")) bad("condition must be excellent, very-good or good");
    if (!(typeof p.priceMad === "number" && p.priceMad > 0)) bad("priceMad must be a positive number");
    if (p.priceEur !== undefined && !(p.priceEur > 0)) bad("priceEur must be positive");
    if (!p.variants?.length || p.variants.some((v) => !v.size || !v.color?.ar || !Number.isInteger(v.stock) || v.stock < 0))
      bad("each variant needs size, color.ar and a whole-number stock");
    if (!p.images?.length || p.images.some((f) => !/^[\w-]+\.(jpe?g|png|webp)$/i.test(f))) bad("images must be file names from public/photos");
    if (!Array.isArray(p.measurements) || p.measurements.some((m) => !(m.cm > 0))) bad("measurements need positive cm values");
  });
  return errors;
}

const source = [...(catalog as unknown[]), ...(config.showSamples ? (samples as unknown[]) : [])];
const problems = validateProducts(source);
if (problems.length) throw new Error(`Invalid product data:\n${problems.join("\n")}`);

export const products = source as Product[];
export const findProduct = (ref: string) => products.find((p) => p.ref === ref);
export const stockOf = (p: Product) => p.variants.reduce((n, v) => n + v.stock, 0);
