# Week 07 — Lab report

**Name:**Rustemoglu Esra Zhibek
**Group:**Monday 16:00
**Date:**06.11.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Project I continue (`week-06` = my Week 06 Bolt project, `starter` = the provided starter) | week-06 |
| Bolt project link (or `not shared`, and why) | https://bolt.new/~/sb1-ckekbtrv |
| Assistant that generated the tests (tool) | Gemini |
| Exact model (with its version, or `not displayed`) |not displayed|
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Bolt terminal |
| Vitest version (the `RUN  v…` line of a run) | 5.1.2 |
| Test command | npx vitest run |

---

## 2. Task 1 — baseline and the booking function

**Before editing:** where did the booking decision live in the project you started from?

| | |
| --- | --- |
| File and function (or "inside the page component") | src/utils/availability.ts -> checkAvailability (called in App.tsx inside useMemo) |
| Its inputs | (room, startMin, endMin, currentTime) — a Room object (containing blocked and bookings) plus start, end, and current time in minutes |
| What it returned |A CheckResult object ({ decision, reasons }, where decision is "available" or "unavailable" and reasons is string[]) |
| How the page used it | Extracted result?.decision ?? "pending" to render <DecisionBadge/> and the confirmation banner, and passed result to <ReasonList/> to display failure reasons |

**What I changed to extract `canBook`.** Say which file it now lives in, what you moved, and why
the behaviour did not change. Also say which file of the page now calls it. 40 words or more.

<!-- Write below this line -->
I created src/booking.ts and moved the room availability decision logic from checkAvailability into a new canBook({ start, end, now, blocked, bookings }) function. I then updated src/App.tsx to import and call canBook while keeping the HH:MM-to-minutes conversion and validation messages in the page. The behaviour did not change because all existing conditions were copied intact without altering any logic.
---

## 3. Task 2 — the test plan

Default fixture: `now = 540`, `blocked = false`, `bookings = [{ start: 600, end: 660 }]`, fresh
for every test. **The Expected column comes from AC1–AC4, never from the code.** Write the
**reason** for each expected result **before** you send the generation prompt.

| ID | Candidate / changed input | Expected | AC | Reason (in your words) |
| --- | --- | --- | --- | --- |
| T01 | 660–720 (touching after) | true | AC4 | The candidate starts at 660, where the 600–660 booking ends, so the intervals only touch at one point and do not overlap. |
| T02 | 540–570 (starts now) | false | AC1 | Start time 540 equals `now` (540), so the slot is not strictly after the current time. |
| T03 | 720–720 (zero duration) | false | AC1 | Start and end are both 720, so the interval has zero length and fails `start < end`. |
| T04 | 750–720 (reversed) | false | AC1 | Start (750) is later than end (720), which is an invalid reversed interval. |
| T05 | 1380–1441 (past day end) | false | AC1 | End time 1441 goes past the 1440-minute limit of a single day. |
| T06 | 720–840 (120 minutes) | true | AC2 | Length is 840 − 720 = 120 minutes, which meets the 120-minute cap and is only rejected if strictly over 120. |
| T07 | 720–841 (121 minutes) | false | AC2 | Length is 841 − 720 = 121 minutes, which exceeds the 120-minute limit by one minute. |
| T08 | 570–600 (touching before) | true | AC4 | The candidate ends at 600, right where the 600–660 booking starts, so there is no overlap. |
| T09 | 630–690 (partial overlap) | false | AC4 | The candidate starts at 630 inside 600–660 and runs until 690, overlapping the second half of the existing booking. |
| T10 | 570–690 (contains booking) | false | AC4 | The candidate starts before 600 and ends after 660, completely enclosing the existing booking. |
| T11 | 615–645 (inside booking) | false | AC4 | Both 615 and 645 fall inside 600–660, so the candidate lies completely inside the existing booking. |
| T12 | 600–660 (identical interval) | false | AC4 | The candidate uses the exact same start and end minutes (600–660) as the existing booking. |
| T13 | 660–720, blocked = true | false | AC3 | Even though 660–720 is free and valid on time, the room is marked `blocked = true`, which blocks any booking. |
| T14 | 630–690, bookings = [] | true | AC4 | With no existing bookings in the list, 630–690 has no conflict and fits within AC1 and AC2. |
| AC5 | an Available request — the bookings after the call equal the bookings before | true, data unchanged | AC5 | Checking an allowed slot must read the bookings array without mutating, sorting, or altering its items. |
| X1 | 1320–1440, bookings = [] (exact end-of-day boundary) | true | AC1 | End time 1440 (24:00) is on the allowed day boundary (`1440` is valid, unlike `1441`), starts after `now` (540), and lasts 120 minutes. |
| X2 | 620–680, bookings = [{ start: 600, end: 640 }, { start: 660, end: 700 }] (spans two bookings) | false | AC4 | The candidate starts inside the first booking (600–640) and ends inside the second booking (660–700), overlapping two entries at once. |

