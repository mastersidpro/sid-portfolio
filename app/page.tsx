import Image from "next/image";
import { ArrowDown, Clock3, MapPin } from "lucide-react";
import { DownloadCV } from "@/components/site-navigation";
import { ManilaTime } from "@/components/controls";
import { PortraitFrame } from "@/components/pointer-light";
import { SelectedWork } from "@/components/selected-work";
import { TechStack } from "@/components/tech-stack";
import { Button } from "@/components/ui/button";
import { projectCards } from "@/data/case-studies";
import { ProfessionalExperience } from "@/components/professional-experience";
import { profile } from "@/data/portfolio";
import portrait from "@/public/assets/profile.jpg";
import styles from "./portrait.module.css";

export default function Home() {
  return (
    <div className="wrap">
      <section className="hero" id="about">
        <div className="hero-copy">
          <h1 className="mb-9 font-bold">
            Full-stack
            <br />
            <span className={styles.headline}>
              developer<span className="text-accent">.</span>
              <svg aria-hidden="true" viewBox="0 0 260 14" fill="currentColor">
                <path d="M1 11C59 0 171-3 247 5Q266 8 256 10C181 4 76 8 9 13Z" />
              </svg>
            </span>
          </h1>
          <p className="max-w-[32rem] text-pretty text-lg lg:text-xl">
            {profile.intro}
          </p>
          <div className="mt-8 flex gap-3">
            <Button asChild className="max-sm:px-3">
              <a href="#work">
                View work <ArrowDown />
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
                className="aspect-[4/3] w-full object-cover object-[50%_38%] md:aspect-[10/9]"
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
            <div className="flex items-center justify-between gap-1 px-1 pt-3 pb-1 text-xs font-medium text-muted sm:px-2 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin size={15} className="text-accent" /> Based in Bulacan,
                PH
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 size={14} className="text-accent" /> <ManilaTime />
              </span>
            </div>
          </div>
        </PortraitFrame>
      </section>
      <SelectedWork projects={projectCards} />
      <ProfessionalExperience />
      <TechStack />
    </div>
  );
}
