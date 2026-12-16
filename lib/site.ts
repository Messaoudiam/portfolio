export const SITE = {
  url: "https://www.codingmessaoud.com",
  name: "Messaoud Zouggab",
  linkedin: "https://www.linkedin.com/in/messaoud-zouggab/",
  github: "https://github.com/Messaoudiam",
  company: { name: "Forge Agency", url: "https://forge-agency.fr" },
  phone: "+33652076960",
  /** Facultatif : sans cette variable, le lien e-mail ne s’affiche pas. */
  contactAddress: process.env.CONTACT_ADDRESS,
} as const;
