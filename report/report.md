# Algohire QA Engineer assessment
Shady Meadows B&B, Restful-booker, and PostgreSQL fixture | 5 December 2026

## Part 1 — Product brief

The public site lets guests discover rooms and reserve a stay, and gives prospective guests a way to contact the owner before committing. The owner uses the admin area to manage inventory, reservations and inquiries.

- Booking guest: compare rooms and rates, choose dates, reserve an available room, and retain clear evidence of the reservation.
- Prospective guest with access needs: assess room features, ask about accessibility or check-in, and get enough information to decide whether to book.
- Owner or front-desk operator: update room inventory and prices, consult the booking calendar, and triage guest inquiries without affecting unrelated reservations.

The public flow starts at the room catalogue or availability search. A guest chooses check-in and checkout, opens an eligible room, supplies contact details, reviews the stay and submits. A confirmation should reflect the committed stay. Contact starts at the home form, where the visitor submits identifying and message fields and expects acknowledgement. The owner signs in at /admin, edits room details, looks up bookings by room and date, reviews messages and signs out. Room changes should propagate to public inventory and pricing.

1. Double booking. Two confirmed guests can arrive for one room. Look at concurrency, half-open stay boundaries and conflict recovery.
2. Lost booking or false confirmation. Payment or a confirmation without a committed stay leaves the guest stranded. Compare visible confirmation, API response and persisted state.
3. Incorrect rate or balance. Inconsistent pricing and non-idempotent payments can produce a dispute or duplicate collection.
4. Admin state or stale inventory. A stale public room list can sell unavailable inventory. A failed logout can leave operations exposed on a shared workstation.
5. Inaccessible booking and contact controls. Missing names or keyboard support can prevent guests from booking or asking for help.

Assumptions. Checkout releases inventory that day. A stay is at least one night, and property-local dates are authoritative. A confirmation indicates the inventory write succeeded. A room number uniquely identifies a physical unit within this property. The assessment database is an independent fixture.

Questions for the owner. What time zone and check-in cutoffs apply? Can rates change after a quote? Are bookings guaranteed once shown as confirmed? What are cancellation and refund policies? When should private rooms disappear from public view after an edit? Can guests share an email? Are phone and name restrictions policy requirements? What accessibility level and browsers are supported?

## Part 2 — Exploratory charters and observed coverage

The planned time box is 45–60 minutes for each charter. The browser passes below were shorter and are recorded as preliminary work. UTC timestamps are in the evidence. Target was the public practice site, running on Chromium 159.0.8154.6 on Windows build 19045 with 1440 × 900 viewport and Asia/Kolkata browser time zone.

### E-01 — Guest room discovery and booking

Charter. Tour the home page, contact form, availability and room navigation, then follow one owned synthetic booking through confirmation and recovery. Use a feature tour and boundary analysis. Observed the room catalogue, date fields, contact DOM, two-night price quote and guest form. The message label pointed at a different ID and the date controls had no associated labels. Three date ranges for the isolated conflict fixture returned no available rooms. No booking POST was attempted in that run. Mobile and contact writes remain pending. Ask whether contact submission should move focus to the first invalid field.

**Playwright MCP follow-up, 5 December 2026.** A targeted retest on Windows 10 build 19045, headless Chrome 158.0.8127.91, 1440 × 900, Asia/Calcutta. The evidence records UTC timestamps and the HTTP responses. The home page opened and Reserve Now exposed the four guest fields (**Passed**). The date and contact accessibility findings were **Reconfirmed** as UI-01 and UI-02. Same-day availability was **Reconfirmed** as SITE-01, pending confirmation of the minimum-night rule. The checkout picker also accepted a date before check-in (**New**, E01-BUG-01). Empty fields and a malformed email each triggered an attempted booking POST (**Needs investigation**, E01-BUG-02). Playwright intercepted both POSTs locally. Server validation, successful booking and confirmation were **Not Tested**. This follow-up was a short retest within E-01 and did not complete the charter's planned time box. See [Playwright MCP evidence](../evidence/E01-playwright-mcp.json).

