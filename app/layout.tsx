import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ArrowUpRight } from "lucide-react";
import { BrandLink, SectionLinks } from "@/components/site-navigation";
import { ContactFooter } from "@/components/contact-footer";
import { LexiWidget } from "@/components/lexi/lexi-widget";
import { profile } from "@/data/portfolio";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  HeaderLink,
  Providers,
  ThemeSwitch,
  MobileMenu,
  MenuLink,
} from "@/components/controls";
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
    <Button asChild size="sm" className="talk-link shrink-0">
      <HeaderLink href="/#contact">
        Let’s talk <ArrowUpRight aria-hidden="true" />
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
          <a
            className="sr-only focus:not-sr-only focus:fixed top-2 left-2 z-50 bg-background"
            href="#main"
          >
            Skip to content
          </a>
          <header className="sticky top-0 z-30 border-b border-line bg-background/95 backdrop-blur">
            <div className="wrap flex h-18 md:h-20 items-center gap-2 md:gap-4">
              <BrandLink placement="header" />
              <nav className="hidden md:flex gap-9 text-sm font-medium mr-auto">
                <SectionLinks />
              </nav>
              <ThemeSwitch />
              <div className="hidden md:flex">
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
