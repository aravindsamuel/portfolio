/**
 * `work` marks a skill the résumé ties to a job (with the employer as evidence).
 * Everything else is listed without a production claim.
 */
export type Skill = { name: string; work?: "ValleyPoint" | "Tekplay" | "ValleyPoint, Tekplay" };
export type SkillGroup = { group: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    group: "Frontend",
    skills: [
      { name: "React", work: "ValleyPoint, Tekplay" },
      { name: "TypeScript", work: "ValleyPoint" },
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "HTML & CSS" },
    ],
  },
  {
    group: "Backend",
    skills: [
      { name: "NestJS microservices", work: "ValleyPoint" },
      { name: "Node.js", work: "Tekplay" },
      { name: "REST APIs", work: "ValleyPoint" },
      { name: "Python · Selenium", work: "ValleyPoint" },
      { name: "Express" },
    ],
  },
  {
    group: "Data",
    skills: [
      { name: "PostgreSQL", work: "ValleyPoint" },
      { name: "TypeORM", work: "ValleyPoint" },
      { name: "Sequelize", work: "Tekplay" },
      { name: "MySQL" },
      { name: "MongoDB" },
    ],
  },
  {
    group: "Cloud & tools",
    skills: [
      { name: "AWS EC2", work: "ValleyPoint" },
      { name: "AWS RDS · S3", work: "ValleyPoint" },
      { name: "Linux (Ubuntu)", work: "ValleyPoint" },
      { name: "Git · GitHub", work: "ValleyPoint" },
    ],
  },
  {
    group: "Design",
    skills: [{ name: "Figma" }, { name: "Wireframes to high fidelity" }, { name: "Prototyping" }],
  },
];

/** Shown in development only, until you confirm. */
export const skillsPendingNote =
  "Were Express, MySQL, MongoDB or Tailwind CSS used at work? They are listed without a production claim until confirmed.";
