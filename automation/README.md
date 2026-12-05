# Playwright automation

All three Chromium cases passed locally after the Page Object Model refactor on 5 December 2026 against the shared practice site. See [execution evidence](../evidence/playwright-run.txt).

## Page Object Model

- `pages/actions.ts` exports the shared sign-in and availability functions.
- `pages/admin.locators.ts` and `pages/home.locators.ts` contain the selectors for their respective screens.
- `tests/` holds test inputs and assertions. Each case passes Playwright's isolated `page` fixture to the functions.

## Running the suite

Install dependencies with npm ci, install Chromium with npx playwright install chromium, and run npm test from automation. Set DEMO_ADMIN_USERNAME and DEMO_ADMIN_PASSWORD in the environment for the valid sign-in case. Node 20+ can load an ignored local file with:

```powershell
node --env-file=.env node_modules/@playwright/test/cli.js test
```

Run npm run typecheck for the TypeScript checks and npm run test:report for the HTML report. The invalid sign-in uses freshly generated synthetic input. The availability check is read-only. Screenshot, video and trace capture are disabled to protect entered credentials and authenticated traffic.

The GitHub workflow runs the same suite on pushes and pull requests to `main` and by manual dispatch. Configure the two environment variable names as Actions secrets for the valid sign-in case. The workflow uploads the HTML report, JUnit XML and test log.
