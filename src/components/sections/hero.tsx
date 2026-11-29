import Image from "next/image";
import { known } from "@/content/fact";
import { portraitImage } from "@/content/images";
import { profile } from "@/content/profile";
import { sectionHref } from "@/lib/nav";
import { Arrow, ButtonLink } from "@/components/ui/button";
import { Frame } from "@/components/ui/frame";
import { FactView, PendingMarker } from "@/components/ui/pending";
import { StatusChip } from "@/components/ui/status-chip";

export function Hero() {
  const resume = known(profile.resume);
  const { headline } = profile;

  return (
    <section aria-labelledby="hero-title" className="pt-10 md:pt-16 lg:pt-20">
      <div className="container-page grid-page gap-y-8 md:gap-y-10">
        <p className="col-span-full flex flex-wrap gap-x-4 text-label lg:col-span-9">
          <span className="text-fg-2">{profile.name}</span>
          <span className="text-fg-3">— {profile.role}</span>
          <FactView fact={profile.location}>
            {(city) => <span className="text-fg-3">· {city}</span>}
          </FactView>
        </p>

        <h1
          id="hero-title"
          className="col-span-full text-display-xl motion-safe:animate-rise lg:col-span-9"
        >
          {headline.before}
          <span className="serif-accent text-[1.06em]">{headline.accent}</span>
          {headline.after}
        </h1>

        <figure className="col-span-3 col-start-2 w-full max-w-[340px] justify-self-end max-md:order-1 md:col-span-3 md:col-start-6 md:row-start-3 md:max-w-none lg:col-span-3 lg:col-start-10 lg:row-span-4 lg:row-start-1 lg:mt-1 lg:self-start">
          <Frame animate delayMs={350}>
            <div className="aspect-[4/5] overflow-hidden border border-line bg-black">
              <Image
                src={portraitImage}
                alt="Portrait of Aravind A"
                priority
                placeholder="blur"
                sizes="(min-width: 1280px) 290px, (min-width: 1024px) 22vw, (min-width: 768px) 32vw, 75vw"
                className="h-full w-full object-cover object-[50%_20%] grayscale"
              />
            </div>
          </Frame>
          <figcaption className="mt-3 flex justify-between font-mono text-[0.6875rem] text-fg-3">
            <span>FIG. 01</span>
            <span>{profile.name}</span>
          </figcaption>
        </figure>

        {/* Intro and actions flow together so the portrait never stretches the gap between them. */}
        <div className="col-span-full grid content-start gap-8 md:col-span-5 md:row-start-3 lg:col-span-9 lg:row-start-auto">
          <p
            className="max-w-[52ch] text-body-l text-fg-2 motion-safe:animate-rise"
            style={{ animationDelay: "120ms" }}
          >
            {profile.intro}
          </p>

          <div
            className="flex flex-wrap items-center gap-3 motion-safe:animate-rise"
            style={{ animationDelay: "180ms" }}
          >
            <ButtonLink href={sectionHref("work")}>
              View selected work <Arrow>↓</Arrow>
            </ButtonLink>
            {resume ? (
              <ButtonLink href={resume.href} variant="secondary" external>
                Download résumé <span className="font-mono text-xs text-fg-3">PDF</span>
              </ButtonLink>
            ) : (
              <PendingMarker note="Résumé button appears once a public PDF (no phone number) is added." />
            )}
            <FactView fact={profile.availability}>
              {(text) => <StatusChip className="sm:ml-3">{text}</StatusChip>}
            </FactView>
          </div>
        </div>

        <dl className="col-span-full mt-6 grid grid-cols-2 border-t border-line max-md:order-2 md:mt-10 md:grid-cols-4">
          {profile.stack.map((layer, i) => (
            <div
              key={layer.layer}
              className={[
                "grid content-start gap-1.5 py-5 pr-4",
                i % 2 === 1 ? "border-l border-line pl-4" : "",
                i >= 2 ? "border-t border-line md:border-t-0" : "",
                i === 2 ? "md:border-l md:pl-4" : "",
              ].join(" ")}
            >
              <dt className="text-label text-fg-3">{layer.layer}</dt>
              <dd className="text-[0.9375rem] font-medium">{layer.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
