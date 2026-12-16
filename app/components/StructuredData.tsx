import { useTranslations } from "next-intl";
import { SITE } from "@/lib/site";

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function ProfileData({ locale }: { locale: string }) {
  const t = useTranslations("Meta");

  return (
    <JsonLd
      data={{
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
          worksFor: { "@type": "Organization", ...SITE.company },
          knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Docker"],
        },
      }}
    />
  );
}

type CaseStudy = { locale: string; path: string; name: string; title: string; description: string };

export function CaseStudyData({ locale, path, name, title, description }: CaseStudy) {
  const url = `${SITE.url}/${locale}${path}`;

  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "Article",
            headline: title,
            description,
            url,
            inLanguage: locale,
            image: `${SITE.url}/og-${locale}.png`,
            author: { "@type": "Person", name: SITE.name, url: SITE.url, sameAs: [SITE.linkedin, SITE.github] },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/${locale}` },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
        ],
      }}
    />
  );
}
