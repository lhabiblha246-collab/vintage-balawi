import CartView from "../../../components/views/CartView";
import { getDict, type Locale } from "../../../lib/i18n";
import { pageMeta } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = (await params).locale as Locale;
  return ({ ...pageMeta(locale, "/cart", getDict(locale).cart), robots: { index: false } });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <CartView locale={locale} />;
}
