import styles from "./site-navigation.module.css";
import Image from "next/image";
import { Icon } from "@/components/ui/icon";

import { profile } from "@/data/portfolio";
import { HeaderLink, MenuLink } from "@/components/controls";
import { Button } from "@/components/ui/button/button";

const sections = [
  { label: "Projects & Systems", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Tech Skills", href: "/#skills" },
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
  return (
    <HeaderLink
      href="/#top"
      className={placement === "header" ? styles.brand : styles.signature}
    >
      <Image src="/icon.svg" width={36} height={36} alt="" unoptimized />
      <span>{profile.name}</span>
    </HeaderLink>
  );
}

export function DownloadCV({ asButton = false }: { asButton?: boolean }) {
  const link = (
    <a href={profile.cv} download>
      Download CV{asButton && <Icon name="download" />}
    </a>
  );
  return asButton ? (
    <Button asChild variant="outline">
      {link}
    </Button>
  ) : (
    link
  );
}
