import { notFound } from "next/navigation";
import ProductView from "../../../../components/views/ProductView";
import { findProduct, localized, products, stockOf } from "../../../../lib/catalog";
import { BRAND, config } from "../../../../lib/config";
import type { Locale } from "../../../../lib/i18n";
import { pageMeta } from "../../../../lib/seo";

type Props = { params: Promise<{ locale: string; ref: string }> };

export const generateStaticParams = () => products.map((p) => ({ ref: p.ref }));

export async function generateMetadata({ params }: Props) {
  const { ref, ...rest } = await params;
  const locale = rest.locale as Locale;
  const p = findProduct(ref);
  if (!p) return {};
  return pageMeta(locale, `/product/${p.ref}`, localized(p.name, locale), localized(p.description, locale), `/photos/${p.images[0]}`);
}

export default async function Page({ params }: Props) {
  const { ref, ...rest } = await params;
  const locale = rest.locale as Locale;
  const p = findProduct(ref);
  if (!p) notFound();
  // Structured data for search engines, only for real products.
  const jsonLd = !p.sample && {
    "@context": "https://schema.org", "@type": "Product",
    name: localized(p.name, locale), description: localized(p.description, locale), sku: p.ref,
    image: p.images.map((f) => `${config.siteUrl}/photos/${f}`),
    ...(p.brand && { brand: { "@type": "Brand", name: p.brand } }),
    offers: {
      "@type": "Offer", priceCurrency: "MAD", price: p.priceMad, seller: { "@type": "Organization", name: BRAND },
      itemCondition: "https://schema.org/UsedCondition",
      availability: `https://schema.org/${stockOf(p) ? "InStock" : "SoldOut"}`,
      url: `${config.siteUrl}/${locale}/product/${p.ref}`,
    },
  };
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <ProductView key={p.ref} locale={locale} productRef={p.ref} />
    </>
  );
}
