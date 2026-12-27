import type { Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Shell from "../../components/Shell";
import { isLocale, localeMeta, locales } from "../../lib/i18n";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#f8f4ea" };

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={localeMeta[locale].html} dir={localeMeta[locale].dir}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@400;500&family=Tajawal:wght@300;400;500&display=swap" />
      </head>
      <body><Shell locale={locale}>{children}</Shell></body>
    </html>
  );
}
