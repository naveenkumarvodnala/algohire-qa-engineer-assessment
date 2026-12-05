# Algohire QA Engineer assessment

QA coverage for Shady Meadows B&B, the independent Restful-booker API, and the assessment's synthetic PostgreSQL fixture.

| Deliverable | Contents |
| --- | --- |
| [Report](report/report.pdf) | Product brief, exploration, API findings, issues and strategy |
| [Workbook](test-cases/test-cases.xlsx) | 35 cases across six layers and eight automation candidates |
| [Postman collection](api/collection.json) and [environment](api/environment.json) | Authenticated lifecycle, contract checks and website replay |
| [SQL queries](sql/queries.sql), [fixture](sql/seed.sql) and [audit](sql/audit.md) | Four required queries and eight audit queries |
| [Evidence](evidence/README.md) | Browser, Newman, PostgreSQL and Playwright runs |
| [Playwright](automation/README.md) and [CI](.github/workflows/playwright.yml) | Chromium and PostgreSQL workflows, plus [Newman checks](.github/workflows/api-tests.yml) |
| [Traceability matrix](report/traceability.md) | Coverage, evidence and remaining work |
| [Exploratory coverage](report/exploratory-coverage.md) | E-01 to E-03 scenario status and manual follow-up |

See the [final submission checklist](report/submission-checklist.md).

## GitHub Actions

GitHub verified these runs on `main` at `6c906e6` on 5 December 2026. The workflow files and CI runner are included in the working submission tree. The exploratory branch has no verified Actions run.

- Newman reported 74 results, six expected contract mismatches and zero unexpected failures. [Run 47539575103](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539575103)
- The PostgreSQL 17 job loaded the fixture and executed the queries successfully. The Chromium job passed TC-008 and TC-015 and skipped TC-017, which requires demo credentials. The earlier local run passed all three. [Run 47539435719](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539435719)

## Environment and execution

Run date 5 December 2026. Browser evidence used Chrome 158 and Chromium 159.0.8154.6 on Windows build 19045, at 1440 × 900 and a sampled 390 × 844 mobile viewport. Browser time zones were Asia/Calcutta and Asia/Kolkata. API evidence used Newman 6 on Node.js 20.19.0. SQL ran on hosted PostgreSQL 17.11. The live services reset and may return different room and booking IDs. The new passes captured a successful synthetic booking, an admin calendar read-back, logout retests and a public availability overlap defect. The three required 45–60-minute sessions remain incomplete.

Import the collection and environment in Postman, and set the published Restful-booker credentials in local values. Run sequentially. For the seven-request walkthrough select 05, 06, 07, 10, 11, 12 and 13 in that order. The full run includes six intentionally failing contract checks documented in the report. Keep any exported environment scrubbed.

On db<>fiddle select PostgreSQL, run sql/seed.sql before sql/queries.sql and compare the results with the evidence.

## Walkthrough

Video URL pending. The [walkthrough script](report/walkthrough-script.md) targets 2 minutes 45 seconds. It runs the seven-request API chain live, explains the assertions, and reproduces DATA-01 with query A01. Upload the recording to Drive or Loom with viewer access, add the URL here and in the assessment form, and open the repository and video in a private browser window.

## AI use

Codex helped design and render artifacts, run Playwright and Newman, and compare outputs. GitHub MCP verified repository metadata and prior workflow status. Workbook counts, browser observations, API assertions and SQL results were checked against generated files and live evidence.
