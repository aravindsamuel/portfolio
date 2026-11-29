import { Section } from "@/components/ui/section";

/** Stage 3 shell: section anchors for navigation testing. Content arrives in Stage 4. */
export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <div className="container-page py-24">
        <p className="text-label text-fg-3">Aravind A — Full-stack engineer</p>
        <h1 className="mt-6 max-w-[18ch] text-display-xl">
          Building <span className="serif-accent">reliable</span> digital experiences.
        </h1>
      </div>
      {["work", "experience", "about", "contact"].map((id) => (
        <Section key={id} id={id} label={id} title={`Section: ${id}`}>
          <div className="h-[60vh]" />
        </Section>
      ))}
    </main>
  );
}
