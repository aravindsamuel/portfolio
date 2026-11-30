import Image from "next/image";
import Link from "next/link";
import { known } from "@/content/fact";
import { portraitImage } from "@/content/images";
import { profile } from "@/content/profile";
import { Arrow, buttonClasses } from "@/components/ui/button";
import { DownloadIcon, socialIcons } from "@/components/ui/icons";
import { FactView } from "@/components/ui/pending";
import { StatusChip } from "@/components/ui/status-chip";
import { TypedRoles } from "./typed-roles";

export function Hero() {
  const resume = known(profile.resume);

  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-8 md:pt-20">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
        <div className="grid content-start gap-7">
          <FactView fact={profile.availability}>
            {(text) => <StatusChip>{text}</StatusChip>}
          </FactView>

          <div className="grid gap-4">
            <h1 id="hero-title" className="text-display-xl motion-safe:animate-rise">
              Hi, I’m <span className="text-gradient">{profile.shortName}</span>
            </h1>
            <p
              className="min-h-[1.3em] text-[clamp(1.375rem,1rem+1.6vw,2.125rem)] leading-tight font-medium tracking-[-0.025em] text-fg-2 motion-safe:animate-rise"
              style={{ animationDelay: "80ms" }}
            >
              <TypedRoles roles={profile.roles} />
            </p>
          </div>

          <p
            className="max-w-[54ch] text-body-l text-fg-2 motion-safe:animate-rise"
            style={{ animationDelay: "140ms" }}
          >
            {profile.intro}
          </p>

          <div
            className="flex flex-wrap items-center gap-3 motion-safe:animate-rise"
            style={{ animationDelay: "200ms" }}
          >
            {resume ? (
              <a
                href={resume.href}
                download="Aravind-A-Resume.pdf"
                className={buttonClasses(
                  "primary",
                  "md",
                  "rounded-full px-6 shadow-[0_10px_30px_-10px_rgb(127_39_255/0.8)]",
                )}
              >
                <DownloadIcon className="size-4" /> Download CV
              </a>
            ) : null}
            <Link
              href="/projects"
              className={buttonClasses("secondary", "md", "rounded-full bg-white/[0.03] px-6")}
            >
              View projects <Arrow />
            </Link>
          </div>

          <ul
            aria-label="Profiles"
            className="flex items-center gap-3 motion-safe:animate-rise"
            style={{ animationDelay: "260ms" }}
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
        </div>

        {/* Portrait with orbit rings. */}
        <figure className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center sm:max-w-[420px]">
          <span aria-hidden="true" className="orbit inset-0" />
          <span
            aria-hidden="true"
            className="orbit orbit-reverse inset-[9%] border-solid border-white/[0.07]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[16%] rounded-full bg-violet/40 blur-3xl"
          />
          <div className="relative aspect-square w-[72%] overflow-hidden rounded-full border border-white/15 bg-black shadow-[0_30px_80px_-30px_rgb(127_39_255/0.7)]">
            <Image
              src={portraitImage}
              alt="Portrait of Aravind A"
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 300px, 70vw"
              className="h-full w-full object-cover object-[50%_20%] grayscale"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute top-[12%] right-[4%] size-3 rounded-full bg-violet-hi shadow-[0_0_20px_4px_rgb(176_140_255/0.6)]"
          />
        </figure>
      </div>

      <div className="container-page mt-16 md:mt-20">
        <dl className="glass grid divide-y divide-white/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {profile.highlights.map((item) => (
            <div key={item.label} className="px-6 py-5 md:px-8 md:py-6">
              <dt className="text-label text-fg-3">{item.label}</dt>
              <dd className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-fg md:text-[1.75rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
