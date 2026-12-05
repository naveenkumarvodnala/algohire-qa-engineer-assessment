# Algohire QA Engineer assessment

QA coverage for Shady Meadows B&B, the independent Restful-booker API, and the assessment's synthetic PostgreSQL fixture.

| Deliverable | Contents |
| --- | --- |
| [Report](report/report.pdf) | Product brief, exploration, API findings, issues and strategy |
| [Workbook](test-cases/test-cases.xlsx) | 35 cases across six layers and eight automation candidates |
| [Postman collection](api/collection.json) and [environment](api/environment.json) | Authenticated lifecycle, contract checks and website replay |
| [SQL queries](sql/queries.sql), [fixture](sql/seed.sql) and [audit](sql/audit.md) | Four required queries and eight audit queries |
| [Evidence](evidence/README.md) | Browser, Newman, PostgreSQL and Playwright runs |
| [Playwright](automation/README.md) and [CI](.github/workflows/playwright.yml) | Chromium and PostgreSQL checks on pushes and pull requests to `main` |
| [Traceability matrix](report/traceability.md) | Coverage, evidence and remaining work |

See the [final submission checklist](report/submission-checklist.md).

## Environment and execution

Run date 5 December 2026. Browser evidence used Chromium 159.0.8154.6 at 1440 × 900 on Windows build 19045, with browser time zone Asia/Kolkata. API evidence used Newman 6 on Node.js 20.19.0. SQL ran on hosted PostgreSQL 17.11. The live services reset and may return different room and booking IDs. Browser evidence represents preliminary sessions shorter than 45 minutes.

Import the collection and environment in Postman, and set the published Restful-booker credentials in local values. Run sequentially. For the seven-request walkthrough select 05, 06, 07, 10, 11, 12 and 13 in that order. The full run includes six intentionally failing contract checks documented in the report. Keep any exported environment scrubbed.

On db<>fiddle select PostgreSQL, run sql/seed.sql before sql/queries.sql and compare the results with the evidence.

## GitHub Actions

| Workflow | Trigger | Jobs and artifacts |
| --- | --- | --- |
| [Playwright and PostgreSQL checks](.github/workflows/playwright.yml) | Push or pull request to `main`, or manual | Chromium installs locked dependencies, checks TypeScript, and runs the browser suite. `playwright-results` contains the HTML report, JUnit XML and test log. PostgreSQL 17 loads the unchanged seed and runs the queries with `ON_ERROR_STOP`. `postgresql-results` contains the SQL execution log. |
| [Newman API checks](.github/workflows/api-tests.yml) | Manual on `main` | Runs the exported collection in order, including authentication, booking lifecycle and cleanup. `newman-results` contains sanitized JSON and JUnit reports. Manual runs limit writes to the shared practice API. |

In GitHub, open **Actions**, select the workflow on the left, then choose **Run workflow** and select `main`. Open a run and select a job to view step logs. Download the ZIP from **Artifacts** on the run summary and open `playwright-report/index.html` for the browser report. Results are retained for seven days, including on test failure when files were produced.

Add these values under **Settings → Secrets and variables → Actions** as repository secrets.

| Secrets | Use |
| --- | --- |
| `DEMO_ADMIN_USERNAME`, `DEMO_ADMIN_PASSWORD` | Shady Meadows credentials for the valid admin sign-in. That case skips if credentials are unavailable, including on fork pull requests. |
| `RESTFUL_BOOKER_USERNAME`, `RESTFUL_BOOKER_PASSWORD` | Restful-booker credentials for Newman. Missing credentials fail the run before any requests are sent. |

Newman JSON labels the six documented mismatches `known-mismatch` when the recorded behavior recurs. JUnit represents these as skipped with an explicit reason. Unexpected assertion, execution and cleanup failures make the job fail. The reports omit raw request and response data, headers and error payloads. If a collection delete fails or is skipped for a tracked booking, the runner checks ownership before attempting fallback cleanup.

## Walkthrough

Video URL pending. Keep the recording under three minutes. Run the short chain live and explain status, body, header and timing assertions without revealing credential or token values. Then reproduce DATA-01 with query A01 and show the two overlapping bookings. Upload the recording to Drive or Loom with viewer access, add the URL to the README and assessment form, and verify the repository and video links in a private browser window.

## AI use

Codex helped design and render artifacts, run Playwright and Newman, and compare outputs. GitHub MCP verified repository metadata and prior workflow status. Workbook counts, browser observations, API assertions and SQL results were checked against generated files and live evidence.
