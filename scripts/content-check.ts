/**
 * Lists every content fact that is still pending confirmation.
 *   npm run content:check            → report, exit 0
 *   npm run content:check -- --strict → exit 1 if anything is pending (use before launch)
 */
import { profile } from "../src/content/profile";
import { experience } from "../src/content/experience";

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

// Year-only dates: the résumé gives no month, so no exact duration is shown.
for (const role of experience) {
  if (!role.start.month)
    found.push({
      path: `${role.company}.start`,
      note: "Start month (résumé gives the year only).",
    });
  if (role.end !== "present" && !role.end.month)
    found.push({ path: `${role.company}.end`, note: "End month (résumé gives the year only)." });
}
found.push({
  path: "contact",
  note: "Contact form (Stage 6): server-side route, validation, spam protection, email provider.",
});

console.log(`\nPending content: ${found.length} item(s)\n`);
for (const f of found) console.log(`• ${f.path}: ${f.note}`);
console.log("");

if (process.argv.includes("--strict") && found.length > 0) {
  console.error("content:check --strict failed: resolve pending items before launch.");
  process.exit(1);
}
