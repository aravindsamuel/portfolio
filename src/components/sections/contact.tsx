import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { Arrow } from "@/components/ui/button";
import { PendingMarker } from "@/components/ui/pending";
import { Section } from "@/components/ui/section";
import { CopyEmail } from "@/components/sections/copy-email";

const hosts: Record<string, string> = {
  LinkedIn: "linkedin.com/in/aravindsamuel",
  GitHub: "github.com/aravindsamuel",
  LeetCode: "leetcode.com/u/aravindsamuel33",
};

export function Contact() {
  const email = known(profile.email);
  return (
    <Section
      id="contact"
      label="Contact"
      title={
        <>
          Let’s build something <span className="serif-accent">reliable.</span>
        </>
      }
    >
      <div className="reveal grid-page gap-y-10">
        <div className="col-span-full grid max-w-[48ch] content-start gap-6 md:col-span-4 lg:col-span-4 lg:col-start-4">
          <p className="text-fg-2">
            Have a role, a project or a question about something I’ve built? Get in touch.
          </p>
          {email ? (
            <CopyEmail email={email} />
          ) : (
            <PendingMarker
              block
              note={profile.email.status === "pending" ? profile.email.note : ""}
            />
          )}
          <PendingMarker
            block
            note="Contact form (Stage 6): server-side route on Vercel with validation, honeypot, rate limit and email provider."
          />
        </div>

        <ul
          aria-label="Profiles"
          className="col-span-full md:col-span-4 lg:col-span-4 lg:col-start-9"
        >
          {profile.social.map((link) => (
            <li key={link.href} className="border-b border-line first:border-t">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center justify-between gap-4 py-3 transition-colors"
              >
                <span className="grid">
                  <span className="text-[1.0625rem] font-medium text-fg">{link.label}</span>
                  <span className="text-data text-xs text-fg-3">{hosts[link.label]}</span>
                </span>
                <Arrow className="text-fg-2 group-hover:text-violet-hi">↗</Arrow>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
