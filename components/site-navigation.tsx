import Image from "next/image";
import { Download } from "lucide-react";
import { profile } from "@/data/portfolio";
import { HeaderLink, MenuLink } from "./controls";
import { Button } from "./ui/button";

const sections = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
];

export function SectionLinks({ mobile = false }: { mobile?: boolean }) {
  const Link = mobile ? MenuLink : HeaderLink;
  return sections.map(({ label, href }) => (
    <Link key={href} href={href}>
      {label}
    </Link>
  ));
}

export function BrandLink({ placement }: { placement: "header" | "footer" }) {
  const header = placement === "header";
  return (
    <HeaderLink
      href="/#top"
      className={
        header
          ? "mr-auto flex items-center gap-2.5 text-xl font-bold tracking-[-0.045em]"
          : "inline-flex items-center gap-3 text-lg font-bold tracking-tight text-foreground no-underline"
      }
    >
      <Image src="/icon.svg" width={36} height={36} alt="" unoptimized />
      <span>{profile.name}</span>
    </HeaderLink>
  );
}

export function DownloadCV({ asButton = false }: { asButton?: boolean }) {
  const link = (
    <a href={profile.cv} download>
      Download CV{asButton && <Download aria-hidden="true" />}
    </a>
  );
  return asButton ? (
    <Button asChild variant="outline" className="max-sm:px-3">
      {link}
    </Button>
  ) : (
    link
  );
}
