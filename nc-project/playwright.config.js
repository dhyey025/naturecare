// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * NatureCare — Playwright configuration
 * ------------------------------------------------------------
 * This tells Playwright how to run the demo tests:
 *  - `testDir`   : where the .spec.js files live
 *  - `webServer` : Playwright starts a tiny local server that
 *                  serves index.html, so the site is available
 *                  at http://localhost:5500 during the tests.
 *  - `baseURL`   : lets tests use page.goto('/') instead of the
 *                  full address.
 *
 * Run everything with:   npx playwright test
 * Watch it happen with:  npx playwright test --headed
 * Open the UI runner:    npx playwright test --ui
 */
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  reporter: 'html',

  use: {
    baseURL: 'http://localhost:5500',
    trace: 'on-first-retry',   // keeps a debug trace if a test fails
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],

  // Serves the NatureCare site for the duration of the test run.
  webServer: {
    command: 'npx http-server . -p 5500 -c-1 --silent',
    url: 'http://localhost:5500',
    reuseExistingServer: !process.env.CI,
    timeout: 20 * 1000,
  },
});
