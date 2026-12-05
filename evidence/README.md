# Evidence index

- [E-01 Playwright MCP retest](E01-playwright-mcp.json) — timestamps, browser environment, accessibility snapshots, availability request and intercepted guest booking requests. Screenshots show the [contact form](E01-contact-accessibility.png), [checkout picker](E01-checkout-calendar.png), [reversed checkout](E01-reversed-checkout.png) and [empty guest form](E01-guest-validation.png).

- [Website run](website-run.json) — browser exploration, website availability and replay, logout and form labels. E-01–E-03, UI-01–UI-03 and SITE-01.
- [Contact form](UI-01-contact.png) — visible label paired with DOM evidence.
- [Checkout calendar](SITE-01-calendar.png) — checkout date picker shown during the same-day selection check.
- [Conflict fixture attempt](conflict-run.json) — three future date checks returned no candidate room. No booking POST was sent and no conflict finding was confirmed by this run.
- [Newman run](api-run.json) — requests and responses with elapsed time, selected headers and assertions. API-01, API-02, DOC-01–DOC-03 and SITE-01.
- [Postman desktop checks](postman-desktop-run.md) — four observed authentication and booking checks.
- [SQL run](sql-run.json) — version and required and audit outputs. DATA-01–DATA-03.
- [Local SQL screenshots](sql-screenshots/) — pgAdmin results for Q1–Q4 and A01.
- [Playwright runs](playwright-run.txt) — TC-008, TC-015 and TC-017 on Chromium, including the Page Object Model rerun.

- [Final rerun](final-review.json) — fresh browser, Newman, PostgreSQL and Playwright verification summary.

Credential values and authorization material are omitted or redacted.
