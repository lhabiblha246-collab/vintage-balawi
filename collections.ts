import type { Product } from "./catalog";

const inCategories = (...c: string[]) => (p: Product) => c.includes(p.category);

export const collections = {
  men: (p: Product) => p.gender === "men" || p.gender === "unisex",
  women: (p: Product) => p.gender === "women" || p.gender === "unisex",
  unisex: (p: Product) => p.gender === "unisex",
  vintage: (p: Product) => !!p.styles?.includes("vintage"),
  streetwear: (p: Product) => !!p.styles?.includes("streetwear"),
  pants: inCategories("denim", "pants"),
  sweaters: inCategories("hoodies", "knitwear"),
  jackets: inCategories("jackets", "coats"),
  shoesacc: inCategories("shoes", "accessories"),
  sale: (p: Product) => (p.oldPriceMad ?? 0) > p.priceMad,
};
export type Collection = keyof typeof collections;
export const collectionKeys = Object.keys(collections) as Collection[];
