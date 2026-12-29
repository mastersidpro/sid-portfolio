import Link from "next/link";
import { useId, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectCard } from "@/data/case-studies";
import { trackPointer } from "./pointer-light";
import styles from "./projects.module.css";
import { ProjectScreens } from "./project-screens";

const initialCount = 5;

export function ProjectGrid({ projects }: { projects: ProjectCard[] }) {
  const gridId = useId();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initialCount);
  const Arrow = expanded ? ArrowUp : ArrowDown;

  return (
    <div>
      <ul id={gridId} className="divide-y divide-line">
        {visible.map(
          ({ title, stack, slug, role, overview, category, screens }) => (
            <li
              key={slug}
              onPointerMove={trackPointer}
              className={styles.project}
            >
              {screens && <ProjectScreens screens={screens} preview />}
              <div>
                <span className={styles.category}>{category}</span>
                <h3 className="mt-1 text-2xl">
                  <Link href={"/work/" + slug} className={styles.link}>
                    {title}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={20}
                      className={styles.arrow}
                    />
                  </Link>
                </h3>
                {screens && <p className="mt-3">{overview}</p>}
                <p className="mt-3 text-sm">
                  {stack.length ? stack.slice(0, 4).join(" · ") : role}
                </p>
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
          className="mt-4"
        >
          {expanded
            ? "Show fewer projects"
            : "View all " + projects.length + " projects"}
          <Arrow aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
