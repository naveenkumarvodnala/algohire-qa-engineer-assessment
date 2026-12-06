# E-02 Admin authentication and operations

Charter: follow a signed-out visitor into the owner interface, inspect rooms, report and inbox, and compare state before and after logout. Heuristics: owner tour, state transitions, and keyboard navigation. All times are UTC. The Playwright MCP browser used isolated Chrome contexts for authenticated operations. Demo credentials came from the local environment and never enter the evidence. The partial browser window ran from 17:39:37.387 to 17:46:42.689 UTC for 7 minutes 5.302 seconds, with 14 scenario entries. This wall-clock window includes analysis and isolated MCP setup between actions and falls below the required time box.

| Time | Action and observation | Question or follow-up |
| --- | --- | --- |
| 17:39:37 | Opened /admin and reached Login. | How do protected deep links behave in this state? |
| 17:40:03 | Tried rooms, report and inbox deep links. Each ended at Login. A quick Back sample was still hydrating. | Repeat a settled check to distinguish visible chrome from usable admin routes. |
| 17:40:26 | Reloaded the settled login page. Logout was visible in the navbar without Report or Messages links. Only request metadata was collected on the signed-out inbox navigation. | Investigate whether showing Logout on Login is intended. A request status alone does not establish unauthorized access. |
| 17:42:38 | In the signed-out browser, tabbed from Username to Password to Login. Empty credentials produced 401, Invalid credentials and focus still on Login. | Keep the valid session in an isolated browser. |
| 17:42:40 | In the isolated browser, signed in with the official demo inputs. POST /ui-api/auth/login returned 200, then Rooms appeared. | Inspect room rows and edit cancellation without saving. |
| 17:42:42 | Clicking Room 101 reached /admin/room/1. The inventory row was a div with tab index −1. Opened Edit and Cancelled without saving. | Is the detail route reachable by keyboard? Does Cancel discard a typed edit? |
| 17:42:46 | Navigated from December to January in Report, returned with Today, then refreshed. The calendar returned to December. Event text was masked in the screenshot. | Date navigation worked in the sampled state. |
| 17:42:48 | Opened Messages. The response returned 200 with two entries. No message contents were recorded or opened. | Check a controlled GET failure without altering message status. |
| 17:42:49 | Clicked Logout. POST returned 500 and the browser navigated to the public homepage. Both Back and a direct Report link led to Login. | UI-03 reconfirmed. No persistent admin access was observed. |

| 17:44:28 | Tabbed through the inventory interface. The three clickable room rows were unnamed divs with tab index −1 and no focusable children. | Keyboard access to room details via the inventory rows was not found in this tour. |
| 17:44:29 | Typed a synthetic price and used Cancel. Reopening edit showed the typed value. Only a room GET was observed. | Check persistence after a full refresh and use a different unsaved price at mobile width. |
| 17:44:31 | Opened the inbox with a locally injected GET 500. An alert appeared without a generic load screen. | UI behavior under a controlled response. The live inbox was unaffected. |
| 17:46:38 | On a 390-pixel viewport, changed the local price from 100 to 201 and cancelled. Reopening showed 201, while refresh restored 100. Room traffic was GET only. | Confirms the Cancel action leaves a local draft in the form. No inventory change was persisted. |
| 17:46:42 | Measured the room detail page at 390 pixels. Document width matched the viewport, and Edit and the navigation toggle were available. | The sampled detail page fit the viewport. |

Covered signed-out navigation, auth, logout, inventory, calendar and inbox. Skipped shared writes and reading or mutating unrelated bookings and messages. Evidence includes the [signed-out trace](E02-session-mcp.json), [authenticated trace](E02-session-mcp-authenticated.json), [follow-up trace](E02-session-mcp-followup.json), [Cancel verification](E02-session-mcp-cancel-verify.json), [room detail](E02-session-room-detail.png), [masked calendar](E02-session-calendar.png) and [post-logout login](E02-session-post-logout.png).
