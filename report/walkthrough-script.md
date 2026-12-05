# Assessment walkthrough script

Target runtime is 2 minutes 45 seconds. The assessment asks for a video of three minutes or less, a live chained API run with an explanation of its assertions, and a live reproduction of the most important issue.

Before recording, open the Postman Runner with requests 05, 06, 07, 10, 11, 12 and 13 selected in order. Set the published demo credentials in local values. Keep request bodies, authorization headers, environment values, raw authentication responses and the console out of frame. In a second tab, load the supplied synthetic fixture in PostgreSQL and leave audit query A01 ready to run. Use the Runner results and query output as the visible evidence.

| Time | Screen action and narration |
| --- | --- |
| 0:00–0:15 | **Start the Runner live.** “I’m running seven dependent requests against the independent Restful-booker API. This run creates one synthetic booking and cleans up that record.” |
| 0:15–0:55 | **Keep the Runner results in view.** “Authentication checks the status and that a token exists. Create captures the booking ID. Read-back checks that the record belongs to this run and that its fields match. Full update uses the token cookie. The partial update uses Basic authentication and checks that unchanged fields stay intact.” |
| 0:55–1:30 | **Expand assertion names and outcomes.** “The collection checks HTTP status, response fields, JSON Content-Type where expected, and the configured response-time bound. The delete targets the same ID. The final GET expects 404 to verify cleanup.” Show the actual outcomes. If the chain fails because of transient shared state, stop and record a fresh complete take after diagnosing the failure. |
| 1:30–2:25 | **Run A01 live in PostgreSQL.** “DATA-01 is my highest-impact finding. These are the assessment’s synthetic records. The query joins confirmed bookings for the same room and checks that each check-in is before the other checkout. That preserves checkout-day turnover. The result shows booking IDs 1 and 2 both occupying room 1 over 12–14 March 2026. Two confirmed reservations for the same room and night can leave one guest without a room.” |
| 2:25–2:45 | **Keep the overlap row visible.** “I would reject overlapping confirmed stays at the database boundary, with an application message that lets the guest select another room.” Stop recording. |

Check the exported runtime and inspect it for visible credentials, tokens, notifications and personal data. Upload to Drive or Loom with viewer access. Open the video and public repository in a private window before adding the link to the README and assessment form.
