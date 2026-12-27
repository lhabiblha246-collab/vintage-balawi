"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { findProduct, localized, products } from "../../lib/catalog";
import { getDict, type Locale } from "../../lib/i18n";
import { orderMessage, whatsappUrl } from "../../lib/whatsapp";
import Grid from "../Grid";
import Heart from "../Heart";
import Price from "../Price";
import { useStore } from "../store";

export default function ProductView({ locale, productRef }: { locale: Locale; productRef: string }) {
  const t = getDict(locale);
  const p = findProduct(productRef);
  const { cart, wishlist, ready, setQty, toggleWish } = useStore();
  const [image, setImage] = useState(0);
  const [variant, setVariant] = useState(0);
  const [qty, setQuantity] = useState(1);
  if (!p) return <section className="wrap page"><h1>{t.notFound}</h1><Link className="btn" href={`/${locale}/shop`}>{t.shop}</Link></section>;

  const name = localized(p.name, locale);
  const v = p.variants[variant];
  const colorName = (i: number) => localized(p.variants[i].color, locale);
  const colors = [...new Set(p.variants.map((_, i) => colorName(i)))];
  const sizes = [...new Set(p.variants.map((x) => x.size))];
  const pick = (size: string, color: string) => {
    const exact = p.variants.findIndex((x, i) => x.size === size && colorName(i) === color);
    setVariant(exact >= 0 ? exact : p.variants.findIndex((x) => x.size === size));
    setQuantity(1);
  };
  const inCart = cart.find((l) => l.ref === p.ref && l.variant === variant)?.qty ?? 0;
  const saved = wishlist.includes(p.ref);
  const related = products.filter((x) => x.ref !== p.ref && x.category === p.category).concat(products.filter((x) => x.ref !== p.ref && x.category !== p.category && x.gender === p.gender)).slice(0, 4);

  return (
    <section className="wrap page">
      <div className="product">
        <div className="gallery">
          <div className="frame"><Image className="img" src={`/photos/${p.images[image]}`} alt={`${name} ${image + 1}`} fill priority sizes="(max-width: 900px) 100vw, 55vw" /></div>
          <div className="thumbs">
            {p.images.map((file, i) => (
              <button key={file} aria-pressed={i === image} aria-label={`${t.image} ${i + 1}`} onClick={() => setImage(i)}>
                <Image className="img" src={`/photos/${file}`} alt="" fill sizes="80px" />
              </button>
            ))}
          </div>
        </div>
        <div className="info">
          <h1>{name}</h1>
          <p className="big"><Price mad={p.priceMad} old={p.oldPriceMad} locale={locale} /></p>
          <p className={v.stock ? "stock" : "stock sold"}>{v.stock === 0 ? t.sold : v.stock === 1 ? t.oneOnly : t.available}</p>
          <fieldset><legend>{t.color}</legend>
            {colors.map((c) => <button key={c} className="option" aria-pressed={colorName(variant) === c} onClick={() => pick(v.size, c)}>{c}</button>)}
          </fieldset>
          <fieldset><legend>{t.size}</legend>
            {sizes.map((s) => <button key={s} dir="ltr" className="option" aria-pressed={v.size === s} onClick={() => pick(s, colorName(variant))}>{s}</button>)}
          </fieldset>
          {v.stock > 1 && (
            <label className="qty">{t.quantity}
              <input id="qty" type="number" min={1} max={v.stock} value={qty} onChange={(e) => setQuantity(Math.max(1, Math.min(v.stock, Math.floor(Number(e.target.value)) || 1)))} />
            </label>
          )}
          {v.stock > 0 && (
            <div className="buy">
              {inCart ? <Link className="btn solid" href={`/${locale}/cart`}>{t.inCart}</Link>
                : <button className="btn solid" disabled={!ready} onClick={() => setQty(p.ref, variant, qty)}>{t.addCart}</button>}
              <a className="btn" href={whatsappUrl(orderMessage([{ ref: p.ref, variant, qty }], products, locale))} target="_blank" rel="noopener noreferrer">{t.orderWa}</a>
            </div>
          )}
          <button className="wishline" aria-pressed={saved} onClick={() => toggleWish(p.ref)}><Heart filled={saved} /> {saved ? t.removeWish : t.addWish}</button>
          <h2>{t.description}</h2>
          <p>{localized(p.description, locale)}</p>
          <h2>{t.measurements}</h2>
          <dl>
            {p.measurements.map((m) => <div key={m.key}><dt>{t.measure[m.key]}</dt><dd>{m.cm} {t.cm}</dd></div>)}
            <div><dt>{t.condition}</dt><dd>{t.conditions[p.condition]}</dd></div>
            <div><dt>{t.brand}</dt><dd>{p.brand || t.unverified}</dd></div>
            <div><dt>{t.reference}</dt><dd><bdi dir="ltr">{p.ref}</bdi></dd></div>
          </dl>
          <p className="meta">{t.shipNote} <Link href={`/${locale}/shipping`}>{t.shipping}</Link></p>
        </div>
      </div>
      {related.length > 0 && <><h2 className="center related">{t.related}</h2><Grid items={related} locale={locale} /></>}
    </section>
  );
}
