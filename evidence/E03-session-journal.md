# E-03 Network inspection and API comparison

Charter: compare website room and booking behavior with the browser's own Fetch/XHR requests. Heuristics: boundary analysis, state transitions and UI/API comparison. Playwright MCP used CDP to disable cache for the targeted comparisons and retained sanitized records across navigations. All times below are UTC. The verified windows were 17:47:42.378–17:51:05.322 and 17:53:23.865–17:53:40.645, totaling 3 minutes 39.724 seconds across 13 scenario entries. The interruption gap is excluded. This pass did not meet the required time box.

| Time | Action and observation | Question or follow-up |
| --- | --- | --- |
| 17:47:42 | Enabled Chromium network capture. The default availability GET returned 200. The two room IDs matched the public room links. | Replay exactly and recheck the prior synthetic booking range. |
| 17:48:00 | A browser replay matched the default search. The old March fixture range and every adjacent or contained interval returned room 1. | The earlier difference was not present for that fixture in the current response. Establish a fresh, owned interval. |
| 17:48:21 | Picked 13–15 April 2027 in the public calendar. The browser GET returned room 1 among three available rooms; the detail page quoted £240. | Create a single synthetic stay, capture its confirmation, then use read-only comparisons. |
| 17:48:38 | Submitted once. POST /ui-api/booking returned 201 with the requested room and dates; the confirmation displayed 13–15 April. | Which boundary shapes hide that occupied room? |
| 17:48:56 | Sent eight read-only comparisons. Both adjacent controls offered room 1. Exact and full-containing ranges excluded it. Both contained one-night ranges and both partial overlaps offered it. | Behavior is consistent with filtering on full containment in these samples. Server implementation is unverified. |
| 17:49:17 | Searched 14–15 April through the page. The live GET returned room 1 and the UI displayed its reservation link. Following it showed an Unavailable block and a Selected block in the same week, with Reserve Now enabled. | E03-BUG-01 reproduced with the new owned fixture. No second write attempted. |

| 17:49:56 | Refreshed the dated room detail. The live room and calendar GETs returned 200, the occupied marker remained in April, and Reserve Now stayed enabled. | Read back the exact owned dates using the observed calendar GET. |
| 17:50:17 | Injected a local availability GET 503. All room links cleared and no explicit alert appeared. A live retry returned 200 and one room. | The controlled error looked like an empty result. Compare against a broader live search. |
| 17:50:34 | Searched 5 December–16 April through the UI. The live response still returned room 3, and the matching link was visible. | No naturally empty live response was established. |
| 17:50:49 | Replayed the room calendar GET and retained only the matching synthetic date interval. HTTP 200 contained 13–15 April. | Confirms the booked dates independently of the availability filter. |
| 17:51:04 | Compared local timeout and unexpected HTML responses. The previous link stayed visible and no alert appeared in the samples. | Separate the stale-list response from the 503 empty-list behavior. |
| 17:51 | The turn ended during the controlled conflict check. A screenshot file was saved, but the structured result and exact browser action timestamps could not be recovered. | Excluded this attempt and gap from duration and scenario totals. Reran once with local interception. |
| 17:53:23 | Repeated the controlled 409 on 14–15 April. The POST was intercepted. The UI showed the generic load error with Reload and Back. | This does not establish a live conflict response or acceptance of a second booking. |
| 17:53:38 | Chose Reload after the controlled 409. The reservation page reloaded without either date and without the price summary or Reserve Now. | Reproduced the earlier controlled recovery behavior with a different injected status. |

Covered live search, one synthetic booking, read-back, overlap boundaries and controlled errors. Skipped a live conflicting POST, a fresh live zero-room result, and any cleanup of unrelated records. Evidence: [network journal](E03-session-mcp.json), [owned booking confirmation](E03-session-booking-confirmed.png), [live room offer](E03-session-booked-room-offered.png), [public room calendar](E03-session-occupied-room-calendar.png), [controlled conflict](E03-session-controlled-overlap-409-retry.png) and [controlled recovery](E03-session-controlled-recovery.png).
