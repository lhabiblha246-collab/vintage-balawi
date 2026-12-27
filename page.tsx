import { notFound } from "next/navigation";
import ShopView from "../../../../components/views/ShopView";
import { categories, type Category } from "../../../../lib/catalog";
import { getDict, type Locale } from "../../../../lib/i18n";
import { pageMeta } from "../../../../lib/seo";

type Props = { params: Promise<{ locale: string; category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((category) => ({ category }));

export async function generateMetadata({ params }: Props) {
  const p = await params;
  const locale = p.locale as Locale;
  const category = p.category as Category;
  return pageMeta(locale, `/category/${category}`, getDict(locale).categories[category]);
}

export default async function Page({ params }: Props) {
  const p = await params;
  const locale = p.locale as Locale;
  const category = p.category as Category;
  if (!categories.includes(category)) notFound();
  return <ShopView locale={locale} category={category} />;
}
