"use client";

import { useEffect } from "react";
import { playSound, type SoundName } from "@/lib/sound";

/**
 * One delegated listener for the whole page, so server components only need
 * data attributes:
 *   data-sound="click|tap|pop|none" on a link or button overrides its click sound
 *   data-hover-sound on any element plays the pop when a mouse enters it
 */
export function SoundEffects() {
  useEffect(() => {
    let hovered: Element | null = null;

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button, [data-sound]");
      if (!el) return;
      const name = (el.dataset.sound ?? "tap") as SoundName | "none";
      if (name !== "none") playSound(name);
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element | null)?.closest("[data-hover-sound]") ?? null;
      if (el && el !== hovered) playSound("pop");
      hovered = el;
    };

    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onOver);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onOver);
    };
  }, []);

  return null;
}
