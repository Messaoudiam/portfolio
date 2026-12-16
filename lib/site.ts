export const SITE = {
  url: "https://www.codingmessaoud.com",
  name: "Messaoud Zouggab",
  linkedin: "https://www.linkedin.com/in/messaoud-zouggab/",
  github: "https://github.com/Messaoudiam",
  /** Facultatif : sans cette variable, le bouton principal de contact mène à LinkedIn. */
  contactAddress: process.env.CONTACT_ADDRESS,
} as const;
