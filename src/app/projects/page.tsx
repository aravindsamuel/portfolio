import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Eyebrow } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Aravind A: web apps built with React and JavaScript, a restaurant website and a Figma UI/UX design, each with a live demo or prototype.",
};

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <section aria-labelledby="projects-title" className="pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/"
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-fg-2 transition-colors hover:text-fg"
            >
              <span
                aria-hidden="true"
                className="transition-transform group-hover:-translate-x-0.5"
              >
                ←
              </span>
              Back to home
            </Link>
          </nav>

          <header className="mb-10 grid max-w-[46rem] gap-4 md:mb-12">
            <Eyebrow>Projects</Eyebrow>
            <h1 id="projects-title" className="text-display-xl motion-safe:animate-rise">
              Things I’ve <span className="serif-accent">built</span>
            </h1>
            <p className="text-body-l text-fg-2">
              Web apps, websites and UI/UX design, each with a live demo or prototype or link you
              can open.
            </p>
          </header>

          <ProjectGrid projects={projects} />
        </div>
      </section>
    </main>
  );
}
