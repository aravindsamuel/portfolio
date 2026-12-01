import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "text";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center gap-2.5 font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-(--ease-out) active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "rounded-sm bg-violet text-white hover:bg-violet-press",
  secondary: "rounded-sm border border-line-2 text-fg hover:border-fg-2",
  text: "min-h-11 gap-1 underline decoration-line-2 decoration-1 underline-offset-[6px] text-fg hover:decoration-violet-hi active:scale-100",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-[18px] text-[0.9375rem]",
  sm: "h-9 px-3.5 text-[0.8125rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], variant !== "text" && sizes[size], className);
}

/** Arrow that nudges on hover. Decorative. */
export function Arrow({ children = "→", className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block transition-transform duration-[250ms] ease-(--ease-out) group-hover:translate-x-[3px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
};

/** Link styled as a button. External links open in a new tab and say so to screen readers. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  external,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  if (external) {
    return (
      <a href={String(props.href)} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link {...props} className={classes}>
      {children}
    </Link>
  );
}