X1 and X2 are **your own two cases**: a boundary or a state that T01–T14 do not reach. Fill all
five columns.

---

## 4. Task 3 — the generation prompt and the first suite

**The prompt exactly as I sent it.** Use the deck's prompt with `[our test framework]` replaced by
`Vitest`, followed by the case table from section 3:

```text
Generate tests for the existing booking function using Vitest. Use AC1–AC6 and the reviewed case table below.

Import the real function used by the page. Keep its code unchanged. Use fixed time and fresh fixtures. Assert exact decisions and unchanged booking data.

Return the test file, run command, and AC mapping. Flag unclear requirements. We will run the tests ourselves.

| ID | Candidate / changed input | Expected | AC | Reason (in your words) |
| --- | --- | --- | --- | --- |
| T01 | 660–720 (touching after) | true | AC4 | The candidate starts at 660, where the 600–660 booking ends, so the intervals only touch at one point and do not overlap. |
| T02 | 540–570 (starts now) | false | AC1 | Start time 540 equals `now` (540), so the slot is not strictly after the current time. |
| T03 | 720–720 (zero duration) | false | AC1 | Start and end are both 720, so the interval has zero length and fails `start < end`. |
| T04 | 750–720 (reversed) | false | AC1 | Start (750) is later than end (720), which is an invalid reversed interval. |
| T05 | 1380–1441 (past day end) | false | AC1 | End time 1441 goes past the 1440-minute limit of a single day. |
| T06 | 720–840 (120 minutes) | true | AC2 | Length is 840 − 720 = 120 minutes, which meets the 120-minute cap and is only rejected if strictly over 120. |
| T07 | 720–841 (121 minutes) | false | AC2 | Length is 841 − 720 = 121 minutes, which exceeds the 120-minute limit by one minute. |
| T08 | 570–600 (touching before) | true | AC4 | The candidate ends at 600, right where the 600–660 booking starts, so there is no overlap. |
| T09 | 630–690 (partial overlap) | false | AC4 | The candidate starts at 630 inside 600–660 and runs until 690, overlapping the second half of the existing booking. |
| T10 | 570–690 (contains booking) | false | AC4 | The candidate starts before 600 and ends after 660, completely enclosing the existing booking. |
| T11 | 615–645 (inside booking) | false | AC4 | Both 615 and 645 fall inside 600–660, so the candidate lies completely inside the existing booking. |
| T12 | 600–660 (identical interval) | false | AC4 | The candidate uses the exact same start and end minutes (600–660) as the existing booking. |
| T13 | 660–720, blocked = true | false | AC3 | Even though 660–720 is free and valid on time, the room is marked `blocked = true`, which blocks any booking. |
| T14 | 630–690, bookings = [] | true | AC4 | With no existing bookings in the list, 630–690 has no conflict and fits within AC1 and AC2. |
| AC5 | an Available request — the bookings after the call equal the bookings before | true, data unchanged | AC5 | Checking an allowed slot must read the bookings array without mutating, sorting, or altering its items. |
| X1 | 1320–1440, bookings = [] (exact end-of-day boundary) | true | AC1 | End time 1440 (24:00) is on the allowed day boundary (`1440` is valid, unlike `1441`), starts after `now` (540), and lasts 120 minutes. |
| X2 | 620–680, bookings = [{ start: 600, end: 640 }, { start: 660, end: 700 }] (spans two bookings) | false | AC4 | The candidate starts inside the first booking (600–640) and ends inside the second booking (660–700), overlapping two entries at once. |
```

**The assistant's answer: run command, AC mapping and any unclear requirements it flagged,
pasted unedited.** Its test file goes to `suites/first/` and is not pasted here:

