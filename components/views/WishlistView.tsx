"use client";
import Link from "next/link";
import { products } from "../../lib/catalog";
import { getDict, type Locale } from "../../lib/i18n";
import Grid from "../Grid";
import { useStore } from "../store";

export default function WishlistView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { wishlist, ready } = useStore();
  const items = products.filter((p) => wishlist.includes(p.ref));
  return (
    <section className="wrap page">
      <h1>{t.wishlist}</h1>
      {!ready ? null : items.length ? <Grid items={items} locale={locale} />
        : <div className="soon"><p>{t.emptyWish}</p><Link className="btn" href={`/${locale}/shop`}>{t.shop}</Link></div>}
    </section>
  );
}
