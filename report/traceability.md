# Requirements traceability

Source is the original eight-page Algohire QA Engineer assessment.

| PDF requirement | Status | Evidence or remaining work |
| --- | --- | --- |
| Part 1, p. 2. Three user types, four core flows, ranked five risks, assumptions and owner questions | Delivered | Report Part 1 |
| Part 2, p. 3. Three 45–60-minute sessions, including admin and browser network comparison | Partial | Report Part 2 and the [exploratory matrix](exploratory-coverage.md). Short browser passes captured a live booking, admin calendar read-back, login/logout and UI/API boundary comparisons. Full time boxes remain pending |
| Part 3, p. 3. 35 cases, ten mandatory fields, six minimum counts, eight automation picks | Validated | Workbook contains 35 unique cases distributed 5/5/12/7/3/3 and eight rationales |
| Part 4, pp. 3–4. At least 15 requests and six chained, dynamic token/ID, status/body/header/timing | Executed | Newman evidence and collection. Core chain passes, intentional contract checks expose defects |
| Part 4. Authentication and missing, wrong and wrong-endpoint checks | Executed | Requests 03–05 and 08–12. Report Part 4 |
| Part 4. Three documentation differences and website action replay | Executed | DOC-01–DOC-03, browser network capture and Newman 18–19 |
| Part 5, pp. 4–6. Exact fixture, four hosted PostgreSQL queries, audit, two analogues and top data issue | Executed | Queries Q1–Q4 and A01–A08, audit, API requests 14–17, DATA-01 |
| Part 6, p. 6. Eight genuine issues, two non-obvious, two API, one data | Documented | Evidence-linked UI, API, docs and data issues in report. Non-obvious state and contract findings include UI-03 and DOC-01 |
| Part 7, pp. 6–7. One to two pages covering layers, suites, release checklist, data, flakiness, metrics and five improvements | Delivered | Report Part 7 |
| Bonus, p. 7. Three automated cases and README | Executed | Playwright TC-008, TC-015 and TC-017 passed on Chromium |
| Submission, pp. 7–8. README, report, workbook, API, SQL, evidence, public repo and private-window validation | Local artifacts prepared | GitHub MCP confirms existing repository is public. Content publication requires push approval. Verify public artifacts and video together after publication |
| Walkthrough, pp. 7–8. Three minutes or less, live chain and most important issue | Pending | README has recording outline and video URL placeholder |
| CI addition. GitHub Actions with secrets and artifact upload | Configured locally | Manual workflow. Run pending publication and secret configuration |

## Prioritization

The highest-weight test case and API work (20 each) and SQL and bug evidence (15 each) were prioritized in parallel with low-volume browser observation. The remaining required work is the full exploratory time boxes and the live video, then verification of public links. Playwright and CI are supplemental.
