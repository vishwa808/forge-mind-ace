import { test, expect } from "@playwright/test";

const mobileWidths = [320, 360, 375, 390, 430, 600, 768, 820];
const desktopWidths = [1024, 1280, 1366, 1440, 1920, 2560];
const navigationLinks = ["Home", "About", "Services", "Academy", "Careers"];

test.describe("responsive header controls", () => {
  for (const width of mobileWidths) {
    test(`opens and closes mobile navigation at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");

      const menuButton = page.getByTestId("open-menu");
      const mobileNavigation = page.getByRole("navigation", { name: "Mobile" });

      await expect(menuButton).toHaveAttribute("aria-expanded", "false");
      await menuButton.focus();
      await menuButton.press("Enter");
      await expect(menuButton).toHaveAttribute("aria-expanded", "true");
      await expect(mobileNavigation).toBeVisible();
      await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

      await menuButton.press("Enter");
      await expect(menuButton).toHaveAttribute("aria-expanded", "false");
      await expect(mobileNavigation).toBeHidden();

      await menuButton.click();
      await expect(menuButton).toHaveAttribute("aria-expanded", "true");
      await expect(mobileNavigation).toBeVisible();

      for (const label of navigationLinks) {
        await expect(mobileNavigation.getByRole("link", { name: label, exact: true })).toBeVisible();
      }
      await expect(mobileNavigation.getByRole("link", { name: "Execute Now", exact: true })).toBeVisible();

      await mobileNavigation.getByRole("link", { name: "About", exact: true }).click();
      await expect(page).toHaveURL(/\/about$/);
      await expect(menuButton).toHaveAttribute("aria-expanded", "false");
      await expect(mobileNavigation).toBeHidden();
    });
  }

  test("keeps mobile navigation usable in landscape", async ({ page }) => {
    for (const viewport of [
      { width: 768, height: 390 },
      { width: 430, height: 320 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/");

      const menuButton = page.getByTestId("open-menu");
      await menuButton.click();
      await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
      await menuButton.click();
      await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    }
  });

  for (const width of [...mobileWidths, ...desktopWidths]) {
    test(`keeps the theme toggle independently clickable at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");

      const themeButton = page.getByRole("button", { name: /Switch to (light|dark) mode/ });
      const initialMode = await page.locator("html").getAttribute("data-mode");
      await expect(themeButton).toBeVisible();
      await themeButton.focus();
      await themeButton.press("Enter");

      const nextMode = initialMode === "dark" ? "light" : "dark";
      await expect(page.locator("html")).toHaveAttribute("data-mode", nextMode);
      await expect(themeButton).toHaveAttribute(
        "aria-label",
        nextMode === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );

      await themeButton.click();
      await expect(page.locator("html")).toHaveAttribute("data-mode", initialMode ?? "dark");
    });
  }
});
