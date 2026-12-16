import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import AdherenceHome from "@/app/components/AdherenceHome";
import ContactFooter from "@/app/components/ContactFooter";
import Parts from "@/app/components/Parts";
import ProductDrawing from "@/app/components/ProductDrawing";
import SiteHeader from "@/app/components/SiteHeader";
import { ProfileData } from "@/app/components/StructuredData";
import type { CaseStudyId } from "@/lib/case-studies";
import { mono, serif } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import s from "./home.module.css";

const INDEX = ["adherence", "clicsteer", "creancia"] as const;

const OTHERS = [
  { id: "clicsteer", site: "clicsteer.com", url: "https://clicsteer.com" },
  { id: "creancia", site: "creancia.pro", url: "https://creancia.pro" },
] as const;

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const plan = useTranslations("Plan");
  const hero = useTranslations("Hero");
  const projects = useTranslations("Projects");
  const background = useTranslations("Background");
  const contact = useTranslations("Contact");

  const visit = (site: string, url: string) => (
    <p className="mt-2">
      <a href={url} target="_blank" rel="noopener" className={`${s.link} inline-block py-3`}>
        {projects("visit", { site })}
      </a>
    </p>
  );

  const caseStudy = (id: CaseStudyId) => (
    <p>
      <Link href={`/${locale}/${id}`} className={`${s.link} inline-block py-3`}>
        {projects(`${id}.more`)}
      </Link>
    </p>
  );

  return (
    <div className={`${serif.variable} ${mono.variable} ${s.sheet}`}>
      <ProfileData locale={locale} />
      <SiteHeader locale={locale} />

      <main className={s.frame}>
        <section className={`${s.row} ${s.hero}`}>
          <div className={s.rail}>
            <div className={s.paper}>
              <ProductDrawing
                alt={plan("drawing.alt")}
                layers={plan.raw("drawing.layers") as string[]}
                className={s.drawing}
              />
            </div>
            <div className="max-w-[24rem]">
              <div className={s.window}>
                <span className={`${s.mono} ${s.windowBar}`}>{SITE.name}</span>
                <div className={s.portrait}>
                  <Image src="/messaoud-zouggab.webp" alt={contact("photo")} width={400} height={400} priority />
                </div>
              </div>
            </div>
          </div>
          <div className={s.content}>
            <h1 className="max-w-[15ch] text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[1.08]">
              <span className={s.job}>{hero("job")}</span>{" "}
              {plan.rich("title", {
                frame: (chunks) => (
                  <span className={s.selected}>
                    {chunks}
                    <span aria-hidden="true" className={s.tag} data-tag={plan("tag")} />
                  </span>
                ),
              })}
            </h1>
            <p className="mt-14 max-w-[50ch] text-xl leading-relaxed">{hero("intro")}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a href="#contact" className={s.primary}>
                {hero("contact")}
              </a>
              <a href="#projets" className={`${s.link} py-2`}>
                {hero("projects")}
              </a>
            </div>
          </div>
        </section>

        <section id="projets" aria-labelledby="projets-titre" className={s.row}>
          <div className={s.rail}>
            <h2 id="projets-titre" className="text-4xl leading-tight">
              {projects("title")}
            </h2>
            <p className="mt-2 max-w-[26ch]">{plan("index")}</p>
          </div>
          <div className={s.content}>
            <ol className={s.index}>
              {INDEX.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span className={`${s.serif} text-3xl leading-tight`}>{projects(`${id}.name`)}</span>
                    <span>{projects(`${id}.role`)}</span>
                    <span className={s.mono}>{projects(`${id}.period`)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="adherence" className={s.row}>
          <div className={s.rail}>
            <h2 id="adherence" className="text-4xl leading-tight">
              {projects("adherence.name")}
            </h2>
            <p className="mt-2 text-base leading-snug">{projects("adherence.role")}</p>
            <p className={`${s.mono} mt-2`}>{projects("adherence.period")}</p>
          </div>
          <div className={s.content}>
            <p className="max-w-[46ch] text-2xl leading-snug">{projects("adherence.text")}</p>
            <Parts rows={plan.raw("parts.adherence")} />
            {visit("adherence.coach", "https://www.adherence.coach")}
            {caseStudy("adherence")}
            <AdherenceHome className="mt-12" />
          </div>
        </section>

        {OTHERS.map(({ id, site, url }) => (
          <section key={id} aria-labelledby={id} className={s.row}>
            <div className={s.rail}>
              <h2 id={id} className="text-4xl leading-tight">
                {projects(`${id}.name`)}
              </h2>
              <p className="mt-2 text-base leading-snug">{projects(`${id}.role`)}</p>
              <p className={`${s.mono} mt-2`}>{projects(`${id}.period`)}</p>
            </div>
            <div className={s.content}>
              <p className="max-w-[46ch] text-2xl leading-snug">{projects(`${id}.text`)}</p>
              {projects.has(`${id}.story`) && (
                <div className="mt-8 max-w-[62ch] space-y-5">
                  {(projects.raw(`${id}.story`) as [string, string][]).map(([title, text]) => (
                    <div key={title}>
                      <h3 className="text-2xl">{title}</h3>
                      <p className="mt-1">{text}</p>
                    </div>
                  ))}
                </div>
              )}
              <Parts rows={plan.raw(`parts.${id}`)} />
              {visit(site, url)}
              {id === "creancia" && caseStudy(id)}
            </div>
          </section>
        ))}

        <section id="parcours" aria-labelledby="parcours-titre" className={s.row}>
          <div className={s.rail}>
            <h2 id="parcours-titre" className="text-4xl leading-tight">
              {background("title")}
            </h2>
          </div>
          <div className={`${s.content} space-y-12`}>
            <div>
              <h3 className="text-2xl">{background("company")}</h3>
              <p className="mt-4 font-semibold leading-snug">{background("companyName")}</p>
              <p className={s.soft}>{background("companyText")}</p>
              {visit("forge-agency.fr", SITE.company.url)}
            </div>
            <div>
              <h3 className="text-2xl">{background("training")}</h3>
              <div className="mt-4 grid gap-x-12 gap-y-5 md:grid-cols-2">
                <div>
                  <p className="font-semibold leading-snug">{background("devops")}</p>
                  <p className={s.soft}>{background("devopsText")}</p>
                </div>
                <div>
                  <p className="font-semibold leading-snug">{background("cda")}</p>
                  <p className={s.soft}>{background("cdaText")}</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl">{background("tools")}</h3>
              <Parts rows={background.raw("toolsList")} className="mt-4" />
            </div>
            <div>
              <h3 className="text-2xl">{background("languages")}</h3>
              <Parts rows={background.raw("languagesList")} className={`${s.languages} mt-4`} />
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />
    </div>
  );
}
