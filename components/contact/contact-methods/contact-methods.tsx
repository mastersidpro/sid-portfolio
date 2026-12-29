import { Icon, type IconName } from "@/components/ui/icon";
import { profile } from "@/data/portfolio";
import { CopyContact } from "@/components/controls";

import styles from "./contact-methods.module.css";

function internationalNumber(number: string) {
  return number.replaceAll(" ", "").replace(/^0/, "+63");
}

const messagingNumber = internationalNumber(profile.messagingPhone);
const messagingApps = [
  {
    name: "Viber",
    href: `viber://chat?number=${encodeURIComponent(messagingNumber)}`,
    icon: "viber",
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${messagingNumber.slice(1)}`,
    icon: "whatsapp",
  },
  {
    name: "Telegram",
    href: `https://t.me/${messagingNumber}`,
    icon: "telegram",
  },
] as const;

type ContactRowProps = {
  icon: IconName;
  label: string;
  copyLabel: string;
  protocol: "mailto" | "tel";
  value: string;
};

function ContactRow({
  icon,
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
        <Icon name={icon} size={16} /> {label}
      </dt>
      <dd>
        <a href={`${protocol}:${destination}`}>
          {value}
          {phone && <Icon name="outward" size={18} />}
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
        icon="email"
        label="Email"
        copyLabel="Copy email"
        protocol="mailto"
        value={profile.email}
      />
      <ContactRow
        icon="phone"
        label="Call"
        copyLabel="Copy call number"
        protocol="tel"
        value={profile.phone}
      />
      <div data-reveal className={styles.messaging}>
        <dt className="sr-only">Messaging apps</dt>
        <dd>
          {messagingApps.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              aria-label={`Message me on ${name}`}
            >
              <Icon name={icon} size={22} />
              <span>{name}</span>
              <Icon name="outward" size={15} />
            </a>
          ))}
        </dd>
      </div>
    </dl>
  );
}
