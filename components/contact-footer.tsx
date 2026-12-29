import Link from "next/link";
import { ArrowUpRight, CodeXml, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiTelegram, SiViber, SiWhatsapp } from "react-icons/si";
import { profile } from "@/data/portfolio";
import { ContactForm } from "./contact/contact-form";
import { CopyContact, CopyrightYear, HeaderLink } from "./controls";

function internationalNumber(number: string) {
  return number.replaceAll(" ", "").replace(/^0/, "+63");
}

const socialLinks = [
  { label: "GitHub", href: profile.socials.GitHub, icon: FaGithub },
  { label: "LinkedIn", href: profile.socials.LinkedIn, icon: FaLinkedinIn },
  { label: "Email", href: "mailto:" + profile.email, icon: Mail },
];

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

export function ContactFooter({ links }: { links: [string, string][] }) {
  return (
    <footer
      id="contact"
      className="border-t border-line bg-surface text-foreground"
    >
      <div className="wrap">
        <div className="grid gap-10 py-12 lg:grid-cols-[5fr_6fr] lg:gap-16 lg:py-20">
          <div className="min-w-0">
            <div data-reveal>
              <h2 className="text-5xl font-bold lg:text-6xl">
                Get in touch<span className="text-accent">.</span>
              </h2>
              <p className="mt-4 max-w-xs text-pretty text-lg">
                {profile.availability}
              </p>
            </div>
            <dl className="mt-8 divide-y divide-line">
              <div data-reveal className="pb-5">
                <dt className="mb-1 flex items-center gap-2 text-sm text-muted">
                  <Mail size={16} aria-hidden="true" /> Email
                </dt>
                <dd className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={"mailto:" + profile.email}
                    className="text-lg font-medium tracking-tight break-all xl:text-2xl"
                  >
                    {profile.email}
                  </a>
                  <CopyContact value={profile.email} label="Copy email" />
                </dd>
              </div>
              <div data-reveal className="py-5">
                <dt className="mb-1 flex items-center gap-2 text-sm text-muted">
                  <Phone size={16} aria-hidden="true" /> Call
                </dt>
                <dd className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${internationalNumber(profile.phone)}`}
                    className="inline-flex items-center gap-2 text-xl font-medium tracking-tight lg:text-2xl"
                  >
                    {profile.phone}{" "}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                  <CopyContact
                    value={internationalNumber(profile.phone)}
                    label="Copy call number"
                  />
                </dd>
              </div>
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
          </div>
          <ContactForm />
        </div>
      </div>
      <div className="border-t border-primary bg-background">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-10 py-12 text-sm text-muted md:grid-cols-[2fr_1fr_1fr] lg:py-16">
            <div className="col-span-full md:col-auto">
              <HeaderLink
                href="/#top"
                className="inline-flex items-center gap-3 text-lg font-bold tracking-tight text-foreground no-underline"
              >
                <CodeXml
                  className="size-9 rounded-lg bg-[#071a14] p-1.5 text-emerald-400 ring-1 ring-line"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {profile.name}
              </HeaderLink>
              <p className="mt-5 max-w-sm leading-relaxed">
                I’m a full-stack developer based in the Philippines. I build web
                apps, APIs and mobile apps for businesses.
              </p>
              <div className="mt-6 flex gap-2">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    aria-label={label}
                    href={href}
                    className="grid size-11 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-accent"
                  >
                    <Icon aria-hidden="true" size={18} />
                  </a>
                ))}
              </div>
            </div>
            <nav aria-label="Footer">
              <h3 className="mt-1 mb-6 text-xs font-bold tracking-[0.16em] text-foreground uppercase">
                Explore
              </h3>
              <div className="flex flex-col items-start gap-4">
                <HeaderLink href="/#about">About</HeaderLink>
                {links.map(([label, href]) => (
                  <HeaderLink key={href} href={href}>
                    {label}
                  </HeaderLink>
                ))}
                <a href="/docs/Sid_CV.pdf" download>
                  Download CV
                </a>
              </div>
            </nav>
            <nav aria-label="Legal">
              <h3 className="mt-1 mb-6 text-xs font-bold tracking-[0.16em] text-foreground uppercase">
                Legal
              </h3>
              <div className="flex flex-col items-start gap-4">
                <Link href="/privacy">Privacy</Link>
                <Link href="/cookies">Cookies</Link>
                <Link href="/terms">Terms</Link>
              </div>
            </nav>
          </div>
          <small className="block border-t border-line pt-6 pb-24 text-sm text-muted">
            © 2019 - <CopyrightYear />
          </small>
        </div>
      </div>
    </footer>
  );
}
