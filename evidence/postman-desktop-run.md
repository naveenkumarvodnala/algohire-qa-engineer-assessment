# Postman desktop checks

Observed on 5 December 2026 (IST) in Postman desktop on Windows. Request numbers refer to the [exported collection](../api/collection.json).

| Request | Observed status | Postman assertions | Elapsed |
| --- | --- | --- | --- |
| 05 Authenticate and start fresh chain | 200 OK | 4/4 passed | 1.24 s |
| 06 Create synthetic booking | 200 OK | 4/4 passed | 1.76 s |
| 08 Missing credentials update | 403 Forbidden | 2/2 passed | 2.06 s |
| 10 Full update with token cookie | 200 OK | 5/5 passed | 278 ms |

Request 08 verified rejection without credentials. Request 10 verified the authenticated update, JSON content type, booking fields, and updated price. The desktop captures omit workspace chrome and taskbar details. The authentication capture also masks the response token. [Authentication](postman-screenshots/API-01-Authentication.png), [create](postman-screenshots/API-02-Create-Booking.png), [unauthorized update](postman-screenshots/API-03-Unauthorized-Update.png), [authenticated update](postman-screenshots/API-04-Update-Booking.png).

The [Newman run](api-run.json) contains the full lifecycle and cleanup evidence from a separate run.
