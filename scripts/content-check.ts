/**
 * Lists every content fact that is still pending confirmation.
 *   npm run content:check            → report, exit 0
 *   npm run content:check -- --strict → exit 1 if anything is pending (use before launch)
 */
import { profile } from "../src/content/profile";
import { experience } from "../src/content/experience";
import {
  featured,
  playground,
  coffeeFramesNote,
  playgroundReposNote,
} from "../src/content/projects";
import { skillsPendingNote } from "../src/content/skills";

type Found = { path: string; note: string };

function walk(value: unknown, path: string, out: Found[]) {
  if (value === null || typeof value !== "object") return;
  const v = value as Record<string, unknown>;
  if (v.status === "pending" && typeof v.note === "string") {
    out.push({ path, note: v.note });
    return;
  }
  for (const [key, child] of Object.entries(v)) {
    walk(child, Array.isArray(value) ? `${path}[${key}]` : `${path}.${key}`, out);
  }
}

const found: Found[] = [];
walk(profile, "profile", found);
walk(experience, "experience", found);
walk(featured, "featured", found);
walk(playground, "playground", found);
walk({ coffeeFramesNote, playgroundReposNote }, "notes", found);
found.push({ path: "skills", note: skillsPendingNote });

// Collapse identical notes (e.g. the per-project "Year built.").
const grouped = new Map<string, string[]>();
for (const f of found) grouped.set(f.note, [...(grouped.get(f.note) ?? []), f.path]);

console.log(`\nPending content: ${found.length} item(s) in ${grouped.size} group(s)\n`);
for (const [note, paths] of grouped) {
  console.log(`• ${note}`);
  for (const p of paths) console.log(`    ${p}`);
}
console.log("");

if (process.argv.includes("--strict") && found.length > 0) {
  console.error("content:check --strict failed: resolve pending items before launch.");
  process.exit(1);
}
