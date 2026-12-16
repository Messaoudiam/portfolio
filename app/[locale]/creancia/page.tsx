import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { use } from "react";
import ContactFooter from "@/app/components/ContactFooter";
import Parts from "@/app/components/Parts";
import SiteHeader from "@/app/components/SiteHeader";
import { CaseStudyData } from "@/app/components/StructuredData";
import { mono, serif } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import s from "../home.module.css";

const PATH = "/creancia";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Creancia" });
  return pageMetadata({ locale, path: PATH, title: t("metaTitle"), description: t("metaDescription") });
}

export default function CreanciaPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Creancia");
  const projects = useTranslations("Projects");
  const plan = useTranslations("Plan");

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
        path={PATH}
        name={projects("creancia.name")}
        title={t("title")}
        description={t("metaDescription")}
      />
      <SiteHeader locale={locale} path={PATH} />

      <main className={s.frame}>
        <section className={s.row}>
          <div className={s.rail}>
            <p className={`${s.serif} text-4xl leading-tight`}>{projects("creancia.name")}</p>
            <p className="mt-2 text-base leading-snug">{projects("creancia.role")}</p>
            <p className={`${s.mono} mt-2`}>{projects("creancia.period")}</p>
          </div>
          <div className={s.content}>
            <h1 className="max-w-[18ch] text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.1]">{t("title")}</h1>
            <p className="mt-6 max-w-[50ch] text-xl leading-relaxed">{t("intro")}</p>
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
        {section(
          "build",
          <>
            {texts("build.texts")}
            <Parts rows={plan.raw("parts.creancia")} />
            <p className="pt-2">
              <Link href={`/${locale}#projets`} className={`${s.link} inline-block py-3`}>
                {t("back")}
              </Link>
            </p>
          </>,
        )}
      </main>

      <ContactFooter />
    </div>
  );
}
