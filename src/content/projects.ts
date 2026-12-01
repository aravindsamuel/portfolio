/**
 * Sources: the YouTube channel and résumé `Aravind_A_Resume.pdf` (Accounting,
 * QR-Verified Certificates, Wedding Invitation Studio), an earlier résumé (the next
 * four projects) and the previous site's projectData (the rest). Image files are
 * referenced by key; see images.ts.
 */

export type ImageKey =
  | "accounting"
  | "qr-certificates"
  | "wedding-rsvp"
  | "admin-dashboard"
  | "ecommerce"
  | "indo-italian-restaurant"
  | "investment-calculator"
  | "speech-recognition"
  | "project-manager"
  | "income-expense-tracker"
  | "tic-tac-toe"
  | "coffee-machine";

export type ProjectCategory = "Web app" | "Website" | "UI/UX design";

export type LinkKind = "demo" | "prototype" | "video" | "link";

export type ProjectLink = {
  kind: LinkKind;
  href: string;
  /** Optional custom button text; defaults to the kind's label. */
  label?: string;
};

export const linkLabels: Record<LinkKind, string> = {
  demo: "Live demo",
  prototype: "Prototype",
  video: "Watch video",
  link: "View project",
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  image: ImageKey;
  alt: string;
  /**
   * One or more links. The first is the main button. Add a YouTube walkthrough as
   * `{ kind: "video", href: "https://youtu.be/…" }`.
   */
  links: ProjectLink[];
};

