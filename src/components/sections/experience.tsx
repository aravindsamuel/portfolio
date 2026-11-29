import { experience } from "@/content/experience";
import {
  formatDuration,
  formatYearMonth,
  isoYearMonth,
  nowYearMonth,
  roleMonths,
} from "@/lib/dates";
import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";

export function Experience() {
  const now = nowYearMonth();
  const total = experience.reduce((sum, role) => sum + roleMonths(role, now), 0);

  return (
    <Section
      id="experience"
      label="Experience"
      title="Where I’ve worked"
      meta={<>{formatDuration(total)} in total</>}
    >
      <ol className="grid">
        {experience.map((role, i) => {
          const current = role.end === "present";
          const isLast = i === experience.length - 1;
          return (
            <li key={role.company} className="reveal grid-page">
              {/* Dates: left column from md up; above the role on phones. */}
              <div className="col-span-full grid content-start gap-1 border-l border-line-2 pb-3 pl-7 md:col-span-2 md:border-0 md:pt-1 md:pb-0 md:pl-0 lg:col-span-3">
                <p className="text-data text-fg">
                  <time dateTime={isoYearMonth(role.start)}>{formatYearMonth(role.start)}</time>
                  {" – "}
                  {role.end === "present" ? (
                    "Present"
                  ) : (
                    <time dateTime={isoYearMonth(role.end)}>{formatYearMonth(role.end)}</time>
                  )}
                </p>
                <p className="text-data text-fg-3">{formatDuration(roleMonths(role, now))}</p>
              </div>

              <div
                className={cn(
                  "relative col-span-full grid gap-4 border-l border-line-2 pl-7 md:col-span-6 md:pl-10 lg:col-span-8 lg:col-start-4",
                  isLast ? "pb-2" : "pb-14 md:pb-16",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-[0.55rem] -left-[6px] size-[11px] border border-violet-hi",
                    current ? "bg-violet" : "bg-ink-0",
                  )}
                />
                <h3 className="text-h4 md:text-2xl md:tracking-[-0.025em]">
                  {role.title} <span className="font-normal text-fg-3">· {role.company}</span>
                  {current ? <span className="sr-only"> (current role)</span> : null}
                </h3>
                <ul className="grid max-w-[62ch] gap-2 text-[0.9375rem] text-fg-2">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="grid grid-cols-[18px_1fr]">
                      <span aria-hidden="true" className="text-fg-3">
                        —
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
                <TagList items={role.stack} label={`Technologies used at ${role.company}`} />
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
