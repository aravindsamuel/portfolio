import type { Role, YearMonth } from "@/content/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function nowYearMonth(date = new Date()): YearMonth {
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

/** Months since year 0, so ranges can be compared and counted. */
const monthIndex = (ym: YearMonth) => ym.year * 12 + (ym.month - 1);

/**
 * Distinct months worked across all roles, counting the first and last month of
 * each role ("Dec 2023 – Apr 2024" = 5). A month shared by two overlapping roles
 * counts once, and gaps between roles are not counted. "Present" means `now`.
 */
export function experienceMonths(roles: readonly Role[], now: YearMonth = nowYearMonth()): number {
  const months = new Set<number>();
  for (const role of roles) {
    const end = monthIndex(role.end === "present" ? now : role.end);
    for (let m = monthIndex(role.start); m <= end; m++) months.add(m);
  }
  return months.size;
}

/** "2 yrs 9 mos" (short) or "2 years 9 months" (long). */
export function formatDuration(totalMonths: number, style: "short" | "long" = "short"): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const unit = (n: number, short: string, long: string) =>
    `${n} ${style === "short" ? short : long}${n === 1 ? "" : "s"}`;
  const parts: string[] = [];
  if (years) parts.push(unit(years, "yr", "year"));
  if (months || !years) parts.push(unit(months, "mo", "month"));
  return parts.join(" ");
}

export function formatYearMonth(ym: YearMonth): string {
  return `${MONTHS[ym.month - 1]} ${ym.year}`;
}

/** Value for <time dateTime>. */
export function isoYearMonth(ym: YearMonth): string {
  return `${ym.year}-${String(ym.month).padStart(2, "0")}`;
}
