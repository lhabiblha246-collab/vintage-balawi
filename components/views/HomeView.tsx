import Image from "next/image";
import Link from "next/link";
import { categories, localized, products } from "../../lib/catalog";
import { BRAND } from "../../lib/config";
import { getDict, type Locale } from "../../lib/i18n";
import Grid from "../Grid";
import Price from "../Price";
import Soon from "../Soon";

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const featured = products.filter((p) => p.featured).slice(0, 2);
  const popular = products.filter((p) => p.popular).slice(0, 4);
  const used = categories.filter((c) => products.some((p) => p.category === c));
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
      <section className="intro"><p>{t.intro}</p></section>
      <section className="editorial">
        {(["men", "women"] as const).map((g) => (
          <div key={g} className="story">
            <Link className="frame" href={`/${locale}/${g}`} aria-label={t[g]}><Image className="img" src={`/photos/${g}.jpg`} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" /></Link>
            <h2>{t[g]}</h2>
            <Link className="link" href={`/${locale}/${g}`}>{t.shopNow}</Link>
          </div>
        ))}
      </section>
      {products.length === 0 ? <section className="wrap section"><Soon locale={locale} /></section> : (
        <>
          <section className="wrap section">
            <h2 className="center">{t.newIn}</h2>
            <Grid items={[...products].reverse().slice(0, 8)} locale={locale} />
          </section>
          {featured.length > 0 && (
            <section className="wrap section">
              <h2 className="center">{t.rare}</h2>
              {featured.map((p) => (
                <div key={p.ref} className="feature">
                  <div className="frame"><Image className="img" src={`/photos/${p.images[0]}`} alt={localized(p.name, locale)} fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
                  <div>
                    <h3>{localized(p.name, locale)}</h3>
                    <p>{localized(p.description, locale)}</p>
                    <p><Price mad={p.priceMad} eur={p.priceEur} locale={locale} /></p>
                    <Link className="btn solid" href={`/${locale}/product/${p.ref}`}>{t.view}</Link>
                  </div>
                </div>
              ))}
            </section>
          )}
          {popular.length > 0 && (
            <section className="popular"><div className="wrap section"><h2 className="center">{t.popular}</h2><Grid items={popular} locale={locale} /></div></section>
          )}
          <section className="curated">
            <div className="wrap section">
              <h2>{t.discover}</h2>
              <div className="chips">
                {used.map((c) => <Link key={c} className="btn light" href={`/${locale}/category/${c}`}>{t.categories[c]}</Link>)}
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
