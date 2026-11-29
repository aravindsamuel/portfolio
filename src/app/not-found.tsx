import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="container-page grid min-h-[70vh] content-center gap-6 py-24">
      <p className="text-label text-fg-3">Error 404</p>
      <h1 className="text-display-l max-w-[20ch]">
        This page doesn&apos;t <span className="serif-accent">exist.</span>
      </h1>
      <p className="max-w-[52ch] text-fg-2">
        The link may be old or mistyped. Everything on this site lives on the home page.
      </p>
      <p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center border-b border-line-2 pb-0.5 text-fg transition-colors hover:border-violet-hi"
        >
          Back to the home page →
        </Link>
      </p>
    </main>
  );
}
