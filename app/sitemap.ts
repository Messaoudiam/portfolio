import type { MetadataRoute } from "next";
import { localizedPaths } from "@/lib/metadata";
import { SITE } from "@/lib/site";

const PAGES = ["", "/creancia"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(localizedPaths(page)).map(([locale, path]) => [locale, `${SITE.url}${path}`]),
    );
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
