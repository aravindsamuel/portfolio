import Link from "next/link";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";

export function Wordmark({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-[1.0625rem] font-semibold tracking-[-0.02em] text-fg",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 bg-violet" />
      {profile.name}
      <span className="sr-only">, home</span>
    </Link>
  );
}
