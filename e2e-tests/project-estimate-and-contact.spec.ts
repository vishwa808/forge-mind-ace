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

    // 8a. Dismiss the cookie banner FIRST so it doesn't intercept clicks
    // The banner appears as a complementary landmark; wait for it then click Accept All
    try {
      const acceptAll = page.getByRole('button', { name: /Accept All/i });
      await acceptAll.waitFor({ state: 'visible', timeout: 5000 });
      await acceptAll.click();
      // Wait for the banner to be hidden so it doesn't block form interactions
      const cookieBanner = page.getByRole('complementary', { name: 'Cookie preferences' });
      await cookieBanner.waitFor({ state: 'hidden', timeout: 5000 });
    } catch {
      // Banner may not be present; continue
    }

    // 9. Fill out the contact form with a unique email to avoid identical-submission rate limiting
    const uniqueEmail = `test-${Date.now()}@example.com`;
    await page.getByLabel('Full name *').fill('Test User');
    await page.getByLabel('Email *').fill(uniqueEmail);
    await page.getByLabel('Inquiry type *').selectOption('corporate');
    await page.getByLabel('Message *').fill('This is a test message from Playwright.');

    // 10. Ensure honeypot field is empty (it's hidden, but we can check)
    const honeypot = page.locator('input[name="website"]');
    await expect(honeypot).toHaveValue('');

    // 11. Set up response listener BEFORE clicking submit so we can verify the API response
    const responsePromise = page.waitForResponse(
      (resp) => resp.url().includes('/api/contact') && resp.request().method() === 'POST',
      { timeout: 15000 }
    );

    // 12. Submit the form
    const submitBtn = page.getByRole('button', { name: 'Deploy Inquiry' });
    await submitBtn.click();

    // 13. Wait for the API response and verify it succeeded
    const response = await responsePromise;
    expect(response.status(), 'Contact API should return 2xx status').toBeLessThan(300);

    // 14. After successful response, the form should be cleared and a success toast shown
    // Either the success toast appears OR the form fields get cleared (both indicate success)
    const successToast = page.getByText(/Your message has been received successfully|Thank you for contacting/i);
    const formCleared = async () => {
      const nameField = page.getByLabel('Full name *');
      const value = await nameField.inputValue();
      return value === '';
    };

    // Wait up to 10s for either the success toast OR the form being cleared
    const deadline = Date.now() + 10000;
    let success = false;
    while (Date.now() < deadline) {
      if (await successToast.isVisible({ timeout: 200 }).catch(() => false)) {
        success = true;
        break;
      }
      if (await formCleared()) {
        success = true;
        break;
      }
      await page.waitForTimeout(200);
    }

    expect(success, 'After successful submission, either the success toast or a cleared form should be visible').toBe(true);
  });
});
