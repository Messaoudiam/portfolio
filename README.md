# Portfolio de Messaoud Zouggab

Le site [codingmessaoud.com](https://codingmessaoud.com), en français et en anglais.

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 et next-intl. Les pages sont générées à la compilation.

## Lancer le site

```bash
npm install
npm run dev
```

## Où modifier quoi

| Pour changer | Fichier |
|---|---|
| Les textes | `messages/fr.json` et `messages/en.json` (mêmes clés dans les deux) |
| Les repères sur l’écran d’Adhérence | `HOME_MARKS` dans `app/components/AdherenceHome.tsx` et `public/projets/` |
| Les liens | `lib/site.ts` et `app/[locale]/page.tsx` |
| Les études de cas | `CaseStudies` dans `messages/`, liste des pages dans `lib/case-studies.ts` |
| Le dessin du haut de page | `app/components/ProductDrawing.tsx` |
| L’adresse de contact | variable d’environnement `CONTACT_ADDRESS` (facultative : sans elle, le lien e-mail ne s’affiche pas) |
| Le numéro de téléphone | `phone` dans `lib/site.ts` et `Contact.phoneNumber` dans `messages/` |

Les captures d’Adhérence ne montrent que des données fictives.
