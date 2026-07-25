// ============================================================
//  DEMO 3 — Full end-to-end journey
// ------------------------------------------------------------
//  This is the "critical business journey" from the notes:
//     sign in  →  connect device  →  read sensors  →
//     upload to cloud  →  water the plants
//
//  Teaching points:
//   • One test can walk the whole user journey across stages.
//   • The sensor reading is RANDOM, and the plant only needs
//     watering when soil moisture is below 40%. If we asserted
//     watering blindly, the test would be FLAKY (pass sometimes,
//     fail sometimes). We handle that honestly instead of
//     using a random sleep — see the loop and the if/else below.
//   • Auto-waiting: Playwright waits for elements before acting,
//     so we don't need arbitrary timeouts.
//
//  Run just this file:   npx playwright test 3-end-to-end
// ============================================================

const { test, expect } = require('@playwright/test');

test('grower completes the full watering journey', async ({ page }) => {
  await page.goto('/');

  // --- Step 1: sign in ------------------------------------
  await page.getByTestId('login-email').fill('grower@example.com');
  await page.getByTestId('login-password').fill('plant123');
  await page.getByTestId('login-submit').click();
  await expect(page.getByTestId('session-status')).toHaveText('Signed in');

  // --- Step 2: connect the device -------------------------
  await page.getByTestId('device-id-input').fill('NC-2041');
  await page.getByTestId('device-connect').click();
  await expect(page.getByTestId('device-status')).toContainText('Online');

  // --- Step 3: read sensors, then upload ------------------
  // Read once so the values and the upload button are ready.
  await page.getByTestId('read-sensors').click();

  // Upload becomes enabled after a reading.
  const uploadBtn = page.getByTestId('upload-cloud');
  await expect(uploadBtn).toBeEnabled();
  await uploadBtn.click();

  // The cloud confirms the reading is stored.
  await expect(page.getByTestId('cloud-status')).toContainText('Uploaded');

  // --- Step 4: water the plants ---------------------------
  await expect(page.getByRole('heading', { name: 'Water the plants' })).toBeVisible();

  const waterBtn = page.getByTestId('start-watering');
  const recommendation = page.getByTestId('water-recommend');

  if (await waterBtn.isEnabled()) {
    // Soil was dry — watering is recommended, so we water.
    await expect(recommendation).toContainText('Watering recommended');
    await waterBtn.click();
    await expect(page.getByTestId('water-ok')).toBeVisible();
    await expect(page.getByTestId('water-ok')).toContainText('Water supplied');
  } else {
    // Soil was already healthy — correct behaviour is that the
    // button stays disabled and no watering happens.
    await expect(recommendation).toContainText('No watering needed');
    await expect(waterBtn).toBeDisabled();
  }
});
