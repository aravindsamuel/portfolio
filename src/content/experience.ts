/**
 * Source: résumé `aravind_updated_v1.pdf` (Nov 2026). Bullets are the résumé's
 * own points, lightly tightened. No metrics have been added.
 */

/** `month` is 1–12. It is omitted when the résumé gives only the year. */
export type YearMonth = { year: number; month?: number };

export type CompanyLogo = "knothost" | "valleypoint" | "tekplay";

export type Role = {
  company: string;
  logo: CompanyLogo;
  title: string;
  /** Product or focus shown under the title. */
  focus?: string;
  start: YearMonth;
  end: YearMonth | "present";
  bullets: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "KnotHost",
    logo: "knothost",
    title: "Full Stack Software Engineer",
    focus: "Primary developer, KnotHost Accounting Software",
    start: { year: 2025 },
    end: "present",
    bullets: [
      "Architected and built KnotHost Accounting, a multi-tenant, offline-first accounting and business management platform, owning the backend architecture and most of the frontend engineering.",
      "Engineered the core accounting and ERP modules: double-entry general ledger, journal entries, receivables and payables, financial statements, VAT reporting, invoicing, inventory, CRM, HRMS, sales, purchase, warehouse and project management.",
      "Designed REST APIs with Node.js, Express and TypeScript using a layered service–repository pattern, with authentication and role-based access control.",
      "Implemented offline-first data workflows with bidirectional sync and conflict resolution across multi-tenant databases using PouchDB and CouchDB.",
      "Built complex forms, financial dashboards and reusable UI components with React, TypeScript and Redux Toolkit, packaged for desktop with Electron and for mobile with Capacitor.",
      "Delivered bank-statement parsing, OCR integration, PDF and document generation, file storage on Cloudflare, background job processing and automated testing.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "PouchDB",
      "CouchDB",
      "Electron",
      "Capacitor",
    ],
  },
  {
    company: "ValleyPoint Technologies",
    logo: "valleypoint",
    title: "Full Stack Developer",
    start: { year: 2024, month: 8 },
    end: { year: 2025 },
    bullets: [
      "Developed and maintained responsive UIs, dashboards and internal tools with React and TypeScript.",
      "Built backend REST APIs with NestJS microservices, TypeORM and PostgreSQL.",
      "Worked with other teams on a Python and Selenium data-scraping pipeline that turns Excel SKU inputs into PostgreSQL records, with error handling, logging and scheduled jobs.",
      "Managed deployments through GitHub and SSH to AWS EC2 (Ubuntu), working hands-on with RDS and S3.",
    ],
    stack: ["React", "TypeScript", "NestJS", "TypeORM", "PostgreSQL", "Python", "Selenium", "AWS"],
  },
  {
    company: "Tekplay Systems Limited",
    logo: "tekplay",
    title: "React Developer",
    start: { year: 2023, month: 12 },
    end: { year: 2024, month: 4 },
    bullets: [
      "Built master screens and UI workflows for the HRMS modules of the Tekplay ERP application.",
      "Led end-to-end development of a full-stack e-commerce web app with React, Node.js and Sequelize ORM, through to deployment on an internal server.",
    ],
    stack: ["React", "Node.js", "Sequelize"],
  },
];

/** The résumé's own figure. Shown instead of a computed total because two dates are year-only. */
export const totalExperience = "3 years";
