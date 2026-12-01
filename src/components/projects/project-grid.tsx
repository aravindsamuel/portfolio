"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";
import { TiltCard } from "@/components/motion/tilt-card";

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
                "relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                active
                  ? "border-transparent text-white"
                  : "border-line-2 bg-white/[0.02] text-fg-2 hover:border-fg-3 hover:text-fg",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="filter-active"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-violet shadow-[0_8px_24px_-8px_rgb(127_39_255/0.8)]"
                />
              ) : null}
              <span className="relative">{c}</span>
              <span
                className={cn("relative font-mono text-xs", active ? "text-white/75" : "text-fg-3")}
              >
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
        {/* initial={false}: cards are visible on first load; only filter changes animate. */}
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, i) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <TiltCard className="h-full">
                <ProjectCard project={project} priority={i < 3} />
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
