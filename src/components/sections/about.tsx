import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { FactView } from "@/components/ui/pending";
import { Section } from "@/components/ui/section";

/** The previous site's About Me and My Journey, plus education and current role. */
export function About() {
  const current = known(profile.current);
  return (
    <Section
      id="about"
      label="About"
      title={
        <>
          About <span className="serif-accent">me</span>
        </>
      }
    >
      <div className="reveal grid gap-5 lg:grid-cols-12">
        <article className="glass grid content-start gap-4 p-7 md:p-9 lg:col-span-7">
          <h3 className="text-h4">
            <span className="text-violet-hi">About</span> me
          </h3>
          <p className="text-[1.0625rem] leading-relaxed text-fg-2">{profile.about.aboutMe}</p>
        </article>

        <article className="glass grid content-start gap-4 p-7 md:p-9 lg:col-span-5">
          <h3 className="text-h4">
            <span className="text-violet-hi">My</span> journey
          </h3>
          <p className="text-[1.0625rem] leading-relaxed text-fg-2">{profile.about.journey}</p>
        </article>

        {profile.education.map((item) => (
          <div key={item.title} className="glass grid content-start gap-2 p-7 lg:col-span-7">
            <p className="text-label text-fg-3">Education</p>
            <h3 className="text-lg font-medium">
              {item.title}
              {item.field ? (
                <FactView fact={item.field} markerClassName="mt-1">
                  {(field) => <span>, {field}</span>}
                </FactView>
              ) : null}
            </h3>
            <p className="text-sm text-fg-2">
              {item.institution}
              <span className="text-fg-3">
                {" "}
                · <span className="text-data">{item.period}</span>
                {item.detail ? <> · {item.detail}</> : null}
              </span>
            </p>
          </div>
        ))}

        {current ? (
          <div className="glass grid content-start gap-2 p-7 lg:col-span-5">
            <p className="text-label text-fg-3">Currently</p>
            <p className="text-lg font-medium">
              {current.title} <span className="text-fg-3">at</span> {current.company}
            </p>
            <FactView fact={profile.location}>
              {(city) => <p className="text-sm text-fg-2">{city}</p>}
            </FactView>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
