import type { Metadata } from "next";
import { sans, serif } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import s from "./[locale]/home.module.css";
import "./globals.css";

export const metadata: Metadata = { title: `404, ${SITE.name}` };

/** Adresse inconnue : la langue n'est pas toujours connue ici, la page est donc dans les deux. */
export default function NotFound() {
  return (
    <html lang="fr" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <main className={`${s.sheet} ${s.frame} py-16`}>
          <p className="font-semibold">{SITE.name}</p>
          <h1 className="mt-10 text-[clamp(2.5rem,5vw,4.25rem)] leading-tight">Cette page n’existe pas.</h1>
          <a href="/fr" className={`${s.primary} mt-6`}>
            Retour à l’accueil
          </a>
          <div lang="en" className="mt-16">
            <h2 className="text-3xl">This page does not exist.</h2>
            <a href="/en" className={`${s.link} mt-2 inline-block py-2`}>
              Back to the home page
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
