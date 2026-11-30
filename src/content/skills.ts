/**
 * Source: "Technical Skills" in résumé `aravind_updated_v1.pdf`, plus Figma
 * (used for the Coffee Machine design on the previous site).
 *
 * `icon` is a file in public/skills. Skills without one render as a monogram tile.
 */
export type Skill = { name: string; icon?: string };
export type SkillGroup = { group: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    group: "Languages",
    skills: [
      { name: "TypeScript", icon: "typescript.svg" },
      { name: "JavaScript", icon: "javascript.png" },
      { name: "Python", icon: "python.png" },
      { name: "HTML5", icon: "html.png" },
      { name: "CSS3", icon: "css.png" },
    ],
  },
  {
    group: "Frontend & cross-platform",
    skills: [
      { name: "React", icon: "react.png" },
      { name: "Redux Toolkit", icon: "redux.svg" },
      { name: "Tailwind CSS", icon: "tailwind.png" },
      { name: "Electron", icon: "electron.svg" },
      { name: "Capacitor", icon: "capacitor.svg" },
    ],
  },
  {
    group: "Backend",
    skills: [
      { name: "Node.js", icon: "nodejs.png" },
      { name: "Express", icon: "express.png" },
      { name: "NestJS", icon: "nestjs.png" },
    ],
  },
  {
    group: "Databases & sync",
    skills: [
      { name: "PostgreSQL", icon: "postgresql.png" },
      { name: "MySQL", icon: "mysql.png" },
      { name: "MongoDB", icon: "mongodb.svg" },
      { name: "CouchDB", icon: "couchdb.svg" },
      { name: "PouchDB" },
      { name: "TypeORM", icon: "typeorm.png" },
      { name: "Sequelize", icon: "sequelize.svg" },
    ],
  },
  {
    group: "Cloud, DevOps & tools",
    skills: [
      { name: "AWS", icon: "aws.png" },
      { name: "Linux (Ubuntu)", icon: "ubuntu.svg" },
      { name: "Nginx", icon: "nginx.svg" },
      { name: "PM2" },
      { name: "Git", icon: "git.png" },
      { name: "GitHub", icon: "github.png" },
      { name: "Selenium", icon: "selenium.svg" },
      { name: "Pandas", icon: "pandas.svg" },
      { name: "Figma", icon: "figma.png" },
    ],
  },
];

/** Practices from the résumé that have no logo. */
export const practices = ["REST APIs", "Microservices", "RBAC", "Offline-first sync", "OCR"];
