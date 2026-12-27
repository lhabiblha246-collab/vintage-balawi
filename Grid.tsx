import type { Product } from "../lib/catalog";
import type { Locale } from "../lib/i18n";
import ProductCard from "./ProductCard";

export default function Grid({ items, locale }: { items: Product[]; locale: Locale }) {
  return <div className="grid">{items.map((p) => <ProductCard key={p.ref} product={p} locale={locale} />)}</div>;
}
