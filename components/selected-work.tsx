"use client";

import { PortfolioSection } from "./portfolio-section";
import styles from "./projects.module.css";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";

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
    <PortfolioSection
      id="work"
      title="Selected work"
      controls={
        <div className={styles.controls}>
          <div className={styles.filters} role="group" aria-label="Work type">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <label className={styles.search}>
            <Icon name="search" size={17} />
            <input
              type="search"
              aria-label="Search by project or technology"
              placeholder="Search projects"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>
      }
    >
      <p role="status" className={results.length ? "sr-only" : "mt-8"}>
        {results.length
          ? `${results.length} results`
          : "No projects found. Try another search or category."}
      </p>
      {results.length > 0 && (
        <ProjectGrid key={category + query} projects={results} />
      )}
    </PortfolioSection>
  );
}
