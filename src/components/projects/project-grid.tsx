"use client";

import { useState } from "react";
import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";

type Filter = "All" | ProjectCategory;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const categories: Filter[] = ["All", ...new Set(projects.map((p) => p.category))];
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => {
          const count =
            c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          const active = c === filter;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                active
                  ? "border-violet bg-violet text-white"
                  : "border-line-2 bg-white/[0.02] text-fg-2 hover:border-fg-3 hover:text-fg",
              )}
            >
              {c}
              <span className={cn("font-mono text-xs", active ? "text-white/75" : "text-fg-3")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((project, i) => (
          <li
            key={project.slug}
            className="motion-safe:animate-rise"
            style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}
          >
            <ProjectCard project={project} priority={i < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}
