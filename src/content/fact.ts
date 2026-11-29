/**
 * Every fact on the site is either verified (with its source) or pending.
 *
 * Pending facts render as a dashed marker in development and are omitted from
 * production builds. They are never replaced by plausible-sounding text.
 */
export type Verified<T> = { readonly status: "verified"; readonly value: T };
export type Pending = { readonly status: "pending"; readonly note: string };
export type Fact<T> = Verified<T> | Pending;

export const verified = <T>(value: T): Verified<T> => ({ status: "verified", value });
export const pending = (note: string): Pending => ({ status: "pending", note });

export function isVerified<T>(fact: Fact<T>): fact is Verified<T> {
  return fact.status === "verified";
}

/** The value if verified, otherwise undefined. */
export function known<T>(fact: Fact<T>): T | undefined {
  return isVerified(fact) ? fact.value : undefined;
}

/** True when pending markers should be shown (development, or an explicit preview flag). */
export const SHOW_PENDING =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PENDING === "1";
