import type { ReactNode } from "react";
import { SHOW_PENDING, type Fact } from "@/content/fact";
import { cn } from "@/lib/cn";

/**
 * Development-only marker for unconfirmed content.
 * Renders nothing in production builds.
 */
export function PendingMarker({
  note,
  className,
  block = false,
}: {
  note: string;
  className?: string;
  block?: boolean;
}) {
  if (!SHOW_PENDING) return null;
  const Tag = block ? "div" : "span";
  return (
    <Tag
      data-pending
      className={cn(
        "rounded-xs border border-dashed border-warn/70 bg-warn/5 px-2 py-1 font-mono text-[0.6875rem] leading-snug text-warn",
        block ? "block" : "inline-block",
        className,
      )}
    >
      <span className="mr-1.5 tracking-wider uppercase">Pending</span>
      {note}
    </Tag>
  );
}

/** Renders a verified fact, a dev-only marker for a pending one, or nothing in production. */
export function FactView<T>({
  fact,
  children,
  block,
  markerClassName,
}: {
  fact: Fact<T>;
  children: (value: T) => ReactNode;
  block?: boolean;
  markerClassName?: string;
}) {
  if (fact.status === "verified") return <>{children(fact.value)}</>;
  return <PendingMarker note={fact.note} block={block} className={markerClassName} />;
}
