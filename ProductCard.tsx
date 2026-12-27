"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { localized, products, stockOf, type Product } from "../lib/catalog";
import { getDict, type Locale } from "../lib/i18n";
import { orderMessage, whatsappUrl } from "../lib/whatsapp";
import Heart from "./Heart";
import Price from "./Price";
import { useStore } from "./store";

export default function ProductCard({ product: p, locale }: { product: Product; locale: Locale }) {
  const t = getDict(locale);
  const { cart, wishlist, ready, setQty, toggleWish } = useStore();
  const [img, setImg] = useState(0);
  const saved = wishlist.includes(p.ref);
  const name = localized(p.name, locale);
  const href = `/${locale}/product/${p.ref}`;
  const inCart = cart.some((l) => l.ref === p.ref);
  return (
    <article className="card">
      <div className="card-media">
        <Link href={href} aria-label={name}>
          <Image className="img front" src={`/photos/${p.images[img]}`} alt={name} fill sizes="(max-width: 1100px) 50vw, 25vw" />
        </Link>
        {(p.oldPriceMad ?? 0) > p.priceMad && <span className="tag" dir="ltr">-{Math.round(100 - (100 * p.priceMad) / p.oldPriceMad!)}%</span>}
        <button className="heart" aria-pressed={saved} aria-label={`${saved ? t.removeWish : t.addWish}: ${name}`} onClick={() => toggleWish(p.ref)}>
          <Heart filled={saved} />
        </button>
        {p.images.length > 1 && (
          <div className="views">
            {p.images.map((file, i) => <button key={file} aria-pressed={i === img} aria-label={`${t.image} ${i + 1}`} onClick={() => setImg(i)}>{i + 1}</button>)}
          </div>
        )}
      </div>
      <h3><Link href={href}>{name}</Link></h3>
      <p><Price mad={p.priceMad} old={p.oldPriceMad} locale={locale} /></p>
      <p className="meta">{t.size} <bdi dir="ltr">{p.variants.map((v) => v.size).join(", ")}</bdi> · {localized(p.variants[0].color, locale)} · {t.conditions[p.condition]}</p>
      <p className="desc">{localized(p.description, locale)}</p>
      {stockOf(p) === 0 ? <p className="stock sold">{t.sold}</p> : (
        <>
          {inCart ? <Link className="btn solid" href={`/${locale}/cart`}>{t.inCart}</Link>
            : p.variants.length === 1 ? <button className="btn solid" disabled={!ready} onClick={() => setQty(p.ref, 0, 1)}>{t.addCart}</button>
              : <Link className="btn solid" href={href}>{t.addCart}</Link>}
          <a className="btn" href={whatsappUrl(orderMessage([{ ref: p.ref, variant: 0, qty: 1 }], products, locale))} target="_blank" rel="noopener noreferrer">{t.orderWa}</a>
        </>
      )}
    </article>
  );
}
