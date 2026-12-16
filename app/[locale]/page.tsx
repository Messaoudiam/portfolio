import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import ProductDrawing from "@/app/components/ProductDrawing";
import { mono, serif } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import s from "./home.module.css";

/** Zones repérées sur la capture d'accueil (1440 × 900). */
const HOME_MARKS = [
  { left: "19.4%", top: "19.1%", width: "29%", height: "66.7%" },
  { left: "50%", top: "19.1%", width: "48.4%", height: "51%" },
];

const INDEX = ["adherence", "clicsteer", "creancia"] as const;

const OTHERS = [
  { id: "clicsteer", site: "clicsteer.com", url: "https://clicsteer.com" },
  { id: "creancia", site: null, url: null },
] as const;

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const otherLocale = locale === "fr" ? "en" : "fr";
  const plan = useTranslations("Plan");
  const nav = useTranslations("Nav");
  const hero = useTranslations("Hero");
  const viewer = useTranslations("Viewer");
  const projects = useTranslations("Projects");
  const background = useTranslations("Background");
  const contact = useTranslations("Contact");

  const contacts = [
    { label: contact("phone"), value: contact("phoneNumber"), action: contact("call"), href: `tel:${SITE.phone}` },
    ...(SITE.contactAddress
      ? [
          {
            label: contact("email"),
            value: SITE.contactAddress,
            action: contact("write"),
            href: `mailto:${SITE.contactAddress}`,
          },
        ]
      : []),
    { label: "LinkedIn", value: "messaoud-zouggab", action: contact("open"), href: SITE.linkedin },
    { label: "GitHub", value: "Messaoudiam", action: contact("open"), href: SITE.github },
  ];

  const parts = (rows: [string, string][], className = "mt-8") => (
    <dl className={`${s.parts} ${className}`}>
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt className={s.mono}>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );

  const visit = (site: string, url: string) => (
    <p className="mt-2">
      <a href={url} target="_blank" rel="noopener" className={`${s.link} inline-block py-3`}>
        {projects("visit", { site })}
      </a>
    </p>
  );

  return (
    <div className={`${serif.variable} ${mono.variable} ${s.sheet}`}>
      <header className={`${s.frame} flex flex-wrap items-center justify-between gap-x-8 py-4`}>
        <p className="font-semibold">{SITE.name}</p>
        <nav aria-label={nav("label")} className="-mx-2 flex flex-wrap items-center text-base">
          <a href="#projets" className="p-2 underline-offset-4 hover:underline">
            {nav("projects")}
          </a>
          <a href="#parcours" className="p-2 underline-offset-4 hover:underline">
            {nav("background")}
          </a>
          <a href="#contact" className="p-2 underline-offset-4 hover:underline">
            {nav("contact")}
          </a>
          <Link
            href={`/${otherLocale}`}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="p-2 underline underline-offset-4"
          >
            {nav("otherLanguage")}
          </Link>
        </nav>
      </header>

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
              {plan.rich("title", {
                frame: (chunks) => (
                  <span className={s.selected}>
                    {chunks}
                    <span aria-hidden="true" className={s.tag}>
                      {plan("tag")}
                    </span>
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
            {parts(plan.raw("parts.adherence"))}
            {visit("adherence.coach", "https://www.adherence.coach")}
            <figure className="mt-12">
              <div className={s.plate}>
                <div className={s.marks}>
                  <Image
                    src="/projets/adherence-accueil.png"
                    alt={viewer("home.alt")}
                    width={1440}
                    height={900}
                    quality={90}
                    sizes="(min-width: 82rem) 860px, 95vw"
                    className="h-auto w-full"
                  />
                  {HOME_MARKS.map((area, index) => (
                    <span key={area.left} aria-hidden="true" className={s.mark} style={area}>
                      <span className={s.number}>{index + 1}</span>
                    </span>
                  ))}
                </div>
              </div>
              <figcaption className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
                <p>{viewer("home.text")}</p>
                <ol className="space-y-1.5">
                  {(plan.raw("figures.homeParts") as string[]).map((part, index) => (
                    <li key={part} className="flex items-center gap-3">
                      <span aria-hidden="true" className={s.number}>
                        {index + 1}
                      </span>
                      {part}
                    </li>
                  ))}
                </ol>
              </figcaption>
            </figure>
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
              {parts(plan.raw(`parts.${id}`))}
              {url && visit(site, url)}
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
              {parts(background.raw("toolsList"), "mt-4")}
            </div>
            <div>
              <h3 className="text-2xl">{background("languages")}</h3>
              {parts(background.raw("languagesList"), `${s.languages} mt-4`)}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className={s.frame}>
        <div className={s.row}>
          <div className={s.rail}>
            <p className={s.mono}>{nav("contact")}</p>
          </div>
          <div className={s.content}>
            <h2 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-tight">{contact("title")}</h2>
            <p className="mt-4 max-w-[52ch] text-lg">{contact("text")}</p>
            <ul className={`${s.index} ${s.contacts} mt-10`}>
              {contacts.map(({ label, value, action, href }) => (
                <li key={href}>
                  <a href={href} {...(href.startsWith("https") && { target: "_blank", rel: "noopener" })}>
                    <span className={s.mono}>{label}</span>
                    <span className={s.contactValue}>{value}</span>
                    <span className={`${s.mono} ${s.contactAction}`}>{action}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
