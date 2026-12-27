"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cleanInput, totals } from "../../lib/cart";
import { localized, products } from "../../lib/catalog";
import { getDict, type Locale } from "../../lib/i18n";
import { orderMessage, whatsappUrl, type Customer } from "../../lib/whatsapp";
import Price from "../Price";
import { useStore } from "../store";

const CITIES = "Casablanca,Rabat,Fès,Marrakech,Tanger,Meknès,Agadir,Oujda,Kénitra,Tétouan,Safi,El Jadida,Béni Mellal,Nador,Mohammedia,Khouribga,Settat,Taza,Laâyoune,Dakhla,Errachidia,Ouarzazate,Essaouira,Larache,Khémisset,Al Hoceïma,Guelmim,Berkane,Salé,Témara".split(",");

export default function CartView({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const { cart, ready, setQty } = useStore();
  const [customer, setCustomer] = useState<Customer>({ name: "", phone: "", city: "", address: "", note: "" });
  const valid = cleanInput(customer.name).length >= 2 && /^(\+212|00212|0)[5-7]\d{8}$/.test(customer.phone.replace(/[\s.-]/g, "")) &&
    cleanInput(customer.city).length >= 2 && cleanInput(customer.address, 200).length >= 5;
  const sum = totals(cart, products);
  const field = (key: keyof Customer, label: string, auto: string, max: number) => (
    <label>{label}
      <input id={`c-${key}`} type={key === "phone" ? "tel" : "text"} list={key === "city" ? "cities" : undefined} value={customer[key]} maxLength={max} autoComplete={auto} required={key !== "note"} onChange={(e) => setCustomer({ ...customer, [key]: e.target.value })} />
    </label>
  );
  if (!ready) return <section className="wrap page"><h1>{t.cart}</h1></section>;
  return (
    <section className="wrap page">
      <h1>{t.cart}</h1>
      {!cart.length ? <div className="soon"><p>{t.emptyCart}</p><Link className="btn" href={`/${locale}/shop`}>{t.shop}</Link></div> : (
        <div className="checkout">
          <ul className="lines">
            {cart.map((l) => {
              const p = products.find((x) => x.ref === l.ref)!;
              const v = p.variants[l.variant];
              return (
                <li key={`${l.ref}:${l.variant}`}>
                  <Link className="thumb" href={`/${locale}/product/${p.ref}`}><Image className="img" src={`/photos/${p.images[0]}`} alt="" fill sizes="100px" /></Link>
                  <div>
                    <h3>{localized(p.name, locale)}</h3>
                    <p className="meta">{t.size} <bdi dir="ltr">{v.size}</bdi> · {localized(v.color, locale)}</p>
                    <p><Price mad={p.priceMad * l.qty} locale={locale} /></p>
                    <div className="stepper">
                      <span>{t.quantity}</span>
                      <button aria-label={`${t.quantity} -1`} disabled={l.qty <= 1} onClick={() => setQty(l.ref, l.variant, l.qty - 1)}>−</button>
                      <b>{l.qty}</b>
                      <button aria-label={`${t.quantity} +1`} disabled={l.qty >= v.stock} onClick={() => setQty(l.ref, l.variant, l.qty + 1)}>+</button>
                      <button className="link" onClick={() => setQty(l.ref, l.variant, 0)}>{t.remove}</button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <form className="summary" onSubmit={(e) => e.preventDefault()}>
            <p className="total"><span>{t.total}</span><Price mad={sum.mad} locale={locale} /></p>
            <p className="cod">✓ {t.cod}</p>
            <p className="meta">{t.shipNote}</p>
            {field("name", t.yourName, "name", 80)}
            {field("phone", t.phone, "tel", 20)}
            {field("city", t.city, "address-level2", 80)}
            <datalist id="cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist>
            {field("address", t.address, "street-address", 200)}
            {field("note", t.note, "off", 300)}
            {valid ? <a className="btn solid" href={whatsappUrl(orderMessage(cart, products, locale, customer))} target="_blank" rel="noopener noreferrer">{t.sendOrder}</a>
              : <><button className="btn solid" disabled>{t.sendOrder}</button><p className="meta">{t.needDetails}</p></>}
            <p className="meta">{t.notPaid}</p>
          </form>
        </div>
      )}
    </section>
  );
}
