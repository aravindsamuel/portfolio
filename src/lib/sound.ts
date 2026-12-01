/**
 * Interface sounds from the previous site.
 *   click → navigation links
 *   tap   → buttons and other links
 *   pop   → hovering skills, logos, socials and project cards
 *
 * Browsers only allow audio after the visitor's first interaction.
 */
export type SoundName = "click" | "tap" | "pop";

const SOURCES: Record<SoundName, { src: string; volume: number }> = {
  click: { src: "/sounds/click.mp3", volume: 0.5 },
  tap: { src: "/sounds/tap.mp3", volume: 0.3 },
  pop: { src: "/sounds/pop.mp3", volume: 0.25 },
};

const cache = new Map<SoundName, HTMLAudioElement>();

export function playSound(name: SoundName) {
  if (typeof window === "undefined") return;
  let base = cache.get(name);
  if (!base) {
    base = new Audio(SOURCES[name].src);
    base.preload = "auto";
    cache.set(name, base);
  }
  // Clone so quick repeats overlap instead of cutting each other off.
  const audio = base.cloneNode() as HTMLAudioElement;
  audio.volume = SOURCES[name].volume;
  void audio.play().catch(() => {
    /* blocked until the first interaction */
  });
}
