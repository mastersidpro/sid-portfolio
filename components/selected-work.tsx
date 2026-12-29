"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Search } from "lucide-react";
import type { ProjectCard } from "@/data/case-studies";
import { ProjectGrid } from "./project-grid";

const categories = ["All", "Personal", "Freelance", "Professional"] as const;
type Category = (typeof categories)[number];

function normalize(value: string) {
  return value.toLowerCase().replace(/[.\s-]/g, "");
}

export function SelectedWork({ projects }: { projects: ProjectCard[] }) {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const query = normalize(search);
  const results = projects.filter((project) => {
    if (category !== "All" && project.category !== category) return false;
    const { title, role, stack, overview } = project;
    return [title, role, overview, ...stack].some((field) =>
      normalize(field).includes(query),
    );
  });

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
        <h2 id="work-title">Selected work</h2>
        <div className="flex flex-wrap items-center gap-4">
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
                className="max-sm:px-2 max-sm:text-xs aria-[pressed=false]:hover:bg-muted/10"
              >
                {name}
              </Button>
            ))}
          </div>
          <label className="flex h-10 w-full items-center gap-2 rounded-full border border-line bg-surface px-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary sm:w-52">
            <Search
              size={17}
              aria-hidden="true"
              className="shrink-0 text-muted"
            />
            <input
              type="search"
              aria-label="Search by project or technology"
              placeholder="Search projects"
              className="min-w-0 flex-1 text-sm placeholder:text-muted focus:outline-hidden"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>
      </div>
      <p role="status" className={results.length ? "sr-only" : "mt-8"}>
        {results.length
          ? `${results.length} results`
          : "No projects found. Try another search or category."}
      </p>
      {results.length > 0 && (
        <ProjectGrid key={category + query} projects={results} />
      )}
    </section>
  );
}
