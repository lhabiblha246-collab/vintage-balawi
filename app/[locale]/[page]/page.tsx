import { notFound } from "next/navigation";
import InfoView, { infoPages, type InfoPage } from "../../../components/views/InfoView";
import { getDict, type Locale } from "../../../lib/i18n";
import { pageMeta } from "../../../lib/seo";

type Props = { params: Promise<{ locale: string; page: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => infoPages.map((page) => ({ page }));

export async function generateMetadata({ params }: Props) {
  const p = await params;
  const locale = p.locale as Locale;
  const page = p.page as InfoPage;
  return pageMeta(locale, `/${page}`, getDict(locale)[page]);
}

export default async function Page({ params }: Props) {
  const p = await params;
  const locale = p.locale as Locale;
  const page = p.page as InfoPage;
  if (!infoPages.includes(page)) notFound();
  return <InfoView locale={locale} page={page} />;
}