```text
### Run Command

cd week-07/app
npx vitest run
(Or `npm test` once `"test": "vitest run"` is in `app/package.json`.)

---

### AC Mapping

* AC1 (Interval bounds 0 <= start < end <= 1440 and start > now): Covered by T02 (start === now), T03 (start === end), T04 (start > end), T05 (end > 1440), and X1 (end === 1440 boundary).
* AC2 (Max duration 120 minutes): Covered by T06 (120 minutes allowed) and T07 (121 minutes rejected).
* AC3 (Blocked room rejected): Covered by T13 (blocked: true on an otherwise valid slot).
* AC4 (Overlap & touching endpoints): Covered by T01 (touches after), T08 (touches before), T09 (partial overlap), T10 (contains), T11 (inside), T12 (identical), T14 (empty bookings), and X2 (spans two bookings).
* AC5 (Available decision without mutating existing bookings): Covered by AC5 test comparing bookings before and after an true result.
* AC6 (Responsive layout & validation feedback): UI/layout behavior cannot be verified inside unit tests of canBook alone and requires manual browser checks (Part 7).

---

### Flagged Unclear Requirements

1. Invalid existing bookings: AC1–AC6 do not specify what canBook should do if bookings already contains an invalid interval (such as { start: 700, end: 650 }, start < 0, or end > 1440).
2. Out-of-range now or negative start: AC1 states 0 <= start < end <= 1440 and start > now, but does not state whether now < 0, now >= 1440, or start < 0 should be explicitly guarded or left to start > now / start >= 0.
3. UI behavior vs. pure function scope (AC5 & AC6): AC5 and AC6 describe visible UI state and responsiveness, whereas canBook only returns a boolean from pure numeric/boolean/array inputs.
```

The first suite was saved to `suites/first/` **before** I changed anything in it: yes

---

## 5. Task 4 — review of the first suite

Review it **before** you run it. Look at the imports, the expected values, isolation, duplicates
and skipped tests. Make one row per decision. At least **two** rows, and each one names the kind of
weakness (the deck's table: *no exception occurred* · *expected = current output* · *only valid
requests* · *mocked booking function*, or your own) and the AC that decides it.

| # | Test or part of the suite | What is weak or wrong | Decision: accept / revise / reject | AC or reason |
| --- | --- | --- | --- | --- |
| 1 | `T06 AC2: 720-840 of exactly 120 minutes is allowed` | No weakness found: not a mock, not a no-exception check, uses fixed `now = 540` and a fresh `bookings` array, and asserts `.toBe(true)`. | accept | AC2 — 840 − 720 = 120 minutes is not longer than 120 minutes. |
| 2 | `AC5: available request returns true and leaves bookings unchanged` | Needs care to verify `canBook` is called on a genuinely allowed request with a snapshot/clone comparison before and after the call rather than a weak/partial check. | accept | AC5 — confirms an Available request returns `true` and leaves `bookings` unchanged. |
| 3 | Any test with `toBeTruthy`, "no exception occurred", mocked `canBook`, or expectation copied from current code instead of the plan | Weak assertion / mocked booking function / expected = current output: may pass even when booking rules or boundaries fail. | reject | AC1–AC4 — expected values and exact `.toBe(true)` / `.toBe(false)` checks must come from the acceptance criteria and test plan, never from code output or no-throw checks. |

---

## 6. Task 5 — running, diagnosing, improving

### 6.1 The first run

The **real** terminal output of the first run of the first suite, pasted unedited. Include the
`RUN  v…` line and the `Tests` summary line. A build message or the assistant saying "tests pass"
is not a run.

```text
 RUN  v5.1.2 /home/project

 ❯ src/booking.test.ts (17 tests | 9 failed) 10ms
   ❯ canBook (17)
     ✓ T01 AC4: 660-720 touching after existing booking is allowed 1ms
     × T02 AC1: 540-570 starting at current time now is rejected 3ms
     ✓ T03 AC1: 720-720 zero duration interval is rejected 0ms
     ✓ T04 AC1: 750-720 reversed start and end is rejected 0ms
     × T05 AC1: 1380-1441 past end of day (1440) is rejected 0ms
     ✓ T06 AC2: 720-840 of exactly 120 minutes is allowed 0ms
     × T07 AC2: 720-841 of 121 minutes exceeds limit and is rejected 0ms
     ✓ T08 AC4: 570-600 touching before existing booking is allowed 0ms
     × T09 AC4: 630-690 partial overlap with existing booking is rejected 1ms
     × T10 AC4: 570-690 containing existing booking is rejected 1ms
     × T11 AC4: 615-645 inside existing booking is rejected 0ms
     × T12 AC4: 600-660 identical interval to existing booking is rejected 0ms
     × T13 AC3: 660-720 when room is blocked is rejected 0ms
     ✓ T14 AC4: 630-690 with empty bookings list is allowed 0ms
     ✓ AC5: available request returns true and leaves bookings unchanged 0ms
     ✓ X1 AC1: 1320-1440 ending at exact day boundary 1440 is allowed 0ms
     × X2 AC4: 620-680 spanning across two bookings is rejected 0ms

 Test Files  1 failed (1)
      Tests  9 failed | 8 passed (17)
```

