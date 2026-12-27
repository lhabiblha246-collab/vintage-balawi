import WishlistView from "../../../components/views/WishlistView";
import { getDict, type Locale } from "../../../lib/i18n";
import { pageMeta } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = (await params).locale as Locale;
  return ({ ...pageMeta(locale, "/wishlist", getDict(locale).wishlist), robots: { index: false } });
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <WishlistView locale={locale} />;
}
