# Codex instructions — Algohire QA Engineer take-home

Read `docs/ASSESSMENT_CONTEXT.md` before planning or modifying this repository. The authoritative requirements are the original 8-page Algohire QA Engineer assessment PDF; if unavailable locally, ask the user to supply it. Do not silently treat this context summary as a replacement for the source PDF.

## Mission
Complete a defensible, reproducible QA take-home submission by **2026-12-06 23:59 IST**. Prioritize required parts and evidence over bonus automation. The final repository must be public, accessible, and contain no tokens, passwords, real personal data or secrets. Do not push after the deadline.

## Operating rules
- Use **synthetic data only**. Shared practice environments reset without warning; minimize request volume (a few hundred calls total), avoid load testing, security attacks, scraping and disruption.
- Never invent execution results, bugs, screenshots, API/documentation mismatches or SQL query outputs. Mark each finding as **observed**, **candidate**, **not tested** or **confirmed**. Separate API rejection (often correct) from UI error-handling defects.
- Capture environment (OS, browser/version, device/viewport, date/time/timezone), exact steps, request and response, expected behavior and evidence path for every finding.
- Keep tests isolated, repeatable, low-volume and tolerant of shared-data resets. Do not assume stable booking IDs.
- Treat Playwright tests currently in `automation/tests/admin.spec.ts` as unverified scaffolding. Inspect live DOM and adjust selectors; don't assert they passed without execution.
- Credentials must come from environment variables. **Do not hardcode any password, including published demo passwords, in committed files.** Never commit .env or token values.
- Before edits, inspect existing files. Use concise, meaningful commits. Update README progress and evidence index as real results accumulate.
- Never claim a real defect without reproducible evidence. The site and Restful-booker API are separate services.
- When blocked by missing screenshots, PDF, runtime or permissions, state exactly what is missing and continue on independent tasks.

## Suggested order
1. Verify existing repo and requirements; secure credentials handling.
2. Finish 35 test cases and exploratory charters/results.
3. Build 15+ Postman requests and 6+ chained flow with assertions and evidence.
4. Implement SQL schema/seed and four required queries; audit anomalies.
5. Consolidate 8+ real evidence-backed issue reports and 1–2 page strategy.
6. Produce report PDF and README; optional 3 passing Playwright tests; video <=3 minutes; verify links.
