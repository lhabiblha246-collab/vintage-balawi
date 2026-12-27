import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "../../lib/catalog";
import { collections, type Collection } from "../../lib/collections";
import { BRAND } from "../../lib/config";
import { getDict, type Locale } from "../../lib/i18n";
import Grid from "../Grid";
import Soon from "../Soon";

const tiles: [Collection, string][] = [["vintage", "VY-0004.jpg"], ["streetwear", "VY-0005.jpg"], ["jackets", "VY-0001.jpg"], ["men", "men.jpg"], ["women", "women.jpg"], ["pants", "VY-0003.jpg"]];

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const section = (title: string, items: Product[], to: string, className = "") => items.length > 0 && (
    <section className={className}>
      <div className="wrap section">
        <h2 className="center">{title}</h2>
        <Grid items={items} locale={locale} />
        <p className="more"><Link className="btn" href={`/${locale}${to}`}>{t.shopNow}</Link></p>
      </div>
    </section>
  );
  return (
    <>
      <section className="hero">
        <Image className="img" src="/photos/hero.jpg" alt="" fill priority sizes="100vw" />
        <div className="hero-copy">
          <p className="wordmark" dir="ltr">{BRAND}</p>
          <h1>{t.headline}</h1>
          <p className="tagline">{t.tagline}</p>
          <Link className="btn light" href={`/${locale}/shop`}>{t.shopNow}</Link>
        </div>
      </section>
      {products.length === 0 ? <section className="wrap section"><Soon locale={locale} /></section> : (
        <>
          {section(t.newIn, [...products].reverse().slice(0, 4), "/shop")}
          <section className="wrap section">
            <h2 className="center">{t.collections}</h2>
            <div className="tiles">
              {tiles.map(([key, photo]) => (
                <Link key={key} className="tile" href={`/${locale}/c/${key}`}>
                  <Image className="img" src={`/photos/${photo}`} alt="" fill sizes="(max-width: 700px) 50vw, 33vw" />
                  <span>{t[key]}</span>
                </Link>
              ))}
            </div>
          </section>
          {section(t.popular, products.filter((p) => p.popular).slice(0, 4), "/shop", "popular")}
          {section(t.sale, products.filter(collections.sale).slice(0, 4), "/c/sale")}
        </>
      )}
      <section className="curated">
        <div className="wrap section">
          <h2>{t.cod}</h2>
          <p className="sub">{t.shipNote}</p>
          <div className="chips">
            {(["unisex", "sweaters", "shoesacc"] as const).map((k) => <Link key={k} className="btn light" href={`/${locale}/c/${k}`}>{t[k]}</Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