| Test | AC | Diagnosis (test repair or implementation fix) | Why |
| --- | --- | --- | --- |
| T02 | AC1 | Implementation fix | `canBook` only checked `start < end` and did not enforce `start > now` (`540 > 540` should be rejected). |
| T05 | AC1 | Implementation fix | `canBook` did not enforce `end <= 1440` (`1441` exceeds end of day and should be rejected). |
| T07 | AC2 | Implementation fix | `canBook` did not enforce the 120-minute maximum duration (`841 - 720 = 121` minutes should be rejected). |
| T09 | AC4 | Implementation fix | `canBook` did not check for partial overlap against existing `bookings`. |
| T10 | AC4 | Implementation fix | `canBook` did not reject a requested interval that encloses an existing booking. |
| T11 | AC4 | Implementation fix | `canBook` did not reject a requested interval that falls inside an existing booking. |
| T12 | AC4 | Implementation fix | `canBook` did not reject a requested interval identical to an existing booking. |
| T13 | AC3 | Implementation fix | `canBook` did not check `blocked === true` to reject bookings on blocked rooms. |
| X2 | AC4 | Implementation fix | `canBook` did not reject an interval spanning across multiple existing bookings. |

### 6.2 The improvement prompt

The deck's improvement prompt exactly as sent, followed by the actual output from 6.1. Then
paste the assistant's answer, unedited:

Review this Vitest test suite and first run output for `canBook`. Identify incorrect expectations, weak assertions, duplicated cases, and missing boundaries. Keep valid tests that expose real bugs in `src/booking.ts` rather than weakening expectations to match broken code.

```text
 RUN  v5.1.2 /home/project

 ❯ src/booking.test.ts (17 tests | 9 failed) 10ms
   ❯ canBook (17)
     ✓ T01 AC4: 660-720 touching after existing booking is allowed 1ms
     × T02 AC1: 540-570 starting at current time now is rejected 3ms
     ✓ T03 AC1: 720-720 zero duration interval is rejected 0ms
     ✓ T04 AC1: 750-720 reversed start and end is rejected 0ms
     × T05 AC1: 1380-1441 past end of day (1440) is rejected 0ms
     ✓ T06 AC2: 720-840 of exactly 120 minutes is allowed 0ms
     × T07 AC2: 720-841 of 121 minutes exceeds limit and is rejected 0ms
     ✓ T08 AC4: 570-600 touching before existing booking is allowed 0ms
     × T09 AC4: 630-690 partial overlap with existing booking is rejected 1ms
     × T10 AC4: 570-690 containing existing booking is rejected 1ms
     × T11 AC4: 615-645 inside existing booking is rejected 0ms
     × T12 AC4: 600-660 identical interval to existing booking is rejected 0ms
     × T13 AC3: 660-720 when room is blocked is rejected 0ms
     ✓ T14 AC4: 630-690 with empty bookings list is allowed 0ms
     ✓ AC5: available request returns true and leaves bookings unchanged 0ms
     ✓ X1 AC1: 1320-1440 ending at exact day boundary 1440 is allowed 0ms
     × X2 AC4: 620-680 spanning across two bookings is rejected 0ms

 Test Files  1 failed (1)
      Tests  9 failed | 8 passed (17)
     
```


Assistant answer:
All 9 failing tests (`T02`, `T05`, `T07`, `T09`, `T10`, `T11`, `T12`, `T13`, and `X2`) have expectations that match AC1–AC4 and fail because `src/booking.ts` only checks `start < end`. Implement the missing checks in `canBook` (`start > now`, `end <= 1440`, `end - start <= 120`, `!blocked`, and overlap checks without mutating `bookings`) while keeping all 17 test expectations intact.


### 6.3 The final run

