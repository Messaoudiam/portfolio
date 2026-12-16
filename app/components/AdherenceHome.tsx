import { useTranslations } from "next-intl";
import Image from "next/image";
import s from "@/app/[locale]/home.module.css";

/** Zones repérées sur la capture d'accueil (1440 × 900). */
const HOME_MARKS = [
  { left: "19.4%", top: "19.1%", width: "29%", height: "66.7%" },
  { left: "50%", top: "19.1%", width: "48.4%", height: "51%" },
];

export default function AdherenceHome({ className = "" }: { className?: string }) {
  const viewer = useTranslations("Viewer");
  const plan = useTranslations("Plan");

  return (
    <figure className={className}>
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
  );
}
