import Image from "next/image";
import { practices, skillGroups, type Skill } from "@/content/skills";
import { Section } from "@/components/ui/section";

function monogram(name: string) {
  return name
    .replace(/[^A-Za-z0-9]/g, "")
    .slice(0, 2)
    .toUpperCase();
}

function SkillTile({ skill }: { skill: Skill }) {
  return (
    <li
      data-hover-sound
      className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2.5 pr-4 transition-[transform,border-color,background-color] duration-300 ease-(--ease-out) hover:-translate-y-1 hover:border-violet-hi/40 hover:bg-violet/10"
    >
      <span className="logo-tile size-11 flex-none p-2 transition-transform duration-300 ease-(--ease-out) group-hover:scale-110 group-hover:-rotate-3">
        {skill.icon ? (
          <Image
            src={`/skills/${skill.icon}`}
            alt=""
            width={28}
            height={28}
            unoptimized
            className="size-7 object-contain"
          />
        ) : (
          <span aria-hidden="true" className="font-mono text-sm font-semibold text-violet">
            {monogram(skill.name)}
          </span>
        )}
      </span>
      <span className="text-[0.9375rem] font-medium text-fg">{skill.name}</span>
    </li>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      label="Skills"
      title={
        <>
          My <span className="serif-accent">toolkit</span>
        </>
      }
      intro={<p>The languages, frameworks and tools I work with, grouped as on my resume.</p>}
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-6">
        {skillGroups.map((group, i) => (
          <div
            key={group.group}
            className={`reveal glass grid content-start gap-5 p-6 md:p-7 ${
              i < 2 ? "xl:col-span-3" : "xl:col-span-2"
            }`}
          >
            <h3 className="text-label text-fg-3">{group.group}</h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2.5">
              {group.skills.map((skill) => (
                <SkillTile key={skill.name} skill={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="reveal mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-2 text-label text-fg-3">Also</span>
        {practices.map((p) => (
          <span
            key={p}
            className="rounded-full border border-line-2 bg-white/[0.02] px-3.5 py-1.5 text-sm text-fg-2"
          >
            {p}
          </span>
        ))}
      </div>
    </Section>
  );
}
