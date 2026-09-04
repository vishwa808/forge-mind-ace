import { test, expect } from '@playwright/test';

test.describe('Critical User Journey: Project Estimate & Contact', () => {
  test.beforeEach(async ({ page }) => {
    // Start at the home page
    await page.goto('/');
    // Wait for the page to be fully loaded
    await page.waitForLoadState('networkidle');
  });

  test('user can estimate a project and submit a contact form', async ({ page }) => {
    // 1. Verify we are on the home page
    await expect(page).toHaveURL(/\/$/);

    // 2. Navigate to Services page via header link
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services/);
    await page.waitForLoadState('networkidle');

    // 3. Wait for the Project Estimator section to be visible
    const estimatorHeading = page.getByText('Interactive Project Scope & ROI Estimator');
    await expect(estimatorHeading).toBeVisible();

    // 4. Interact with the estimator: change team size to 'Dedicated Squad'
    await page.getByText('Dedicated Squad (4 Engineers)').click();

    // 5. Change timeline to 'Mission Critical / Rapid'
    await page.getByText('Mission Critical / Rapid').click();

    // 6. Change currency to EUR
    await page.selectOption('select#estimator-currency', 'EUR');

    // 7. Verify the estimated cost updates and shows EUR symbol
    const costElement = page.locator('.font-mono.text-2xl.sm\\:text-3xl.font-bold.text-foreground');
    await expect(costElement).toContainText('€');

    // 8. Navigate to Contact page via header link
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/\/contact/);
    await page.waitForLoadState('networkidle');

    // 8a. Dismiss the cookie banner so it doesn't intercept clicks
    const acceptAll = page.getByRole('button', { name: /Accept All/i });
    if (await acceptAll.isVisible().catch(() => false)) {
      await acceptAll.click();
    }

    // 9. Fill out the contact form
    await page.getByLabel('Full name *').fill('Test User');
    await page.getByLabel('Email *').fill('test@example.com');
    await page.getByLabel('Inquiry type *').selectOption('corporate');
    await page.getByLabel('Message *').fill('This is a test message from Playwright.');

    // 10. Ensure honeypot field is empty (it's hidden, but we can check)
    const honeypot = page.locator('input[name="website"]');
    await expect(honeypot).toHaveValue('');

    // 11. Submit the form
    await page.getByRole('button', { name: 'Deploy Inquiry' }).click();

    // 12. Wait for the success toast (Sonner toast appears at bottom-right)
        const successToast = page.getByText(/Your message has been received successfully/);
        await expect(successToast).toBeVisible({ timeout: 10000 });
  });
});