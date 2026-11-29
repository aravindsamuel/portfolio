import type { Role, YearMonth } from "@/content/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function nowYearMonth(date = new Date()): YearMonth {
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

/** Months in a role, counting the first and last month (Dec 2023 – Apr 2024 = 5). */
export function monthsInclusive(start: YearMonth, end: YearMonth): number {
  return (end.year - start.year) * 12 + (end.month - start.month) + 1;
}

export function roleMonths(role: Role, now = nowYearMonth()): number {
  return monthsInclusive(role.start, role.end === "present" ? now : role.end);
}

export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months || !years) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

export function formatYearMonth(ym: YearMonth): string {
  return `${MONTHS[ym.month - 1]} ${ym.year}`;
}

export function formatRange(role: Role): string {
  return `${formatYearMonth(role.start)} – ${role.end === "present" ? "Present" : formatYearMonth(role.end)}`;
}

/** ISO date-time value for <time dateTime>. */
export function isoYearMonth(ym: YearMonth): string {
  return `${ym.year}-${String(ym.month).padStart(2, "0")}`;
}
