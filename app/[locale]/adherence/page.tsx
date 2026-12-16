import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import AdherenceHome from "@/app/components/AdherenceHome";
import CaseStudy from "@/app/components/CaseStudy";
import { caseStudyMetadata } from "@/lib/case-studies";

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => caseStudyMetadata("adherence", params);

export default function AdherencePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <CaseStudy
      locale={locale}
      id="adherence"
      site={{ name: "adherence.coach", url: "https://www.adherence.coach" }}
      testimonialsUrl="https://www.adherence.coach/#testimonial"
      figure={<AdherenceHome className="mt-10" />}
    />
  );
}
