import ShopView from "../../../components/views/ShopView";
import { getDict, type Locale } from "../../../lib/i18n";
import { pageMeta } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = (await params).locale as Locale;
  return pageMeta(locale, "/men", getDict(locale).men);
}

export default async function Page({ params }: Props) {
  const locale = (await params).locale as Locale;
  return <ShopView locale={locale} gender="men" />;
}
