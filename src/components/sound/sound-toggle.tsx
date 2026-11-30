"use client";

import { useSyncExternalStore } from "react";
import { isSoundEnabled, setSoundEnabled, subscribeSound } from "@/lib/sound";
import { cn } from "@/lib/cn";

export function SoundToggle({ className }: { className?: string }) {
  // Server render assumes "on"; the stored choice applies after hydration.
  const on = useSyncExternalStore(subscribeSound, isSoundEnabled, () => true);

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="Interface sounds"
      title={on ? "Mute interface sounds" : "Turn on interface sounds"}
      onClick={() => setSoundEnabled(!on)}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-line-2 text-fg-2 transition-colors hover:border-fg-2 hover:text-fg",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {on ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <path d="m16 9 5 6m0-6-5 6" />
        )}
      </svg>
    </button>
  );
}
