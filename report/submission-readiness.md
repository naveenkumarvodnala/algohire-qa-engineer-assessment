# Submission readiness review

The submission artifacts are on `submission-clean`. The three timed exploratory sessions, walkthrough, and history remediation remain open. [Submission checklist](submission-checklist.md) · [Requirements traceability](traceability.md)

## Credential and privacy review

| Historical exposure | What remains |
| --- | --- |
| Demo API response token in `evidence/postman-screenshots/API-01-Authentication.png`, introduced by `6922395` | The current screenshot masks the token and preserves HTTP 200 and the 4/4 assertion count. The original remains reachable from both branch histories. Token validity was not verified. Invalidate it if the demo service supports it. |
| Plaintext demo password in `automation/tests/admin.spec.ts` at `8da8b22` | Both branch histories contain this commit. The current Playwright code uses environment variables. |
| Non-noreply author or committer email addresses | Both branch histories include these addresses. Earlier Postman captures also display a personal workspace label, which the current captures crop out. |

The cleanup reviewed 29 locally reachable commits, 150 unique text, PDF and workbook objects, and all current evidence PNGs. Text scans covered the known fallback, common key and JWT formats, and literal hex token assignments. The current code match was a Newman environment lookup key. This review covers local Git objects and current screenshots. It leaves remote-only refs, cached copies, and credential validity unverified. Removing historical objects would require a separately authorized remediation across affected refs or publication from a new sanitized repository.

## Validation

- Local Playwright TypeScript check and all three Chromium tests passed on 6 December 2026.
- The Newman runner passed its loopback verification for known mismatches, fixed behavior, an outage, and missing credentials. This was a mock-service run. The [recorded live run](../evidence/api-run.json) supplies the earlier service results.
- An isolated PostgreSQL 19 run completed the seed count, Q1–Q4 and A01–A08 with `ON_ERROR_STOP`. The validation transaction was rolled back.
- Local checks resolved 157 Markdown link destinations, parsed 32 JSON files and verified 35 workbook test IDs. The rebuilt nine-page PDF body matches the Markdown in order after removing page footers and normalizing whitespace.
- GitHub Actions results for `main` at `6c906e6` remain the verified hosted results. Newman reported 74 results and six expected mismatches. The Chromium job passed two tests and skipped the credentialed TC-017 case. PostgreSQL 17 ran the fixture and queries. [Newman run](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539575103) · [Chromium and PostgreSQL run](https://github.com/naveenkumarvodnala/algohire-qa-engineer-assessment/actions/runs/47539435719)

## Exploratory work and walkthrough

The exploratory journals preserve three short charter windows plus follow-ups. Complete one 45–60-minute session per charter and record actual start and finish, environment, heuristic, actions, findings and deliberate skips. The E-03 evidence shows an occupied room offered for partial overlaps. Acceptance of a second live booking remains untested. The controlled 409 and recovery traces document UI behavior under an injected response. [Exploratory coverage](exploratory-coverage.md) · [Evidence index](../evidence/README.md)

The video must show the live API chain and reproduction of the selected issue within three minutes. Add the accessible video URL and verify it and the intended repository revision in a private browser window. [Walkthrough script](walkthrough-script.md)
