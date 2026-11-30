import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small pill label used above section titles. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border border-violet-hi/25 bg-violet/10 px-3 py-1 text-label text-violet-hi",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-violet-hi" />
      {children}
    </p>
  );
}

/** Every home section shares one header: eyebrow, title, optional meta and intro. */
export function Section({
  id,
  label,
  title,
  meta,
  intro,
  children,
  className,
}: {
  id: string;
  label: string;
  title: ReactNode;
  meta?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 md:py-28", className)}>
      <div className="container-page">
        <header className="reveal mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-14">
          <div className="grid max-w-[46rem] gap-4">
            <Eyebrow>{label}</Eyebrow>
            <h2 id={headingId} className="text-display-l">
              {title}
            </h2>
            {intro ? <div className="max-w-[62ch] text-fg-2">{intro}</div> : null}
          </div>
          {meta ? <div className="text-data text-fg-3">{meta}</div> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
