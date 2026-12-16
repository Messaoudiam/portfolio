import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "./metadata";

/** Projets qui ont leur page : l'identifiant sert d'adresse (/fr/creancia) et de clé dans `CaseStudies`. */
export const CASE_STUDIES = ["adherence", "creancia"] as const;

export type CaseStudyId = (typeof CASE_STUDIES)[number];

export async function caseStudyMetadata(id: CaseStudyId, params: Promise<{ locale: string }>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: `CaseStudies.${id}` });
  return pageMetadata({ locale, path: `/${id}`, title: t("metaTitle"), description: t("metaDescription") });
}
