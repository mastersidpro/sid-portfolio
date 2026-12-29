import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Icon } from "@/components/ui/icon";

import { BrandLink, SectionLinks } from "@/components/site-navigation/site-navigation";
import { ContactFooter } from "@/components/contact-footer/contact-footer";
import { LexiWidget } from "@/components/lexi/lexi-widget";
import { profile } from "@/data/portfolio";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button/button";
import {
  HeaderLink,
  Providers,
  MobileMenu,
  MenuLink,
} from "@/components/controls";
import styles from "@/components/site-navigation/site-navigation.module.css";
import { ThemeSwitch } from "@/components/theme-switch";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site,
  title: {
    default: profile.name + " — " + profile.role,
    template: "%s · " + profile.name,
  },
  description: `${profile.intro} Based in ${profile.location}.`,
  twitter: { card: "summary_large_image" },
};

function ContactLink() {
  return (
    <Button asChild size="sm" className="talk-link">
      <HeaderLink href="/#contact">
        Let’s talk <Icon name="outward" />
      </HeaderLink>
    </Button>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <body id="top">
        <Providers>
          <a className="skip not-focus:sr-only" href="#main">
            Skip to content
          </a>
          <header className={styles.header}>
            <div className={`wrap ${styles.bar}`}>
              <BrandLink placement="header" />
              <nav>
                <SectionLinks />
              </nav>
              <ThemeSwitch />
              <div className={styles.action}>
                <ContactLink />
              </div>
              <MobileMenu>
                <SectionLinks mobile />
                <MenuLink href="/#contact">Let’s talk ↗</MenuLink>
              </MobileMenu>
            </div>
            <div aria-hidden="true" className="scroll-progress" />
          </header>
          {children}
          <ContactFooter />
          <LexiWidget />
        </Providers>
      </body>
    </html>
  );
}
