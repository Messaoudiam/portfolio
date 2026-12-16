import { useTranslations } from "next-intl";
import Link from "next/link";
import s from "@/app/[locale]/home.module.css";
import { SITE } from "@/lib/site";

const SECTIONS = [
  ["projets", "projects"],
  ["parcours", "background"],
  ["contact", "contact"],
] as const;

/** `path` : "" sur l'accueil, "/creancia" sur une sous-page, pour garder la même page en changeant de langue. */
export default function SiteHeader({ locale, path = "" }: { locale: string; path?: string }) {
  const nav = useTranslations("Nav");
  const otherLocale = locale === "fr" ? "en" : "fr";
  const item = "p-2 underline-offset-4 hover:underline";

  return (
    <header className={`${s.frame} flex flex-wrap items-center justify-between gap-x-8 py-4`}>
      <p className="font-semibold">{path ? <Link href={`/${locale}`}>{SITE.name}</Link> : SITE.name}</p>
      <nav aria-label={nav("label")} className="-mx-2 flex flex-wrap items-center text-base">
        {SECTIONS.map(([id, label]) =>
          path && id !== "contact" ? (
            <Link key={id} href={`/${locale}#${id}`} className={item}>
              {nav(label)}
            </Link>
          ) : (
            <a key={id} href={`#${id}`} className={item}>
              {nav(label)}
            </a>
          ),
        )}
        <Link
          href={`/${otherLocale}${path}`}
          hrefLang={otherLocale}
          lang={otherLocale}
          className="p-2 underline underline-offset-4"
        >
          {nav("otherLanguage")}
        </Link>
      </nav>
    </header>
  );
}
