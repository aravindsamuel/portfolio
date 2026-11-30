/**
 * Interface sounds from the previous site.
 *   click → navigation links
 *   tap   → buttons and other links
 *   pop   → hovering skills, logos, socials and project cards
 *
 * Sound is on by default and can be muted from the nav; the choice is remembered
 * per browser. Browsers only allow audio after the visitor's first interaction.
 */
export type SoundName = "click" | "tap" | "pop";

const SOURCES: Record<SoundName, { src: string; volume: number }> = {
  click: { src: "/sounds/click.mp3", volume: 0.5 },
  tap: { src: "/sounds/tap.mp3", volume: 0.3 },
  pop: { src: "/sounds/pop.mp3", volume: 0.25 },
};

const STORAGE_KEY = "sound";
const listeners = new Set<() => void>();
const cache = new Map<SoundName, HTMLAudioElement>();
let enabled: boolean | null = null;

function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function isSoundEnabled(): boolean {
  if (enabled === null) enabled = readStored();
  return enabled;
}

export function setSoundEnabled(next: boolean) {
  enabled = next;
  try {
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    /* storage blocked: the choice lasts for this page view */
  }
  listeners.forEach((fn) => fn());
}

export function subscribeSound(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function playSound(name: SoundName) {
  if (typeof window === "undefined" || !isSoundEnabled()) return;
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
