# Playwright automation

Three Chromium cases passed locally on 5 December 2026 against the shared practice site. See [execution evidence](../evidence/playwright-run.txt).

Install dependencies with npm ci, install Chromium with npx playwright install chromium, and run npm test from automation. Set DEMO_ADMIN_USERNAME and DEMO_ADMIN_PASSWORD in the environment for the valid sign-in case. Node 20+ can load an ignored local file with:

```powershell
node --env-file=.env node_modules/@playwright/test/cli.js test
```

Run npm run typecheck for the TypeScript checks and npm run test:report for the HTML report. The invalid sign-in uses freshly generated synthetic input. The availability check is read-only. Screenshot, video and trace capture are disabled to protect entered credentials and authenticated traffic.

The manually dispatched GitHub workflow runs the same suite. Configure the two environment variable names as Actions secrets for the valid sign-in case. GitHub execution is pending publication.
