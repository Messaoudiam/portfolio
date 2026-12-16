import s from "@/app/[locale]/home.module.css";

/** Nomenclature : des couples nom / valeur présentés en grille. */
export default function Parts({ rows, className = "mt-8" }: { rows: [string, string][]; className?: string }) {
  return (
    <dl className={`${s.parts} ${className}`}>
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt className={s.mono}>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