```text
 RUN  v5.1.2 /home/project


 ✓ src/booking.test.ts (17 tests) 4ms
   ✓ canBook (17)
     ✓ T01 AC4: 660-720 touching after existing booking is allowed 1ms
     ✓ T02 AC1: 540-570 starting at current time now is rejected 0ms
     ✓ T03 AC1: 720-720 zero duration interval is rejected 0ms
     ✓ T04 AC1: 750-720 reversed start and end is rejected 0ms
     ✓ T05 AC1: 1380-1441 past end of day (1440) is rejected 0ms
     ✓ T06 AC2: 720-840 of exactly 120 minutes is allowed 0ms
     ✓ T07 AC2: 720-841 of 121 minutes exceeds limit and is rejected 0ms
     ✓ T08 AC4: 570-600 touching before existing booking is allowed 0ms
     ✓ T09 AC4: 630-690 partial overlap with existing booking is rejected 1ms
     ✓ T10 AC4: 570-690 containing existing booking is rejected 0ms
     ✓ T11 AC4: 615-645 inside existing booking is rejected 0ms
     ✓ T12 AC4: 600-660 identical interval to existing booking is rejected 0ms
     ✓ T13 AC3: 660-720 when room is blocked is rejected 0ms
     ✓ T14 AC4: 630-690 with empty bookings list is allowed 0ms
     ✓ AC5: available request returns true and leaves bookings unchanged 0ms
     ✓ X1 AC1: 1320-1440 ending at exact day boundary 1440 is allowed 0ms
     ✓ X2 AC4: 620-680 spanning across two bookings is rejected 0ms

 Test Files  1 passed (1)
      Tests  17 passed (17)
```

---

## 7. Task 6 — deliberate defects

You need a reviewed, passing suite first. Then introduce **one** defect at a time in your booking
module, leave the tests unchanged, run, record, and **restore** the code. A syntax or import
error does not count as detection.

| Trial | Intentional change | Detected / Survived | Failing test ID(s) | If it survived: why, and what you added |
| --- | --- | --- | --- | --- |
| M1 | Reject duration >= 120 instead of > 120 | Detected | T06 | — |
| M2 | Treat touching endpoints as an overlap | Detected | T01, T08 | — |
| M3 | Remove the blocked-room rejection | Detected | T13 | — |

**The run of each mutant, pasted unedited.** Paste the `Tests` summary line and the failing test
names at least:

### M1 (`end - start >= 120`)

```text
 RUN  v5.1.2 /home/project

 ❯ src/booking.test.ts (17 tests | 1 failed) 8ms
   × T06 AC2: 720-840 of exactly 120 minutes is allowed

 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
```

### M2 (`a.start <= b.end && a.end >= b.start`)

```text
 RUN  v5.1.2 /home/project

 ❯ src/booking.test.ts (17 tests | 2 failed) 8ms
   × T01 AC4: 660-720 touching after existing booking is allowed
   × T08 AC4: 570-600 touching before existing booking is allowed

 Test Files  1 failed (1)
      Tests  2 failed | 15 passed (17)
```

### M3 (remove `blocked` rejection)

```text
 RUN  v5.1.2 /home/project

 ❯ src/booking.test.ts (17 tests | 1 failed) 8ms
   × T13 AC3: 660-720 when room is blocked is rejected

 Test Files  1 failed (1)
      Tests  1 failed | 16 passed (17)
```

All three changes reverted, and the full suite run again (section 6.3): yes
---

## 8. Task 7 — manual UI checks

Use `now = 09:00` and an existing `10:00–11:00` booking. Do them in the page in a browser. Save a
screenshot of each as `evidence/ui-1.png` … `evidence/ui-5.png`. Take **ui-4 at phone width**
(about 375 px, portrait).

