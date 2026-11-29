/**
 * Source: résumé (Jul 2025) and the current site's workData.
 * Bullets are the résumé's own points, tightened. No metrics have been added.
 * Client names, products and internal systems are described generically.
 */

export type YearMonth = { year: number; month: number }; // month 1–12

export type Role = {
  company: string;
  title: string;
  start: YearMonth;
  end: YearMonth | "present";
  bullets: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "ValleyPoint Technologies",
    title: "Full Stack Developer",
    start: { year: 2024, month: 8 },
    end: "present",
    bullets: [
      "Build and maintain web applications with React, TypeScript and NestJS microservices.",
      "Write APIs with NestJS, TypeORM and PostgreSQL.",
      "Built internal dashboards and automated backend features for faster customer support.",
      "Worked with other teams on a data automation tool (Python, Selenium) that turns spreadsheets of product SKUs into PostgreSQL records on AWS. Implemented its error handling, logging and job scheduling.",
      "Handle deployment end to end: GitHub to an AWS EC2 Ubuntu instance over SSH, with hands-on work in RDS and S3.",
    ],
    stack: ["React", "TypeScript", "NestJS", "TypeORM", "PostgreSQL", "Python", "Selenium", "AWS"],
  },
  {
    company: "Tekplay Systems Limited",
    title: "React Developer",
    start: { year: 2023, month: 12 },
    end: { year: 2024, month: 4 },
    bullets: [
      "Built master screens for the HRMS modules of an ERP product.",
      "Led development of an e-commerce web app for a flower shop, using a React template with a Node.js back end.",
      "Integrated the back end with Sequelize ORM; the app was deployed on company servers.",
      "Implemented full CRUD flows from the UI to the database.",
    ],
    stack: ["React", "Node.js", "Sequelize"],
  },
];
