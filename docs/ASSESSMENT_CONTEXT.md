# Algohire QA Engineer assessment — handoff to terminal Codex

## Project and deadline
- User is preparing a QA Engineer (Fresher 0–1 year) take-home for Algohire Technologies.
- Submission deadline discussed in chat: **Sunday, 6 December 2026, 11:59 PM IST**. Verify against the original invitation if needed.
- Public repository: https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment
- User develops on Windows/VS Code, has Playwright/TypeScript, Postman, SQL and GitHub Actions experience.
- The **original PDF is authoritative**. Its file was supplied in the ChatGPT conversation, but may not be present in a fresh Codex workspace. Ask the user to place it in a local ignored folder if exact wording is needed.

## Test targets and separation
1. Website: https://automationintesting.online — public B&B booking and admin UI; Parts 1,2,3,6,7.
2. Independent Restful-booker API: https://restful-booker.herokuapp.com and https://restful-booker.herokuapp.com/apidoc/index.html — Parts 4 and 6.
3. **Synthetic, unrelated** PostgreSQL dataset supplied in assessment PDF — Parts 5 and 6. It is NOT either service's live database.
Both public services are shared and reset data regularly.

## Exact scope from the 8-page QA assessment
**Part 1 — Product understanding:** >=3 user types including owner/admin; room browsing, booking, contact and admin management workflows; ranked top 5 risks; assumptions and product-owner questions.

**Part 2 — Exploratory:** exactly 3 time-boxed 45–60-minute sessions with charters. >=1 admin; >=1 DevTools observing website API calls and UI/API comparison. Record charter, actions, observations, surprises, bugs/questions, covered/skipped and heuristic (SFDIPOT, tours, boundaries/state).

**Part 3 — Test cases:** 35 spreadsheet rows, fields ID, area, title, preconditions, steps, test data, expected result, priority P0–P3, type positive/negative/edge and layer. Minimum categories UI 5, UX 5, functional 12, negative/edge 7, integration 3, non-functional 3. Mark 8 first to automate with rationale. A prior draft workbook exists in the ChatGPT session named `Algohire_QA_Part1_and_35_Test_Cases.xlsx`; do not claim it is in GitHub until added and verified.

**Part 4 — API:** >=15 Postman or equivalent requests covering positive/negative/edge/auth/permission. One dependent chain >=6 requests, variables for token and booking ID, assertions for status/body/headers/response time. Explain authentication behavior with evidence. Find >=3 **verified** differences between API docs and actual behavior, with request/response. Compare one browser action to the website's **own** API request, replay/vary it in Postman and assess validation differences. Export collection with secrets removed.

**Part 5 — PostgreSQL:** Use *exact seed data in PDF*, PostgreSQL on dbfiddle.uk or db-fiddle.com; pretend now = `2026-03-01 00:00`. Required SQL: (1) every room and count/value of confirmed bookings, zero where none; (2) guests with >1 booking GROUP BY/HAVING; (3) rooms free for every night 2026-03-12 to morning 2026-03-14, checkout frees room that day; (4) nights booked per room in March 2026. Data audit: each issue with query/output, possible application cause and preventive constraint/check. Test whether Restful-booker API permits two analogous issues, with evidence. Report most serious data issue. IMPORTANT: source PDF's INSERT statements must be copied exactly; do not invent/replace them.

**Part 6 — Issues:** >=8 **real** issues across Parts 2,4,5, each typed bug/UX/accessibility/docs/data, with title, environment, repro, actual, expected and basis, severity/priority rationale, evidence. >=2 non-obvious (state/admin-public/UI-API), >=2 API, >=1 data.

**Part 7 — Strategy:** 1–2 pages: unit/API/UI E2E/exploratory test pyramid and rationale; smoke, regression and release checklist; shared/resetting test data and flakiness; first 3 quality metrics and rationale; 5 prioritized improvements with effort/value.

**Bonus:** 3 automated cases using Playwright/Cypress/Selenium or Postman/Newman, env-based credentials, readable code, stable locators, meaningful assertions, short automation README.

