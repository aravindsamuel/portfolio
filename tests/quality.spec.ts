import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** Collect console errors and uncaught exceptions for the whole page lifetime. */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

for (const path of ["/", "/projects", "/this-page-does-not-exist"]) {
  test.describe(`page ${path}`, () => {
    test("no console errors", async ({ page }) => {
      const errors = trackErrors(page);
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      // The 404 page itself logs the expected 404 response; ignore only that.
      expect(errors.filter((e) => !e.includes("404"))).toEqual([]);
    });

    test("no horizontal overflow", async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("no WCAG 2.2 A/AA violations (axe)", async ({ page }) => {
      // Reduced motion: measure colours at rest, not mid scroll-reveal (opacity 0.6 → 1).
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const summary = results.violations.map(
        (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
      );
      expect(summary).toEqual([]);
    });
  });
}

test("old routes redirect to home sections", async ({ request }) => {
  for (const [from, to] of [
    ["/about", "/#about"],
    ["/skills", "/#skills"],
    ["/contact", "/#contact"],
  ] as const) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers()["location"], from).toBe(to);
  }
});

test("projects page lists every project and filters by category", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("article")).toHaveCount(12);
  await page.getByRole("button", { name: /UI\/UX design/ }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
});

test("production build hides pending markers", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-pending]")).toHaveCount(0);
});
