import { ArrowUpRight, Mail, Phone, type LucideIcon } from "lucide-react";
import { SiTelegram, SiViber, SiWhatsapp } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { CopyContact } from "../controls";

import styles from "./contact-methods.module.css";

function internationalNumber(number: string) {
  return number.replaceAll(" ", "").replace(/^0/, "+63");
}

const messagingNumber = internationalNumber(profile.messagingPhone);
const messagingApps = [
  {
    name: "Viber",
    href: `viber://chat?number=${encodeURIComponent(messagingNumber)}`,
    icon: SiViber,
    color: "text-violet-700 dark:text-violet-400",
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${messagingNumber.slice(1)}`,
    icon: SiWhatsapp,
    color: "text-green-700 dark:text-green-400",
  },
  {
    name: "Telegram",
    href: `https://t.me/${messagingNumber}`,
    icon: SiTelegram,
    color: "text-sky-700 dark:text-sky-400",
  },
];

type ContactRowProps = {
  icon: LucideIcon;
  label: string;
  copyLabel: string;
  protocol: "mailto" | "tel";
  value: string;
};

function ContactRow({
  icon: Icon,
  label,
  copyLabel,
  protocol,
  value,
}: ContactRowProps) {
  const phone = protocol === "tel";
  const destination = phone ? internationalNumber(value) : value;
  return (
    <div data-reveal className={styles.row}>
      <dt>
        <Icon size={16} aria-hidden="true" /> {label}
      </dt>
      <dd>
        <a href={`${protocol}:${destination}`}>
          {value}
          {phone && <ArrowUpRight size={18} aria-hidden="true" />}
        </a>
        <CopyContact value={destination} label={copyLabel} />
      </dd>
    </div>
  );
}

export function ContactMethods() {
  return (
    <dl className={styles.methods}>
      <ContactRow
        icon={Mail}
        label="Email"
        copyLabel="Copy email"
        protocol="mailto"
        value={profile.email}
      />
      <ContactRow
        icon={Phone}
        label="Call"
        copyLabel="Copy call number"
        protocol="tel"
        value={profile.phone}
      />
      <div data-reveal className={styles.messaging}>
        <dt className="sr-only">Messaging apps</dt>
        <dd>
          {messagingApps.map(({ name, href, icon: Icon, color }) => (
            <a
              key={name}
              href={href}
              aria-label={`Message me on ${name}`}
              className={color}
            >
              <Icon size={22} aria-hidden="true" />
              <span>{name}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </dd>
      </div>
    </dl>
  );
}
