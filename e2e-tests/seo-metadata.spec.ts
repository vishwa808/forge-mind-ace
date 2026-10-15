import { test, expect } from "@playwright/test";

test.describe("technical SEO metadata", () => {
  test("exposes the canonical homepage brand signals", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("A² Innovations | A Square Innovations – IT Services & Tech Training");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "A² Innovations (A Square Innovations), Chennai, India — IT services, software solutions and technology training. Forge the Mind. Rule the Machine."
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.asquareinnovations.in/"
    );
    await expect(page.getByRole("heading", { level: 1 })).toContainText("A² Innovations");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("A Square Innovations");

    const organizationSchema = page.locator('script[type="application/ld+json"]').first();
    await expect(organizationSchema).toContainText('"Organization"');
    await expect(organizationSchema).toContainText('"A Square Innovations"');
  });

  test("updates metadata and canonical URL for an important page", async ({ page }) => {
    await page.goto("/services");

    await expect(page).toHaveTitle("IT Services & Software Solutions | A² Innovations");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      "A² Innovations (A Square Innovations) provides software development, cloud deployment, cybersecurity, technology consulting, and talent development in Chennai."
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.asquareinnovations.in/services"
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  });
});
