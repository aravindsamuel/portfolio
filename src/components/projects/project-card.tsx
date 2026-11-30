import Image from "next/image";
import { linkLabels, type Project } from "@/content/projects";
import { projectImages } from "@/content/images";
import { Arrow } from "@/components/ui/button";
import { PlayIcon } from "@/components/ui/icons";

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
        <div className="mt-auto flex flex-wrap gap-2">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                i === 0
                  ? "inline-flex h-10 items-center gap-2 rounded-full bg-violet px-4 text-sm font-medium text-white transition-colors hover:bg-violet-press"
                  : "inline-flex h-10 items-center gap-2 rounded-full border border-line-2 bg-white/[0.03] px-4 text-sm font-medium text-fg transition-colors hover:border-fg-2"
              }
            >
              {link.kind === "video" ? <PlayIcon className="size-3.5" /> : null}
              {link.label ?? linkLabels[link.kind]} <Arrow>↗</Arrow>
              <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
