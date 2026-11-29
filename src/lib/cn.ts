import { clsx, type ClassValue } from "clsx";

/**
 * Joins class names. Components only ever append classes (never override a
 * conflicting utility), so tailwind-merge isn't needed in the client bundle.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
