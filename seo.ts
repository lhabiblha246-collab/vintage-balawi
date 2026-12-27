import type { Metadata } from "next";
import { BRAND, config } from "./config";
import { getDict, localeMeta, locales, type Locale } from "./i18n";

/** Title, description, canonical and language alternates for a path such as "/shop". */
export function pageMeta(locale: Locale, path: string, title?: string, description?: string, image = "/social/share.png"): Metadata {
  const t = getDict(locale);
  const full = title ? `${title} | ${BRAND}` : `${BRAND} | ${t.headline}`;
  const desc = description || `${t.tagline} ${t.intro}`;
  return {
    metadataBase: new URL(config.siteUrl),
    title: full,
    description: desc,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: Object.fromEntries(locales.map((l) => [localeMeta[l].html, `/${l}${path}`])),
    },
    openGraph: { title: full, description: desc, siteName: BRAND, type: "website", url: `/${locale}${path}`, images: [image] },
    twitter: { card: "summary_large_image", title: full, description: desc, images: [image] },
  };
}
