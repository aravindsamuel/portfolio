"use client";

import { useSyncExternalStore } from "react";
import type { Role, YearMonth } from "@/content/experience";
import { experienceMonths, formatDuration, nowYearMonth } from "@/lib/dates";

/** The month never changes during a visit in a way worth re-rendering for. */
const subscribe = () => () => {};
const currentMonth = () => {
  const { year, month } = nowYearMonth();
  return year * 12 + (month - 1);
};

/**
 * Experience for the given roles, kept current. The page is static, so the
 * server renders it as of the build month; the browser then uses today's month,
 * so a "Present" role keeps growing without a rebuild.
 */
export function LiveDuration({
  roles,
  builtAt,
  style = "short",
}: {
  roles: readonly Role[];
  builtAt: YearMonth;
  style?: "short" | "long";
}) {
  const index = useSyncExternalStore(
    subscribe,
    currentMonth,
    () => builtAt.year * 12 + (builtAt.month - 1),
  );
  const now = { year: Math.floor(index / 12), month: (index % 12) + 1 };
  return <>{formatDuration(experienceMonths(roles, now), style)}</>;
}
