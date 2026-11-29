import { pending, verified, type Fact } from "./fact";

/**
 * Sources: current site (master), résumé PDF (Jul 2025), and decisions approved
 * in the redesign brief. Nothing here is inferred.
 */

export type SocialLink = { label: string; href: string };

export type EducationItem = {
  kind: "Degree" | "Training";
  title: string;
  field?: Fact<string>;
  institution: string;
  period: string;
  detail?: string;
};

export const profile = {
  name: "Aravind A",
  shortName: "Aravind",
  role: "Full-stack engineer",

  /** Approved in the design brief. */
  headline: {
    before: "Building ",
    accent: "reliable",
    after: " digital experiences, from polished interfaces to scalable backend systems.",
  },

  /** From the résumé profile summary and work experience. */
  intro:
    "I'm Aravind, a full-stack engineer working in production with React, TypeScript, NestJS microservices, PostgreSQL and AWS. I build the interface and the system behind it.",

  /** Positioning stack, grouped by layer (approved). */
  stack: [
    { layer: "Interface", items: "React · TypeScript" },
    { layer: "Services", items: "NestJS · Node.js" },
    { layer: "Data", items: "PostgreSQL · TypeORM" },
    { layer: "Infrastructure", items: "AWS EC2 · RDS · S3" },
  ],

  availability: pending(
    "Availability wording, e.g. “Open to full-time roles”, or keep hidden.",
  ) as Fact<string>,
  location: pending("City to show publicly, or keep hidden.") as Fact<string>,

  email: pending(
    "Confirm the public professional email. The résumé lists aravindsamuel33@gmail.com.",
  ) as Fact<string>,

  /** Existing links from the current site. WhatsApp removed by decision. */
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aravindsamuel/" },
    { label: "GitHub", href: "https://github.com/aravindsamuel" },
    { label: "LeetCode", href: "https://leetcode.com/u/aravindsamuel33/" },
  ] satisfies SocialLink[],

  /** The original résumé contains a phone number, so it is not served until a public version exists. */
  resume: pending(
    "Public résumé PDF without the phone number. Place it at public/resume.pdf, then mark verified.",
  ) as Fact<{ href: string }>,

  about: {
    lead: pending(
      "One sentence in your own words about how you like to work. The blueprint draft was a suggestion, not a fact.",
    ) as Fact<string>,
    story: [
      "I studied for a Bachelor of Engineering from 2018 to 2022, then retrained as a web developer through a full-stack programme in 2023.",
      "I started on React at Tekplay Systems, building ERP screens and leading a small e-commerce build. At ValleyPoint Technologies I moved across the full stack: NestJS services, PostgreSQL, automation in Python, and deploying to AWS myself.",
    ],
    personal: pending(
      "Your words: what you care about in your work, what you’re learning now, or one detail outside work.",
    ) as Fact<string>,
  },

  education: [
    {
      kind: "Degree",
      title: "Bachelor of Engineering",
      field: pending("Field of study for the B.E. (not stated on the résumé).") as Fact<string>,
      institution: "Anand Institute of Higher Technology",
      period: "2018 – 2022",
      detail: "CGPA 8.34",
    },
    {
      kind: "Training",
      title: "Full Stack Web Development",
      institution: "Besant Technologies",
      period: "Feb – Oct 2023",
      detail: "HTML, CSS, JavaScript, Bootstrap, jQuery, React, Java, MySQL",
    },
  ] satisfies EducationItem[],

  current: verified({ title: "Full Stack Developer", company: "ValleyPoint Technologies" }),
} as const;
