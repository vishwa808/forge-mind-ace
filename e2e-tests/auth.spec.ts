import { test, expect } from "@playwright/test";

test("User can sign in and access admin dashboard", async ({ page }) => {
  // Navigate to the auth page
  await page.goto("/auth");

  // Fill in email and password using test user credentials
  await page.fill("#email", process.env.DYAD_TEST_USER_EMAIL || "");
  await page.fill("#password", process.env.DYAD_TEST_USER_PASSWORD || "");

  // Click the Sign In button
  await page.click('button:has-text("Sign In")');

  // Wait for navigation to admin dashboard
  await page.waitForURL("/admin");

  // Verify successful sign-in message
  await expect(page).toContainText("Signed in successfully");
});