### E-02 — Admin access and inventory operations

Charter. Follow the owner tour through sign-in, room management, calendar, inbox and sign-out. Use state-transition testing to compare signed-out, signed-in and post-logout behavior. Invalid credentials returned 401 with visible feedback. Valid credentials returned 200 and Room navigation appeared. The Report and Messages destinations opened at /admin/report and /admin/message. Logout returned 500 on repeated attempts. Room edit, deletion, detailed booking-calendar checks and the owned-message lifecycle remain pending.

### E-03 — Network comparison

Charter. Compare advertised availability with the site API network response and replay the GET with the same dates, then vary a date boundary. Use browser Network instrumentation in Playwright and boundary thinking. At 08:17 UTC, the valid browser request and immediate replay agreed with the displayed room types in the evidence. The same-day variation returned 200 with five rooms. The checkout calendar also let us select the check-in day. Handoff reports a 409 for an overlapping booking. The conflict rejection is expected. The associated error-screen candidate still needs matched evidence.

### Additional browser passes, 5 December 2026

E-01 used a feature tour and boundary analysis on Windows 10 with Chrome 158, at 1440 × 900 and an emulated 390 × 844 viewport. The catalogue showed three priced rooms, descriptions and amenities. The reservation retained the quote after refresh, and browser Back reset the home dates. One synthetic booking at £240 returned 201 and displayed the 10–12 March 2027 stay. The same-range availability excluded room 1 after submission, and the admin calendar showed the synthetic guest for those dates. The open question is whether a guest can change or cancel a confirmed stay. Cancellation was skipped. Missing and malformed guest inputs and a rapid double-click were intercepted locally.

E-02 used an owner tour and state transitions in Chromium 159.0.8154.6 on Windows 10 at 1440 × 900. Empty credentials and separate username and password failures each returned 401. Valid login returned 200 and survived refresh. Direct report and inbox routes required login. Logout again returned 500, while browser Back and report access after logout returned to Login. Three unfiltered room records agreed across the admin and public responses. The reports calendar moved between months, showed the owned booking in March and returned to December on refresh. Inbox navigation returned 200 and the response contained one message. The empty room create attempt was intercepted locally. Shared inventory changes and unrelated messages were skipped. An owner question remains about whether calendar month selection should survive refresh.

E-03 used browser network instrumentation and boundary analysis. The room IDs in the live response matched reservation links on the dates sampled. A one-night range inside the confirmed stay unexpectedly still offered room 1, while the exact booked range excluded it. See E03-BUG-01. The empty room list and booking 400, 401, 403, 404, 409, 500, timeout and unexpected HTML responses were tested with local interception. The injected 409 produced the generic page error. A live conflict paired with that screen remains unconfirmed. The open question is whether all partial overlaps should be filtered by the same rule as an exact overlap.

The passes used Asia/Calcutta or Asia/Kolkata browser time. The evidence JSON records individual start and finish timestamps. They were short, interleaved passes and the three 45–60-minute charters remain incomplete. See report/exploratory-coverage.md and evidence/README.md for scenario status, session records and manual follow-up.

### Sequential Playwright MCP follow-up

E-01 recorded 21 scenario entries from 17:32:05.257 to 17:38:41.459 UTC (6:36.202). Desktop, mobile keyboard and touch investigations reconfirmed the unnamed contact textarea and date fields. The reversed stay led to a −1-night quote with a £−60 total. A same-day stay showed zero nights and £40 in fees. The empty guest form and a repeated activation dispatched requests intercepted before reaching the server. A controlled booking rejection led to a generic error and Reload cleared the date parameters. See evidence/E01-session-journal.md.

