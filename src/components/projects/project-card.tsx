import Image from "next/image";
import type { Project } from "@/content/projects";
import { projectImages } from "@/content/images";
import { Arrow } from "@/components/ui/button";

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      data-hover-sound
      className="glass glass-hover group flex h-full flex-col overflow-hidden"
    >
      <div className="relative m-2.5 mb-0 aspect-[16/10] overflow-hidden rounded-[0.875rem] border border-white/[0.06] bg-ink-2">
        <Image
          src={projectImages[project.image]}
          alt={project.alt}
          placeholder="blur"
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 92vw"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-(--ease-out) group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-ink-0/75 px-2.5 py-1 font-mono text-[0.6875rem] text-fg backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="grid gap-2">
          <h2 id={`${project.slug}-title`} className="text-h4">
            {project.title}
          </h2>
          <p className="text-[0.9375rem] text-fg-2">{project.summary}</p>
        </div>
        <ul aria-label={`${project.title} technologies`} className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.6875rem] text-fg-2"
            >
              {tech}
            </li>
          ))}
        </ul>
        <a
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex h-10 w-fit items-center gap-2 rounded-full bg-violet px-4 text-sm font-medium text-white transition-colors hover:bg-violet-press"
        >
          {project.link.label} <Arrow>↗</Arrow>
          <span className="sr-only"> of {project.title} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
