# Portfolio Redesign: Implementation Plan

Branch: `redesign`, created from `master` @ `069397d`. `master` stays untouched until the new site is tested and approved.
Approved direction: **Systems Dark** (see the blueprint artifact). Stack: **Next.js + TypeScript + Tailwind CSS on Vercel**.

Rules for every stage:
- Never invent metrics, achievements, links, testimonials, or production use of a technology.
- Missing facts are stored as `pending` in the content layer. They render as visible markers in development and are **omitted** in production builds. They are never filled with plausible-sounding text.
- No push, deploy, or Vercel project creation without explicit approval.

---

## 1. Inventory of the current site (master)

### Routes
| Old route | Content | New home | Plan |
|---|---|---|---|
| `/` | Hero, CV download, social icons | `/` hero | Rebuilt |
| `/about` | About, journey, experience | `/#about`, `/#experience` | 308 redirect |
| `/skills` | 15 skill tiles | `/#capabilities` | 308 redirect |
| `/projects` | 9 project cards (not in nav) | `/#work` + `/work/[slug]` | 308 redirect |
| `/contact` | EmailJS form, socials | `/#contact` | 308 redirect |

The redirects go in `next.config.ts`, so old bookmarks and links keep working.

### Assets
| Asset | Size / dims | Decision |
|---|---|---|
| `src/images/profilepicb&w.jpg` | 632×610 JPEG | **Keep.** Hero portrait. Rename to `portrait.jpg`. A 4:5 crop gives 488×610, a little under 2× for the ~290px hero slot. A higher-resolution original would help (optional). |
| `public/Aravind_A_Resume.pdf` | 1 page, includes phone | Current résumé (Dec 2026); older versions removed |
| `project/Dashboard.png` | 1911×886, 145 KB | **Re-capture.** The current one shows a broken avatar image. |
| `project/figmaMobile.png` | 1850×992, 203 KB | **Replace** with frames exported from Figma. The current one is a screenshot of the editor. |
| `project/ecomm_thumb.png`, `IndoItalianRest.png`, `InvestmentCalculator.png`, `speechRecognition.png`, `projectManagement.png`, `IncomeExpenseTracker.png` | 38 KB – 1.5 MB | **Re-capture** at a consistent 2× / 16:9.4 for Playground hover previews (optional), or show the list as text only |
| `project/ttt.png` | 508 KB | Retired (Tic Tac Toe dropped). Stays on master. |
| `skill/*.png` (15) | 3–394 KB | Retired. Capabilities is text-first. Stays on master. |
| `work/*OfficeLogo.jpg` | 200×200 | Retired. The timeline is text-only. Stays on master. |
| `pages/audio/*.mp3` (3) | — | Removed (sound approved for removal) |
| `favicon.ico`, `manifest.json`, `logo192.png` (missing) | — | Replaced by the violet-square mark: SVG + PNG icons + a correct manifest |
| `dist/output.css`, `src/style.css` | — | Deleted (dead code) |

### Data to port to typed content
- `src/data/workData.js`: 2 roles. This becomes `content/experience.ts`, with bullets taken from the résumé.
- `src/data/projectData.js`: 9 projects with demo links. This becomes `content/projects.ts`.
- `src/data/skillsData.js`: 15 skills. This becomes `content/skills.ts`, grouped and tagged `production | project`.
- Résumé PDF: summary, bullets and education. These feed `profile.ts` and `experience.ts`.

### Links (all external, kept as-is unless noted)
- GitHub `github.com/aravindsamuel`, LinkedIn `linkedin.com/in/aravindsamuel`, LeetCode `leetcode.com/u/aravindsamuel33`
- WhatsApp `wa.me/…` → **removed**
- 8 GitHub Pages demos and 1 Figma prototype link (from `projectData.js`). Each is checked for a 200 response in QA.

### Integrations
**EmailJS** (`src/pages/Contact.jsx`)
- Service `service_vpxulcc`, template `template_8rhz6in`, public key hard-coded in the client bundle
- Template fields: `full_name`, `email`, `subject`, `message`
- Current problems:
  - The submitting state is never set.
  - Duplicate input ids.
  - No email-format validation.
  - No spam protection.
  - Anyone can reuse the public key to call this template.

Other runtime dependencies to remove: Bootstrap, MUI + Emotion, Typed.js, use-sound, react-tsparticles (unused), react-icons (replaced by inline SVG for the 3–4 icons needed).

---

## 2. Target architecture

