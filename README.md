# Algohire QA Engineer assessment

QA coverage for Shady Meadows B&B, the independent Restful-booker API, and the assessment's synthetic PostgreSQL fixture.

## Assessment deliverables

| Assessment section | Open |
| --- | --- |
| Parts 1, 2, 4, 6 and 7 · Product, exploration, API findings, issues and strategy | [Report PDF](report/report.pdf) · [Markdown source](report/report.md) |
| Part 2 · Exploratory journals | [E-01 Guest journey](evidence/E01-session-journal.md) · [E-02 Admin](evidence/E02-session-journal.md) · [E-03 UI/API](evidence/E03-session-journal.md) · [Coverage matrix](report/exploratory-coverage.md) |
| Part 3 · 35 test cases and eight automation picks | [Excel workbook](test-cases/test-cases.xlsx) |
| Part 4 · Postman and API execution | [Collection](api/collection.json) · [Environment template](api/environment.json) · [Newman results](evidence/api-run.json) |
| Part 5 · PostgreSQL fixture, queries and audit | [Fixture](sql/seed.sql) · [Queries](sql/queries.sql) · [Audit](sql/audit.md) · [Results](evidence/sql-run.json) |
| Bonus · Playwright and CI | [Playwright instructions](automation/README.md) · [Chromium and PostgreSQL workflow](.github/workflows/playwright.yml) · [Newman workflow](.github/workflows/api-tests.yml) |

For screenshots and supporting runs, open the [evidence index](evidence/README.md). For requirement-by-requirement coverage, open the [traceability matrix](report/traceability.md).

**Submission status.** The walkthrough video and three full 45–60-minute exploratory sessions are pending. [Submission checklist](report/submission-checklist.md) · [Readiness review](report/submission-readiness.md)

## GitHub Actions

The verified historical runs below used `main` at `6c906e6` on 5 December 2026. The Newman job is configured to run on `main`. The results below apply to that commit.

- Newman reported 74 results, six expected contract mismatches and zero unexpected failures. [Run 47539575103](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539575103)
- The PostgreSQL 17 job loaded the fixture and executed the queries successfully. The Chromium job passed TC-008 and TC-015 and skipped TC-017, which requires demo credentials. The earlier local run passed all three. [Run 47539435719](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539435719)

## Environment and execution

Browser evidence from 5–6 December 2026 used Chrome 158 and Chromium 159.0.8154.6 on Windows, with desktop and mobile viewports. Browser time zones included Asia/Calcutta and Asia/Kolkata. API evidence used Newman 6 on Node.js 20.19.0. SQL ran on hosted PostgreSQL 17.11. The live services reset and may return different room and booking IDs.

Import the collection and environment in Postman, and set the published Restful-booker credentials in local values. Run sequentially. For the seven-request walkthrough select 05, 06, 07, 10, 11, 12 and 13 in that order. The full run includes six intentionally failing contract checks documented in the report. Keep any exported environment scrubbed.

On db<>fiddle select PostgreSQL, run sql/seed.sql before sql/queries.sql and compare the results with the evidence.

## Walkthrough

Video URL pending. The [walkthrough script](report/walkthrough-script.md) targets 2 minutes 45 seconds. It runs the seven-request API chain live, explains the assertions, and reproduces DATA-01 with query A01. Upload the recording to Drive or Loom with viewer access, add the URL here and in the assessment form, and open the repository and video in a private browser window.

## AI use

Codex helped design and render artifacts, run Playwright and Newman, and compare outputs. GitHub MCP verified repository metadata and prior workflow status. Workbook counts, browser observations, API assertions and SQL results were checked against generated files and live evidence.
