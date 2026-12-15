import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";

export default function StructuredData({ locale }: { locale: string }) {
  const t = useTranslations("Meta");

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE.url}/${locale}`,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      name: SITE.name,
      jobTitle: t("jobTitle"),
      description: t("description"),
      url: SITE.url,
      image: `${SITE.url}/messaoud-zouggab.webp`,
      address: { "@type": "PostalAddress", addressLocality: "Lyon", addressCountry: "FR" },
      sameAs: [SITE.linkedin, SITE.github],
      knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Docker"],
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