E-02 recorded 14 entries from 17:39:37.387 to 17:46:42.689 UTC (7:05.302). Playwright MCP used an isolated authenticated browser and official demo credentials from the local environment. Logout again returned 500 and post-logout access returned to Login. Keyboard focus skipped the sampled clickable room rows. A typed price survived Cancel and reopening the editor, while refresh restored the original price. Only room GETs were observed. No shared inventory, unrelated bookings or messages were changed. See evidence/E02-session-journal.md.

E-03 recorded 13 entries over 17:47:42.378–17:51:05.322 and 17:53:23.865–17:53:40.645 UTC (3:39.724). The interruption gap is excluded. A synthetic booking for 13–15 April 2027 returned HTTP 201 and its dates appeared in the public calendar response. For that room, exact and fully containing searches excluded it, while contained one-night and partial overlaps offered it. The public room view showed the Unavailable marker and an enabled Reserve Now. No second live booking POST was attempted. The generic error and loss of dates on Reload were observed with a separate intercepted 409. See evidence/E03-session-journal.md.

These were genuine AI-assisted browser passes below the required duration. No charter is marked complete. See report/exploratory-coverage.md for the remaining checks.

The exploratory coverage matrix provides a reviewer summary and a four-range comparison for E03-BUG-01. A read-only follow-up on 6 December found the prior synthetic stay absent from the public calendar. All three replayed searches included room 1. Without the occupied fixture, the follow-up did not establish current overlap behavior. See evidence/E03-fixture-recheck.json.

On 6 December, the E-01 mobile keyboard follow-up reached all five contact fields and Submit at 390 × 844. The first run displayed a confirmation after one synthetic submission when interception targeted the wrong path. Its live response status was not captured. The repeat intercepted POST /ui-api/message and returned a controlled 400. All fields retained their values, focus stayed on Submit, and no error text appeared in the contact section during the sample. See evidence/E01-keyboard-contact-followup.json.

## Part 4 — API evidence

The independent Restful-booker and the website have separate base URLs. The exported collection uses dynamic token and booking variables; Newman evidence records status, elapsed time, selected headers, assertion results and sanitized bodies.

In the chain, POST /auth returned 200 with a token for valid input and 200 with a Bad credentials JSON reason for a deliberately invalid username and password. A GET sent to /auth returned 404. The token cookie authorized a full PUT; valid HTTP Basic auth authorized PATCH and preserved the original fields. A PUT with no credentials and a PUT with an invalid token each returned 403. Deletion by the token cookie returned 201 and subsequent read returned 404. The current run owns every booking it modifies.

Both reversed and zero-night dates were echoed unchanged on successful independent API creation. Each generated booking was cleaned up. See API-01 and API-02 below. The website availability replay and date variation are requests 18 and 19 in the collection. These exercise the website service with records distinct from Restful-booker.

The official apidoc at https://restful-booker.herokuapp.com/apidoc/index.html was checked against its api_data.js endpoint descriptions and examples. D01, D02 and D03 each compare a separate documented claim with the live response. The full 24-request run reported six contract assertion failures. The authenticated lifecycle succeeded.

## Part 5 — PostgreSQL results

Run the exact fixture in seed.sql, then queries.sql on PostgreSQL. The hosted evidence contains output from PostgreSQL 17.11. Q1 retains all seven defined rooms and counts the normalized confirmed status. Q2 finds guest IDs 1, 2 and 6 with two bookings each. Q3 returns room IDs 2, 3, 4, 5 and 7. Q4 returns 5, 3, 0, 3, 0, 1 and 0 distinct occupied nights in room-ID order. Rooms are identified by primary key because the seed repeats room number 101. The synthetic audit guide explains the interpretation, findings and candidate business rules.

## Part 6 — Evidence-backed issues

For website cases, use the browser environment in Part 2 and evidence/website-run.json. For Restful-booker cases, use Newman on Node v20.19.0 on Windows, UTC timestamps, evidence/api-run.json. For data cases, use PostgreSQL 17.11 on db<>fiddle with the assessment fixture and evidence/sql-run.json. Severity concerns observed impact; priority is the proposed remediation order.

