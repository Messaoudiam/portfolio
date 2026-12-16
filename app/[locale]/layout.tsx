import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { sans } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import "../globals.css";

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
  return {
    ...pageMetadata({ locale, title: t("title"), description: t("description") }),
    authors: [{ name: SITE.name, url: SITE.url }],
    metadataBase: new URL(SITE.url),
    // « ?v » : à augmenter quand l'icône change, sinon les navigateurs gardent l'ancienne.
    icons: {
      icon: [
        { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
        { url: "/android-chrome-192x192.png?v=2", sizes: "192x192", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png?v=2",
    },
    manifest: "/site.webmanifest",
    verification: { google: "ZqDaAPUmdgXcANz4HCKE2NN07SL-PjKkPF5PRWvEI6Y" },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
