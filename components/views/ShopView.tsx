"use client";
import { useState } from "react";
import { localized, products, stockOf, type Category } from "../../lib/catalog";
import { getDict, type Locale } from "../../lib/i18n";
import Grid from "../Grid";
import Soon from "../Soon";

type Props = { locale: Locale; gender?: "men" | "women"; category?: Category };
const none = { category: "", size: "", brand: "", condition: "", max: "", sort: "newest" };

export default function ShopView({ locale, gender, category }: Props) {
  const t = getDict(locale);
  const [f, setF] = useState(none);
  const base = products.filter((p) => (!gender || p.gender === gender || p.gender === "unisex") && (!category || p.category === category));
  const unique = (values: string[]) => [...new Set(values)];
  const max = Number(f.max) > 0 ? Number(f.max) : Infinity;
  const shown = base
    .filter((p) => (!f.category || p.category === f.category) && (!f.size || p.variants.some((v) => v.size === f.size)) &&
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
  const title = category ? t.categories[category] : gender ? t[gender] : t.shop;

  return (
    <section className="wrap page">
      <h1>{title}</h1>
      {base.length === 0 ? <Soon locale={locale} /> : (
        <>
          <div className="filters">
            {!category && select("category", t.category, unique(base.map((p) => p.category)).map((c) => [c, t.categories[c as Category]]))}
            {select("size", t.size, unique(base.flatMap((p) => p.variants.map((v) => v.size))).map((s) => [s, s]))}
            {brands.length > 0 && select("brand", t.brand, brands.map((b) => [b, b]))}
            {select("condition", t.condition, Object.entries(t.conditions))}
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
