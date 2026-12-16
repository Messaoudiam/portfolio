import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import CaseStudy from "@/app/components/CaseStudy";
import { caseStudyMetadata } from "@/lib/case-studies";

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => caseStudyMetadata("creancia", params);

export default function CreanciaPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <CaseStudy
      locale={locale}
      id="creancia"
      site={{ name: "creancia.pro", url: "https://creancia.pro" }}
      forgeUrl="https://forge-agency.fr/blog/creancia-application-metier-carrossiers-etude-de-cas-2026"
    />
  );
}
