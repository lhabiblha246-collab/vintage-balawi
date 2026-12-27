"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { BRAND, config } from "../lib/config";
import { getDict, localeMeta, locales, type Locale } from "../lib/i18n";
import { whatsappUrl } from "../lib/whatsapp";
import { StoreProvider, useStore } from "./store";

function Chrome({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getDict(locale);
  const path = usePathname();
  const { cart, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  const count = cart.reduce((n, l) => n + l.qty, 0);
  const rest = path.replace(/^\/[^/]+/, "");
  const nav: [string, string][] = [["", t.home], ["/shop", t.shop], ...(["men", "women", "unisex", "vintage", "streetwear", "pants", "sweaters", "jackets", "shoesacc", "sale"] as const).map((k): [string, string] => [`/c/${k}`, t[k]]), ["/contact", t.contact]];
  const links = nav.map(([to, label]) => (
    <Link key={to} href={`/${locale}${to}`} aria-current={rest === to ? "page" : undefined}>{label}</Link>
  ));
  const languages = (
    <div className="langs" aria-label={t.language}>
      {locales.map((l) => (
        <Link key={l} href={`/${l}${rest}`} hrefLang={localeMeta[l].html} lang={localeMeta[l].html} aria-current={l === locale ? "true" : undefined}>{localeMeta[l].label}</Link>
      ))}
    </div>
  );
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="site" dir={localeMeta[locale].dir} lang={localeMeta[locale].html}>
      {config.showSamples && <p className="banner">{t.sampleBanner}</p>}
      <header className="header">
        <div className="bar">
          <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t.close : t.menu}</button>
          <Link className="logo" dir="ltr" href={`/${locale}`} aria-label={BRAND}><img src="/logo.svg" alt="" /><span>{BRAND}</span></Link>
          <div className="actions">
            <Link href={`/${locale}/search`} aria-label={t.search}>⌕</Link>
            <Link href={`/${locale}/wishlist`} aria-label={t.wishlist}><span className="word">{t.wishlist} </span>♡ {wishlist.length}</Link>
            <Link href={`/${locale}/cart`}>{t.cart} ({count})</Link>
          </div>
        </div>
        <nav className="links" aria-label={t.menu}>{links}{languages}</nav>
        {open && <nav className="drawer" aria-label={t.menu}>{links}{languages}<p>{t.tagline}</p></nav>}
      </header>
      <main>{children}</main>
      <footer className="footer">
        <p className="giant" dir="ltr">{BRAND}</p>
        <div className="wrap foot">
          <div>
            <p>{t.tagline}</p>
            {config.instagramUrl && <a href={config.instagramUrl} {...external}>{t.follow}</a>}
          </div>
          <div>
            <Link href={`/${locale}/shop`}>{t.shop}</Link>
            <Link href={`/${locale}/about`}>{t.about}</Link>
            <Link href={`/${locale}/contact`}>{t.contact}</Link>
          </div>
          <div>
            {(["faq", "shipping", "privacy", "terms"] as const).map((k) => <Link key={k} href={`/${locale}/${k}`}>{t[k]}</Link>)}
          </div>
        </div>
        <p className="wrap legal">© {new Date().getFullYear()} <bdi dir="ltr">{BRAND}</bdi></p>
      </footer>
      <a className="float" href={whatsappUrl(t.msgHello)} {...external}>{t.whatsapp}</a>
    </div>
  );
}

export default function Shell(props: { locale: Locale; children: ReactNode }) {
  return <StoreProvider><Chrome {...props} /></StoreProvider>;
}
