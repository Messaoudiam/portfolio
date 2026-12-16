import { useTranslations } from "next-intl";
import s from "@/app/[locale]/home.module.css";
import { SITE } from "@/lib/site";

export default function ContactFooter() {
  const nav = useTranslations("Nav");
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
    { label: "LinkedIn", value: "Messaoud ZOUGGAB", action: contact("open"), href: SITE.linkedin },
    { label: "GitHub", value: "Messaoudiam", action: contact("open"), href: SITE.github },
  ];

  return (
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
  );
}
