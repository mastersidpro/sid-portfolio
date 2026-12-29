import { ArrowUpRight, Mail, Phone, type LucideIcon } from "lucide-react";
import { SiTelegram, SiViber, SiWhatsapp } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { CopyContact } from "../controls";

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
    <div data-reveal className="py-5 first:pt-0">
      <dt className="mb-1 flex items-center gap-2 text-sm text-muted">
        <Icon size={16} aria-hidden="true" /> {label}
      </dt>
      <dd className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={`${protocol}:${destination}`}
          className={
            phone
              ? "inline-flex items-center gap-2 text-xl font-medium tracking-tight lg:text-2xl"
              : "text-lg font-medium tracking-tight break-all xl:text-2xl"
          }
        >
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
    <dl className="mt-8 divide-y divide-line">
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
      <div data-reveal className="pt-5">
        <dt className="sr-only">Messaging apps</dt>
        <dd className="@container grid grid-cols-3 gap-2">
          {messagingApps.map(({ name, href, icon: Icon, color }) => (
            <a
              key={name}
              href={href}
              aria-label={`Message me on ${name}`}
              className={`relative flex flex-col items-center gap-2 rounded-2xl border border-line py-4 no-underline transition-colors hover:border-current hover:bg-current/10 focus-visible:border-current focus-visible:bg-current/10 active:bg-current/20 motion-safe:active:scale-95 @md:flex-row @md:px-3 ${color}`}
            >
              <Icon size={22} aria-hidden="true" />
              <span className="text-xs font-semibold text-foreground @xs:text-sm">
                {name}
              </span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="absolute top-2 right-2 @md:static @md:ml-auto"
              />
            </a>
          ))}
        </dd>
      </div>
    </dl>
  );
}
