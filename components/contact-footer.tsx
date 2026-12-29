import type { ReactNode } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/portfolio";
import { ContactForm } from "./contact/contact-form";
import { ContactMethods } from "./contact/contact-methods";
import { CopyrightYear, HeaderLink } from "./controls";
import { BrandLink, DownloadCV, SectionLinks } from "./site-navigation";

const socialLinks = [
  { label: "GitHub", href: profile.socials.GitHub, icon: FaGithub },
  { label: "LinkedIn", href: profile.socials.LinkedIn, icon: FaLinkedinIn },
  { label: "Email", href: "mailto:" + profile.email, icon: Mail },
];

function FooterNav({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={title}>
      <h3 className="mt-1 mb-6 text-xs font-bold tracking-[0.16em] text-foreground uppercase">
        {title}
      </h3>
      <div className="flex flex-col items-start gap-4">{children}</div>
    </nav>
  );
}

export function ContactFooter() {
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
            <ContactMethods />
          </div>
          <ContactForm />
        </div>
      </div>
      <div className="border-t border-primary bg-background">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-10 py-12 text-sm text-muted md:grid-cols-[2fr_1fr_1fr] lg:py-16">
            <div className="col-span-full md:col-auto">
              <BrandLink placement="footer" />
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
            <FooterNav title="Explore">
              <HeaderLink href="/#about">About</HeaderLink>
              <SectionLinks />
              <DownloadCV />
            </FooterNav>
            <FooterNav title="Legal">
              <Link href="/privacy">Privacy</Link>
              <Link href="/cookies">Cookies</Link>
              <Link href="/terms">Terms</Link>
            </FooterNav>
          </div>
          <small className="block border-t border-line pt-6 pb-24 text-sm text-muted">
            © 2019 - <CopyrightYear />
          </small>
        </div>
      </div>
    </footer>
  );
}
