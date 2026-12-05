-- Use the PDF fixture in seed.sql. Assessment clock: 2026-03-01 00:00.
-- Interpret confirmed case-insensitively for reporting, and audit spelling separately.
-- A stay covers [checkin, checkout). Invalid or cancelled stays do not occupy nights.

-- Q1. Count and sum recorded confirmed bookings per known room, retaining empty rooms.
SELECT r.id AS room_id, r.room_number, COUNT(b.id) AS confirmed_bookings,
       COALESCE(SUM(b.totalprice), 0) AS total_booked_value
FROM rooms r
LEFT JOIN bookings b ON b.room_id = r.id AND lower(b.status) = 'confirmed'
GROUP BY r.id, r.room_number
ORDER BY r.id;

-- Q2. Find guest records with more than one booking, regardless of booking status.
SELECT g.id AS guest_id, g.firstname, g.lastname, COUNT(*) AS booking_count
FROM guests g JOIN bookings b ON b.guest_id = g.id
GROUP BY g.id, g.firstname, g.lastname
HAVING COUNT(*) > 1
ORDER BY g.id;

-- Q3. Return rooms without a valid confirmed stay overlapping either requested night.
SELECT r.id AS room_id, r.room_number
FROM rooms r
WHERE NOT EXISTS (
    SELECT 1 FROM bookings b
    WHERE b.room_id = r.id AND lower(b.status) = 'confirmed'
      AND b.checkout > b.checkin
      AND b.checkin < DATE '2026-03-14' AND b.checkout > DATE '2026-03-12'
)
ORDER BY r.id;

-- Q4. Count distinct occupied March nights per room to avoid double-counting overlap.
WITH march AS (
    SELECT DATE '2026-03-01' + day_offset AS night
    FROM generate_series(0, 30) AS month_days(day_offset)
), occupied AS (
    SELECT DISTINCT b.room_id, m.night
    FROM bookings b JOIN march m ON m.night >= b.checkin AND m.night < b.checkout
    WHERE lower(b.status) = 'confirmed'
)
SELECT r.id AS room_id, r.room_number, COUNT(o.night) AS nights_booked
FROM rooms r LEFT JOIN occupied o ON o.room_id = r.id
GROUP BY r.id, r.room_number
ORDER BY r.id;

-- A01. Identify pairs of confirmed bookings with a positive overlap on a known room.
SELECT a.room_id, a.id AS booking_a, b.id AS booking_b,
       greatest(a.checkin, b.checkin) AS overlap_from,
       least(a.checkout, b.checkout) AS overlap_until
FROM bookings a JOIN bookings b ON a.room_id = b.room_id AND a.id < b.id
JOIN rooms r ON r.id = a.room_id
WHERE lower(a.status) = 'confirmed' AND lower(b.status) = 'confirmed'
  AND greatest(a.checkin, b.checkin) < least(a.checkout, b.checkout)
ORDER BY a.room_id, a.id, b.id;

-- A02. Find missing foreign keys across bookings, payments and messages.
SELECT 'bookings.room_id' AS relation, b.id AS row_id, b.room_id AS missing_id
FROM bookings b LEFT JOIN rooms r ON r.id = b.room_id WHERE r.id IS NULL
UNION ALL
SELECT 'bookings.guest_id', b.id, b.guest_id
FROM bookings b LEFT JOIN guests g ON g.id = b.guest_id WHERE g.id IS NULL
UNION ALL
SELECT 'payments.booking_id', p.id, p.booking_id
FROM payments p LEFT JOIN bookings b ON b.id = p.booking_id WHERE b.id IS NULL
UNION ALL
SELECT 'messages.guest_id', m.id, m.guest_id
FROM messages m LEFT JOIN guests g ON g.id = m.guest_id WHERE g.id IS NULL
ORDER BY relation, row_id;

-- A03. Flag impossible dates, inconsistent status values and post-stay creation.
SELECT id, checkin, checkout, created_at, status,
       checkout <= checkin AS invalid_stay,
       status NOT IN ('confirmed', 'cancelled') AS noncanonical_status,
       created_at::date >= checkout AS created_on_or_after_checkout
FROM bookings
WHERE checkout <= checkin OR status NOT IN ('confirmed', 'cancelled')
   OR created_at::date >= checkout
ORDER BY id;

-- A04. Identify duplicate room numbers and missing or nonpositive nightly prices.
SELECT id, room_number, price_per_night
FROM rooms
WHERE price_per_night IS NULL OR price_per_night <= 0
   OR room_number IN (SELECT room_number FROM rooms GROUP BY room_number HAVING COUNT(*) > 1)
ORDER BY id;

-- A05. Flag duplicate normalized email, malformed email and missing contact phone.
SELECT id, email, phone IS NULL AS missing_phone
FROM guests
WHERE phone IS NULL OR email !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$'
   OR lower(trim(email)) IN (SELECT lower(trim(email)) FROM guests GROUP BY 1 HAVING COUNT(*) > 1)
ORDER BY id;

-- A06. Find exact duplicate charges and charges timestamped before their booking.
SELECT 'duplicate charge' AS reason, min(p.id) AS payment_id, p.booking_id, COUNT(*) AS copies
FROM payments p
WHERE p.kind = 'charge' AND p.status = 'captured'
GROUP BY p.booking_id, p.amount, p.paid_at HAVING COUNT(*) > 1
UNION ALL
SELECT 'payment before booking', p.id, p.booking_id, 1
FROM payments p JOIN bookings b ON b.id = p.booking_id
WHERE p.paid_at < b.created_at
ORDER BY reason, payment_id;

-- A07. Compare recorded deposits and booking totals with net captured payments.
WITH payment_totals AS (
    SELECT booking_id,
           SUM(CASE kind WHEN 'charge' THEN amount WHEN 'refund' THEN -amount ELSE 0 END) AS net
    FROM payments WHERE status = 'captured' GROUP BY booking_id
)
SELECT b.id, b.status, b.totalprice, b.depositpaid, COALESCE(p.net, 0) AS net_captured
FROM bookings b LEFT JOIN payment_totals p ON p.booking_id = b.id
WHERE (b.depositpaid AND COALESCE(p.net, 0) <= 0) OR p.net > b.totalprice
   OR (lower(b.status) = 'cancelled' AND p.net > 0)
ORDER BY b.id;

-- A08. Compare recorded booking prices against current room rates for valid stays.
SELECT b.id, b.totalprice, (b.checkout - b.checkin) * r.price_per_night AS current_rate_value
FROM bookings b JOIN rooms r ON r.id = b.room_id
WHERE b.checkout > b.checkin
  AND b.totalprice <> (b.checkout - b.checkin) * r.price_per_night
ORDER BY b.id;
