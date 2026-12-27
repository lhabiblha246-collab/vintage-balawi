import HomeView from "../../components/views/HomeView";
import type { Locale } from "../../lib/i18n";
import { pageMeta } from "../../lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMeta((await params).locale as Locale, "");
}

export default async function Page({ params }: Props) {
  return <HomeView locale={(await params).locale as Locale} />;
}
