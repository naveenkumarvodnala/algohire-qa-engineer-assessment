# Exploratory coverage

## Reviewer summary

| Charter and heuristic | Strongest observation | Scope |
| --- | --- | --- |
| **E-01 · Guest journey and boundaries** | A checkout before check-in produced a −1-night quote totaling −£60 and still offered Reserve Now. | The quote and enabled control were observed. No reversed booking was submitted. [Journal](../evidence/E01-session-journal.md) · [Quote](../evidence/E01-session-reversed-price-visible.png) |
| **E-02 · Admin tour and state transitions** | After Cancel, reopening the room editor showed the prior draft. Refresh restored the original price. | The sampled traffic contained only room GETs. The observation concerns the editor draft. [Journal](../evidence/E02-session-journal.md) · [Retest](../evidence/E02-session-mcp-cancel-verify.json) |
| **E-03 · UI/API and overlap boundaries** | The website returned an occupied room for shorter or partly overlapping stays, and the UI offered it for the contained second night. | One synthetic booking was confirmed. Acceptance of a second booking remains untested. [Journal](../evidence/E03-session-journal.md) · [Recorded UI offer](../evidence/E03-session-booked-room-offered.png) |

### E-03 overlap controls

On 5 December 2026, a synthetic booking occupied room 1 from 13 April to checkout on 15 April 2027. The booking returned HTTP 201 and the public room calendar contained the stay. The availability requests below returned HTTP 200. Expected availability assumes checkout releases the room that day.

| Search in April 2027 | Expected room 1 | Returned room IDs | Assessment |
| --- | --- | --- | --- |
| 13–15 · Exact stay | Excluded | 2, 3 | Expected |
| 14–15 · Contained night | Excluded | 1, 2, 3 | Occupied room offered in the UI |
| 14–16 · Partial overlap | Excluded | 1, 2, 3 | Occupied room returned by the API |
| 15–16 · Adjacent stay | Included | 1, 2, 3 | Expected |

[Full eight-range comparison](../evidence/E03-session-mcp.json) · [Booking confirmation](../evidence/E03-session-booking-confirmed.png) · [Calendar screenshot](../evidence/E03-session-occupied-room-calendar.png)

On 6 December, a read-only retest found the prior stay missing from room 1's public calendar response. All three replayed ranges returned room 1. The retest had no occupied fixture to compare and does not establish the current behavior for an overlapping booking. [Read-only follow-up](../evidence/E03-fixture-recheck.json)

## Session timing

The original assessment requires three chartered 45–60 minute sessions. The December 5 passes below were shorter. Each JSON log records actual UTC timestamps. Passes were interleaved and elapsed time between them is excluded from session duration.

## Latest coverage

### E-01 mobile keyboard contact follow-up

On 6 December 2026, at 390 × 844 in Chromium, Tab reached all five contact fields and Submit. Enter displayed a confirmation after one synthetic submission because the interception targeted the wrong endpoint. The live response status was not captured. On the repeat, the browser intercepted all writes and returned a controlled 400 to POST `/ui-api/message`. All five values stayed populated, focus stayed on Submit, and no error text appeared in the contact section during the sample. The live rejection experience remains untested. These short follow-up checks are outside the charter time boxes. [Keyboard sequence and controlled response](../evidence/E01-keyboard-contact-followup.json)

### Sequential Playwright MCP follow-up

All three passes remain partial against the 45–60 minute requirement. Times are actual recorded browser windows on 5 December 2026 in UTC. Counts are scenario entries, including follow-up diagnostics. The E-03 interruption and the attempt without recoverable timing are excluded.

| Charter | Start and finish | Recorded time | Entries and outcome |
| --- | --- | --- | --- |
| E-01 | 17:32:05.257–17:38:41.459 | 6:36.202 | 21. Mobile keyboard and touch, UI-01 and UI-02, reversed and zero-night quotes, locally intercepted guest/contact errors and recovery. [Journal](../evidence/E01-session-journal.md) |
| E-02 | 17:39:37.387–17:46:42.689 | 7:05.302 | 14. Signed-out routing, authentication, room details, edit/reopen/refresh, calendar, inbox, and UI-03. Shared inventory writes were skipped. [Journal](../evidence/E02-session-journal.md) |
| E-03 | 17:47:42.378–17:51:05.322 and 17:53:23.865–17:53:40.645 | 3:39.724 | 13. Live one-booking fixture, eight overlap boundaries, public calendar read-back, and controlled errors. [Journal](../evidence/E03-session-journal.md) |

