"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Search } from "lucide-react";
import type { ProjectCard } from "@/data/case-studies";
import { ProjectGrid } from "./project-grid";

const categories = ["All", "Freelance", "Professional"] as const;
type Category = (typeof categories)[number];

function normalize(value: string) {
  return value.toLowerCase().replace(/[.\s-]/g, "");
}

export function SelectedWork({ projects }: { projects: ProjectCard[] }) {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const query = normalize(search);
  const matches = (...fields: string[]) =>
    fields.some((field) => normalize(field).includes(query));

  const results = projects.filter(({ title, role, stack, overview }) =>
    matches(title, role, overview, ...stack),
  );
  const freelance = results.filter((project) => project.category === "Freelance");
  const professional = results.filter(
    (project) => project.category === "Professional",
  );

  const counts = {
    All: results.length,
    Freelance: freelance.length,
    Professional: professional.length,
  };

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold tracking-widest uppercase">
          Projects · {projects.length} delivered
        </span>
        <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-background">
          All projects under NDA
        </span>
      </div>
      <h2
        data-reveal
        id="work-title"
        className="mb-8 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.035em]"
      >
        Selected projects,
        <br />
        <span className="text-muted">freelance and in-house.</span>
      </h2>
      <div data-reveal className="mb-12 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-surface p-2.5 md:flex-row md:items-center">
        <div
          className="flex flex-wrap gap-1"
          role="group"
          aria-label="Work type"
        >
          {categories.map((name) => (
            <Button
              size="sm"
              key={name}
              variant={category === name ? "default" : "ghost"}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className="group max-sm:gap-1 max-sm:px-1.5 max-sm:text-xs aria-[pressed=false]:hover:bg-muted/10"
            >
              {name}
              <span className="rounded-full bg-muted/10 px-1.5 py-0.5 text-xs font-bold group-aria-pressed:bg-current/15">
                {counts[name]}
              </span>
            </Button>
          ))}
        </div>
        <label className="flex h-10 w-full items-center gap-2 rounded-lg border border-line bg-surface px-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary md:w-75">
          <Search
            size={17}
            aria-hidden="true"
            className="shrink-0 text-muted"
          />
          <input
            type="search"
            aria-label="Search by project or technology"
            placeholder="Search project or stack"
            className="min-w-0 flex-1 text-sm placeholder:text-muted focus:outline-hidden"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      <p role="status" className={counts[category] ? "sr-only" : "mt-8"}>
        {counts[category]
          ? `${counts[category]} results`
          : "No projects found. Try another search or category."}
      </p>

      {category !== "Professional" && freelance.length > 0 && (
        <ProjectGrid title="Freelance Works" projects={freelance} />
      )}
      {category !== "Freelance" && professional.length > 0 && (
        <ProjectGrid
          key={query}
          title="Professional Works"
          projects={professional}
        />
      )}
    </section>
  );
}
