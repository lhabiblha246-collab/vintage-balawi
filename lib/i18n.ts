import { ar } from "./dict/ar";
import { ary, type Dictionary } from "./dict/ary";
import { en } from "./dict/en";
import { fr } from "./dict/fr";

export const locales = ["ary", "ar", "fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ary";

export const localeMeta: Record<Locale, { label: string; html: string; dir: "rtl" | "ltr" }> = {
  ary: { label: "الدارجة", html: "ar-MA", dir: "rtl" },
  ar: { label: "العربية", html: "ar", dir: "rtl" },
  fr: { label: "Français", html: "fr", dir: "ltr" },
  en: { label: "English", html: "en", dir: "ltr" },
};

const dictionaries: Record<Locale, Dictionary> = { ary, ar, fr, en };
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const getDict = (locale: Locale): Dictionary => dictionaries[locale];
export type { Dictionary };
