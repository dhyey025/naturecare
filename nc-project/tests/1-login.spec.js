// ============================================================
//  DEMO 1 — Testing the login form
// ------------------------------------------------------------
//  Teaching points for Level 2:
//   • A login test should cover success AND failure.
//   • We locate elements by their test ID (a reliable locator),
//     not by fragile CSS like ".blue-button".
//   • We assert on the RESULT the user sees (the session badge,
//     the error message) — not on internal code.
//
//  Run just this file:   npx playwright test 1-login
// ============================================================

const { test, expect } = require('@playwright/test');

// Runs before every test in this file — always start on a fresh page.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('valid credentials sign the grower in', async ({ page }) => {
  // ARRANGE + ACT: fill the form and submit
  await page.getByTestId('login-email').fill('grower@example.com');
  await page.getByTestId('login-password').fill('plant123');
  await page.getByTestId('login-submit').click();

  // ASSERT: the session badge now says the grower is signed in
  await expect(page.getByTestId('session-status')).toHaveText('Signed in');

  // and the next stage (Connect device) has appeared
  await expect(page.getByRole('heading', { name: 'Connect a device' })).toBeVisible();
});

test('a wrong password is refused with a clear message', async ({ page }) => {
  await page.getByTestId('login-email').fill('grower@example.com');
  await page.getByTestId('login-password').fill('wrong-password');
  await page.getByTestId('login-submit').click();

  // The error is shown to the user...
  await expect(page.getByTestId('login-error')).toBeVisible();
  await expect(page.getByTestId('login-error')).toContainText('Invalid');

  // ...and the grower is NOT signed in.
  await expect(page.getByTestId('session-status')).toHaveText('Signed out');
});

test('empty fields show a required-field message', async ({ page }) => {
  // Submit without typing anything.
  await page.getByTestId('login-submit').click();

  await expect(page.getByTestId('login-error')).toContainText('required');
  await expect(page.getByTestId('session-status')).toHaveText('Signed out');
});
