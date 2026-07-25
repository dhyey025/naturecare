// ============================================================
//  DEMO 2 — Connecting a device by its ID
// ------------------------------------------------------------
//  Teaching points for Level 2:
//   • Tests often need a SET-UP step. Here the grower must be
//     signed in before the device stage is reachable, so we do
//     that in beforeEach — this is a simple "test fixture".
//   • A device ID must match the pattern NC-#### (four digits).
//     We test a VALID id and an INVALID id — positive and
//     negative cases.
//   • .fill() replaces the field contents, so we can reuse the
//     same input for both cases.
//
//  Run just this file:   npx playwright test 2-device
// ============================================================

const { test, expect } = require('@playwright/test');

// Set-up: sign in first, then wait until the device stage is ready.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('login-email').fill('grower@example.com');
  await page.getByTestId('login-password').fill('plant123');
  await page.getByTestId('login-submit').click();
  await expect(page.getByTestId('device-id-input')).toBeVisible();
});

test('a valid device ID connects and shows Online', async ({ page }) => {
  await page.getByTestId('device-id-input').fill('NC-2041');
  await page.getByTestId('device-connect').click();

  // The status panel confirms the device is online.
  await expect(page.getByTestId('device-status')).toBeVisible();
  await expect(page.getByTestId('device-status')).toContainText('Online');
  await expect(page.getByTestId('device-status')).toContainText('NC-2041');
});

test('an invalid device ID is refused', async ({ page }) => {
  await page.getByTestId('device-id-input').fill('HELLO');
  await page.getByTestId('device-connect').click();

  // A clear error appears and no device is paired.
  await expect(page.getByTestId('device-error')).toBeVisible();
  await expect(page.getByTestId('device-error')).toContainText('not recognised');
  await expect(page.getByTestId('device-status')).toBeHidden();
});

test('an ID with the wrong shape is also refused', async ({ page }) => {
  // NC- but only three digits — should NOT match NC-####.
  await page.getByTestId('device-id-input').fill('NC-204');
  await page.getByTestId('device-connect').click();

  await expect(page.getByTestId('device-error')).toBeVisible();
});
