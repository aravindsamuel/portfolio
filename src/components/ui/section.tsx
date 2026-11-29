import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Every home section shares one header: mono label in columns 1–3,
 * headline in columns 4–10, optional meta right-aligned.
 */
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
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-t border-line pt-14 pb-24 md:pt-16 lg:pb-36", className)}
    >
      <div className="container-page">
        <header className="reveal mb-10 grid-page items-end gap-y-4 md:mb-14">
          <p className="col-span-full text-label text-fg-3 lg:col-span-3 lg:self-start lg:pt-3">
            {label}
          </p>
          <h2 id={headingId} className="col-span-full text-display-l md:col-span-6 lg:col-span-7">
            {title}
          </h2>
          {meta ? (
            <p className="col-span-full text-data text-fg-3 md:col-span-2 md:justify-self-end lg:col-span-2">
              {meta}
            </p>
          ) : null}
          {intro ? (
            <div className="col-span-full max-w-[62ch] text-fg-2 lg:col-start-4 lg:col-end-11">
              {intro}
            </div>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
