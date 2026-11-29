import { skillGroups, skillsPendingNote } from "@/content/skills";
import { cn } from "@/lib/cn";
import { PendingMarker } from "@/components/ui/pending";
import { Section } from "@/components/ui/section";

function Marker({ filled }: { filled: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("size-1.5 flex-none border border-violet-hi", filled && "bg-violet-hi")}
    />
  );
}

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      label="Capabilities"
      title="What I work with"
      intro={
        <p>Grouped by layer. Filled markers show what I’ve used at work, according to my résumé.</p>
      }
    >
      <div className="reveal">
        <p className="mb-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.6875rem] text-fg-3">
          <span className="inline-flex items-center gap-2">
            <Marker filled /> Used at work
          </span>
          <span className="inline-flex items-center gap-2">
            <Marker filled={false} /> Other experience
          </span>
        </p>

        <div className="cap-grid">
          {skillGroups.map((group) => (
            <div key={group.group} className="grid content-start gap-3">
              <h3 className="text-label text-fg-3">{group.group}</h3>
              <ul className="grid gap-2 text-[0.9375rem]">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex items-center gap-2.5">
                    <Marker filled={!!skill.work} />
                    <span>
                      {skill.name}
                      {skill.work ? (
                        <span className="sr-only"> (used at work: {skill.work})</span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <PendingMarker note={skillsPendingNote} block className="mt-4" />
      </div>
    </Section>
  );
}
