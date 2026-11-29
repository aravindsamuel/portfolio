import { pending, type Fact } from "./fact";

/**
 * Sources: the current site's projectData (titles, descriptions, demo links),
 * the résumé, and what is visible in the existing Figma screenshot.
 * Image files are referenced by key; see src/content/images.ts.
 */

export type ProjectLink = { label: string; href: string };

export type Preview =
  | { type: "image"; image: ImageKey; alt: string; note?: Fact<string> }
  | { type: "diagram" }
  | { type: "figma-panel"; facts: string[] };

export type ImageKey =
  | "admin-dashboard"
  | "ecommerce"
  | "indo-italian-restaurant"
  | "investment-calculator"
  | "speech-recognition"
  | "project-manager"
  | "income-expense-tracker"
  | "tic-tac-toe";

export type FeaturedProject = {
  slug: string;
  kind: string;
  title: string;
  context?: string;
  overview: string;
  /** What you personally did, as distinct from the team. */
  role: Fact<string>;
  /** Contributions the résumé states in the first person. */
  contributions?: string[];
  year: Fact<string>;
  stack: string[];
  challenges: Fact<string[]>;
  outcome: Fact<string>;
  links: ProjectLink[];
  pendingLinks?: Fact<ProjectLink>[];
  linksNote?: string;
  preview: Preview;
};

export type PlaygroundProject = {
  title: string;
  summary: string;
  stack: string[];
  year: Fact<string>;
  demo: ProjectLink;
};

export const featured: FeaturedProject[] = [
  {
    slug: "data-automation-pipeline",
    kind: "Backend system",
    title: "Data automation pipeline",
    context: "ValleyPoint Technologies · team project",
    overview:
      "An automation tool that takes a spreadsheet of product SKUs, collects product data with Python and Selenium, and stores the parsed records in PostgreSQL, hosted on AWS.",
    role: pending(
      "Your individual contribution vs the team’s: which parts did you build (scraper, parser, database layer, scheduling, deployment)?",
    ),
    contributions: ["Implemented error handling, logging and job scheduling for the automation."],
    year: pending("Year or period of the project."),
    stack: ["Python", "Selenium", "PostgreSQL", "AWS"],
    challenges: pending(
      "2–3 engineering challenges you can discuss publicly, e.g. dynamic pages, retries, data quality.",
    ),
    outcome: pending("Optional: an outcome you are allowed to share. Omitted otherwise."),
    links: [],
    linksNote: "Employer project. No public demo or source.",
    preview: { type: "diagram" },
  },
  {
    slug: "admin-dashboard",
    kind: "Front-end product",
    title: "Admin Dashboard",
    overview:
      "An interactive admin dashboard for managing products, users and orders, with summary cards and revenue charts.",
    role: pending("Your role, e.g. solo design and development."),
    year: pending("Year built."),
    stack: ["React", "JavaScript", "Bootstrap", "CSS"],
    challenges: pending(
      "2–3 real engineering challenges, e.g. chart data handling, responsive tables.",
    ),
    outcome: pending("Optional verified outcome. Omitted otherwise."),
    links: [{ label: "Live demo", href: "https://aravindsamuel.github.io/admin/" }],
    pendingLinks: [pending("Public GitHub repository URL, if any.")],
    preview: {
      type: "image",
      image: "admin-dashboard",
      alt: "Admin Dashboard with user, order, earnings and balance cards, a total revenue gauge and a 12-month revenue chart.",
      note: pending(
        "Re-capture the screenshot: the current one shows a broken avatar image (cropped out for now).",
      ),
    },
  },
  {
    slug: "coffee-machine",
    kind: "UI/UX design",
    title: "Coffee Machine app",
    overview: "A mobile app UI/UX design for a smart coffee machine, prototyped in Figma.",
    role: pending("Your role, e.g. solo designer."),
    year: pending("Year designed."),
    stack: ["Figma"],
    challenges: pending(
      "Design challenges or decisions worth describing. Was this a course brief, personal concept or client work?",
    ),
    outcome: pending("Optional verified outcome. Omitted otherwise."),
    links: [
      {
        label: "Figma prototype",
        href: "https://www.figma.com/proto/DidS2NHRmeunT4qHKKdyGs/Sharon-coffee-machine?node-id=304-85&p=f&viewport=21%2C542%2C0.66&t=6uYW1SDocnbKhPcj-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=243%3A15&show-proto-sidebar=1",
      },
    ],
    preview: {
      type: "figma-panel",
      facts: [
        "Mobile and desktop designs",
        "Low-fidelity to high-fidelity",
        "Three prototype flows, including checkout",
      ],
    },
  },
];

/** Shown in development until exported frames arrive. */
export const coffeeFramesNote = pending(
  "Export key Figma frames (PNG at 2×) to replace the text panel. Can the name “Sharon” from the file title be shown?",
);

const yearPending = () => pending("Year built.");

export const playground: PlaygroundProject[] = [
  {
    title: "Ecommerce",
    summary: "Product listings, cart and checkout",
    stack: ["React", "Bootstrap"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/Ecommerce/#/" },
  },
  {
    title: "Project Manager",
    summary: "Organises projects, tasks and deadlines",
    stack: ["React", "Tailwind CSS"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/ProjectManager/" },
  },
  {
    title: "Speech Recognition",
    summary: "Converts speech to text in the browser",
    stack: ["React"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/SpeechRecognition/" },
  },
  {
    title: "Indo-Italian Restaurant",
    summary: "Restaurant website with interactive menus",
    stack: ["HTML", "CSS", "JavaScript"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/indoitalianrestaurant/" },
  },
  {
    title: "Investment Calculator",
    summary: "Calculates investment growth over time",
    stack: ["React"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/InvestmentCalculator/" },
  },
  {
    title: "Income Expense Tracker",
    summary: "Tracks daily income and expenses",
    stack: ["HTML", "CSS", "JavaScript"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/IncomeExpenseTracker/" },
  },
  {
    title: "Tic Tac Toe",
    summary: "Two-player game",
    stack: ["React", "Tailwind CSS"],
    year: yearPending(),
    demo: { label: "Demo", href: "https://aravindsamuel.github.io/tic-tac-toe/" },
  },
];

export const playgroundReposNote = pending(
  "Public GitHub repository links for Playground projects, if any.",
);