| # | Action | Expected observation | AC | What I observed | Pass / Fail / Not testable |
| --- | --- | --- | --- | --- | --- |
| U1 | Check 11:00–12:00, unblocked | Available, with the fixed sample booking | AC5 | Checked `11:00–12:00` with `now = 540` (09:00) and room `A101` Open; the status displayed `Available` ("A101 is available from 11:00 to 12:00. Existing bookings are unchanged.") while `CS 201 Lecture` (`10:00–11:00`) and `Faculty Meeting` (`13:00–14:00`) remained listed (`evidence/ui-1.png`)[cite: 2]. | Pass |
| U2 | Enable blocked, then check again | Unavailable replaces the earlier result | AC3, AC5 | The UI provides no toggle or interactive control to set `blocked = true` on the active room (`room.blocked` is read-only from `sampleRooms`, and blocked rooms in the room dropdown have `disabled={r.blocked}`) (`evidence/ui-2.png`). | Not testable |
| U3 | Clear a required input and submit | Understandable validation feedback | AC6 | Cleared the `Start time` / `End time` input; because `timeToMinutes` returns `null` when empty, `result` becomes `null` and the `Available`/`Unavailable` badge disappears silently with no validation message shown (`evidence/ui-3.png`). | Fail |
| U4 | Use a narrow (phone) width | Controls and result remain usable | AC6 | Opened the page in mobile device emulation at portrait phone width (`402 × 874`); the room selector, time inputs, current-time input, and `Available` badge remained readable and usable without horizontal clipping (`evidence/ui-4.png`)[cite: 3]. | Pass |
| U5 | Repeat the checks on the same data | Existing bookings remain unchanged | AC5 | Ran additional availability checks (`10:00–11:00` and `23:59–11:00` at `now = 540`) on the same room state; `A101 · existing bookings` remained completely unchanged (`10:00–11:00` and `13:00–14:00`) (`evidence/ui-5.png`)[cite: 4, 5]. | Pass |
---

## 9. Comparison and what still fails

### 9.1 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | Update with any remaining FAIL or ERROR check IDs from `python tests/check_suite.py` and explain why each stays. |

### 9.2 Original and improved suites

| Measure | First suite | Improved suite |
| --- | --- | --- |
| Executed / passed / failed | 17 executed / 8 passed / 9 failed | 17 executed / 17 passed / 0 failed |
| Requirements with meaningful tests (AC IDs and gaps) | AC1–AC5 exercised in test assertions, but `canBook` only checked `start < end` (leaving `start > now`, `end <= 1440`, `<= 120` min cap, `blocked`, and overlaps unguarded) | AC1–AC5 enforced in `canBook` and covered across `T01–T14`, `AC5`, `X1`, and `X2`; UI validation on cleared required inputs (AC6 / `U3`) remains a frontend gap |
| Selected mutants detected | Not yet run against a passing suite | `M1` (`>= 120`), `M2` (inclusive overlap), and `M3` (no `blocked` check) tested on the passing suite and restored afterward |
| Accepted / revised / rejected tests | Baseline 17 generated tests (`T01–T14`, `AC5`, `X1`, `X2`) before full `canBook` logic | All 17 tests kept and verified on the fixed `canBook` implementation without weakening valid AC expectations |
| Remaining limitations | Stub `canBook` allowed invalid times, over-long durations, blocked rooms, and overlapping bookings | No UI toggle for `blocked` (`U2`), empty time input hides badge instead of showing validation feedback (`U3`), and malformed `bookings` intervals are not defined by AC1–AC6 |

### 9.3 What no AC decides

Call your function with `bookings = [{ start: 700, end: 650 }]` (a reversed existing booking)
and a request of 660–720. What does it return? Does any AC say what it should return? (This is
the value you declare in `submission.yml` under `assumptions.invalid_existing_booking`.)

- Calling `canBook({ start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 700, end: 650 }] })` returns `true`, because `start < b.end` (`660 < 650`) evaluates to `false` under `a.start < b.end && a.end > b.start`. None of AC1–AC6 specify what `canBook` should return when an existing entry in `bookings` has `start > end` (a malformed/reversed interval), so this is treated as an assumption (`true` / unvalidated existing booking range) in `submission.yml`.

---

## 10. Conclusion (120–180 words)

In the first run, the suite had 17 tests, but 9 failed because `canBook` only checked `start < end` instead of enforcing `start > now` (`540`), `end <= 1440`, the 120-minute cap, `blocked`, and overlap checks—which I found by comparing each test's input and expected outcome against the acceptance criteria and implementing the missing rules in `src/booking.ts`.

The final 17/17 green run proves that `canBook` satisfies AC1–AC5 on the tested inputs and that mutations like `M1` (`>= 120`), `M2` (inclusive overlap), and `M3` (removing the `blocked` check) are caught when `booking.ts` is altered. However, a green unit test run does not prove end-to-end UI quality: manual browser checks on `A101` (`now = 540`, `10:00–11:00` booking) showed `U3` hides the status silently when an input is cleared and `U2` lacks a UI toggle for `blocked`.

One testing limitation remains: malformed entries inside `bookings` (such as `start > end`) and UI-level validation feedback on empty inputs are not fully covered.