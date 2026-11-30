import Image from "next/image";
import { experience, totalExperience, type YearMonth } from "@/content/experience";
import { companyLogos } from "@/content/images";
import { formatDuration, formatYearMonth, isoYearMonth, monthsInclusive } from "@/lib/dates";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag";

function When({ ym }: { ym: YearMonth }) {
  return <time dateTime={isoYearMonth(ym)}>{formatYearMonth(ym)}</time>;
}

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      title={
        <>
          Where I’ve <span className="serif-accent">worked</span>
        </>
      }
      meta={<>{totalExperience} of professional experience</>}
    >
      <ol className="relative grid gap-6 before:absolute before:top-4 before:bottom-4 before:left-[27px] before:w-px before:bg-gradient-to-b before:from-violet-hi/60 before:via-line-2 before:to-transparent md:gap-8 md:before:left-[35px]">
        {experience.map((role) => {
          const current = role.end === "present";
          const end = role.end;
          const exactMonths =
            end !== "present" && role.start.month && end.month
              ? monthsInclusive(role.start, end)
              : null;
          return (
            <li
              key={role.company}
              className="reveal relative grid grid-cols-[56px_minmax(0,1fr)] gap-4 md:grid-cols-[72px_minmax(0,1fr)] md:gap-6"
            >
              <div
                data-hover-sound
                className="logo-tile relative z-10 size-14 overflow-hidden p-1 md:size-[72px] md:p-1.5"
              >
                <Image
                  src={companyLogos[role.logo]}
                  alt={`${role.company} logo`}
                  sizes="72px"
                  className="h-full w-full object-contain"
                />
              </div>

              <article className="glass glass-hover grid gap-5 p-6 md:p-8">
                <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div className="grid gap-1">
                    <h3 className="text-h4 md:text-[1.375rem]">
                      {role.title}
                      {current ? <span className="sr-only"> (current role)</span> : null}
                    </h3>
                    <p className="font-medium text-violet-hi">{role.company}</p>
                    {role.focus ? <p className="text-sm text-fg-3">{role.focus}</p> : null}
                  </div>
                  <div className="grid justify-items-start gap-1.5 sm:justify-items-end">
                    <p className="text-data whitespace-nowrap text-fg-2">
                      <When ym={role.start} /> – {end === "present" ? "Present" : <When ym={end} />}
                    </p>
                    {current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-0.5 font-mono text-[0.6875rem] text-signal">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
                        Current
                      </span>
                    ) : exactMonths ? (
                      <p className="text-data text-fg-3">{formatDuration(exactMonths)}</p>
                    ) : null}
                  </div>
                </header>

                <ul className="grid gap-2.5 text-[0.9375rem] text-fg-2">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="grid grid-cols-[18px_1fr]">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] size-1.5 rounded-full bg-violet-hi/70"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <TagList items={role.stack} label={`Technologies used at ${role.company}`} />
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
