"use client";
import { useState } from "react";
import { localized, products, stockOf, type Category } from "../../lib/catalog";
import { collections, type Collection } from "../../lib/collections";
import { getDict, locales, type Locale } from "../../lib/i18n";
import Grid from "../Grid";
import Soon from "../Soon";

type Props = { locale: Locale; collection?: Collection; category?: Category; focusSearch?: boolean };
const none = { q: "", category: "", size: "", brand: "", condition: "", min: "", max: "", sort: "newest" };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g, "").replace(/[أإآ]/g, "ا");

export default function ShopView({ locale, collection, category, focusSearch }: Props) {
  const t = getDict(locale);
  const [f, setF] = useState(none);
  const base = products.filter((p) => (!collection || collections[collection](p)) && (!category || p.category === category));
  const unique = (values: string[]) => [...new Set(values)];
  const max = Number(f.max) > 0 ? Number(f.max) : Infinity;
  const min = Number(f.min) || 0;
  const words = norm(f.q).split(/\s+/).filter(Boolean);
  const text = (p: (typeof products)[number]) => norm([...Object.values(p.name), ...locales.map((l) => getDict(l).categories[p.category]), p.ref].join(" "));
  const shown = base
    .filter((p) => words.every((w) => text(p).includes(w)) && p.priceMad >= min && (!f.category || p.category === f.category) && (!f.size || p.variants.some((v) => v.size === f.size)) &&
      (!f.brand || p.brand === f.brand) && (!f.condition || p.condition === f.condition) && p.priceMad <= max)
    .reverse()
    .sort((a, b) => Number(stockOf(a) === 0) - Number(stockOf(b) === 0) ||
      (f.sort === "up" ? a.priceMad - b.priceMad : f.sort === "down" ? b.priceMad - a.priceMad : 0));

  const select = (key: keyof typeof none, label: string, options: [string, string][]) => (
    <label key={key}>{label}
      <select id={`f-${key}`} value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })}>
        <option value="">{t.all}</option>
        {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
      </select>
    </label>
  );
  const brands = unique(base.flatMap((p) => (p.brand ? [p.brand] : [])));
  const title = collection ? t[collection] : category ? t.categories[category] : focusSearch ? t.search : t.shop;

  return (
    <section className="wrap page">
      <h1>{title}</h1>
      {base.length === 0 ? <Soon locale={locale} /> : (
        <>
          <label className="search">{t.search}<input type="search" placeholder={t.searchPh} value={f.q} autoFocus={focusSearch} onChange={(e) => setF({ ...f, q: e.target.value })} /></label>
          <div className="filters">
            {!category && select("category", t.category, unique(base.map((p) => p.category)).map((c) => [c, t.categories[c as Category]]))}
            {select("size", t.size, unique(base.flatMap((p) => p.variants.map((v) => v.size))).map((s) => [s, s]))}
            {brands.length > 0 && select("brand", t.brand, brands.map((b) => [b, b]))}
            {select("condition", t.condition, Object.entries(t.conditions))}
            <label>{t.minPrice}<input id="f-min" type="number" min="0" inputMode="numeric" value={f.min} onChange={(e) => setF({ ...f, min: e.target.value })} /></label>
            <label>{t.maxPrice}<input id="f-max" type="number" min="0" inputMode="numeric" value={f.max} onChange={(e) => setF({ ...f, max: e.target.value })} /></label>
            <label>{t.sort}
              <select id="f-sort" value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })}>
                <option value="newest">{t.newest}</option><option value="up">{t.priceUp}</option><option value="down">{t.priceDown}</option>
              </select>
            </label>
          </div>
          <p className="count" aria-live="polite">{shown.length} {t.results} <button className="link" onClick={() => setF(none)}>{t.reset}</button></p>
          {shown.length ? <Grid items={shown} locale={locale} /> : <p className="empty">{t.noResults}</p>}
        </>
      )}
    </section>
  );
}
