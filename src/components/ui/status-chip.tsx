import { cn } from "@/lib/cn";

/** Availability indicator. Only rendered when the wording is confirmed. */
export function StatusChip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("inline-flex items-center gap-2 font-mono text-xs text-fg-2", className)}>
      <span
        aria-hidden="true"
        className="size-[7px] rounded-full bg-signal shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-signal)_18%,transparent)]"
      />
      {children}
    </p>
  );
}
