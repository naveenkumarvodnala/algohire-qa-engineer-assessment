# Final submission checklist

Reviewed against the original eight-page assessment on 5 December 2026.

- [x] Product brief covers three user types, four workflows, five ranked risks, assumptions and owner questions.
- [ ] Complete three genuine 45–60-minute exploratory sessions, including admin and browser network comparison. The [coverage matrix](exploratory-coverage.md) links the short timestamped passes and remaining scenarios. A live booking succeeded and was visible in the admin calendar. The generic booking error screen was reproduced with a local 409. Matching it to a live 409 remains pending.
- [x] Workbook has 35 unique complete cases, all six required layer counts, and eight automation picks with rationales.
- [x] Newman executed all 24 requests, including the seven-request authenticated lifecycle. Six assertions reproduced the documented contract differences or validation findings.
- [x] The exact artificial fixture ran twice on hosted PostgreSQL. Both runs produced the same four required result tables and eight audit result tables.
- [x] Eleven issues map to reproducible browser, API or SQL evidence. The same-day website observation is reported separately with the proposed minimum-night rule.
- [x] The report includes the one-page strategy and refers to the evidence index. Credentials and tokens in published payloads are blank or redacted.
- [x] TypeScript and three Playwright checks passed in a local rerun. GitHub Actions remains unexecuted.
- [ ] Record and add the walkthrough URL. The video must be three minutes or less, run the chain live and reproduce the highest-impact issue.
- [ ] Approve publication and decide how to remove the historical credential and personal author email from the public branch. Keep the source assessment PDF and local settings outside Git.
- [ ] After approval, publish before 6 December 2026 at 23:59 IST, run the manual workflow if CI evidence is desired, and open the public repository and video links in a private window.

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
