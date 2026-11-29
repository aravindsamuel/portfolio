import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Spotlight } from "./spotlight";

/** Plain browser frame. Every web preview uses the same 16:9.4 ratio. */
export function BrowserFrame({
  image,
  alt,
  sizes,
  objectPosition = "left top",
}: {
  image: StaticImageData;
  alt: string;
  sizes: string;
  objectPosition?: string;
}) {
  return (
    <Spotlight>
      <div className="overflow-hidden rounded-md border border-line-2 bg-ink-2">
        <div
          aria-hidden="true"
          className="flex h-[26px] items-center gap-[5px] border-b border-line px-2.5"
        >
          <i className="size-[7px] rounded-full bg-line-2" />
          <i className="size-[7px] rounded-full bg-line-2" />
          <i className="size-[7px] rounded-full bg-line-2" />
        </div>
        <div className="aspect-[16/9.4] overflow-hidden">
          <Image
            src={image}
            alt={alt}
            sizes={sizes}
            placeholder="blur"
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-(--ease-out) group-hover/spot:scale-[1.015]"
            style={{ objectPosition }}
          />
        </div>
      </div>
    </Spotlight>
  );
}

/** Same footprint as BrowserFrame, for previews that aren't screenshots. */
export function PanelFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-line-2 bg-ink-1", className)}>
      <div
        aria-hidden="true"
        className="flex h-[26px] items-center gap-[5px] border-b border-line px-2.5"
      >
        <i className="size-[7px] rounded-full bg-line-2" />
        <i className="size-[7px] rounded-full bg-line-2" />
        <i className="size-[7px] rounded-full bg-line-2" />
      </div>
      <div className="aspect-[16/9.4] max-md:aspect-auto">{children}</div>
    </div>
  );
}

/**
 * Static pipeline schematic built only from résumé facts.
 * Stage 5 replaces this with the scroll-animated version.
 */
const stages = [
  { title: "SKU list", sub: "Spreadsheet input" },
  { title: "Scheduled job", sub: "Runs the automation" },
  { title: "Scraper", sub: "Python · Selenium", hot: true },
  { title: "Parse", sub: "Structured records" },
  { title: "PostgreSQL", sub: "Product data" },
];

export function PipelineSchematic() {
  return (
    <PanelFrame>
      <figure className="flex h-full flex-col justify-center gap-4 p-5 md:p-7">
        <div className="relative rounded-sm border border-dashed border-fg-3/70 p-4 pt-8 md:p-5 md:pt-9">
          <p className="absolute top-2.5 left-4 font-mono text-[0.6875rem] text-fg-3 md:left-5">
            Hosted on AWS
          </p>
          <ol className="grid gap-2 md:grid-cols-5 md:gap-0">
            {stages.map((stage, i) => (
              <li key={stage.title} className="flex items-stretch max-md:flex-col md:items-center">
                <div
                  className={cn(
                    "min-w-0 flex-1 rounded-sm border bg-ink-0 px-3 py-2.5",
                    stage.hot ? "border-violet-hi" : "border-line-2",
                  )}
                >
                  <p className="text-[0.8125rem] font-medium text-fg">
                    <span className="sr-only">Step {i + 1}: </span>
                    {stage.title}
                  </p>
                  <p className="font-mono text-[0.6875rem] text-fg-2">{stage.sub}</p>
                </div>
                {i < stages.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="text-center font-mono text-xs text-fg-3 max-md:py-0.5 md:w-4 md:shrink-0"
                  >
                    <span className="md:hidden">↓</span>
                    <span className="max-md:hidden">→</span>
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="mt-3 inline-block rounded-sm border border-line-2 px-3 py-2 font-mono text-[0.6875rem] text-fg-2">
            Logging · error handling · job scheduling
          </p>
        </div>
        <figcaption className="flex justify-between gap-4 font-mono text-[0.6875rem] text-fg-3">
          <span>Simplified schematic</span>
          <span>No internal details</span>
        </figcaption>
      </figure>
    </PanelFrame>
  );
}

export function FigmaPanel({ facts, href }: { facts: string[]; href?: string }) {
  return (
    <PanelFrame>
      <div className="grid h-full content-center gap-6 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-10">
        <div className="grid gap-4">
          <p className="text-label text-fg-3">Figma file</p>
          <ul className="grid gap-2.5">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-3 text-[0.9375rem] text-fg">
                <span aria-hidden="true" className="size-1.5 flex-none bg-violet-hi" />
                {fact}
              </li>
            ))}
          </ul>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center gap-1 text-sm text-fg underline decoration-line-2 decoration-1 underline-offset-[6px] transition-colors hover:decoration-violet-hi"
            >
              Open the prototype <span aria-hidden="true">&nbsp;↗</span>
              <span className="sr-only"> (Figma, opens in a new tab)</span>
            </a>
          ) : null}
        </div>
        {/* Phone outline: a neutral stand-in until exported frames are added. */}
        <div
          aria-hidden="true"
          className="mx-auto hidden h-[220px] w-[110px] rounded-[18px] border border-line-2 bg-ink-0 p-1.5 md:block"
        >
          <div className="grid h-full content-start gap-2 rounded-[13px] border border-line p-2.5">
            <span className="h-2 w-10 bg-line-2" />
            <span className="h-16 bg-ink-2" />
            <span className="h-1.5 w-14 bg-line-2" />
            <span className="h-1.5 w-10 bg-line" />
            <span className="mt-auto h-5 rounded-xs bg-violet/70" />
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
