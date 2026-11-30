import type { YearMonth } from "@/content/experience";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Months between two exact dates, counting both ends (Dec 2023 – Apr 2024 = 5). */
export function monthsInclusive(start: YearMonth, end: YearMonth): number {
  return (end.year - start.year) * 12 + ((end.month ?? 1) - (start.month ?? 1)) + 1;
}

export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  if (months || !years) parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  return parts.join(" ");
}

/** "Aug 2024", or "2025" when only the year is known. */
export function formatYearMonth(ym: YearMonth): string {
  return ym.month ? `${MONTHS[ym.month - 1]} ${ym.year}` : String(ym.year);
}

/** Value for <time dateTime>. */
export function isoYearMonth(ym: YearMonth): string {
  return ym.month ? `${ym.year}-${String(ym.month).padStart(2, "0")}` : String(ym.year);
}
