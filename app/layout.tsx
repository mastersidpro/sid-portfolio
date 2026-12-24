import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ArrowUpRight, ArrowUp, Download } from "lucide-react";
import { profile } from "@/data/portfolio";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  Providers,
  ThemeSwitch,
  MobileMenu,
  MenuLink,
  CopyEmail,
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

const links = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["About", "/#about"],
];

function DownloadCV() {
  return (
    <Button asChild size="sm" className="shrink-0">
      <a href="/docs/Sid_CV.pdf" download>
        Download CV <Download aria-hidden="true" />
      </a>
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
            <div className="wrap flex h-18 md:h-20 items-center gap-2 md:gap-6">
              <Link
                href="/"
                className="mr-auto flex items-center gap-3 font-semibold tracking-tight md:text-lg"
              >
                <span className="hidden min-[370px]:grid size-9 place-items-center rounded-lg bg-primary text-background tracking-tighter">
                  IB
                </span>
                <span>{profile.name}</span>
              </Link>
              <nav className="hidden md:flex gap-8 text-sm font-medium">
                {links.map(([label, url]) => (
                  <Link key={label} href={url}>
                    {label}
                  </Link>
                ))}
              </nav>
              <ThemeSwitch />
              <div className="hidden md:flex">
                <DownloadCV />
              </div>
              <MobileMenu>
                {[...links, ["Contact", "/#contact"]].map(([label, url]) => (
                  <MenuLink key={label} href={url}>
                    {label}
                  </MenuLink>
                ))}
                <DownloadCV />
              </MobileMenu>
            </div>
            <div aria-hidden="true" className="scroll-progress" />
          </header>
          {children}
          <footer data-reveal className="wrap section" id="contact">
            <h2>Let’s work together.</h2>
            <p className="my-5">{profile.availability}</p>
            <div className="flex flex-wrap gap-5 items-center">
              <a
                className="text-primary text-lg sm:text-3xl font-medium tracking-tight underline underline-offset-6"
                href={"mailto:" + profile.email}
              >
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </div>
            <div className="mt-16 flex flex-wrap items-center gap-6 text-sm font-medium">
              {Object.entries(profile.socials).map(([name, url]) => (
                <a key={url} href={url}>
                  {name} <ArrowUpRight size={16} className="inline" />
                </a>
              ))}
              <a className="ml-auto" href="#top">
                Back to top <ArrowUp size={16} className="inline" />
              </a>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
