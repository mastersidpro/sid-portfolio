import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useId, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import type { ProjectCard } from "@/data/case-studies";

const initialCount = 9;

export function ProjectGrid({
  title,
  projects,
}: {
  title: string;
  projects: ProjectCard[];
}) {
  const gridId = useId();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, initialCount);
  const Arrow = expanded ? ArrowUp : ArrowDown;

  return (
    <div className="mb-14 last:mb-0">
      <div data-reveal className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-bold">{title}</h3>
        <span className="text-sm text-muted">Showing {visible.length} of {projects.length}</span>
      </div>
      <ul id={gridId} className="grid border-t border-line sm:grid-cols-2 sm:gap-5 sm:border-none lg:grid-cols-3">
        {visible.map(({ title, stack, slug, role, overview }, index) => (
          <li
            key={slug}
            data-reveal
            className="project-card relative flex flex-col border-b border-line py-4 sm:overflow-hidden sm:rounded-2xl sm:border sm:bg-surface sm:py-0"
          >
            <div className="mb-2 text-xs font-bold tracking-widest text-muted uppercase sm:mb-0 sm:bg-primary/5 sm:px-5 sm:py-4">
              Project {String(index + 1).padStart(2, "0")}
            </div>
            <div className="grow pb-4 sm:p-5">
              <h4 className="font-bold tracking-tight sm:text-xl">
                <Link
                  href={"/work/" + slug}
                  className="flex items-start justify-between gap-2 after:absolute after:inset-0 hover:underline"
                >
                  {title}
                  <ArrowUpRight className="project-arrow mt-1 shrink-0" size={18} aria-hidden="true" />
                  <span className="sr-only">View case study</span>
                </Link>
              </h4>
              <p className="mt-2 text-sm leading-relaxed">{overview}</p>
            </div>
            <p className="mt-1 text-sm sm:mx-5 sm:border-t sm:border-line sm:py-4">
              {stack.length ? stack.slice(0, 4).join(" · ") : role}
            </p>
          </li>
        ))}
      </ul>
      {projects.length > initialCount && (
        <Button
          size="sm"
          type="button"
          aria-controls={gridId}
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mx-auto mt-8 flex"
        >
          {expanded ? "Show fewer projects" : "View all " + projects.length + " projects"}
          <Arrow aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
