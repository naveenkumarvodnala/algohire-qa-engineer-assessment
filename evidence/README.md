# Evidence index

## Sequential Playwright MCP exploratory passes

These were partial charter windows on 5 December 2026. The E-03 interruption gap is excluded. Browser journals contain observed timestamps, decisions and follow-ups. Controlled responses are labeled in the traces.

| Charter | Browser window | Journal and evidence |
| --- | --- | --- |
| E-01 · Guest journey | 6:36.202, 21 entries | [Journal](E01-session-journal.md), [network and actions](E01-session-mcp.json), [negative quote](E01-session-reversed-price-visible.png), [keyboard](E01-session-keyboard-dismissal.png), [controlled booking error](E01-session-controlled-booking.png) |
| E-02 · Admin | 7:05.302, 14 entries | [Journal](E02-session-journal.md), [signed-out trace](E02-session-mcp.json), [authenticated trace](E02-session-mcp-authenticated.json), [Cancel verification](E02-session-mcp-cancel-verify.json), [post-logout login](E02-session-post-logout.png) |
| E-03 · UI/API comparison | 3:39.724, 13 entries over two windows | [Journal](E03-session-journal.md), [network and actions](E03-session-mcp.json), [confirmation](E03-session-booking-confirmed.png), [occupied-room calendar](E03-session-occupied-room-calendar.png), [controlled 409](E03-session-controlled-overlap-409-retry.png) |

## Exploratory follow-up on 5 December 2026

Pass durations below are recorded browser windows rounded to the nearest second. The passes were short and interleaved. Cross-charter logs are listed once.

| Pass | Evidence | Duration |
| --- | --- | --- |
| E-01 keyboard and mobile | [Focus and viewport log](E01-keyboard-mobile.json), [keyboard](E01-keyboard-retest.png), [mobile](E01-mobile-retest.png) | 3 s |
| E-01 reservation and quote | [Room and form log](E01-reservation-quote.json), [quote](E01-reservation-quote.png) | 5 s |
| E-01 room date change | [Calendar selection and quote update](E01-reservation-date-change.json), [updated quote](E01-reservation-date-change.png) | 2 s |
| E-01 live booking | [POST, confirmation and exact-range availability](E01-booking-retest.json), [confirmation](E01-booking-result.png) | 11 s |
| E-01 contact | [Controlled form attempts and image/label inspection](E01-contact-retest.json), [form](E01-contact-retest.png) | 27 s |
| E-01 contact keyboard follow-up, 6 December | [Keyboard path and controlled 400](E01-keyboard-contact-followup.json) | Separate from charter windows |
| E-01 / E-03 dates | [Past, year-end, month-end, one-night, multi-night and Back](E01-E03-date-boundaries.json) | 22 s |
| E-01 / E-03 controlled booking | [Guest input, double-click and failure variants](E01-E03-controlled-booking.json), [local 409](E03-mocked-conflict.png) | 38 s |
| E-02 authentication | [Signed-out routes, invalid and valid login, refresh, logout](E02-admin-retest.json), [Login after logout](E02-login-after-logout.png) | 21 s |
| E-02 operations | [Room comparison, calendar read-back and inbox summary](E02-admin-operations.json) | 26 s |
| E-02 room creation control | [Locally intercepted empty room create](E02-admin-details.json) | 21 s |
| E-03 availability | [Repeat, same-day and reversed live requests](E03-availability-retest.json), [reversed search](E03-reversed-availability.png) | 8 s |
| E-03 owned booking boundaries | [Live read-only comparisons](E03-booked-room-comparison.json) | 12 s |
| E-03 overlap and empty list | [Live one-night overlap and separate controlled empty case](E03-overlap-and-empty.json), [live room result](E03-overlapping-night.png), [controlled empty result](E03-controlled-empty.png) | 14 s |

See the [coverage matrix and manual follow-up](../report/exploratory-coverage.md) for remaining work.

## Earlier evidence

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

The current Postman authentication image masks the response token. See the [readiness review](../report/submission-readiness.md) for historical exposures.
