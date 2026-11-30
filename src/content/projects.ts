/**
 * Sources: résumé `aravind_updated_v1.pdf` (first four projects) and the previous
 * site's projectData (the rest). Image files are referenced by key; see images.ts.
 */

export type ImageKey =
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

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  image: ImageKey;
  alt: string;
  link: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "ecommerce",
    title: "Ecommerce Website",
    category: "Web app",
    summary:
      "Responsive e-commerce storefront with product browsing, cart management and a mobile-first UI.",
    stack: ["React", "JavaScript", "Bootstrap", "CSS3"],
    image: "ecommerce",
    alt: "Ecommerce storefront with a search bar and a grid of laptop listings.",
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/Ecommerce/" },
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
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/admin/" },
  },
  {
    slug: "speech-recognition",
    title: "Speech-to-Text Recognition",
    category: "Web app",
    summary: "Browser-based voice recognition tool that turns live speech into formatted text.",
    stack: ["React", "Web Speech API", "JavaScript"],
    image: "speech-recognition",
    alt: "Speech-to-text app with a language selector and start, stop and copy buttons.",
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/SpeechRecognition/" },
  },
  {
    slug: "income-expense-tracker",
    title: "Income Expense Tracker",
    category: "Web app",
    summary: "Personal finance tracker with live balance calculations and a transaction history.",
    stack: ["JavaScript", "HTML5", "CSS3"],
    image: "income-expense-tracker",
    alt: "Income expense tracker with a balance, income and expense totals, and an add-transaction form.",
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/IncomeExpenseTracker/" },
  },
  {
    slug: "project-manager",
    title: "Project Manager",
    category: "Web app",
    summary: "Task and project management app for organising workflows and deadlines.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    image: "project-manager",
    alt: "Project manager with a projects sidebar and an empty state for creating a project.",
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/ProjectManager/" },
  },
  {
    slug: "investment-calculator",
    title: "Investment Calculator",
    category: "Web app",
    summary: "Calculates investment growth over time from the values you enter.",
    stack: ["React", "JavaScript", "CSS3"],
    image: "investment-calculator",
    alt: "Investment calculator with four inputs and a year-by-year results table.",
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/InvestmentCalculator/" },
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
    link: {
      label: "Live demo",
      href: "https://aravindsamuel.github.io/indoitalianrestaurant/",
    },
  },
  {
    slug: "tic-tac-toe",
    title: "Tic Tac Toe",
    category: "Web app",
    summary: "Classic two-player Tic Tac Toe game.",
    stack: ["React", "Tailwind CSS"],
    image: "tic-tac-toe",
    alt: "Tic Tac Toe game with two player labels and a 3×3 board.",
    link: { label: "Live demo", href: "https://aravindsamuel.github.io/tic-tac-toe/" },
  },
  {
    slug: "coffee-machine",
    title: "Coffee Machine App",
    category: "UI/UX design",
    summary: "Mobile app UI/UX design for a smart coffee machine, prototyped in Figma.",
    stack: ["Figma"],
    image: "coffee-machine",
    alt: "Prototype flows for the coffee machine app in the Figma editor.",
    link: {
      label: "Figma prototype",
      href: "https://www.figma.com/proto/DidS2NHRmeunT4qHKKdyGs/Sharon-coffee-machine?node-id=304-85&p=f&viewport=21%2C542%2C0.66&t=6uYW1SDocnbKhPcj-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=243%3A15&show-proto-sidebar=1",
    },
  },
];