**Walkthrough:** <=3 minute video, run chained API flow live and explain assertions, then reproduce most important bug. Share accessible Drive/Loom link.

**Required repository paths:** `README.md` (index, scope, environment, video link, <=5 lines on AI use and verification), `report/report.pdf` (Parts 1,2,4 findings,6,7), `test-cases/test-cases.xlsx` or csv, `api/collection.json` (+ scrubbed env), `sql/queries.sql`, `evidence/` named by IDs, optional `automation/`. Public repo, no secrets/passwords/real personal data. Verify repo/video in private browser window. No commits after deadline.

**Evaluation weights:** test cases 20; API 20; SQL 15; bugs 15; exploratory 10; product understanding 10; strategy 5; communication 5; bonus automation +5.

## What has actually happened so far
- ChatGPT drafted product brief and 35 test cases; spreadsheet is **not yet confirmed in repository**.
- User manually tested website booking in Chrome on Windows, using DevTools.
- User reported TC-011 valid booking **pass**, TC-025 duplicate submission **pass**, TC-030 UI/API agreement **pass**, TC-012 overlap **fail**, TC-014 invalid dates **fail**. These are **user-reported statuses**, not all independently evidenced. Confirm what 'fail' means before labeling product defects.
- A valid booking POST to `https://automationintesting.online/ui-api/booking` returned HTTP **201 Created**.
- Overlap/conflict test for room ID 3, 2026-12-22 through 2026-12-26: user supplied an existing booking record and a conflicting booking POST; server returned HTTP **409 Conflict**, body `{"error":"Failed to create booking"}`. Rejecting overlap is expected. User also captured a website screen reading **"This page couldn't load. Reload to try again, or go back."** with booking requests showing 400/409. This is a **candidate UX error-handling issue**, not proof of a double-booking bug. Need valid-looking synthetic contact data, reproducibility and matched request/screenshot.
- TC-014 needs exact invalid-date request/response and UI evidence; don't assume its root cause.
- Website guest bookings have no user login. Admin area has a public demo login; provide credentials via local environment variables only, never in repository. The independent Restful-booker API uses its own auth workflow.
- First Playwright scaffolding was committed to `automation/package.json`, `automation/playwright.config.ts`, `automation/tests/admin.spec.ts`, `automation/README.md`, and `.gitignore`. **Not yet run.** Admin test selectors and login assertions are assumptions requiring live verification. Initial scaffold unfortunately included a demo password default; remove it immediately.
- No GitHub Actions workflow, Postman collection, SQL file, complete evidence bundle or final report is confirmed committed yet.
- Prior screenshots and original PDF may be accessible in the user's ChatGPT conversation but not automatically in terminal Codex. Ask user to copy evidence into `evidence/` with descriptive IDs; do not fabricate screenshots.

## Suggested immediate tasks for Codex
1. Read `AGENTS.md`, this context and existing files. Remove hardcoded password from `automation/tests/admin.spec.ts`, use `process.env.DEMO_ADMIN_USERNAME` and `process.env.DEMO_ADMIN_PASSWORD`; use `test.skip` with clear message if credentials absent. Keep secrets out of commits.
2. Validate Playwright config, install dependencies, run tests if network/browser available; fix selectors based on actual DOM. Distinguish passing tests from unexecuted.
3. Add GitHub Actions workflow that installs deps/browser, runs tests using GitHub Secrets for credentials, uploads HTML report and traces. Avoid claiming green until actual CI run.
4. Add the original PDF's exact SQL seed as a separate file if available, and `sql/queries.sql`; capture actual PostgreSQL outputs.
5. Add and verify 35-case spreadsheet, API collection, charters, bug report evidence, final PDF and README.
6. Make a requirements traceability checklist and show gaps, prioritizing required scored sections before bonus.

## Work principles
- The user wants **deep, practical execution**, not only explanations.
- Keep changes in the real repository and show concrete commit/file links.
- Do not make up findings to reach the 8-bug quota or 3-doc-mismatch quota.
- The PDF expressly allows AI, but all findings must be based on user's own testing with evidence and explainable live.
