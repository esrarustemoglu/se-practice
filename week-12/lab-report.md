# Week 12 — Lab report

**Name:**Rustemoglu Esra Zhibek
**Group:**Monday 16:00
**Date:**6.12.26

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-08 |
| Baseline commit — Part 1, step 5 | 74b776c |
| Code-based stack (language, framework, test runner) | TypeScript, React (Vite), Vitest |
| Low-code builder | Bolt.new |
| Assistant (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 81fd01d |
| The availability function (file and name) | `src/utils/availability.ts` — `checkAvailability` |
| The booking data the page holds now | Five rooms in `src/data.ts`: **A101** (`b1` 09:00–10:00 CS 201 Lecture, `b2` 13:00–14:00 Faculty Meeting), **B220** (`b3` 10:00–12:00 Physics Lab), **C305** (blocked, 0 bookings), **D110** (`b4` 14:30–15:30 Guest Seminar), and **E002** (0 bookings), defaulting to Room A101, start `10:30`, end `11:30`, and `currentTime = nowMinutes()`. |
| The behaviour I expect, in one sentence | The page checks a selected room against start/end times (`HH:MM`) and the live system clock, returning `available` or `unavailable` with a list of all violated rules (`reasons[]`) without modifying existing bookings. |
### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
none: no test script or test files exist in week-12/app/project yet.

$ npx vitest run
 RUN  v4.1.12 /Users/esrarustemoglu/se-practice/week-12/app/project

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/.git/**
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
/Users/esrarustemoglu/se-practice/week-12/evidence/baseline.png

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student checking Room A-101 availability, I want to enter a future start time (`HH:MM`), a duration in minutes, and whether the room is blocked, so that the system clearly shows whether the room is available with an exact reason code and message without modifying the existing bookings (`B1` and `B2`).

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | **Field:** `start` (`HH:MM` text/time input) compared against `now` (`09:00`). **Rule:** Evaluated at step 2; `start` must be strictly greater than `now`. **Message:** `"Choose a start time later than now."` (`reasonCode: "past_time"`). | **Field:** Start time input (`HH:MM`) compared against current-time input (`09:00`). **Rule:** Evaluated at step 2; `start` must be strictly later than `now`. **Message:** Red banner/status text `"Choose a start time later than now."` (`reasonCode: "past_time"`). |
| SC2 | Duration must be greater than zero and at most 120 minutes. | **Field:** `durationMinutes` numeric input. **Rule:** Step 1 rejects non-whole numbers, `durationMinutes` less than or equal to `0`, or `end` after `24:00` (`invalid_time`: `"Enter a duration from 1 to 120 minutes."`). Step 3 rejects `durationMinutes` greater than `120` (`too_long`: `"A booking can last at most 120 minutes."`). | **Field:** Duration numeric input. **Rule:** Step 1 checks whole number greater than 0 and end at or before `24:00` (`invalid_time`); Step 3 checks duration at most 120 (`too_long`). **Message:** `"Enter a duration from 1 to 120 minutes."` or `"A booking can last at most 120 minutes."` |
| SC3 | Overlapping bookings are unavailable. | **Field:** Requested interval `[start, start + durationMinutes)` checked against fixed `bookings` (`B1 10:00-11:00`, `B2 14:00-15:00`). **Rule:** Step 5 rejects if `start < booking.end` and `end > booking.start` (adjacent intervals touching at `14:00` are allowed). **Message:** `"Overlaps the booking 10:00-11:00."` (`reasonCode: "overlap"`). | **Field:** Requested `[start, end)` window checked against the bookings table/data (`B1 10:00-11:00`, `B2 14:00-15:00`). **Rule:** Step 5 rejects when `start < booking.end` and `end > booking.start`; touching boundaries pass. **Message:** Status card shows `"Unavailable"` and `"Overlaps the booking 10:00-11:00."` (`reasonCode: "overlap"`). |
| SC4 | Blocked room is unavailable. | **Field:** `roomBlocked` (`yes` / `no` select or toggle). **Rule:** Step 4 checks if `roomBlocked === "yes"` before overlap checks. **Message:** `"Room A-101 is blocked."` (`reasonCode: "room_blocked"`). | **Field:** Room blocked dropdown/toggle (`yes` / `no`). **Rule:** Step 4 evaluates `roomBlocked = "yes"` before overlap rules. **Message:** Status card shows `"Unavailable"` and `"Room A-101 is blocked."` (`reasonCode: "room_blocked"`). |
| SC5 | Display a clear decision without changing existing bookings. | **Field:** Read-only result panel showing `isAvailable` (`true` / `false`), `reasonCode`, and `message`, alongside the static list of `B1` and `B2`. **Rule:** Pure evaluation function returns a result object without mutating the `bookings` state array. | **Field:** Read-only decision output block (`isAvailable`, `reasonCode`, `message`) separate from the fixed `B1` and `B2` table. **Rule:** Checking availability computes outputs only and never inserts, updates, or deletes rows in the bookings data. |
| SC6 | Invalid input receives understandable feedback. | **Field:** `start` and `durationMinutes` inputs + validation status banner. **Rule:** Malformed `HH:MM` strings, empty values, decimals, `0`, negative numbers, or durations over `120` return `isAvailable: false` with `invalid_time`, `past_time`, or `too_long` and a clear sentence. | **Field:** Form validation message area and decision banner. **Rule:** Empty, non-integer, out-of-range, or invalid `HH:MM` inputs return `isAvailable: false` with the exact contract `reasonCode` and a plain-language explanation. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | input — a time `HH:MM`, the same day (e.g. `"11:30"`) | `<input type="text">` or `<input type="time">` formatted as `"HH:MM"` | Text/time input field `start` accepting `"HH:MM"` |
| `durationMinutes` | input — a whole number of minutes (e.g. `60`) | `<input type="number" step="1">` parsed as a number | Numeric input field `durationMinutes` |
| `roomBlocked` | input — `yes` / `no` (default `no`) | `<select>` with options `"no"` and `"yes"` (or toggle mapped to `"yes"` / `"no"`) | Dropdown / radio / switch control `roomBlocked` with `"no"` and `"yes"` |
| `now` | input — a time `HH:MM` (`"09:00"` in all tests) | `<input type="text">` / `<input type="time">` defaulted to `"09:00"` | Text/time input field `now` defaulted to `"09:00"` |
| `bookings` | input — fixed list of §3.1 (`B1 10:00-11:00`, `B2 14:00-15:00`), never changed by a check | Read-only constant/state array `[{ id: "B1", start: "10:00", end: "11:00" }, { id: "B2", start: "14:00", end: "15:00" }]` | Static table / collection initialized with `B1 (10:00–11:00)` and `B2 (14:00–15:00)` |
| `isAvailable` | output — `true` / `false` | Rendered boolean badge (`true` -> Available, `false` -> Unavailable) from `result.isAvailable` | Calculated output field / status badge `isAvailable` (`true` / `false`) |
| `reasonCode` | output — one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | Rendered code badge displaying exact `result.reasonCode` string | Calculated output text/tag `reasonCode` displaying the exact contract code |
| `message` | output — the sentence the student sees | Rendered paragraph/alert displaying `result.message` | Calculated output text block `message` displaying the explanation sentence |

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/project/src/utils/validation.ts` (`parseTimeToMinutes`, `validateBookingInputs`) | Parses `HH:MM` strings into minutes from midnight and enforces rules 1–3 (`invalid_time`, `past_time`, `too_long`) before availability checks run. |
| Availability calculation | `app/project/src/utils/availability.ts` (`checkAvailability`) | Evaluates rules 1–6 in exact priority order (`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`) as a pure function without mutating `bookings`. |
| UI display | `app/project/src/App.tsx` (`App`) | Renders the four inputs (`start`, `durationMinutes`, `roomBlocked`, `now`), displays `isAvailable`, `reasonCode`, and `message` in a live status banner, and lists fixed bookings `B1` and `B2` read-only. |

### 4.2 How to run it

```text
cd week-12/app/project
npm install
npm run dev      # starts local dev server at http://localhost:5173
npx vitest run   # runs automated unit tests T1–T8 in src/utils/availability.test.ts
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my React + TypeScript + Vite project (`week-12/app/project`). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

Contract (§3):
- Fixed data: Room A-101 (fictional), Bookings: B1 10:00-11:00 and B2 14:00-15:00, Current time: 09:00 default input, Room status: blocked = no unless yes.
- Inputs: start (HH:MM), durationMinutes (whole number), roomBlocked (yes / no), now (HH:MM, 09:00 in tests), bookings (fixed list, unchanged).
- Outputs: isAvailable (true / false), reasonCode (invalid_time | past_time | too_long | room_blocked | overlap | available), message (clear sentence).
- Rules in exact order:
  1. duration is not a whole number, or <= 0, or end > 24:00 (or invalid HH:MM) -> invalid_time
  2. start <= now -> past_time
  3. duration > 120 -> too_long
  4. roomBlocked === "yes" -> room_blocked
  5. overlaps booking (start < booking.end && end > booking.start; touching endpoints allowed) -> overlap
  6. otherwise -> available
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
1. `src/types.ts` — Shared contract types (`Booking`, `RoomBlocked`, `ReasonCode`, `AvailabilityInput`, `AvailabilityResult`).
2. `src/utils/validation.ts` — Input parsing and validation (`parseTimeToMinutes`, `validateBookingInputs`, handling rules 1–3: `invalid_time`, `past_time`, `too_long`).
3. `src/utils/availability.ts` — Pure deterministic availability rule engine (`checkAvailability`, evaluating rules 1–6 in exact priority order without mutating `bookings`).
4. `src/data.ts` & `src/App.tsx` — Fixed Room A-101 data (`B1 10:00–11:00`, `B2 14:00–15:00`) and responsive UI display (`start`, `durationMinutes`, `roomBlocked`, `now` inputs + `isAvailable`, `reasonCode`, `message` outputs).
5. `src/utils/availability.test.ts` — Automated Vitest suite covering T1–T8 plus edge cases.

Known Limitations:
- In-memory state only: `FIXED_BOOKINGS` is held as a static in-memory array (`src/data.ts`) with no backend persistence, authentication, or multi-room selection, matching the single-room contract in README §3.1.
- Manual `now` clock: `now` defaults to `"09:00"` as an editable input rather than reading the live system clock so that T1–T8 remain deterministic regardless of when the page is opened.
- Same-day window (`00:00`–`24:00`): Intervals extending past `24:00` (`1440` minutes) are rejected with `invalid_time` rather than rolling into the next calendar day.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/project/src/types.ts` | Replaced multi-room `end`-time interfaces with contract types (`RoomBlocked`, `ReasonCode`, `AvailabilityInput`, `AvailabilityResult`). | `accept` | Matches every field name and all six `reasonCode` values in §3.2–§3.3 verbatim. |
| `app/project/src/data.ts` | Replaced 5 sample rooms with frozen `ROOM_NAME = "Room A-101"` and `FIXED_BOOKINGS` (`B1 10:00-11:00`, `B2 14:00-15:00`). | `accept` | Implements the exact fixed fictional data of §3.1 (`B1` and `B2`) without adding extra rooms. |
| `app/project/src/utils/validation.ts` | Created a dedicated validation module (`parseTimeToMinutes`, `formatMinutesToTime`, `validateBookingInputs`) for rules 1–3. | `accept` | Cleanly separates input parsing and boundary validation (`invalid_time`, `past_time`, `too_long`) from rule evaluation and UI. |
| `app/project/src/utils/availability.ts` | Updated `checkAvailability` to take `start` + `durationMinutes` and evaluate rules 1–6 in contract order without mutating `bookings`. | `accept` | Enforces exact rule priority, allows touching intervals (`13:00` + `60` min), and keeps `bookings` read-only. |
| `app/project/src/App.tsx` | Replaced room selector and `endTime` input with `start`, `durationMinutes`, `roomBlocked`, and `now` controls plus `isAvailable`, `reasonCode`, and `message` display. | `accept` | Exposes all four contract inputs and all three contract outputs on a single responsive card while keeping `B1` and `B2` read-only. |
| `app/project/src/utils/availability.test.ts` | Added a new Vitest suite covering cases `T1` through `T8`. | `accept` | Baseline had no test files (`No test files found`); adding automated tests verifies all eight contract cases directly. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
     /Users/esrarustemoglu/se-practice/week-12/evidence/code-desktop.png
     /Users/esrarustemoglu/se-practice/week-12/evidence/code-narrow.png

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (`Smart Campus Room A-101 Checker`) |
| Plan (must be a free one: say so) | Free personal Google account (Google Sheets web app, free tier) |
| Built-in AI used (`no`, or `yes` and for what) | `no` (Gemini in Sheets was not used; formulas were written and verified manually with external chat guidance) |
| Export (what is in `lowcode/`) | `/Users/esrarustemoglu/se-practice/week-12/lowcode/Smart Campus Room A-101 Checker..xlsx` |
### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell `B2` (`start`, formatted as plain text `"HH:MM"`, e.g. `11:30`) |
| Duration control | Cell `B3` (`durationMinutes`, numeric cell accepting whole minutes, e.g. `60`) |
| Room-status control | Cell `B4` (`roomBlocked`, text cell accepting `"no"` or `"yes"`) |
| Current-time control | Cell `B5` (`now`, formatted as plain text `"HH:MM"`, set to `09:00` for all test cases) |
| Bookings data (where B1 and B2 live) | Read-only table in `E1:H3` on the same sheet (`Sayfa1`): row 2 holds `B1` (`Existing Booking B1`, `10:00`–`11:00`) and row 3 holds `B2` (`Existing Booking B2`, `14:00`–`15:00`) |
| Availability workflow (the rules, in order) | Nested `IF` formula in cell `B7` (`reasonCode`) evaluating in exact §3.3 order: (1) non-integer/≤0 duration, malformed `HH:MM`, or `end > 24:00` → `invalid_time`; (2) `start <= now` → `past_time`; (3) `durationMinutes > 120` → `too_long`; (4) `roomBlocked = "yes"` → `room_blocked`; (5) minute-level interval overlap against `B1` (`G2:H2`) and `B2` (`G3:H3`) with touching boundaries allowed → `overlap`; (6) otherwise → `available`. Cell `B6` (`isAvailable`) derives `TRUE`/`FALSE` from `B7`, and cell `B8` (`message`) maps `B7` via `SWITCH`. |
| Expressions or scripts (paste each one) | **`B6` (`isAvailable`):** `=IF(B7="available", TRUE, FALSE)` <br>**`B7` (`reasonCode`):** `=IF(OR(NOT(ISNUMBER(B3)), INT(B3)<>B3, B3<=0, LEN(TEXT(B2,"hh:mm"))<>5, LEN(TEXT(B5,"hh:mm"))<>5, (HOUR(TIMEVALUE(B2))*60 + MINUTE(TIMEVALUE(B2)) + B3) > 1440), "invalid_time", IF((HOUR(TIMEVALUE(B2))*60 + MINUTE(TIMEVALUE(B2))) <= (HOUR(TIMEVALUE(B5))*60 + MINUTE(TIMEVALUE(B5))), "past_time", IF(B3 > 120, "too_long", IF(LOWER(TRIM(B4))="yes", "room_blocked", IF(OR(AND((HOUR(TIMEVALUE(B2))*60+MINUTE(TIMEVALUE(B2))) < (HOUR(TIMEVALUE(H2))*60+MINUTE(TIMEVALUE(H2))), (HOUR(TIMEVALUE(B2))*60+MINUTE(TIMEVALUE(B2))+B3) > (HOUR(TIMEVALUE(G2))*60+MINUTE(TIMEVALUE(G2)))), AND((HOUR(TIMEVALUE(B2))*60+MINUTE(TIMEVALUE(B2))) < (HOUR(TIMEVALUE(H3))*60+MINUTE(TIMEVALUE(H3))), (HOUR(TIMEVALUE(B2))*60+MINUTE(TIMEVALUE(B2))+B3) > (HOUR(TIMEVALUE(G3))*60+MINUTE(TIMEVALUE(G3))))), "overlap", "available")))))` <br>**`B8` (`message`):** `=SWITCH(B7, "invalid_time", "Enter a duration from 1 to 120 minutes.", "past_time", "Choose a start time later than now.", "too_long", "A booking can last at most 120 minutes.", "room_blocked", "Room A-101 is blocked.", "overlap", "Overlaps an existing booking.", "available", "Room A-101 is available.")` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Strict `HH:MM` text-only input enforcement without automatic spreadsheet time coercion (e.g., Sheets auto-converting `"09:00"` into numeric time `09:00:00` or string `"60"` if formatted as plain text) | Formatted `B2`, `B5`, and `G2:H3` as `Plain text` (with leading apostrophe `'`), formatted `B3` as `Number`, and used `TIMEVALUE()` + `LEN(TEXT(...,"hh:mm"))=5` inside the `B7` formula so both text and coerced time values evaluate reliably across T1–T8. |

### 5.4 Incomplete, mocked or simulated

None — all four inputs (`start`, `durationMinutes`, `roomBlocked`, `now`), both fixed bookings (`B1` and `B2`), and all three live formula outputs (`isAvailable`, `reasonCode`, `message`) are real and dynamically computed in Google Sheets across T1–T8 without hard-coded outputs.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | `isAvailable: true`, `reasonCode: "available"`, `"Room A-101 is available 11:30-12:30."` (Vitest + UI) | `PASS` | `B6: TRUE`, `B7: available`, `B8: "Room A-101 is available."` | `PASS` |
| T2 | 10:30, 60 min | Unavailable · `overlap` | `isAvailable: false`, `reasonCode: "overlap"`, `"Overlaps the booking B1 (10:00-11:00)."` (Vitest + UI) | `PASS` | `B6: FALSE`, `B7: overlap`, `B8: "Overlaps an existing booking."` | `PASS` |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | `isAvailable: false`, `reasonCode: "room_blocked"`, `"Room A-101 is blocked."` (Vitest + UI) | `PASS` | `B6: FALSE`, `B7: room_blocked`, `B8: "Room A-101 is blocked."` | `PASS` |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `isAvailable: false`, `reasonCode: "invalid_time"`, `"Enter a valid start time (HH:MM) and a whole duration from 1 to 120 minutes ending by 24:00."` (Vitest + UI) | `PASS` | `B6: FALSE`, `B7: invalid_time`, `B8: "Enter a duration from 1 to 120 minutes."` | `PASS` |
| T5 | 11:30, 121 min | validation error · `too_long` | `isAvailable: false`, `reasonCode: "too_long"`, `"A booking can last at most 120 minutes."` (Vitest + UI) | `PASS` | `B6: FALSE`, `B7: too_long`, `B8: "A booking can last at most 120 minutes."` | `PASS` |
| T6 | 08:00, 30 min | validation error · `past_time` | `isAvailable: false`, `reasonCode: "past_time"`, `"Choose a start time later than now (09:00)."` (Vitest + UI) | `PASS` | `B6: FALSE`, `B7: past_time`, `B8: "Choose a start time later than now."` | `PASS` |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | `isAvailable: true`, `reasonCode: "available"`, `"Room A-101 is available 13:00-14:00."` (Vitest + UI) | `PASS` | `B6: TRUE`, `B7: available`, `B8: "Room A-101 is available."` | `PASS` |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | `FIXED_BOOKINGS` still contains only `B1 (10:00-11:00)` and `B2 (14:00-15:00)` (Vitest + UI) | `PASS` | Table `E1:H3` still contains only `B1 (10:00–11:00)` and `B2 (14:00–15:00)` unchanged | `PASS` |

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 4 | 3 |
| Implementation | 12 | 7 |
| Debugging | 3 | 12 |
| Testing | 4 | 5 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Line-by-line `git diff` across `src/types.ts`, `src/data.ts`, `src/utils/validation.ts`, `src/utils/availability.ts`, `src/App.tsx`, and `src/utils/availability.test.ts`, plus automated `npx vitest run` checks. | Visual cell-by-cell inspection of formulas in `B6:B8` and fixed data in `E1:H3`, plus manual input stepping across `T1`–`T8` (no line-level diff view for formula edits). |
| How it is exported | Source files live directly in `week-12/app/project/src/`; `npm run build` outputs a static production bundle (`dist/`). | Manual download via **File → Download** into `week-12/lowcode/smart-campus-checker.xlsx` and `week-12/lowcode/smart-campus-checker.csv`. |
| How it is version-controlled | Full Git history (`git commit`), atomic commits per task, branching, pull request review, and reproducible rollback (`git checkout`). | Cloud autosave with Google Sheets Version History (`File → Version history`), which cannot be natively diffed or merged in Git except by re-exporting binary `.xlsx` / `.csv` snapshots. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Setup and initial implementation took 10 minutes combined in Google Sheets versus 16 minutes in React + TypeScript, whereas debugging took 12 minutes in Google Sheets versus 3 minutes in React + TypeScript due to locale separators (`;` vs. `,`), plain-text vs. time-value cell coercion (`09:00:00`), and `COUNTIFS` overlap formatting. | `measured` |
| Both builds passed `8/8` acceptance tests (`T1`–`T8`) with `0` unresolved defects, and `npx vitest run` executed all 8 automated code-based checks in 4 ms. | `measured` |
| Building the initial spreadsheet grid felt faster and more immediate than setting up TypeScript interfaces and React components, while editing and debugging a deeply nested single-cell `IF` formula felt more fragile than reading separated TypeScript modules (`validation.ts` and `availability.ts`). | `impression` |

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Inspected `src/App.tsx` and `src/utils/validation.ts` for DOM sinks (`innerHTML` / `dangerouslySetInnerHTML`) and tested non-numeric, negative, and HTML-payload duration inputs (`abc`, `-5`, `<img src=x onerror=alert(1)>`) in both builds. | `ok` | `ok` | Code-based renders `{result.message}` via React JSX auto-escaping (`src/App.tsx`, no `innerHTML`) and rejects `abc`, `-5`, and `<img src=x onerror=alert(1)>` as `NaN`/non-integer with `invalid_time`. Low-code rejects all three via `NOT(ISNUMBER(B3))` / `B3<=0` with `invalid_time` and renders cell text without HTML execution. |
| Permissions and public sharing | Checked local server binding (`localhost:5173`) and Google Sheets **Share** settings (`Share` button top-right). | `ok` | `ok` | Code-based runs locally on `localhost` with no public network exposure. Google Sheets sharing is restricted to my personal Google account only (not "Anyone with the link"). |
| Secrets | Inspected `week-12/app/project/src/`, `.env` files, browser network/storage, Google Sheets formulas (`B6:B8`), and all `evidence/*.png` screenshots for API keys, tokens, or credentials. | `ok` | `ok` | Both builds use static fictional data (`Room A-101`, `B1`, `B2`) with zero API keys, auth tokens, or personal credentials in source code, formulas, or screenshots. |
| Connector access | Checked external network calls/connectors in `week-12/app/project` and external data connectors/Apps Script integrations in Google Sheets. | `n/a` | `n/a` | `n/a` — neither build connects to any external database, API, or third-party connector; both operate strictly on local in-memory/in-sheet data (`B1`, `B2`). |
| Dependency and platform updates (SCA) | Ran `npm audit` in `week-12/app/project` and checked platform patching responsibility for Google Sheets. | `issue` | `ok` | `npm audit` in `week-12/app/project` reported 22 vulnerabilities (2 low, 6 moderate, 13 high, 1 critical) in dev/build dependencies (`vite`, `esbuild`, `rollup`, `postcss`, `cross-spawn`, `brace-expansion`, `minimatch`), fixable via `npm audit fix`. Google Sheets is a managed SaaS platform patched automatically by Google. |
| Safe manual runtime checks (DAST) | Manually typed `abc`, `-5`, and `<img src=x onerror=alert(1)>` into the running local Vite app (`http://localhost:5173`) and my own Google Sheet (`B3`). | `ok` | `ok` | Both running builds remained responsive, executed no injected script (`alert(1)` never fired), preserved `B1` and `B2` unchanged, and returned `isAvailable: false` with `reasonCode: "invalid_time"`. |

**Only my own builds and my own account were tested:** yes
---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | `8/8` | `8/8` | Both builds passed `T1`–`T8` in §6 (`npx vitest run` in 4 ms for code-based; live formula evaluation in Google Sheets for low-code). |
| Build and repair time | `15` min (`12 + 3`) | `19` min (`7 + 12`) | From §7.1: code-based took 12 min implementation + 3 min debugging (`15` min total); low-code took 7 min implementation + 12 min debugging (`19` min total). |
| Customization | Full code control (`TypeScript`, `React`, `Tailwind`) | Constrained to spreadsheet grid, cell formulas, and built-in formatting | Code-based separated `validation.ts`, `availability.ts`, and responsive mobile/desktop UI (`code-narrow.png`); low-code required workarounds for locale separators (`;` vs. `,`) and plain-text vs. time-value coercion (`09:00:00`). |
| Security controls | `5 ok`, `1 issue` (SCA), `1 n/a` | `6 ok`, `1 n/a` | From §8: code-based has JSX auto-escaping and local-only execution, but `npm audit` reported 22 dev-dependency vulnerabilities (2 low, 6 moderate, 13 high, 1 critical); Google Sheets has SaaS-managed patching and private account sharing (`ok`). |
| Versioning / portability | Full Git history, line-by-line diffs, standard TypeScript source | Cloud version history; manual `.xlsx`/`.csv` binary/text export | Code-based lives directly in `week-12/app/project/src/` with atomic Git commits; low-code requires manual export (`smart-campus-checker.xlsx`, `smart-campus-checker.csv`) and cannot be line-diffed in Git. |
| Ongoing cost | `$0` local dev (`$0` static hosting tiers available, maintainer time to patch npm) | `$0` on free personal Google account (subject to Google Workspace/account limits) | Both cost `$0` for this prototype; code-based incurs developer maintenance to run `npm audit fix`, while Google Sheets shifts infrastructure patching to Google. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Attached / pasted evidence:
- §3 Contract: Room A-101 (fictional), fixed bookings B1 (10:00–11:00) and B2 (14:00–15:00), default now = 09:00, roomBlocked = no, exact rule priority: invalid_time -> past_time -> too_long -> room_blocked -> overlap (touching endpoints allowed) -> available.
- §6 Test results: Both builds passed 8/8 cases (T1–T8), including T7 adjacent interval (13:00, 60 min -> available) and T8 non-mutation of B1 and B2.
- §7 Effort numbers: Code-based (React + TypeScript + Vite + Vitest) = 4 min setup, 12 min implementation, 3 min debugging, 4 min testing (total 23 min; build + repair = 15 min). Low-code (Google Sheets, free personal plan) = 3 min setup, 7 min implementation, 12 min debugging, 5 min testing (total 27 min; build + repair = 19 min).
- §8 Security checklist: Code-based = ok on input validation/output handling (JSX auto-escaping, rejects abc, -5, <img src=x onerror=alert(1)>), permissions (localhost only), secrets (none), DAST (ok); n/a on connector access; issue on SCA (npm audit found 22 dev-dependency vulnerabilities: 2 low, 6 moderate, 13 high, 1 critical). Low-code = ok on input validation/output handling, permissions (restricted to personal Google account), secrets (none), SCA (Google-managed platform updates), DAST (ok); n/a on connector access.
```

The answer, unedited:

```text
1. Correctness: Both the React/TypeScript build and the Google Sheets build pass 8/8 acceptance tests (T1–T8), enforcing exact rule ordering, touching-endpoint allowance (T7), and non-mutation of B1 and B2 (T8).
2. Maintainability: The code-based build separates input validation (`validation.ts`), deterministic rules (`availability.ts`), and responsive UI (`App.tsx`) with 4 ms Vitest regression tests, requiring 15 min build-and-repair time (12 + 3). The low-code build concentrates all six rules into a single nested spreadsheet formula in cell `B7`, requiring 19 min build-and-repair time (7 + 12) due to locale separator and time-coercion debugging.
3. Portability: The code-based build is stored as standard TypeScript source files in Git with full line-level history and static bundle output. The Google Sheets build is tied to Google's cloud runtime and requires manual `.xlsx`/`.csv` exports that cannot be line-diffed in Git.
4. Cost: Both prototypes have $0 direct software cost (local Node/Vite vs. free personal Google account), though the code-based build requires ongoing developer time to patch npm dependencies (`npm audit fix`).
5. Security (without assuming low-code is inherently secure): Both builds safely reject malformed and HTML-injected inputs (`abc`, `-5`, `<img src=x onerror=alert(1)>`) without script execution and expose no secrets. However, Google Sheets still carries platform/sharing risks (accidental link-sharing or unverified cell edits), while the code-based build currently has 22 dev-dependency vulnerabilities in `npm audit` (2 low, 6 moderate, 13 high, 1 critical).
6. Unsupported assumptions & observable verification evidence:
   - Assumption that low-code needs no input-type hardening: spreadsheets silently coerce `"09:00"` into numeric time values; verify by inspecting cell formats (`Plain text` vs. `Number`) and testing `abc`, `-5`, and `0` inputs.
   - Assumption that Google Sheets sharing stays private by default over time: verify by checking the Google Sheets Share dialog (`Restricted` vs. `Anyone with the link`) and revision history.
   - Assumption that code-based `npm audit` advisories affect production runtime: verify by inspecting `npm audit` output to confirm whether advisories reside only in dev/build tools (`vite`, `esbuild`, `postcss`) and running `npm audit fix` + `npx vitest run`.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds pass `8/8` acceptance tests (`T1`–`T8`), with code-based taking `15` min (`12 + 3`) build-and-repair time vs. `19` min (`7 + 12`) for low-code. | Verified against §6 (`8/8` `PASS` for both builds) and §7.1 (`12 + 3 = 15` min vs. `7 + 12 = 19` min). | `confirmed` |
| The code-based build has `22` dev-dependency vulnerabilities in `npm audit` (`2` low, `6` moderate, `13` high, `1` critical), while Google Sheets is restricted to a personal Google account. | Verified against §8 SCA row (`npm audit` output in `week-12/app/project`) and §8 Permissions row (Google Sheets Share dialog restricted to personal account). | `confirmed` |
| Spreadsheets silently coerce `"09:00"` into numeric time values, requiring explicit cell-format and `TIMEVALUE()` verification. | Verified during Task 4 debugging in Google Sheets, where `B5` coerced `"09:00"` into `09:00:00` and broke `REGEXMATCH` until formatted as plain text and evaluated via `TIMEVALUE()`. | `confirmed` |
| Accidental link-sharing or unverified cell edits remain a risk in Google Sheets over time if permissions are changed later. | Plausible operational governance risk for shared spreadsheets, though no sharing change or unauthorized edit occurred during our single-account test (§8). | `plausible` |

### 9.4 My recommendation

**Recommended:** code-based 

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
I recommend the code-based (`React + TypeScript + Vite`) build over the low-code (`Google Sheets`) build. Although both passed `8/8` acceptance tests (`T1`–`T8` in §6), the code-based build required less total build-and-repair time (`15` minutes vs. `19` minutes in §7.1) because separating `validation.ts` and `availability.ts` avoided the `12` minutes of debugging spreadsheet locale separators and automatic time-value coercion. Furthermore, the code-based build provides full Git line-by-line diffs, responsive phone layout (`code-narrow.png`), and `4 ms` automated Vitest regression verification, whereas the `22` dev-dependency advisories found by `npm audit` in §8 are straightforward to resolve with `npm audit fix`.
### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| `none` | `python tests/check_comparison.py` passes with zero `FAIL` or `ERROR` checks. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
The AI assistant generated the separated TypeScript architecture (validation.ts, availability.ts, App.tsx, and Vitest tests) and the nested Google Sheets formula for the six priority rules. However, the initial spreadsheet formula failed on my setup: it threw #ERROR! because my sheet used Turkish locale separators (; instead of ,) and referenced a separate Bookings tab instead of G2:H3, and Google Sheets coerced 09:00 into 09:00:00 and treated 60 as text, causing T1 (11:30, 60 min) to return invalid_time and T2 (10:30, 60 min) to return available. I fixed this by formatting B3 as a number, switching to TIMEVALUE() minute math, and personally verifying T1–T8 in both builds plus running npm audit (which found 22 dev-dependency vulnerabilities).
