# NatureCare — Playwright Testing Demo (Level 2)

Three Playwright test files that run against the **NatureCare** IoT watering
site. Use them in VS Code to demonstrate different kinds of automated test.

```
nc-project/
├─ index.html                 ← the NatureCare site (the app under test)
├─ playwright.config.js        ← tells Playwright how to run + serve the site
├─ package.json                ← project + run scripts
└─ tests/
   ├─ 1-login.spec.js          ← DEMO 1: login (success, wrong password, empty)
   ├─ 2-device.spec.js         ← DEMO 2: connect a device by ID (valid/invalid)
   └─ 3-end-to-end.spec.js     ← DEMO 3: full journey, sign in → water
```

## One-time setup

1. Open this folder in **VS Code** (File → Open Folder).
2. Open a terminal (Terminal → New Terminal) and run:

   ```bash
   npm install
   npx playwright install
   ```

   The first command downloads Playwright and a tiny web server.
   The second downloads the browser Playwright drives.

> Tip: install the **Playwright Test for VSCode** extension (by Microsoft).
> It adds a Testing panel with a green ▶ next to each test.

## Run the tests

You do **not** need to start the website yourself — Playwright serves
`index.html` automatically while the tests run.

| What you want | Command |
|---|---|
| Run all three demos | `npm test` |
| Watch the browser do it | `npm run test:headed` |
| Interactive UI runner (great for class) | `npm run test:ui` |
| Run one demo only | `npx playwright test 1-login` |
| See the HTML report after a run | `npm run report` |

## What each demo shows

- **1-login** — a login test covering the success path, a wrong password,
  and empty fields. Asserts on what the user sees, not internal code.
- **2-device** — uses a set-up step (sign in first) as a simple fixture,
  then tests a valid device ID and invalid ones. Positive + negative cases.
- **3-end-to-end** — the whole journey in one test. Shows auto-waiting and
  how to avoid a *flaky* test when a value (soil moisture) is random.

## Reliable locators

Every test finds elements with `getByTestId(...)` or `getByRole(...)`,
never fragile CSS selectors. That means a redesign of the site won't
break the tests — a key Level 2 learning point.
