import { known } from "@/content/fact";
import { projectImages } from "@/content/images";
import {
  coffeeFramesNote,
  featured,
  playground,
  playgroundReposNote,
  type FeaturedProject,
} from "@/content/projects";
import { cn } from "@/lib/cn";
import { Arrow } from "@/components/ui/button";
import { FactView, PendingMarker } from "@/components/ui/pending";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";
import { BrowserFrame, FigmaPanel, PipelineSchematic } from "@/components/work/previews";

const linkClass =
  "group inline-flex min-h-11 items-center gap-1 underline decoration-line-2 decoration-1 underline-offset-[6px] text-[0.9375rem] text-fg transition-colors hover:decoration-violet-hi";

function Preview({ project }: { project: FeaturedProject }) {
  const p = project.preview;
  if (p.type === "image") {
    return (
      <>
        <BrowserFrame
          image={projectImages[p.image]}
          alt={p.alt}
          sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
        />
        {p.note ? (
          <FactView fact={p.note} block markerClassName="mt-3">
            {() => null}
          </FactView>
        ) : null}
      </>
    );
  }
  if (p.type === "diagram") {
    return (
      <>
        <PipelineSchematic />
        <PendingMarker
          block
          className="mt-3"
          note="Confirm the stages and their order before launch. Only résumé-level detail is shown."
        />
      </>
    );
  }
  return (
    <>
      <FigmaPanel facts={p.facts} href={project.links[0]?.href} />
      <PendingMarker block className="mt-3" note={coffeeFramesNote.note} />
    </>
  );
}

function FeatureRow({ project, index }: { project: FeaturedProject; index: number }) {
  const flipped = index % 2 === 1;
  const challenges = known(project.challenges);
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="reveal grid-page gap-y-8 border-t border-line py-12 first:border-t-0 first:pt-0 md:py-14"
    >
      <div
        className={cn("col-span-full lg:col-span-7", flipped && "lg:col-start-6 lg:row-start-1")}
      >
        <Preview project={project} />
      </div>

      <div
        className={cn(
          "col-span-full grid content-start gap-5 md:col-span-6 lg:col-span-5 lg:row-start-1",
          flipped ? "lg:col-start-1 lg:pr-6" : "lg:col-start-8 lg:pl-2",
        )}
      >
        <p className="text-label text-fg-3">
          {number} · {project.kind}
        </p>
        <h3 id={`${project.slug}-title`} className="text-h3">
          {project.title}
        </h3>
        {project.context ? <p className="-mt-2 text-data text-fg-3">{project.context}</p> : null}
        <p className="text-[0.9375rem] text-fg-2">{project.overview}</p>

        <dl className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 gap-y-3 border-t border-line pt-4 text-sm">
          <FactView fact={project.role} block markerClassName="col-span-2">
            {(role) => (
              <>
                <dt className="pt-0.5 text-label text-[0.6875rem] text-fg-3">Role</dt>
                <dd className="text-fg-2">{role}</dd>
              </>
            )}
          </FactView>

          {project.contributions?.length ? (
            <>
              <dt className="pt-0.5 text-label text-[0.6875rem] text-fg-3">My part</dt>
              <dd className="text-fg-2">
                <ul className="grid gap-1">
                  {project.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </dd>
            </>
          ) : null}

          <FactView fact={project.year} block markerClassName="col-span-2">
            {(year) => (
              <>
                <dt className="pt-0.5 text-label text-[0.6875rem] text-fg-3">Year</dt>
                <dd className="text-data text-fg-2">{year}</dd>
              </>
            )}
          </FactView>

          <dt className="pt-1 text-label text-[0.6875rem] text-fg-3">Stack</dt>
          <dd>
            <TagList items={project.stack} label={`${project.title} technologies`} />
          </dd>

          {challenges ? (
            <>
              <dt className="pt-0.5 text-label text-[0.6875rem] text-fg-3">Challenges</dt>
              <dd>
                <ul className="grid gap-1.5 text-fg-2">
                  {challenges.map((c) => (
                    <li key={c} className="grid grid-cols-[20px_1fr]">
                      <span aria-hidden="true" className="font-mono text-violet-hi">
                        →
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </dd>
            </>
          ) : (
            <PendingMarker
              block
              className="col-span-2"
              note={project.challenges.status === "pending" ? project.challenges.note : ""}
            />
          )}

          <FactView fact={project.outcome} block markerClassName="col-span-2">
            {(outcome) => (
              <>
                <dt className="pt-0.5 text-label text-[0.6875rem] text-fg-3">Outcome</dt>
                <dd className="text-fg-2">{outcome}</dd>
              </>
            )}
          </FactView>
        </dl>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {link.label} <Arrow>↗</Arrow>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
          {project.pendingLinks?.map((fact, i) => (
            <FactView key={i} fact={fact}>
              {(link) => (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label} <Arrow>↗</Arrow>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </FactView>
          ))}
          {project.linksNote ? <p className="text-data text-fg-3">{project.linksNote}</p> : null}
          <PendingMarker note="Case-study page (Stage 5)." />
        </div>
      </div>
    </article>
  );
}

function Playground() {
  return (
    <div className="reveal mt-16 grid-page gap-y-6 md:mt-20">
      <div className="col-span-full lg:col-span-3">
        <h3 className="text-label text-fg-3">Playground</h3>
        <p className="mt-2 max-w-[34ch] text-sm text-fg-3">
          Smaller builds and practice projects, with live demos.
        </p>
      </div>
      <ul className="group/list col-span-full lg:col-span-9">
        {playground.map((project) => (
          <li
            key={project.title}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 gap-y-1 border-b border-line py-4 text-sm text-fg-2 transition-colors duration-200 first:border-t md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1fr)_auto] lg:group-hover/list:text-fg-3 lg:hover:!text-fg-2"
          >
            <span className="text-[0.9375rem] font-medium text-fg">
              {project.title}
              <FactView fact={project.year} markerClassName="ml-2 align-middle">
                {(year) => <span className="ml-2 text-data font-normal text-fg-3">{year}</span>}
              </FactView>
            </span>
            <span className="max-md:hidden">{project.summary}</span>
            <span className="text-data text-xs max-md:col-start-1 max-md:row-start-2">
              {project.stack.join(" · ")}
            </span>
            <a
              href={project.demo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center justify-self-end font-mono text-xs text-fg-2 transition-colors hover:text-fg max-md:row-span-2"
            >
              {project.demo.label} <Arrow>↗</Arrow>
              <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <PendingMarker
        block
        className="col-span-full lg:col-start-4"
        note={playgroundReposNote.note}
      />
    </div>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      label="Selected work"
      title="Three projects, three strengths"
      meta={`${String(featured.length).padStart(2, "0")} featured`}
      intro={<p>A backend system from my current role, a front-end product, and a UI/UX design.</p>}
    >
      <div className="grid">
        {featured.map((project, i) => (
          <FeatureRow key={project.slug} project={project} index={i} />
        ))}
      </div>
      <Playground />
    </Section>
  );
}
