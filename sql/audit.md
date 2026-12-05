# PostgreSQL fixture audit

Run seed.sql, then queries.sql on PostgreSQL. The assessment clock is 2026-03-01 00:00. The hosted run used PostgreSQL 17.11 on db<>fiddle at 08:04 UTC on 5 December 2026. Full output is in [SQL evidence](../evidence/sql-run.json).

The independent local run on 5 December 2026 used pgAdmin 4 on Windows 10 Pro (build 19045), with the connection labeled PostgreSQL 19. The captured results for Q1–Q4 and A01 matched the expected outputs recorded in the hosted PostgreSQL 17.11 run. [Local execution screenshots](../evidence/sql-screenshots/)

Q1 counts all recorded confirmed bookings linked to a defined room, including defective dates. Q2 groups by guest ID across all statuses. Q3 and Q4 use confirmed positive-length half-open stays. Q4 counts distinct occupied nights.

| Query | Observed rows | Possible cause | Preventive check |
| --- | --- | --- | --- |
| A01 | Room 1, bookings 1 and 2 overlap March 12–14 | Availability checked outside the write transaction | After repairing data, add a GiST exclusion constraint with btree_gist on room equality and overlapping half-open date ranges for confirmed bookings |
| A02 | Booking 7 → guest 42, booking 6 → room 9, message 3 → guest 99, payment 7 → booking 15 | Partial import or unchecked parent deletion | Required foreign keys and explicit retention policy |
| A03 | Booking 3 reversed, 4 zero-night, 5 created after checkout, 8 mixed case status | Missing range checks, backfill, or inconsistent writers | NOT NULL dates, checkout > checkin, canonical status domain, separate backfill validation |
| A04 | Rooms 1 and 6 duplicate 101, room 5 null rate, room 7 zero rate | Duplicate creation or draft publication without price | Unique property/room number and positive published rate if complimentary stays are forbidden |
| A05 | Guests 1 and 4 case-variant email, guest 5 malformed email, guest 3 missing phone | Import or inconsistent form validation | Normalize and validate email. Enforce normalized uniqueness and mandatory phone only if product policy allows |
| A06 | Two identical captures for booking 2 and payment 9 before its booking | Retry without idempotency or import order | Unique provider transaction and idempotency key, plus import reconciliation |
| A07 | Booking 2 net 15,000 vs 7,500 due, booking 8 net 25,000 vs 21,000 due, bookings 7 and 11 paid flags without capture, booking 9 cancelled with retained capture | Duplicate callbacks, stale paid state, wrong amount, or missing refund | Transactional payment ledger, derive paid status, reconcile cancellations against refund policy |
| A08 | Booking 8 recorded 21,000 vs current-rate estimate 19,500 | Rate change, surcharge or quote error | Persist quoted nightly rates and line items. Candidate pending pricing policy |

The highest-impact fixture problem is the room 1 overlap, reported as DATA-01. The independent booking API has no room ID in its booking shape. Its reversed and zero-night requests compare dates with A03.