export const projects: Project[] = [
  // The next three come from the YouTube channel (@aravindsamuel2000); thumbnails are the videos' own.
  {
    slug: "accounting",
    title: "Accounting",
    category: "Web app",
    summary:
      "Full-stack business app for the books, stock, sales, purchasing, Indian GST and CRM. Works offline, and ships as web, desktop and mobile editions.",
    stack: ["React", "TypeScript", "Express", "PouchDB", "CouchDB", "Electron", "Capacitor"],
    image: "accounting",
    alt: "Accounting title card beside a GST invoice preview showing IGST at 18%.",
    links: [
      {
        kind: "video",
        label: "Watch the series",
        href: "https://www.youtube.com/playlist?list=PLLRW6ZkO2g98",
      },
      { kind: "video", label: "Overview", href: "https://youtu.be/n0Z3iv6rfl0" },
    ],
  },
  {
    slug: "qr-certificates",
    title: "QR-Verified Certificates",
    category: "Web app",
    summary:
      "Certificate management platform: design templates, issue PDFs with a unique QR code, and verify any certificate from a phone. Supports correction, renewal, suspension and revocation.",
    stack: ["React", "TypeScript", "Express", "MongoDB", "Material UI", "pdf-lib"],
    image: "qr-certificates",
    alt: "A certificate with a QR code being scanned by a phone that shows Valid.",
    links: [{ kind: "video", href: "https://youtu.be/iIaP2_KxbEw" }],
  },
  {
    slug: "wedding-rsvp",
    title: "Wedding Invitation Studio",
    category: "Web app",
    summary:
      "Digital wedding invitations with eight designer templates, a personal link for every guest, mobile RSVP and a dashboard showing who's coming.",
    stack: ["React", "TypeScript", "Express", "MySQL"],
    image: "wedding-rsvp",
    alt: "Wedding Invitation Studio dashboard with guest totals and an RSVP breakdown chart.",
    links: [{ kind: "video", href: "https://youtu.be/--YCg6ad0ig" }],
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Website",
    category: "Web app",
    summary:
      "Responsive e-commerce storefront with product browsing, cart management and a mobile-first UI.",
    stack: ["React", "JavaScript", "Bootstrap", "CSS3"],
    image: "ecommerce",
    alt: "Ecommerce storefront with a search bar and a grid of laptop listings.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/Ecommerce/" }],
  },
  {
    slug: "admin-dashboard",
    title: "Admin Dashboard",
    category: "Web app",
    summary:
      "Responsive analytics and management dashboard that pulls data from external REST APIs.",
    stack: ["React", "REST API", "JavaScript", "CSS3"],
    image: "admin-dashboard",
    alt: "Admin dashboard with summary cards, a revenue gauge and a monthly revenue chart.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/admin/" }],
  },
  {
    slug: "speech-recognition",
    title: "Speech-to-Text Recognition",
    category: "Web app",
    summary: "Browser-based voice recognition tool that turns live speech into formatted text.",
    stack: ["React", "Web Speech API", "JavaScript"],
    image: "speech-recognition",
    alt: "Speech-to-text app with a language selector and start, stop and copy buttons.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/SpeechRecognition/" }],
  },
  {
    slug: "income-expense-tracker",
    title: "Income Expense Tracker",
    category: "Web app",
    summary: "Personal finance tracker with live balance calculations and a transaction history.",
    stack: ["JavaScript", "HTML5", "CSS3"],
    image: "income-expense-tracker",
    alt: "Income expense tracker with a balance, income and expense totals, and an add-transaction form.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/IncomeExpenseTracker/" }],
  },
  {
    slug: "project-manager",
    title: "Project Manager",
    category: "Web app",
    summary: "Task and project management app for organising workflows and deadlines.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    image: "project-manager",
    alt: "Project manager with a projects sidebar and an empty state for creating a project.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/ProjectManager/" }],
  },
  {
    slug: "investment-calculator",
    title: "Investment Calculator",
    category: "Web app",
    summary: "Calculates investment growth over time from the values you enter.",
    stack: ["React", "JavaScript", "CSS3"],
    image: "investment-calculator",
    alt: "Investment calculator with four inputs and a year-by-year results table.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/InvestmentCalculator/" }],
  },
  {
    slug: "indo-italian-restaurant",
    title: "Indo-Italian Restaurant",
    category: "Website",
    summary:
      "Restaurant website for Indo-Italian cuisine with interactive menus and a responsive layout.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    image: "indo-italian-restaurant",
    alt: "Indo-Italian restaurant website hero with a dish photo and an Order Now button.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/indoitalianrestaurant/" }],
  },
  {
    slug: "tic-tac-toe",
    title: "Tic Tac Toe",
    category: "Web app",
    summary: "Classic two-player Tic Tac Toe game.",
    stack: ["React", "Tailwind CSS"],
    image: "tic-tac-toe",
    alt: "Tic Tac Toe game with two player labels and a 3×3 board.",
    links: [{ kind: "demo", href: "https://aravindsamuel.github.io/tic-tac-toe/" }],
  },
  {
    slug: "coffee-machine",
    title: "Coffee Machine App",
    category: "UI/UX design",
    summary: "Mobile app UI/UX design for a smart coffee machine, prototyped in Figma.",
    stack: ["Figma"],
    image: "coffee-machine",
    alt: "Prototype flows for the coffee machine app in the Figma editor.",
    links: [
      {
        kind: "prototype",
        label: "Figma prototype",
        href: "https://www.figma.com/proto/DidS2NHRmeunT4qHKKdyGs/Sharon-coffee-machine?node-id=304-85&p=f&viewport=21%2C542%2C0.66&t=6uYW1SDocnbKhPcj-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=243%3A15&show-proto-sidebar=1",
      },
    ],
  },
];

const categoryPhrases: Record<ProjectCategory, [one: string, many: string]> = {
  "Web app": ["a web app", "web apps"],
  Website: ["a website", "websites"],
  "UI/UX design": ["a UI/UX design", "UI/UX designs"],
};

/** "web apps, a website and a UI/UX design", built from the project list. */
export function describeCategories(list: readonly Project[] = projects): string {
  const counts = new Map<ProjectCategory, number>();
  for (const p of list) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  const parts = [...counts].map(([c, n]) => categoryPhrases[c][n === 1 ? 0 : 1]);
  return parts.length > 1
    ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`
    : (parts[0] ?? "");
}
