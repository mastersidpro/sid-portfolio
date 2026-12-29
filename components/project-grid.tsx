import Link from "next/link";
import { useId, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectCard } from "@/data/case-studies";
import { trackPointer } from "./pointer-light";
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
              className="project-card group relative grid items-center gap-5 py-7 first:pt-0 md:grid-cols-[2fr_3fr] md:gap-10"
            >
              {screens && <ProjectScreens screens={screens} preview />}
              <div>
                <span className="text-sm text-muted">{category}</span>
                <h3 className="mt-1 text-2xl">
                  <Link
                    href={"/work/" + slug}
                    className="inline-flex items-start gap-2 after:absolute after:inset-0 group-hover:text-accent group-hover:underline underline-offset-4"
                  >
                    {title}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={20}
                      className="project-arrow mt-1 shrink-0"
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