E-01 reconfirmed E01-BUG-01 through the displayed −1-night, £−60 quote. Empty or malformed guest details and a second activation while pending reached locally intercepted POSTs, which expands E01-BUG-02 client-side evidence. Live invalid guest payloads and cancellation of a confirmed booking remain untested.

E-02 reconfirmed UI-03. Keyboard focus skipped the clickable inventory rows on the sampled path. Reopening a cancelled edit restored the typed draft, whereas refreshing restored the original price. Only room GETs were observed. Shared writes and unrelated records were skipped.

E-03 reconfirmed E03-BUG-01 with a new synthetic two-night booking. Both one-night intervals and both partial overlaps offered the occupied room. Exact and fully containing searches excluded it. No second live booking POST was sent. The prior March fixture yielded no availability difference during this pass, and a fresh live zero-room result was not observed.

| Charter | Scenario | Status | Outcome and evidence |
| --- | --- | --- | --- |
| E-01 | Catalogue, navigation, refresh, Back and responsive layout | Completed for sampled screens | Catalogue showed three rooms with prices, features and descriptions. All three images loaded in the settled check. Reservation survived refresh. Back restored the homepage's default dates. Mobile homepage rendered at 390 × 844 and the navigation sweep reached booking controls. [Date and navigation log](../evidence/E01-E03-date-boundaries.json), [quote](../evidence/E01-reservation-quote.json), [mobile](../evidence/E01-mobile-retest.png), [keyboard](../evidence/E01-keyboard-mobile.json) |
| E-01 | Same-day, reversed, past, month and year boundaries, repeated searches | Completed for sampled dates | Browser sent all sampled ranges and got 200. UI reflected returned room IDs. Earlier checkout confirmed E01-BUG-01. [Browser network](../evidence/E03-availability-retest.json), [date and navigation log](../evidence/E01-E03-date-boundaries.json) |
| E-01 | New booking, quote, confirmation and read-back | Completed | One live booking for 10–12 March 2027. £100 × 2 nights plus £40 fees = £240. HTTP 201 and matching confirmation dates. Report calendar showed the synthetic guest and dates. Availability excluded the room for the exact stay. Cancellation remains untested. [Booking network](../evidence/E01-booking-retest.json), [confirmation](../evidence/E01-booking-result.png), [admin calendar](../evidence/E02-admin-operations.json) |
| E-01 | Guest validation and duplicate click | Partial | All-empty, each missing field, malformed email and phone, whitespace, long name and double-click covered with intercepted booking requests. Every case dispatched at least one request, and the double-click dispatched two. Live server validation and duplicate-write behavior remain untested. [Controlled booking log](../evidence/E01-E03-controlled-booking.json) |
| E-01 | Contact and accessibility | Partial | UI-01 and UI-02 reconfirmed. All-empty and malformed-email attempts intercepted for contact. The mobile contact keyboard tour reached Submit on 6 December. The complete keyboard-only reservation path remains open. [Contact log](../evidence/E01-contact-retest.json), [accessible date snapshots](../evidence/E03-availability-retest.json) |
| E-01 | Change dates on selected room | Completed for sampled action | A drag selection changed the quote from one night at £140 to three at £340. The URL did not change and the action sent no website API request. [Date change](../evidence/E01-reservation-date-change.json), [quote screenshot](../evidence/E01-reservation-date-change.png) |
| E-01 | Cancellation | Untested | Cancellation of the owned record was left pending |
| E-02 | Auth, protected routes, refresh, logout and Back | Completed for sampled states | Three invalid forms returned 401, valid login returned 200, refresh retained access and logout returned 500. Back and direct report navigation led to Login. [Auth log](../evidence/E02-admin-retest.json), [post-logout screenshot](../evidence/E02-login-after-logout.png) |
| E-02 | Inventory and public consistency | Partial | Admin and public unfiltered room API responses matched for three IDs, room numbers, types, rates and features. Empty create dispatched an intercepted POST. The later pass sampled room detail and Cancel without saving. A saved edit remains untested. [Operations log](../evidence/E02-admin-operations.json), [local create attempt](../evidence/E02-admin-details.json) |
| E-02 | Calendar and messages | Partial | Calendar moved from December to January and March. March displayed the synthetic booking. Refresh returned to December. Inbox GET succeeded and aggregate count was one. A controlled inbox GET failure showed an alert in the later pass. Individual messages, filters, calendar errors and inbox empty state remain pending. [Operations log](../evidence/E02-admin-operations.json) |
| E-03 | Availability network and replay | Completed for sampled ranges | Logged Fetch/XHR in Chromium across navigations, disabled cache in CDP for the targeted comparison, and compared paths, query parameters, status, JSON summaries, timing and room links. Same-day and reversed requests returned rooms. [Network log](../evidence/E03-availability-retest.json), [booked-room replay](../evidence/E03-booked-room-comparison.json) |
| E-03 | Calendar-to-public overlap | Completed | Room 1 appeared for one night wholly inside the confirmed stay and was excluded for the exact two-night range. Browser UI followed the one-night response. [Overlap trace](../evidence/E03-overlap-and-empty.json), [screenshot](../evidence/E03-overlapping-night.png) |
| E-03 | Empty availability | Partial | Historical requests returned zero live rooms. Fresh controlled empty JSON rendered zero links with the generic catalogue heading. Fresh live empty UI remains untested. [Historical](../evidence/conflict-run.json), [controlled empty result](../evidence/E03-controlled-empty.png) |
| E-03 | Booking success and failure | Partial | Live 201 compared with confirmation and calendar. Local 400, 401, 403, 404, 409, 500, timeout and unexpected HTML tested. Live booking conflict UI remains unconfirmed. [Booking traffic](../evidence/E01-booking-retest.json), [controlled failures](../evidence/E01-E03-controlled-booking.json), [local 409 screenshot](../evidence/E03-session-controlled-overlap-409-retry.png) |

