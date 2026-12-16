import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((locale) => [locale, `${SITE.url}/${locale}`]));
  return routing.locales.map((locale) => ({ url: languages[locale], alternates: { languages } }));
}
