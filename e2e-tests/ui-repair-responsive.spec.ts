import { test, expect } from "@playwright/test";

const viewports = [320, 360, 375, 390, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1920, 2560];

test.describe("UI repair responsive coverage", () => {
  for (const width of viewports) {
    test(`keeps the premium header and restored content usable at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");

      const headerLogo = page.getByTestId("site-header-logo");
      await expect(headerLogo).toHaveCount(1);
      await expect(headerLogo).toBeVisible();
      const headerLogoBox = await headerLogo.boundingBox();
      expect(headerLogoBox?.width).toBeLessThan(200);
      expect(headerLogoBox?.height).toBeLessThan(80);
      await expect(page.getByTestId("hero-brand-visual")).toHaveCount(0);
      await expect(page.getByRole("heading", { name: "Strategic Innovation" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Ecosystem Development" })).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasHorizontalOverflow).toBe(false);

      if (width < 1024) {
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