### E01-BUG-01 — Checkout picker accepts a date before check-in

- **Module:** Guest Booking · Availability
- **Severity:** Medium · **Priority:** P1
- **Environment:** Windows 10 build 19045, headless Chrome 158.0.8127.91, 1440 × 900, Asia/Calcutta, 5 December 2026.
- **Steps to reproduce:** Open the home page. With check-in set to 5 December 2026, open the checkout picker and select 5 December. Click Check Availability, reopen checkout and select 4 December.
- **Expected result:** A checkout date before check-in is disabled or rejected with clear feedback so the form retains a valid date order.
- **Actual result:** The picker marked 4 December enabled and accepted it while check-in stayed at 5 December. The follow-up clicked Check Availability. The live GET used checkin=2026-12-05 and checkout=2026-12-04, returned 200, and displayed three matching room links.
- **Evidence:** [Checkout screenshot](../evidence/E01-reversed-checkout.png), [live response](../evidence/E03-availability-retest.json) and [search result](../evidence/E03-reversed-availability.png).
- **Status:** Reconfirmed at the picker and availability search. Booking write validation for reversed dates was untested.

### E01-BUG-02 — Guest form attempts to submit empty fields and a malformed email

- **Module:** Guest Booking · Guest details
- **Severity:** Low (proposed) · **Priority:** P2 (proposed)
- **Environment:** Windows 10 build 19045, headless Chrome 158.0.8127.91, 1440 × 900, Asia/Calcutta, 5 December 2026.
- **Steps to reproduce:** Open the Single Room reservation for 10–12 March 2027 and click Reserve Now to reveal the guest form. Click Reserve Now with the form empty. Fill the name and phone fields with synthetic values, enter `invalid-email` in Email, and click Reserve Now again.
- **Expected result:** For client-side validation, show field-level feedback and prevent submission until the required fields and email format are valid.
- **Actual result:** Both attempts dispatched `POST /ui-api/booking`. The email field used a text input and the browser reported the fields as valid. Follow-up intercepts confirmed dispatch for each missing field and malformed phone. A double-click dispatched two intercepted requests.
- **Evidence:** [Empty guest form screenshot](../evidence/E01-guest-validation.png), [initial trace](../evidence/E01-playwright-mcp.json) and [controlled variants](../evidence/E01-E03-controlled-booking.json).
- **Status:** Confirmed client-side dispatch. Live validation and duplicate persistence were untested.

### E03-BUG-01 — Availability offers a room for a night inside a confirmed stay

- **Type and environment:** Functional integration issue. Chrome 158 on Windows 10 build 19045, 1440 × 900, Asia/Calcutta, 5 December 2026. Admin read-back used Chromium 159.0.8154.6.
- **Reproduction:** Select a free room and reserve two consecutive nights with synthetic guest data. The observed fixture was room 1 for 10–12 March 2027. Confirm HTTP 201 and find the corresponding report event. Search for the exact stay, then search for 11–12 March with Check Availability. Repeat the GET for 10–11 March and test the checkout boundary with 12–13 March.
- **Expected:** The room is excluded from each search covering either occupied night. It can reappear for a stay starting on checkout day. This follows the assessment's checkout inventory assumption and the website's confirmed dates.
- **Actual:** The exact two-night GET excluded room 1. Both contained one-night GETs returned 200 with room 1. For 11–12 March the UI also displayed its reservation link. The room appeared for the checkout-day control as expected.
- **Severity high, priority P1:** Guests can pursue a reservation for a room shown as confirmed for that night. The investigation used read-only comparisons after booking. A second live booking POST was untested, so second-booking acceptance or rejection remains unconfirmed. The locally injected 409 supports the separate UI error observation.
- **Evidence:** [201 and confirmation](../evidence/E01-booking-retest.json), [report calendar](../evidence/E02-admin-operations.json), [five boundary comparisons](../evidence/E03-booked-room-comparison.json) and [live UI evidence](../evidence/E03-overlapping-night.png).

