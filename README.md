# Railyard — Sprint 1 (Train Ticket Booking System)

Front-end build for Sprint 1 covering:
- **US_UI_001** — Train Search & Seat Availability
- **US_UI_002** — Ticket Booking
- **US_UI_003** — Search & Filter Booking History

Plus supporting Login and Registration pages (from 1_PBL_UI) so the whole flow works end to end.

Built with plain **HTML, CSS and JavaScript** — no frameworks, no build tools, no server required.

---

## Folder structure

```
railyard-sprint1/
├── login.html
├── register.html
├── home.html
├── search.html
├── booking.html
├── history.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

---

## How to run it

This is a static site — there's nothing to install or build.

### Option 1: Just open the file (quickest)
1. Unzip the project.
2. Double-click `login.html` (or `register.html` to create an account first).
3. It opens directly in your default browser.

### Option 2: Run with a local server (recommended)
Opening via `file://` works fine here since the app only uses `localStorage`/`sessionStorage`, but a local server avoids any browser quirks with relative paths and is closer to how it'll behave once you add a real backend.

**Using VS Code:**
1. Open the `railyard-sprint1` folder in VS Code.
2. Install the "Live Server" extension.
3. Right-click `login.html` → **Open with Live Server**.

**Using Python (if installed):**
```bash
cd railyard-sprint1
python3 -m http.server 8000
```
Then visit `http://localhost:8000/login.html`.

**Using Node (if installed):**
```bash
npx serve railyard-sprint1
```

---

## Using the app

1. **Register** a new account on `register.html` (username, email, password, confirm password, mobile, Aadhaar — all validated on the spot).
2. **Log in** on `login.html` with that email/password.
3. You'll land on **Home**, with a nav bar to Search Trains and Booking History.
4. **Search Trains** — pick origin, destination and date, then hit Search. Results show live seat counts per class.
5. Click **Book** on any train → choose class → pick a seat → enter passenger details → enter payment details → confirm. You'll get a ticket-stub confirmation with a PNR.
6. **Booking History** — filter by date, train or status, and cancel any confirmed ticket (with a confirmation prompt before it cancels).

---

## Data & storage notes

- There is **no backend yet** — this is the Sprint 1 UI layer only. All data (users, trains, bookings) lives in the browser's `localStorage`, seeded with 6 mock trains on first load.
- Because it's stored in the browser, data is per-browser. Clearing site data / using a different browser resets everything back to the seed state.
- Sessions are tracked via `localStorage` too, so refreshing the page keeps you logged in; **Log out** clears the session.

## What's not in this build

- The 4 **Programming** stories and 3 **SQL** stories from the Sprint 1 backlog (view history via console logic, sort by departure time, find trains with available seats, dynamic seat allocation, and the SQL join/report queries) are separate deliverables — this repo only covers the UI stories.
- Real payment processing, email verification, and a database/API layer are out of scope for Sprint 1 and come in later sprints (per the backlog, the REST API layer arrives in Sprint 4).
