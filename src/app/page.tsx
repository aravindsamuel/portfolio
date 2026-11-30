import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { ProjectsCta } from "@/components/sections/projects-cta";
import { Skills } from "@/components/sections/skills";

/** Projects live on their own page (/projects); the home page links to it. */
export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <ProjectsCta />
      <Contact />
    </main>
  );
}
