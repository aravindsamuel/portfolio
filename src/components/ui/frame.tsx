import { cn } from "@/lib/cn";

/**
 * Hairline frame with registration marks at each corner — the site's signature detail.
 * `animate` draws the marks in on first load (skipped with reduced motion).
 */
export function Frame({
  children,
  className,
  animate = false,
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  delayMs?: number;
}) {
  const markClass = cn("reg-mark", animate && "motion-safe:animate-draw");
  const style = animate ? { animationDelay: `${delayMs}ms` } : undefined;
  return (
    <div className={cn("reg", className)}>
      <span aria-hidden="true" className={cn(markClass, "reg-tl")} style={style} />
      <span aria-hidden="true" className={cn(markClass, "reg-tr")} style={style} />
      {children}
      <span aria-hidden="true" className={cn(markClass, "reg-bl")} style={style} />
      <span aria-hidden="true" className={cn(markClass, "reg-br")} style={style} />
    </div>
  );
}