### UI-01 — Contact Message textarea has no accessible name | Confirmed accessibility

Open home, go to Contact, inspect the Message textarea in the accessibility tree. Expected: the visible label provides the control's accessible name. Actual: the tree reports an unnamed textbox; the label targets message while the input ID is description. Severity medium, P1 because a screen-reader user may be unable to identify the required field. Evidence: UI-01-contact.png and website-run.json, Public contact form accessible name.

### UI-02 — Availability dates lack accessible names | Confirmed accessibility

Open home and inspect both calendar text inputs. Expected: each control is named for its visible Check In or Check Out label. Actual: both inputs lack associated labels, aria-label and aria-labelledby. Severity medium, P1 because the pair becomes hard to distinguish using assistive technology. Evidence: website-run.json, dateFields.

### UI-03 — Logout POST returns a server error after successful sign-in | Confirmed state transition

Sign in with the published demo credentials and verify the Rooms link. Click Logout while watching the Network log. Expected: the server acknowledges logout, or the product explains failure. Actual: POST /ui-api/auth/logout returned HTTP 500 repeatedly and navigation went to the home page. Browser Back and direct report navigation showed Login. Severity medium, P2 because the UI masks the server error and leaves operators without explicit outcome feedback. Evidence: website-run.json and E02-admin-retest.json.

### SITE-01 — Same-day availability is selectable and returns a room list | Confirmed behavior, proposed validation rule

Open home and click Check Availability. Replay its GET to /ui-api/room, then set checkout equal to checkin. Open the checkout calendar and select the check-in day. Expected under the proposed minimum-night rule: block the invalid range with actionable feedback. Actual: the variation returned HTTP 200 and a room list, and the checkout selector accepted that day. Severity medium, P1 if the owner confirms the minimum-night rule at search. We did not submit a same-day booking. Evidence: website-run.json, SITE-01-calendar.png and Newman request 19.

### API-01 — Create accepts a reversed stay | Confirmed functional validation

POST /booking with check-in 2027-03-10 and checkout 2027-03-09 using request 14. Expected: a booking requires checkout after check-in; return a validation error. Actual: HTTP 200 with a booking ID and unchanged reversed dates. Severity high, P1 because invalid intervals can corrupt downstream availability calculations. Evidence: requests 14–15; the synthetic record was deleted.

### API-02 — Create accepts a zero-night stay | Confirmed functional validation

Repeat create using identical 2027-03-10 dates, request 16. Expected: the at-least-one-night rule rejects the boundary. Actual: HTTP 200, an ID and the same check-in and checkout. Severity medium, P1 because a paid or confirmed stay can consume zero nights. Evidence: requests 16–17; the synthetic record was deleted.

### DOC-01 — Checkout lower-bound filter omits a qualifying stay | Confirmed documentation mismatch

Create the chain record ending 2027-03-12. Filter by its unique surname alone, then add checkout=2027-03-11. Expected: the documented greater-than-or-equal checkout predicate includes the record. Actual: the control returned booking 3681, then adding the date returned HTTP 200 and an empty JSON array. Severity medium, P1 because a consumer can silently miss records in date-based reconciliation. Evidence: API run, 06–07 and D00–D01.

### DOC-02 — URL-encoded booking read returns an implementation error with HTTP 200 | Confirmed documentation mismatch

Use the created booking ID and GET /booking/{id} with Accept: application/x-www-form-urlencoded. Expected: a URL-encoded booking as shown in the Get Booking example. Actual: HTTP 200, text/html, body "formurlencoded is not a function". Severity medium, P1 because successful status can lead clients to accept an unusable representation. Evidence: API run, D02.

### DOC-03 — Create accepts a booking without documented required additionalneeds | Confirmed documentation mismatch

Send the valid create payload with additionalneeds omitted. Expected: the Create Booking parameters show additionalneeds as required. Actual: HTTP 200 with a created booking and no such field. Severity low, P2 because clients may unnecessarily block requests or misinterpret a missing field. Evidence: API run, D03–D04 including cleanup.