## Manual work for the full time boxes

- **E-01, feature tour and boundary analysis.** Time one 45–60 minute pass from the first browser action to the last. On desktop and in mobile emulation, keyboard through navigation, dates, room cards, the reservation form and contact fields. Recheck focus indicators and change dates on a room detail calendar. Re-run the date boundaries with future dates available at execution. Record the current validation focus and field feedback. For any new valid booking, use a single synthetic submission on a free interval and match the response to the admin calendar. If a cancellation control exists, exercise it only against the exact owned record and verify availability afterward.
- **E-02, owner tour and state transitions.** Time a separate 45–60 minute pass. In a clean context, deep-link to rooms, report and messages while signed out. Watch login, refresh and logout responses with published credentials stored locally. Open room details and edit/cancel without saving changes to shared inventory. Use owned fixture data in an isolated copy to exercise actual room writes and inbox read/unread, empty and failure states. Match a synthetic calendar booking to the public availability response at both boundaries.
- **E-03, boundary analysis and UI/API comparison.** Time a separate 45–60 minute pass with DevTools Network open, Preserve log and Disable cache enabled, and Fetch/XHR selected. Replay the exact browser availability GET and compare the list with displayed room links. Use a naturally unavailable interval or a seeded local instance. In an isolated instance, create one owned booking and exercise an overlapping attempt to capture the real rejection together with the UI. Repeat local failure cases if necessary. Strip credentials, cookies, tokens and guest records from exports before saving them. Record actual start and finish, covered and skipped scenarios, surprises and questions with evidence links.

## Coverage before the new passes

| Charter | Scenario group | Baseline state | Evidence or remaining work |
| --- | --- | --- | --- |
| E-01 | Catalogue, details, booking navigation | Partial | Desktop catalogue and reservation form observed. Refresh, back, mobile and image checks pending |
| E-01 | Stay boundaries | Partial | Same-day and earlier checkout picked. Future one-night and multi-night, past dates, month and year transitions, search repeat and room date changes need follow-up |
| E-01 | Booking and persistence | Partial | Two-night quote observed. Fresh owned booking, confirmation, persistence and availability recheck pending |
| E-01 | Guest validation | Partial | Empty and malformed email caused locally intercepted attempts. Server response and remaining inputs untested |
| E-01 | Contact and accessibility | Partial | UI-01 and UI-02 reconfirmed. Keyboard, mobile and form validation pending |
| E-02 | Sign-in and logout | Partial | Invalid and valid login and logout 500 observed. Empty inputs, separate credential failures, refresh, direct routes and browser Back pending |
| E-02 | Rooms, calendar and inbox | Partial | Destinations opened. Read-only inspection and cross-surface comparison pending |
| E-02 | Shared room changes | Blocked | Write coverage depends on owned inventory and a safe restoration path |
| E-03 | Browser availability and replay | Completed for baseline | Valid browser call matched the displayed room types and replay. Same-day variation returned 200 |
| E-03 | Boundary and error handling | Partial | Booking conflict response exists in historical evidence. Matched browser failure and the remaining boundary and controlled failure scenarios pending |

Sources include [website run](../evidence/website-run.json), [E-01 follow-up](../evidence/E01-playwright-mcp.json), and [historical conflict run](../evidence/conflict-run.json).
