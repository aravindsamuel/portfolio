import Link from "next/link";
import { describeCategories, projects } from "@/content/projects";
import { Arrow } from "@/components/ui/button";

/** Home-page pointer to the projects page. No projects are featured here. */
export function ProjectsCta() {
  return (
    <section aria-labelledby="projects-cta-title" className="py-10 md:py-14">
      <div className="container-page">
        <Link
          href="/projects"
          className="reveal glass group relative flex flex-col gap-6 overflow-hidden p-8 transition-[border-color] duration-300 hover:border-violet-hi/40 md:flex-row md:items-center md:justify-between md:p-12"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-violet/30 blur-3xl transition-transform duration-700 group-hover:scale-125"
          />
          <span className="relative grid gap-3">
            <span className="text-label text-violet-hi">Projects</span>
            <span id="projects-cta-title" className="text-display-l">
              See what I’ve <span className="serif-accent">built</span>
            </span>
            <span className="max-w-[52ch] text-fg-2">
              {projects.length} {projects.length === 1 ? "project" : "projects"}, each with a live
              demo, prototype or link: {describeCategories()}.
            </span>
          </span>
          {/* Rotating rings, after the previous site's PROJECTS button. */}
          <span
            aria-hidden="true"
            className="relative grid size-28 flex-none place-items-center self-end md:self-auto"
          >
            <span className="orbit inset-0 border-violet-hi/50" />
            <span className="orbit orbit-reverse inset-3 border-white/15" />
            <span className="grid size-14 place-items-center rounded-full bg-violet text-xl text-white shadow-[0_10px_30px_-8px_rgb(127_39_255/0.9)] transition-transform duration-300 group-hover:scale-110">
              <Arrow />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
