# Final submission checklist

Reviewed against the original eight-page assessment on 5 December 2026.

- [x] Product brief covers three user types, four workflows, five ranked risks, assumptions and owner questions.
- [ ] Complete three genuine 45–60-minute exploratory sessions, including admin and browser network comparison. The new Playwright MCP windows recorded E-01 6:36.202, E-02 7:05.302 and interrupted E-03 3:39.724. The [coverage matrix](exploratory-coverage.md) links the journals and remaining work. The latest synthetic stay was confirmed and read back, and E03-BUG-01 reproduced. A live conflicting booking POST and associated UI response remain untested.
- [x] Workbook has 35 unique complete cases, all six required layer counts, and eight automation picks with rationales.
- [x] Newman executed all 24 requests, including the seven-request authenticated lifecycle. Six assertions reproduced the documented contract differences or validation findings.
- [x] The exact artificial fixture ran twice on hosted PostgreSQL. Both runs produced the same four required result tables and eight audit result tables.
- [x] Evidence-backed issues cover browser, API and SQL. E03-BUG-01 confirms incorrect availability for an occupied night. Second-booking acceptance remains untested.
- [x] The report includes the one-page strategy and refers to the evidence index.
- [x] Newman CI succeeded on `main` at `6c906e6`. The job reported 74 results, six expected mismatches and zero unexpected failures. [Run 47539575103](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539575103)
- [x] PostgreSQL fixture and queries and the Chromium job succeeded on the same `main` commit. Chromium reported two passed and one skipped. The local Chromium run passed three. [Run 47539435719](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539435719)
- [ ] If CI is required on the final submission commit, verify the workflow jobs at that SHA. Provide the demo credentials through GitHub Actions secrets to exercise TC-017.
- [ ] Record and add the walkthrough URL. The video must be three minutes or less, run the chain live and reproduce the highest-impact issue.
- [ ] Resolve the visible token in the Postman authentication screenshot and approve a plan for the historical password and personal Git email metadata. See the [readiness audit](submission-readiness.md).
- [ ] After approval, publish the intended final revision before 6 December 2026 at 23:59 IST and open the public repository and video links in a private window.

## Local verification commands

From automation on Windows PowerShell:

```powershell
npm ci
npx playwright install chromium
npm run typecheck
node --env-file=.env node_modules/@playwright/test/cli.js test
git -C .. diff origin/main..HEAD --check
git -C .. check-ignore automation/.env automation/reference/take-home_assessment_____qa_engineer__1_.pdf
```

Use Postman Collection Runner with the sanitized environment populated locally. Select requests 05, 06, 07, 10, 11, 12 and 13 in that order for the seven-request walkthrough. Select all items for the full contract run. Run sql/seed.sql and then sql/queries.sql in a PostgreSQL fiddle to reproduce the database evidence.
