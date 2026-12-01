import { expect, test } from "@playwright/test";

test("skip link is the first focusable element and targets main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#main");
});

test.describe("desktop navigation", () => {
  test.beforeEach(({ page }, info) => {
    test.skip(info.project.name === "phone", "desktop nav is hidden on phones");
    void page;
  });

  test("links scroll to sections and mark the current one", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: "Experience" }).click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(nav.getByRole("link", { name: "Experience" })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("header turns solid after scrolling", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header").first();
    await expect(header).toHaveClass(/border-transparent/);
    await page.mouse.wheel(0, 400);
    await expect(header).toHaveClass(/backdrop-blur/);
  });
});

test.describe("mobile menu", () => {
  test.beforeEach(({ page }, info) => {
    test.skip(info.project.name !== "phone", "menu button only exists below 768px");
    void page;
  });

  test("opens, traps focus, closes on Escape and restores focus", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    await expect(page.getByRole("button", { name: "Close" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await expect(page.locator("#mobile-menu")).toBeVisible();

    // Content behind the menu is inert.
    expect(await page.locator("main").evaluate((el) => (el as HTMLElement).inert)).toBe(true);

    // Tabbing many times never leaves the header bar and the menu sheet.
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press("Tab");
      expect(
        await page.evaluate(() => !!document.activeElement?.closest("header, #mobile-menu")),
      ).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-menu")).toBeHidden();
    await expect(page.getByRole("button", { name: "Menu" })).toBeFocused();
    expect(await page.locator("main").evaluate((el) => (el as HTMLElement).inert)).toBe(false);
  });

  test("choosing a link closes the menu and navigates", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "About" }).click();
    await expect(page.locator("#mobile-menu")).toBeHidden();
    await expect(page).toHaveURL(/#about$/);
  });
});
