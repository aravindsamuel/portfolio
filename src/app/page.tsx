import { About } from "@/components/sections/about";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";

/** Order follows the questions a hiring manager asks: who, proof, track record, skills, story, contact. */
export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <div className="mt-20 md:mt-28 lg:mt-32">
        <Work />
        <Experience />
        <Capabilities />
        <About />
        <Contact />
      </div>
    </main>
  );
}
