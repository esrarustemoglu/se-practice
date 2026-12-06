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

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
