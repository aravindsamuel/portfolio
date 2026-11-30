import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { Arrow } from "@/components/ui/button";
import { MailIcon, socialIcons } from "@/components/ui/icons";
import { PendingMarker } from "@/components/ui/pending";
import { Section } from "@/components/ui/section";
import { CopyEmail } from "@/components/sections/copy-email";

export function Contact() {
  const email = known(profile.email);
  return (
    <Section
      id="contact"
      label="Contact"
      title={
        <>
          Let’s build something <span className="serif-accent">together.</span>
        </>
      }
      intro={<p>Have a role, a project or a question about something I’ve built? Get in touch.</p>}
    >
      <div className="reveal grid gap-5 lg:grid-cols-12">
        <div className="glass relative grid content-start gap-6 overflow-hidden p-7 md:p-9 lg:col-span-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-10 size-64 rounded-full bg-violet/25 blur-3xl"
          />
          <span className="relative grid size-12 place-items-center rounded-2xl bg-violet text-white shadow-[0_10px_30px_-8px_rgb(127_39_255/0.9)]">
            <MailIcon className="size-5" />
          </span>
          <div className="relative grid gap-2">
            <h3 className="text-h4">Email me</h3>
            <p className="text-fg-2">The quickest way to reach me.</p>
          </div>
          {email ? (
            <div className="relative flex flex-wrap items-center gap-3">
              <CopyEmail email={email} />
              <a
                href={`mailto:${email}`}
                className="group inline-flex min-h-11 items-center gap-1 text-sm text-fg underline decoration-line-2 decoration-1 underline-offset-[6px] hover:decoration-violet-hi"
              >
                Open mail app <Arrow />
              </a>
            </div>
          ) : null}
          <PendingMarker
            block
            className="relative"
            note="Contact form (Stage 6): server-side route on Vercel with validation, honeypot, rate limit and email provider."
          />
        </div>

        <ul aria-label="Profiles" className="grid content-start gap-3 lg:col-span-5">
          {profile.social.map((link) => {
            const Icon = socialIcons[link.label];
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover-sound
                  className="glass glass-hover group flex items-center gap-4 p-5"
                >
                  <span className="grid size-11 flex-none place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-fg transition-colors group-hover:bg-violet group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <span className="grid min-w-0 flex-1">
                    <span className="font-medium text-fg">{link.label}</span>
                    <span className="truncate text-data text-xs text-fg-3">{link.host}</span>
                  </span>
                  <Arrow className="text-fg-2 group-hover:text-violet-hi">↗</Arrow>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
