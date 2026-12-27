"use client";
import Image from "next/image";
import Link from "next/link";
import { localized, stockOf, type Product } from "../lib/catalog";
import { getDict, type Locale } from "../lib/i18n";
import Heart from "./Heart";
import Price from "./Price";
import { useStore } from "./store";

export default function ProductCard({ product: p, locale }: { product: Product; locale: Locale }) {
  const t = getDict(locale);
  const { wishlist, toggleWish } = useStore();
  const saved = wishlist.includes(p.ref);
  const name = localized(p.name, locale);
  const href = `/${locale}/product/${p.ref}`;
  return (
    <article className="card">
      <div className="card-media">
        <Link href={href} aria-label={name}>
          <Image className="img front" src={`/photos/${p.images[0]}`} alt={name} fill sizes="(max-width: 1100px) 50vw, 25vw" />
        </Link>
        <button className="heart" aria-pressed={saved} aria-label={`${saved ? t.removeWish : t.addWish}: ${name}`} onClick={() => toggleWish(p.ref)}>
          <Heart filled={saved} />
        </button>
      </div>
      <h3><Link href={href}>{name}</Link></h3>
      <p><Price mad={p.priceMad} eur={p.priceEur} locale={locale} /></p>
      <p className="meta">{t.size} <bdi dir="ltr">{p.variants.map((v) => v.size).join(", ")}</bdi> · {t.conditions[p.condition]}</p>
      <p className={stockOf(p) ? "stock" : "stock sold"}>{stockOf(p) === 0 ? t.sold : stockOf(p) === 1 ? t.oneOnly : t.available}</p>
      <Link className="btn" href={href}>{t.view}</Link>
    </article>
  );
}
