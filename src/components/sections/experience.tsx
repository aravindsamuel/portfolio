import Image from "next/image";
import { experience, type YearMonth } from "@/content/experience";
import { companyLogos } from "@/content/images";
import { formatYearMonth, isoYearMonth, nowYearMonth } from "@/lib/dates";
import { LiveDuration } from "@/components/ui/live-duration";
import { Section } from "@/components/ui/section";
import { TimelineLine } from "@/components/motion/timeline-line";
import { TagList } from "@/components/ui/tag";

function When({ ym }: { ym: YearMonth }) {
  return <time dateTime={isoYearMonth(ym)}>{formatYearMonth(ym)}</time>;
}

export function Experience() {
  const builtAt = nowYearMonth();
  return (
    <Section
      id="experience"
      label="Experience"
      title={
        <>
          Where I’ve <span className="serif-accent">worked</span>
        </>
      }
      meta={
        <>
          <LiveDuration roles={experience} builtAt={builtAt} /> of professional experience
        </>
      }
    >
      <div className="relative">
        <TimelineLine className="top-4 bottom-4 left-[27px] md:left-[35px]" />
        <ol className="relative grid gap-6 md:gap-8">
          {experience.map((role) => {
            const current = role.end === "present";
            const end = role.end;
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
                        <When ym={role.start} /> –{" "}
                        {end === "present" ? "Present" : <When ym={end} />}
                      </p>
                      <p className="text-data text-fg-3">
                        <LiveDuration roles={[role]} builtAt={builtAt} />
                      </p>
                      {current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-0.5 font-mono text-[0.6875rem] text-signal">
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
                          Current
                        </span>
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
      </div>
    </Section>
  );
}
