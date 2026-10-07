import { test, expect } from "@playwright/test";

const viewports = [375, 390, 430, 768, 1024, 1280, 1440];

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
      await expect(page.getByTestId("hero-brand-visual")).toBeVisible();
      await expect(page.getByRole("img", { name: "A² Innovations — Forge the Mind, Rule the Machine" })).toBeVisible();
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
});
