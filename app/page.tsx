import Image from "next/image";
import { Icon } from "@/components/ui/icon";

import { DownloadCV } from "@/components/site-navigation/site-navigation";
import { ManilaTime } from "@/components/controls";
import { PortraitFrame } from "@/components/pointer-light";
import { SelectedWork } from "@/components/selected-work";
import { TechStack } from "@/components/tech-stack/tech-stack";
import { Button } from "@/components/ui/button/button";
import { projectCards } from "@/data/case-studies";
import { ProfessionalExperience } from "@/components/professional-experience/professional-experience";
import { profile } from "@/data/portfolio";
import { ProfileStructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/site";
import portrait from "@/public/assets/profile.jpg";
import styles from "./portrait.module.css";

export const metadata = pageMetadata(
  "/",
  `${profile.name} — ${profile.role}`,
  `I build web apps, APIs, and mobile apps in ${profile.location}. Explore my work in payments, gaming, and education.`,
);

export default function Home() {
  return (
    <div className="wrap">
      <ProfileStructuredData />
      <section className="hero" id="about">
        <div className="hero-copy">
          <h1>
            Full-stack
            <br />
            <span className={styles.headline}>
              developer<span>.</span>
              <svg aria-hidden="true" viewBox="0 0 260 14" fill="currentColor">
                <path d="M1 11C59 0 171-3 247 5Q266 8 256 10C181 4 76 8 9 13Z" />
              </svg>
            </span>
          </h1>
          <p>{profile.intro}</p>
          <div className="hero-actions">
            <Button asChild>
              <a href="#projects">
                View projects <Icon name="down" />
              </a>
            </Button>
            <DownloadCV asButton />
          </div>
        </div>
        <PortraitFrame
          className={styles.portrait}
          aria-label="Profile and local time"
        >
          <div className={styles.print}>
            <div className={styles.photo}>
              <Image
                src={portrait}
                alt="Sid Bernadas outdoors with rolling hills behind him"
                preload
                sizes="(min-width: 1180px) 410px, (min-width: 768px) 37vw, (min-width: 520px) 410px, 84vw"
              />
              <svg
                aria-hidden="true"
                className={styles.lettering}
                viewBox="0 0 120 76"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  pathLength="1"
                  d="M46 23C68 0 24 10 15 26C8 39 59 30 46 48C35 62 1 62 6 51C9 45 31 42 49 42"
                />
                <path pathLength="1" d="M62 32C47 58 66 45 76 34" />
                <path pathLength="1" d="M68 21l2-3" />
                <path
                  pathLength="1"
                  d="M91 33C88 24 68 41 74 48C81 55 108 7 103 6C96 5 75 69 112 39"
                />
                <path pathLength="1" d="M25 70Q61 57 113 59" />
              </svg>
            </div>
            <div className={styles.caption}>
              <span>
                <Icon name="location" size={15} /> Based in Bulacan, PH
              </span>
              <span>
                <Icon name="clock" size={14} /> <ManilaTime />
              </span>
            </div>
          </div>
        </PortraitFrame>
      </section>
      {/* Keep existing bookmarks to /#work working. */}
      <div id="work">
        <SelectedWork projects={projectCards} />
      </div>
      <ProfessionalExperience />
      <TechStack />
    </div>
  );
}
