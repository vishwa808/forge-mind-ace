import { test, expect } from "@playwright/test";

test.describe("adaptive visual effects controls", () => {
  test("lets visitors choose a performance-safe effects profile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const settingsButton = page.getByRole("button", { name: "Open FX settings" });
    await expect(settingsButton).toBeVisible();
    await settingsButton.click();

    const dialog = page.getByRole("dialog", { name: "Interaction FX settings" });
    await expect(dialog).toBeVisible();

    const qualitySelect = dialog.getByLabel("Quality mode");
    await qualitySelect.selectOption("performance");
    await expect(qualitySelect).toHaveValue("performance");
    await expect(page.locator("html")).toHaveAttribute("data-fx-profile", "performance");

    await qualitySelect.selectOption("reduced");
    await expect(qualitySelect).toHaveValue("reduced");
    await expect(page.locator("html")).toHaveAttribute("data-fx-profile", "reduced");
  });
});
