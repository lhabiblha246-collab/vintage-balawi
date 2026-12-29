import { cleanInput, totals, type CartLine } from "./cart";
import { localized, type Product } from "./catalog";
import { config } from "./config";
import { getDict, type Locale } from "./i18n";

export const whatsappUrl = (message: string) => `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;

export type Customer = { name: string; phone: string; city: string; address: string; note: string };

export function orderMessage(lines: CartLine[], products: Product[], locale: Locale, customer?: Customer) {
  const t = getDict(locale);
  const out = [t.msgOrder];
  if (lines.some((l) => products.find((p) => p.ref === l.ref)?.sample)) out.unshift("[TEST]");
  for (const l of lines) {
    const p = products.find((x) => x.ref === l.ref);
    const v = p?.variants[l.variant];
    if (!p || !v) continue;
    out.push("", `• ${localized(p.name, locale)}`, `${t.reference}: ${p.ref}`,
      `${t.size}: ${v.size} / ${t.color}: ${localized(v.color, locale)}`,
      `${t.quantity}: ${l.qty}`, `${p.priceMad * l.qty} ${t.currency}`, `${config.siteUrl}/${locale}/product/${p.ref}`);
  }
  const { mad } = totals(lines, products);
  out.push("", `${t.total}: ${mad} ${t.currency}`);
  if (customer) {
    out.push(`${t.yourName}: ${cleanInput(customer.name)}`, `${t.phone}: ${cleanInput(customer.phone, 20)}`,
      `${t.city}: ${cleanInput(customer.city)}`, `${t.address}: ${cleanInput(customer.address, 200)}`, t.cod);
    if (cleanInput(customer.note, 300)) out.push(`${t.note}: ${cleanInput(customer.note, 300)}`);
  }
  out.push(t.msgConfirm);
  return out.join("\n");
}
