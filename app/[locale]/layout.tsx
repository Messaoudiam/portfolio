import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Instrument_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";
import StructuredData from "../components/StructuredData";
import "../globals.css";

const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Meta" });
  const title = t("title");
  const description = t("description");
  const image = { url: `/og-${locale}.png`, width: 1200, height: 630, alt: title };

  return {
    title,
    description,
    authors: [{ name: SITE.name, url: SITE.url }],
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/fr" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: SITE.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: { icon: ["/favicon-32x32.png", "/favicon-16x16.png"], apple: "/apple-touch-icon.png" },
    manifest: "/site.webmanifest",
    verification: { google: "ZqDaAPUmdgXcANz4HCKE2NN07SL-PjKkPF5PRWvEI6Y" },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={instrument.variable}>
      <body>
        <StructuredData locale={locale} />
        {children}
      </body>
    </html>
  );
}
