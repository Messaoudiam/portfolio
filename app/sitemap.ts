import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import { localizedPaths } from "@/lib/metadata";
import { SITE } from "@/lib/site";

const PAGES = ["", ...CASE_STUDIES.map((id) => `/${id}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(localizedPaths(page)).map(([locale, path]) => [locale, `${SITE.url}${path}`]),
    );
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
