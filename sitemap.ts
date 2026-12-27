import type { MetadataRoute } from "next";
import { categories, products } from "../lib/catalog";
import { config } from "../lib/config";
import { collectionKeys } from "../lib/collections";
import { locales } from "../lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/shop", ...collectionKeys.map((c) => `/c/${c}`), "/about", "/contact", "/faq", "/shipping", "/privacy", "/terms",
    ...categories.filter((c) => products.some((p) => p.category === c)).map((c) => `/category/${c}`),
    ...products.filter((p) => !p.sample).map((p) => `/product/${p.ref}`)];
  return locales.flatMap((l) => paths.map((path) => ({ url: `${config.siteUrl}/${l}${path}` })));
}
