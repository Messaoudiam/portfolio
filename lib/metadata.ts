import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { SITE } from "./site";

/** Adresse d'une page dans chaque langue. `path` : "" pour l'accueil, "/creancia" pour une sous-page. */
export function localizedPaths(path = "") {
  return Object.fromEntries(routing.locales.map((locale) => [locale, `/${locale}${path}`]));
}

type PageInfo = { locale: string; path?: string; title: string; description: string };

/** Next remplace `alternates`, `openGraph` et `twitter` en bloc : chaque page doit les fournir en entier. */
export function pageMetadata({ locale, path = "", title, description }: PageInfo): Metadata {
  const image = { url: `/og-${locale}.png`, width: 1200, height: 630, alt: title };

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { ...localizedPaths(path), "x-default": `/${routing.defaultLocale}${path}` },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      siteName: SITE.name,
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