```
src/app/            layout, page, work/[slug], api/contact, opengraph-image, sitemap, robots, not-found
src/components/     ui/ · layout/ · sections/ · work/
src/content/        profile.ts · experience.ts · skills.ts · projects.ts · case-studies/*.mdx
src/lib/            motion.ts · seo.ts · cn.ts · content-status.ts
public/             Aravind_A_Resume.pdf · icons · og fallback
tests/              Playwright e2e + axe
docs/redesign/      this plan, content status
```

- Next.js 16 (App Router), React 19, TypeScript `strict`. Server components by default; client components only for the nav state, the mobile menu, the contact form, the copy button, the architecture diagram, and the in-view hook.
- Tailwind CSS v4. Design tokens live in `@theme` in `globals.css` and use exactly the blueprint values.
- Fonts via `next/font`: the Geist and Geist Mono packages, plus Instrument Serif from Google, Latin subset only.
- Images via `next/image` (AVIF/WebP). Only the portrait loads with priority.
- Motion via CSS plus one `useInView` hook and the View Transitions API. No animation library.

### Contact form (server side)
`POST /api/contact` is a Route Handler on the Node.js runtime. It runs:
1. zod validation (name 1–100, email, message 10–5000)
2. Honeypot field
3. Minimum fill time (3s)
4. Best-effort per-IP rate limit (in memory, per instance; upgrade to Upstash if spam shows up)
5. Send via the provider (Decision B1)
6. Typed JSON result; the UI shows per-field errors, a sending state, and an in-place success or failure message

Secrets live only in Vercel environment variables (`.env.local` locally, git-ignored). No keys ship to the client.

### Content-status mechanism
Every uncertain fact is stored as `{ status: 'pending', note: '…' }`. In the UI:
- **Development:** the `<Pending>` component renders a dashed yellow marker.
- **Production:** the item is omitted; a sentence or row disappears rather than showing a guess.

`npm run content:check` lists every pending item and runs in CI, as a warning while we build and as an error before launch.

---

## 3. Stages

Each stage ends with `npm run build` passing and a local commit on `redesign`. Nothing is pushed.

| # | Stage | Work | Done when |
|---|---|---|---|
| 1 | Scaffold | Remove CRA. Add Next 16 + TS + Tailwind v4 + ESLint/Prettier. Tokens, fonts, base layout, skip link, 404. Old-route redirects. | Empty styled shell builds; old routes redirect |
| 2 | Content layer | Typed content modules from the existing data + résumé; pending mechanism; `content:check` | All content typed; pending list generated |
| 3 | Primitives + chrome | Button, Tag, StatusChip, Frame, SectionHeader, Container; SiteNav (scroll state, active section); MobileMenu (focus trap, Esc); Footer | Keyboard-only walkthrough works |
| 4 | Home sections | Hero, Experience timeline, Capabilities, About & education | Matches the blueprint at 375 / 768 / 1280 / 1440 |
| 5 | Work | FeatureRow ×3, Playground, case-study layout, ArchitectureDiagram (SVG, reduced-motion version), 3 case pages with pending gaps | Case pages render; diagram has a text alternative |
| 6 | Contact | Form UI + `/api/contact` + provider | Validation, sending, success and failure all tested, including provider-down |
| 7 | SEO | Metadata, canonical URLs, OG images per route, sitemap, robots, JSON-LD (Person, WebSite, CreativeWork), manifest, icons | OG cards render; metadata validated |
| 8 | Assets | Re-capture demo screenshots, optimise the portrait, swap in the public résumé | No image over 150 KB delivered; LCP image loads with priority |
| 9 | QA | Playwright at 3 viewports; axe (0 violations); reduced-motion run; console-error check; link check; Lighthouse ≥ 95/100/100; production build; `vercel.json`/env docs | Signed-off checklist in `docs/redesign/QA.md` |
| 10 | Release (needs approval) | Vercel preview deploy → your review → production + domain → merge to `master` | You approve |

---

## 4. Pending content

Items marked **(B)** block the stage named. All others block launch only; the site is built with omissions until then.

### Featured 01: Data automation pipeline (anonymized), Stage 5 (B)
Known from the résumé:
- Python + Selenium scraper
- Excel SKU file as input
- Parsed data written to PostgreSQL
- Hosted on AWS
- Error handling, logging and job scheduling
- Built "in collaboration with other teams"

