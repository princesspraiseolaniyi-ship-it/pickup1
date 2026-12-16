# PICKUP website

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it (VS Code)
**Option A (Node installed):** open a terminal in this folder and run `npm start`. The site opens at http://localhost:8000/locations.html
**Option B (Python installed):** `python3 -m http.server 8000`, then open http://localhost:8000/locations.html
**Option C:** install the "Live Server" VS Code extension, right-click `locations.html`, choose "Open with Live Server".

Staff console: http://localhost:8000/ops.html (no login yet, see below).

## Customer journey
locations → index (route) → activate → verify → property → ready → dashboard
dashboard → reminders | report → report-sent | extra-booking → extra-checkout → extra-confirmed
Returning customers use signin → dashboard. Booking details are kept in the browser (`js/store.js`).

## Folders
- `*.html` pages, `css/` (`base.css` shared + one file per page), `js/` (`config.js`, `store.js`, `layout.js`), `assets/`

## Demo mode (important)
`js/config.js` has `demo: true`. Until you connect a backend:
- OTP codes are NOT checked, property lookup is a sample match, reports and reminder settings are saved only in this browser.
- Payments are NOT processed. Checkout saves the booking as "awaiting payment" and the status page says so.
- Nothing ever shows "paid" unless `verifyEndpoint` returns `paid` for the payment reference.

## To go live you need a backend for
1. OTP send/verify (WhatsApp/SMS). 2. Estate code and property lookup. 3. Saving reports and reminders.
4. Payments: your server creates the Paystack/Flutterwave transaction (amount set server-side, never in the browser) and returns `{authorization_url}`; set `paymentEndpoint`. Set the provider callback to `extra-confirmed.html?reference=...` and expose `verifyEndpoint` (GET `?reference=`) returning `{status:"paid"|"failed"|"pending"}` after verifying with the provider.
5. Staff login and live data for `ops.html` (it is open to anyone who knows the URL; do not deploy it publicly as is).
Card details are never collected by this site.