### DATA-01 — Two confirmed stays overlap on room 1 | Confirmed data, highest-impact fixture issue

Load seed.sql and execute A01. Expected: at most one confirmed stay occupies the same physical room on any night, considering checkout day free. Actual: bookings 1 and 2 occupy room 1 from March 12 through the morning of March 14. Severity high, P0 because the operator has committed the same room to two guests and must find alternative accommodation. Investigate concurrent check-then-insert; enforce a PostgreSQL exclusion constraint after correcting existing records. Evidence: sql-run.json, A01 row.

### DATA-02 — Booking 2 has two identical captured charges | Confirmed data

Load the fixture and run A06 and A07. Expected: a charge action is idempotent and net collection matches the approved amount unless there is a documented exception. Actual: two captures of 7,500 at the same timestamp give a net 15,000 against a 7,500 total. Severity high, P1 because of potential double collection. Evidence: sql-run.json, A06 and A07; proposal in sql/audit.md.

### DATA-03 — Booking, payment and message references are orphaned | Confirmed data

Load the fixture and run A02. Expected: child rows have their required parents. Actual: bookings 6 and 7 reference unknown room and guest IDs, payment 7 points at booking 15, and message 3 points at guest 99. Severity high, P1 because administration, reconciliation and customer support can omit or misroute records. Evidence: A02 rows and sql/audit.md.

## Part 7 — Test strategy

Use a pyramid with many fast unit tests, a smaller layer of API and database integration tests, and a narrow set of browser end-to-end checks. Add manual exploratory sessions alongside the pyramid for ambiguous workflows and usability. Unit-test range boundaries, leap days, rate math, status transitions and client validation. API/DB integration should verify concurrent booking arbitration, authenticated state transitions, conflict responses, idempotent writes and transaction consistency. Keep browser checks for guest booking and confirmation, admin room changes reaching the public listing, keyboard accessibility and visible failure recovery.

Smoke after deployment: home and availability respond, one known free fixture is returned in a controlled environment, one synthetic booking is created/read/deleted, admin login/rejection is coherent, and credentials remain out of artifacts. Regression: date overlap and checkout boundary, race protection, pricing and cancellation, duplicate submission, stale admin changes, inquiry inbox, keyboard accessibility and representative Chromium/Firefox mobile and desktop paths. Release checklist: verify acceptance criteria, audit migrations and rollback, run smoke and critical regression, confirm evidence for resolved P0/P1 items, document any remaining exposure and obtain owner sign-off.

Create data per run with unique labels and keep dynamic IDs for cleanup. Prefer a dedicated seeded environment for destructive/concurrent tests. On shared environments, use a minimal serial run, never modify someone else's data, and record resets as environmental failures. Save only sanitized diagnostics, keep retries visible, and classify each failure as product, test or environment before moving it out of the gate.

Track these three first: (1) critical smoke pass rate by build, with skipped and environment failures visible, (2) escaped booking and payment defect trends by severity, and (3) first-attempt flaky-test rate to make CI confidence measurable.

1. Booking overlap: enforce half-open date ranges and single transactional write with an overlap exclusion constraint. Medium effort, very high guest impact.
2. Payment consistency: add provider idempotency keys and automated capture reconciliation. Medium effort, high financial value.
3. Booking conflict recovery: return a structured conflict reason and retain recoverable form input. Medium effort, high conversion value.
4. Accessible fields: associate labels, check error announcements and add keyboard coverage. Low effort, high usability value.
5. Shared data churn: add one dedicated seedable test instance and routine fixture cleanup. Medium effort, high reproducibility value.

## Verification and AI use

Codex drafted case text, generated artifacts and automated checks. GitHub MCP verified public repository metadata and prior workflow status. I verified the workbook counts, ran browser and Newman checks, and captured hosted SQL results from the original synthetic fixture. Pending work is identified in the traceability matrix.