Needed from you:
- [ ] **Your individual contribution vs the team's.** Which parts did you build: scraper, parser, DB layer, scheduling, deployment?
- [ ] **Public framing.** What can the domain be called (e.g. "retail product data")?
- [ ] **Architecture to show.** Which pipeline stages may appear? Default: input → scheduled job → scraper → parse/validate → PostgreSQL, labelled only "hosted on AWS" with no service names, hosts or schemas.
- [ ] **Engineering challenges** you can discuss, e.g. dynamic pages, retries, data quality.
- [ ] **Outcome.** Optional, and only if you can share it. Otherwise the section is omitted.

### Featured 02: Admin Dashboard, Stage 5
- [ ] Year built
- [ ] Role (solo?)
- [ ] 2–3 real challenges
- [ ] Public GitHub repo URL (or none)
- [ ] What the "API" in your résumé refers to

### Featured 03: Coffee Machine (Figma), Stage 5 / 8
- [ ] Exported frames (mobile HiFi key screens and the checkout flow, PNG at 2×)
- [ ] Your role (solo?)
- [ ] Year
- [ ] Was it a course brief, personal concept, or client work?
- [ ] Can the name "Sharon" (from the Figma file title) be shown?

### Profile and site
- [ ] Public résumé PDF without the phone number. Export it from your résumé source; I can't edit the existing PDF cleanly.
- [ ] Professional email to show publicly: is it `aravindsamuel33@gmail.com`?
- [ ] Keep GitHub and LeetCode alongside email + LinkedIn?
- [ ] Availability wording (or hidden)
- [ ] City / location (or hidden)
- [ ] Degree field of study for the B.E.
- [ ] Production evidence: Express, MySQL, MongoDB, Tailwind (currently shown as "projects")
- [ ] Playground: years; confirm Speech Recognition uses the Web Speech API; public repo links
- [ ] Domain name (otherwise launch on `*.vercel.app` first)
- [ ] Optional: a higher-resolution portrait, a second candid photo for About

### Deployment and operations
- [ ] **(B, Stage 6) Contact email provider**: see Decision B1.
- [ ] Where the current site is hosted, so we can plan the cutover and keep it live until approval.
- [ ] After cutover, restrict or rotate the old EmailJS public key (it is in the public git history and the old bundle).

---

## 5. Decisions to make before or during the build

- **B1. Contact provider.**
  - **(a) EmailJS, called from the server.** Reuses your template; needs a private key and "allow non-browser API" switched on in EmailJS.
  - **(b) Resend.** Cleaner API. Without a verified domain it can only deliver to your own account email, which is fine for a contact form.

  Recommendation: **(a) now**, since it has no new account and no domain requirement. Switch to Resend if you add a domain.
- **B2. Commits.** One local commit per stage on `redesign`, never pushed without your approval?
- **B3. Testing tools.** OK to install Playwright's Chromium (~150 MB, dev-only) for the responsive, accessibility and console checks? Chrome isn't at the default install path on this machine.

---

## 6. Progress log

| Stage | Commit | Status |
|---|---|---|
| 1 Scaffold | `8e2b198` | Done |
| 2 Content layer | `65b4346` | Done: 31 pending items listed by `npm run content:check` |
| 3 Primitives + chrome | `af773dd` | Done |
| 4 Home sections | see `git log` | Done. Work and Contact are prepared with pending gaps (Stages 5–6). |

**Budget revision.** Measured first-load JS on the home page is 184 KB gzipped. About 170 KB of that is the Next.js 16 / React 19 runtime, and app code is about 14 KB. The original ≤ 90 KB target isn't reachable on this stack. Proposed new target: framework + app ≤ 190 KB gzipped, with app code ≤ 25 KB, to be re-checked with a bundle analyzer in Stage 9. CSS is 8.6 KB gzipped (target ≤ 12 KB, met).
| 4b Direction change (2026-11-30) | see `git log` | Done. Per your feedback: interface sounds restored (with a mute toggle), company logos and skill icons restored, previous About text kept as written, featured projects removed from home, all 9 projects on a separate `/projects` page with filters, KnotHost added as the current role from `aravind_updated_v1.pdf`, and a more visual style (glass cards, glow, orbit rings, typed roles). |

**Open items after 4b:** KnotHost start month and ValleyPoint end month (the résumé gives years only); B.E. field of study; availability and location (hidden until given); contact form (Stage 6). `public/Aravind_A_Resume.pdf` (Dec 2026) is your current résumé and **includes your phone number**. Replace it if you want a public copy without it.
