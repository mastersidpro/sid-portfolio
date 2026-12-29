import type { ReactNode } from "react";
import styles from "./contact-footer.module.css";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { profile } from "@/data/portfolio";
import { ContactForm } from "@/components/contact/contact-form/contact-form";
import { ContactMethods } from "@/components/contact/contact-methods/contact-methods";
import { CopyrightYear, HeaderLink } from "@/components/controls";
import { BrandLink, DownloadCV, SectionLinks } from "@/components/site-navigation/site-navigation";

const socialLinks = [
  { label: "GitHub", href: profile.socials.GitHub, icon: "github" },
  { label: "LinkedIn", href: profile.socials.LinkedIn, icon: "linkedin" },
  { label: "Email", href: "mailto:" + profile.email, icon: "email" },
] as const;

function FooterNav({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={title}>
      <h3>{title}</h3>
      {children}
    </nav>
  );
}

export function ContactFooter() {
  return (
    <footer id="contact" className={styles.contact}>
      <div className="wrap">
        <div className={styles.inquiry}>
          <div>
            <div data-reveal>
              <h2>
                Get in touch<span>.</span>
              </h2>
              <p>{profile.availability}</p>
            </div>
            <ContactMethods />
          </div>
          <ContactForm />
        </div>
      </div>
      <div className={styles.base}>
        <div className="wrap">
          <div className={styles.directory}>
            <div className={styles.bio}>
              <BrandLink placement="footer" />
              <p>
                I’m a full-stack developer based in the Philippines. I build web
                apps, APIs and mobile apps for businesses.
              </p>
              <div className={styles.social}>
                {socialLinks.map(({ label, href, icon }) => (
                  <a key={label} aria-label={label} href={href}>
                    <Icon name={icon} />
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
          <small className={styles.copyright}>
            © 2019 - <CopyrightYear />
          </small>
        </div>
      </div>
    </footer>
  );
}
