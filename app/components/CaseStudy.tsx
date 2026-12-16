import { useTranslations } from "next-intl";
import Link from "next/link";
import s from "@/app/[locale]/home.module.css";
import type { CaseStudyId } from "@/lib/case-studies";
import { mono, serif } from "@/lib/fonts";
import ContactFooter from "./ContactFooter";
import Parts from "./Parts";
import SiteHeader from "./SiteHeader";
import { CaseStudyData } from "./StructuredData";

type Testimonial = { name: string; role: string; quote: string[] };

type Props = {
  locale: string;
  id: CaseStudyId;
  /** Site du produit, s'il est public. */
  site?: { name: string; url: string };
  /** Page où les témoignages ont été publiés. */
  testimonialsUrl?: string;
  /** Étude de cas côté métier, sur le site de Forge Agency. */
  forgeUrl: string;
  /** Illustration placée sous l'introduction. */
  figure?: React.ReactNode;
};

export default function CaseStudy({ locale, id, site, testimonialsUrl, forgeUrl, figure }: Props) {
  const t = useTranslations(`CaseStudies.${id}`);
  const common = useTranslations("CaseStudies");
  const projects = useTranslations("Projects");
  const plan = useTranslations("Plan");
  const path = `/${id}`;

  const texts = (key: string) =>
    (t.raw(key) as string[]).map((text) => (
      <p key={text} className="max-w-[62ch]">
        {text}
      </p>
    ));

  const section = (key: string, children: React.ReactNode) => (
    <section aria-labelledby={key} className={s.row}>
      <div className={s.rail}>
        <h2 id={key} className="text-4xl leading-tight">
          {t(`${key}.title`)}
        </h2>
      </div>
      <div className={`${s.content} space-y-4`}>{children}</div>
    </section>
  );

  return (
    <div className={`${serif.variable} ${mono.variable} ${s.sheet}`}>
      <CaseStudyData
        locale={locale}
        path={path}
        name={projects(`${id}.name`)}
        title={t("title")}
        description={t("metaDescription")}
      />
      <SiteHeader locale={locale} path={path} />

      <main className={s.frame}>
        <section className={s.row}>
          <div className={s.rail}>
            <p className={`${s.serif} text-4xl leading-tight`}>{projects(`${id}.name`)}</p>
            <p className="mt-2 text-base leading-snug">{projects(`${id}.role`)}</p>
            <p className={`${s.mono} mt-2`}>{projects(`${id}.period`)}</p>
          </div>
          <div className={s.content}>
            <h1 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.1]">{t("title")}</h1>
            <p className="mt-6 max-w-[50ch] text-xl leading-relaxed">{t("intro")}</p>
            {site && (
              <p className="mt-4">
                <a href={site.url} target="_blank" rel="noopener" className={`${s.link} inline-block py-3`}>
                  {projects("visit", { site: site.name })}
                </a>
              </p>
            )}
            {figure}
          </div>
        </section>

        {section("before", texts("before.texts"))}
        {section("challenge", texts("challenge.texts"))}
        {section(
          "steps",
          <>
            {texts("steps.texts")}
            <ol className={`${s.steps} pt-2`}>
              {(t.raw("steps.list") as [string, string][]).map(([title, text], index) => (
                <li key={title}>
                  <span aria-hidden="true" className={s.number}>
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-2xl leading-tight">{title}</h3>
                    <p className="mt-1 max-w-[58ch]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>,
        )}
        {section("result", texts("result.texts"))}
        {t.has("testimonials") &&
          section(
            "testimonials",
            <>
              {(t.raw("testimonials.list") as Testimonial[]).map(({ name, role, quote }) => (
                <figure key={name} className={s.quote}>
                  <blockquote cite={testimonialsUrl} className={`${s.serif} max-w-[42ch] space-y-3 text-2xl leading-snug`}>
                    {quote.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-4">
                    <span className="font-semibold">{name}</span>
                    <span className={`${s.mono} block`}>{role}</span>
                  </figcaption>
                </figure>
              ))}
              <p>
                <a href={testimonialsUrl} target="_blank" rel="noopener" className={`${s.link} inline-block py-3`}>
                  {t("testimonials.source")}
                </a>
              </p>
            </>,
          )}
        {section(
          "build",
          <>
            {texts("build.texts")}
            <Parts rows={plan.raw(`parts.${id}`)} />
            <p className="pt-2">
              <a href={forgeUrl} hrefLang="fr" target="_blank" rel="noopener" className={`${s.link} inline-block py-3`}>
                {common("forge")}
              </a>
              <br />
              <Link href={`/${locale}#projets`} className={`${s.link} inline-block py-3`}>
                {common("back")}
              </Link>
            </p>
          </>,
        )}
      </main>

      <ContactFooter />
    </div>
  );
}
