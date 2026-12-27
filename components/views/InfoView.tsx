import store from "../../data/store.json";
import { config } from "../../lib/config";
import { getDict, type Locale } from "../../lib/i18n";
import { whatsappUrl } from "../../lib/whatsapp";

export const infoPages = ["about", "contact", "faq", "shipping", "privacy", "terms"] as const;
export type InfoPage = (typeof infoPages)[number];
type StoreData = { shipping: { zone: string; priceMad: number; delay: string }[]; returns: Partial<Record<Locale, string>> | null; email: string; city: string };

export default function InfoView({ locale, page }: { locale: Locale; page: InfoPage }) {
  const t = getDict(locale);
  const data = store as StoreData;
  const sections = page === "contact" ? [] : t.pages[page];
  return (
    <section className="wrap page prose">
      <h1>{t[page]}</h1>
      {sections.map(([heading, text]) => <div key={heading}>{heading !== t[page] && <h2>{heading}</h2>}<p>{text}</p></div>)}
      {page === "shipping" && (
        <>
          {data.shipping.length ? (
            <dl>{data.shipping.map((s) => <div key={s.zone}><dt>{s.zone} ({s.delay})</dt><dd>{s.priceMad} {t.currency}</dd></div>)}</dl>
          ) : <p>{t.shippingPending}</p>}
          <p>{data.returns?.[locale] || data.returns?.ary || t.returnsPending}</p>
        </>
      )}
      {(page === "contact" || page === "shipping") && (
        <>
          <p><a className="btn solid" href={whatsappUrl(t.msgHello)} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a></p>
          <p><bdi dir="ltr">+{config.whatsappNumber}</bdi></p>
          {data.email && <p><a href={`mailto:${data.email}`}>{data.email}</a></p>}
          {data.city && <p>{data.city}</p>}
          {config.instagramUrl && <p><a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">{t.follow}</a></p>}
        </>
      )}
    </section>
  );
}
