import Link from "next/link";
import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { navItems } from "@/lib/nav";
import { ResumeIcon, socialIcons } from "@/components/ui/icons";
import { Wordmark } from "@/components/ui/wordmark";

const linkClass = "inline-flex min-h-11 items-center text-fg-2 transition-colors hover:text-fg";

export function SiteFooter() {
  const resume = known(profile.resume);
  return (
    <footer className="border-t border-line">
      <div className="container-page grid-page gap-y-8 py-10 text-[0.8125rem] text-fg-3 md:py-8">
        <div className="col-span-full grid content-start gap-1 md:col-span-4">
          <Wordmark />
          <p>{profile.role}</p>
        </div>

        <nav aria-label="Footer" className="col-span-2 md:col-span-2 lg:col-span-5">
          <ul className="grid gap-x-6 lg:flex lg:flex-wrap">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            {resume ? (
              <li>
                <a
                  href={resume.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} gap-1.5`}
                >
                  <ResumeIcon className="size-4" />
                  Résumé <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <ul
          aria-label="Profiles"
          className="col-span-2 flex flex-wrap content-start gap-2 md:col-span-2 lg:col-span-3 lg:justify-end"
        >
          {profile.social.map((link) => {
            const Icon = socialIcons[link.label];
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-hover-sound
                  className="grid size-11 place-items-center rounded-full border border-line-2 bg-white/[0.03] text-fg-2 transition-[color,border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-violet-hi/60 hover:bg-violet/15 hover:text-fg"
                >
                  <Icon className="size-[18px]" />
                  <span className="sr-only">{link.label} (opens in a new tab)</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="col-span-full flex justify-end border-t border-line pt-6">
          <a href="#top" className={linkClass}>
            Back to top <span aria-hidden="true">&nbsp;↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
