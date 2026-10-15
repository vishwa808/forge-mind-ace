import { test, expect } from "@playwright/test";

const viewports = [
  { width: 320, height: 568 },
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

test.describe("UI repair responsive coverage", () => {
  for (const viewport of viewports) {
    test(`keeps the premium header and restored content usable at ${viewport.width}x${viewport.height}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");

      const headerLogo = page.getByTestId("site-header-logo");
      await expect(headerLogo).toHaveCount(1);
      await expect(headerLogo).toBeVisible();
      const headerLogoBox = await headerLogo.boundingBox();
      expect(headerLogoBox?.width).toBeLessThan(200);
      expect(headerLogoBox?.height).toBeLessThan(80);
      await expect(page.getByTestId("hero-brand-visual")).toHaveCount(0);
      await expect(page.getByRole("heading", { name: /Forge the Mind/ })).toBeVisible();
      await expect(page.getByRole("heading", { name: /Rule the Machine/ })).toBeVisible();
      await expect(page.getByRole("link", { name: /Initiate a project/ })).toBeVisible();
      await expect(page.getByRole("link", { name: /View capabilities/ })).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasHorizontalOverflow).toBe(false);

      if (viewport.width < 1024) {
        await page.getByTestId("open-menu").click();
        await expect(page.getByRole("link", { name: "Execute Now" }).last()).toBeVisible();
      } else {
        await expect(page.getByRole("link", { name: "Execute Now" })).toBeVisible();
      }
    });
  }

  test("keeps the layout usable at 200% browser zoom", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto("/");
    await page.evaluate(() => { document.documentElement.style.zoom = "2"; });

    await page.getByRole("button", { name: /Accept All/i }).click();
    await expect(page.getByRole("complementary", { name: "Cookie preferences" })).toBeHidden();
    await expect(page.getByTestId("site-header-logo")).toBeVisible();
    await page.getByTestId("open-menu").click();
    const mobileNavigation = page.getByRole("navigation", { name: "Mobile" });
    await expect(mobileNavigation).toBeVisible();
    await expect(mobileNavigation.getByRole("link", { name: "Execute Now", exact: true })).toBeVisible();
  });

  test("honors reduced motion without hiding primary content", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("data-fx-quality", "reduced");
    await expect(page.getByRole("heading", { name: /Forge the Mind/ })).toBeVisible();
  });
});
