import { notFound } from "next/navigation";
import ShopView from "../../../../components/views/ShopView";
import { collectionKeys, type Collection } from "../../../../lib/collections";
import { getDict, type Locale } from "../../../../lib/i18n";
import { pageMeta } from "../../../../lib/seo";

type Props = { params: Promise<{ locale: string; collection: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => collectionKeys.map((collection) => ({ collection }));

export async function generateMetadata({ params }: Props) {
  const p = await params;
  const locale = p.locale as Locale;
  const collection = p.collection as Collection;
  return pageMeta(locale, `/c/${collection}`, getDict(locale)[collection]);
}

export default async function Page({ params }: Props) {
  const p = await params;
  const collection = p.collection as Collection;
  if (!collectionKeys.includes(collection)) notFound();
  return <ShopView key={collection} locale={p.locale as Locale} collection={collection} />;
}
