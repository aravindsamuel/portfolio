import Link from "next/link";
import { known } from "@/content/fact";
import { profile } from "@/content/profile";
import { navItems, sectionHref } from "@/lib/nav";
import { Wordmark } from "@/components/ui/wordmark";

const linkClass = "inline-flex min-h-11 items-center text-fg-2 transition-colors hover:text-fg";

/** Build month, so "Updated" stays truthful without manual edits. */
const updated = new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export function SiteFooter() {
  const resume = known(profile.resume);
  return (
    <footer className="border-t border-line">
      <div className="container-page grid-page gap-y-8 py-10 text-[0.8125rem] text-fg-3 md:py-8">
        <div className="col-span-full grid content-start gap-1 md:col-span-4">
          <Wordmark />
          <p>{profile.role} · React, NestJS, PostgreSQL, AWS</p>
        </div>

        <nav aria-label="Footer" className="col-span-2 md:col-span-2 lg:col-span-4">
          <ul className="grid gap-x-6 lg:flex lg:flex-wrap">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={sectionHref(item.id)} className={linkClass}>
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
                  className={linkClass}
                >
                  Résumé <span aria-hidden="true">&nbsp;↗</span>
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <ul
          aria-label="Profiles"
          className="col-span-2 grid gap-x-6 md:col-span-2 lg:col-span-4 lg:flex lg:flex-wrap lg:justify-end"
        >
          {profile.social.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {link.label} <span aria-hidden="true">&nbsp;↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="col-span-full flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-6">
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS · Updated {updated}</p>
          <a href="#top" className={linkClass}>
            Back to top <span aria-hidden="true">&nbsp;↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
