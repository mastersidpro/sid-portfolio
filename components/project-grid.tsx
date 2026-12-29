import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "@/components/ui/icon";

import { Button } from "@/components/ui/button/button";
import type { ProjectCard } from "@/data/case-studies";
import { trackPointer } from "./pointer-light";
import styles from "./projects.module.css";
import { ProjectScreens } from "./project-screens";

const initialCount = 5;

export function ProjectGrid({ projects }: { projects: ProjectCard[] }) {
  const gridId = useId();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initialCount);

  return (
    <div>
      <ul id={gridId}>
        {visible.map(
          ({ title, stack, slug, overview, category, screens }) => (
            <li
              key={slug}
              onPointerMove={trackPointer}
              className={styles.project}
            >
              {screens && <ProjectScreens screens={screens} preview />}
              <div>
                <span className={styles.category}>{category}</span>
                <h3>
                  <Link href={"/projects/" + slug} className={styles.link}>
                    {title}
                  </Link>
                </h3>
                {screens && <p>{overview}</p>}
                {stack.length > 0 && (
                  <p className={styles.stack}>{stack.slice(0, 4).join(" · ")}</p>
                )}
              </div>
              {!screens && <p>{overview}</p>}
            </li>
          ),
        )}
      </ul>
      {projects.length > initialCount && (
        <Button
          size="sm"
          variant="outline"
          type="button"
          aria-controls={gridId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className={styles.more}
        >
          {expanded
            ? "Show fewer projects"
            : "View all " + projects.length + " projects"}
          <Icon name={expanded ? "up" : "down"} />
        </Button>
      )}
    </div>
  );
}
