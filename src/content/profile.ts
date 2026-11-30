import { pending, verified, type Fact } from "./fact";

/**
 * Sources: résumé `aravind_updated_v1.pdf` (Nov 2026) and the previous site
 * (About Me and My Journey text, kept as written). Nothing here is inferred.
 */

export type SocialLink = { label: "GitHub" | "LinkedIn" | "LeetCode"; href: string; host: string };

export type EducationItem = {
  title: string;
  field?: Fact<string>;
  institution: string;
  period: string;
  detail?: string;
};

export const profile = {
  name: "Aravind A",
  shortName: "Aravind",
  role: "Full Stack Software Engineer",

  /** Rotating line under the hero greeting (the previous site's typed roles, updated). */
  roles: ["Full stack engineer", "Backend developer", "Frontend developer", "Web designer"],

  /** From the résumé profile summary. */
  intro:
    "Full stack software engineer with 3 years of professional experience building web applications, backend systems and offline-first business software for web, desktop and mobile.",

  /** Hero highlights. Every value is stated on the résumé. */
  highlights: [
    { value: "3 yrs", label: "Professional experience" },
    { value: "3", label: "Companies" },
    { value: "Web · Desktop · Mobile", label: "Platforms built for" },
  ],

  availability: pending(
    "Availability wording, e.g. “Open to full-time roles”, or keep hidden.",
  ) as Fact<string>,
  location: pending("City to show publicly, or keep hidden.") as Fact<string>,

  email: verified("aravindsamuel33@gmail.com") as Fact<string>,

  /** WhatsApp removed by decision. */
  social: [
    { label: "GitHub", href: "https://github.com/aravindsamuel", host: "github.com/aravindsamuel" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aravindsamuel/",
      host: "linkedin.com/in/aravindsamuel",
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/aravindsamuel33/",
      host: "leetcode.com/u/aravindsamuel33",
    },
  ] satisfies SocialLink[],

  /** public/resume.pdf is a copy of assets-source/resume/aravind_updated_v1.pdf. */
  resume: verified({ href: "/resume.pdf" }) as Fact<{ href: string }>,

  /** The previous site's About section, unchanged. */
  about: {
    aboutMe:
      "Hello! I'm Aravind, a passionate and dedicated full stack developer. Proficient in web development, user interface, crafting dynamic, responsive, and user-friendly web applications. With a robust background in both front-end and back-end technologies, I thrive on transforming complex problems into elegant, efficient solutions.",
    journey:
      "My journey into the world of web development began with a curiosity for how websites work and a desire to create interactive experiences. Over time, I've honed my skills in both front-end and back-end technologies, allowing me to develop comprehensive solutions that meet client needs.",
  },

  education: [
    {
      title: "Bachelor of Engineering (B.E.)",
      field: pending("Field of study for the B.E. (not stated on the résumé).") as Fact<string>,
      institution: "Anand Institute of Higher Technology",
      period: "2018 – 2022",
      detail: "CGPA 8.34",
    },
  ] satisfies EducationItem[],

  current: verified({ title: "Full Stack Software Engineer", company: "KnotHost" }),
} as const;
