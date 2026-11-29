import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { FactView } from "@/components/ui/pending";
import { Section } from "@/components/ui/section";

export function About() {
  const current = known(profile.current);
  return (
    <Section id="about" label="About" title="From an engineering degree to production systems">
      <div className="reveal grid-page gap-y-12">
        <div className="col-span-full grid max-w-[60ch] content-start gap-5 text-[1.0625rem] text-fg-2 md:col-span-5 lg:col-span-5 lg:col-start-4">
          <FactView fact={profile.about.lead} block>
            {(lead) => (
              <p className="text-[1.625rem] leading-tight font-semibold tracking-[-0.025em] text-fg md:text-[1.75rem]">
                {lead}
              </p>
            )}
          </FactView>
          {profile.about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <FactView fact={profile.about.personal} block>
            {(text) => <p>{text}</p>}
          </FactView>
        </div>

        <aside
          aria-label="Education and current role"
          className="col-span-full grid content-start gap-6 md:col-span-3 lg:col-span-3 lg:col-start-10"
        >
          {profile.education.map((item) => (
            <div key={item.title} className="grid gap-1.5 border-t border-line pt-4">
              <p className="text-label text-fg-3">
                {item.kind === "Degree" ? "Education" : "Training"}
              </p>
              <h3 className="font-medium">
                {item.title}
                {item.field ? (
                  <FactView fact={item.field} markerClassName="mt-1">
                    {(field) => <span>, {field}</span>}
                  </FactView>
                ) : null}
              </h3>
              <p className="text-sm text-fg-2">
                {item.institution}
                <br />
                <span className="text-data text-fg-3">{item.period}</span>
                {item.detail ? <span className="text-fg-3"> · {item.detail}</span> : null}
              </p>
            </div>
          ))}
          {current ? (
            <div className="grid gap-1.5 border-t border-line pt-4">
              <p className="text-label text-fg-3">Currently</p>
              <p className="font-medium">
                {current.title}, {current.company}
              </p>
              <FactView fact={profile.location}>
                {(city) => <p className="text-sm text-fg-2">{city}</p>}
              </FactView>
            </div>
          ) : null}
        </aside>
      </div>
    </Section>
  );
}
