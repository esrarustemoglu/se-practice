# SIS #03 — Report: Smart Campus Room Availability Checker

<!-- The ONLY file you write prose in. Keep every numbered heading (## 1. … ## 13.) and every
     ### sub-heading, and the **Label:** words — the checker finds your answers by them.
     Replace every "(write here)" and "(paste here)". Delete these <!-- --> comments if you like. -->

## 1. Setup and reuse

| Item | Value |
| --- | --- |
| Coding assistant (tool) | Gemini |
| Coding assistant model | not displayed |
| Bolt.new model | not displayed |
| Bolt project link | https://bolt.new/~/sb1-wdmj51hz |
| Language | Python |
| Path | Path A |
| Python v1 from | fresh |
| Web v1 from | fresh |

## 2. Baseline — before any new AI exchange

### 2.1 Scope in my own words

**Scope:** Check whether a candidate time window for a single campus room is available using mock booking data, with clear validation messages and a responsive mobile-friendly layout, without logins, backends, databases, external APIs, payments, or booking creation.

### 2.2 The acceptance criteria in my own words

| AC | In my own words |
| --- | --- |
| AC1 | Times are whole minutes from `0` to `1440` (midnight), with `start` less than `end` and `start` strictly greater than `now`. |
| AC2 | A requested slot can last at most `120` minutes; a `120`-minute slot is allowed, while `121` minutes or more is rejected. |
| AC3 | If the room is currently blocked, every booking request must be rejected. |
| AC4 | Any overlap with an existing booking is rejected, except when one slot ends at the exact minute another starts. |
| AC5 | The UI clearly shows Available or Unavailable without modifying or adding to the existing bookings list. |
| AC6 | Invalid inputs show clear, understandable feedback, and the layout works cleanly on narrow mobile screens. |

### 2.3 Likely failure points

| # | Failure point | AC | How I will check it |
| --- | --- | --- | --- |
| 1 | Off-by-one comparison on touching intervals (`start == prev_end` or `end == next_start`) or on `start == now` | AC1, AC4 | Run T1 (`660-720` after `(600, 660)`) and T6 (`540-570` with `now = 540`) |
| 2 | Duration boundary check uses `>` instead of `>=` or miscalculates `end - start` | AC2 | Run T4 (`720-840`, 120 min) and T5 (`720-841`, 121 min) |
| 3 | Mutating `existing` or state arrays when checking or re-running availability checks | AC4, AC5 | Run T10 (multiple bookings) and T11 (same check twice) and verify `existing` stays unchanged |

### 2.4 The contract

| Parameter | Meaning | Type and allowed values |
| --- | --- | --- |
| `start` | Requested start time in minutes after midnight | `int`; `0 <= start < end <= 1440` (and `start > now` for valid booking) |
| `end` | Requested end time in minutes after midnight | `int`; `start < end <= 1440` |
| `now` | Current time in minutes after midnight | `int`; `0 <= now <= 1439` |
| `blocked` | Whether the room is currently blocked | `bool`; `True` or `False` |
| `existing` | Collection of already booked time intervals | Iterable/sequence of `(start, end)` integer pairs; never mutated |
| returns | Whether the candidate interval is valid and free | `bool`; `True` only if AC1-AC4 hold, `False` otherwise |

### 2.5 Initial assumptions and manual checks

**Assumptions:**

1. `now` is always a valid integer minute in `0..1439`, and interval bounds in valid inputs are integers in `0..1440`.
2. Each interval `[a, b)` is half-open: it includes minute `a` and excludes minute `b`.

**Checked manually:**

- Hand-calculated T1–T11 against `now = 540`, `blocked = False`, and `existing = [(600, 660)]` (with `[(600, 660), (700, 760)]` for T10).

## 3. Python v1 review

| Branch in v1 (quoted) | AC | Satisfies it? | Why |
| --- | --- | --- | --- |
| `if blocked:` | AC3 | Yes | Immediately returns `False` when the room is blocked, rejecting every request regardless of time or existing slots. |
| `if not (_is_int(start) and _is_int(end) and _is_int(now)):` | AC1 | Yes | Rejects non-integer inputs (including `bool` via `_is_int`) by returning `False` instead of allowing invalid minute values. |
| `if not (0 <= start < end <= 1440 and start > now):` | AC1 | Yes | Enforces integer minute bounds `0` to `1440`, `start < end`, and strict `start > now`. |
| `if end - start > 120:` | AC2 | Yes | Rejects durations over `120` minutes while allowing `120` (`end - start <= 120` passes). |
| `if start < b and end > a:` | AC4 | Yes | Checks half-open overlap `[start, end)` vs `[a, b)`; intervals touching at `660` (`start == b` or `end == a`) do not satisfy both conditions and return `True` if no other overlap exists. |

## 4. Prototype v1 in Bolt.new

**Prompt as sent:**

~~~~text
Build a single-page "Smart Campus Room Availability Checker" web app for one selected room using fictional in-memory booking data only.
Do not add login, backend, or database. Do not add external APIs, payments, booking confirmation/creation, cleaning buffers, or 90-minute limits.

Enforce these rules:
- AC1: Times are integer minutes after midnight (0 to 1440), with 0 <= start < end <= 1440 and start strictly greater than now.
- AC2: Duration (end - start) must be <= 120 minutes (120 minutes is allowed; 121 minutes is rejected).
- AC3: If the room is blocked, reject every request.
- AC4: Reject overlap with any existing booking interval [a, b). Touching at an endpoint (e.g., ending at 660 when a booking starts at 660) does not overlap.
- AC5: Show an unambiguous Available or Unavailable result without mutating or changing existing bookings.
- AC6: Show clear validation feedback for invalid inputs and keep the layout usable on narrow screens (~375px wide).
~~~~

| Generated file or component | Path | Its role |
| --- | --- | --- |
| Root application component | `src/App.tsx` | Renders the room availability checker UI, inputs, and availability result state. |
| Availability check logic / view | `src/components/AvailabilityChecker.tsx` | Evaluates candidate time windows against rules and displays feedback. |

**What v1 does:**

- Displays a single-room availability checker using local/mock booking slots without login, backend, or database.
- Evaluates candidate start/end times and shows whether the slot is Available or Unavailable.

## 5. Test cases — executed on both artifacts

<!-- Base for every case unless the row says otherwise: now = 540, blocked = False,
     existing = [(600, 660)]. Do not change the first four columns.
     Python columns: True, False or Error (it raised) — what the call actually returned.
       T11: the result of the SECOND call. T12: n/a.
       Path A: the checker runs both of your files on T1-T11 and compares (C2, C3).
     Page columns: Available, Unavailable or Not testable — what the page actually showed.
     Never write a result you did not observe. -->

| Case | Name | Input | Expected | Python v1 | Python final | Page v1 | Page final |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | Touching | 660–720 | Available | | | | |
| T2 | Overlap | 630–690 | Unavailable | | | | |
| T3 | Blocked | 660–720, blocked | Unavailable | | | | |
| T4 | Exactly 120 min | 720–840 | Available | | | | |
| T5 | 121 min | 720–841 | Unavailable | | | | |
| T6 | Starts now | 540–570 | Unavailable | | | | |
| T7 | Reversed | 720–660 | Unavailable | | | | |
| T8 | Ends at midnight | 1380–1440 | Available | | | | |
| T9 | Past midnight | 1380–1441 | Unavailable | | | | |
| T10 | Second booking | 720–780, existing (600–660), (700–760) | Unavailable | | | | |
| T11 | Same check twice | 660–720, twice | Available | | | | |
| T12 | Narrow screen | T1 at ~375 px wide | Available | n/a | n/a | | |

## 6. Traceability

<!-- His table. Implementation / file: where the rule lives (booking.py line, a component).
     Test input: the case IDs from section 5. v1 / final actual: what those cases gave. -->

| AC | Implementation / file | Test input | Expected | v1 actual | Final actual |
| --- | --- | --- | --- | --- | --- |
| AC1 | (write here) | (write here) | (write here) | (write here) | (write here) |
| AC2 | (write here) | (write here) | (write here) | (write here) | (write here) |
| AC3 | (write here) | (write here) | (write here) | (write here) | (write here) |
| AC4 | (write here) | (write here) | (write here) | (write here) | (write here) |
| AC5 | (write here) | (write here) | (write here) | (write here) | (write here) |
| AC6 | (write here) | (write here) | (write here) | (write here) | (write here) |

## 7. Issue log

<!-- At least two, from v1 — a functional defect and a usability or code-quality issue where you
     have them. If every case passed on v1, log the preventive cleanup and say why.
     Reproduction names a case (T1-T12) or an AC. Priority: High, Medium or Low.
     Prompt / change: the focused prompt you sent, and what changed. Never "make it better". -->

| # | Issue | Reproduction | Priority | Prompt / change | Retest result |
| --- | --- | --- | --- | --- | --- |
| 1 | (write here) | (write here) | (write here) | (write here) | (write here) |
| 2 | (write here) | (write here) | (write here) | (write here) | (write here) |

**Before / after:** `evidence/before-1.png` → `evidence/after-1.png` show issue (write here)

## 8. Critique decisions

<!-- The AI's review against AC1-AC6 (stage C), claim by claim. At least three rows.
     How I verified it: the case, test or run that confirmed or refuted the claim.
     Decision: accept, reject or modify. At least one reject or modify — the reflection asks for it. -->

| # | AI claim or recommendation | How I verified it | Decision | Reason (AC or case) |
| --- | --- | --- | --- | --- |
| 1 | (write here) | (write here) | (write here) | (write here) |
| 2 | (write here) | (write here) | (write here) | (write here) |
| 3 | (write here) | (write here) | (write here) | (write here) |

## 9. Coding-agent analysis

### 9.1 The loop

<!-- One real pass through the loop from this assignment — with your assistant or with Bolt. -->

| Step | What happened in this assignment |
| --- | --- |
| User goal | (write here) |
| Model / plan | (write here) |
| Tool call | (write here) |
| Observation | (write here) |
| Next step | (write here) |
| Human review | (write here) |

### 9.2 Context, tools and permissions

<!-- At least three rows. Last column: Observed (you saw it happen) or Assumed (you infer it
     about the internals). Use both at least once. -->

| Tool | Context it used | Tools or permissions | Observed or assumed |
| --- | --- | --- | --- |
| (write here) | (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) | (write here) |
| (write here) | (write here) | (write here) | (write here) |

### 9.3 Checkpoint and dependability

**Safety checkpoint:** (write here)

**Reliability, security, responsibility:** (write here)

## 10. Reflection

<!-- 100-200 words, in your own words, no AI. Compare AI-assisted coding (the Python part) with
     vibe coding (the Bolt part); one example each of a reliability, an availability/usability and
     a security risk; why review, tool permissions and tests stay human responsibilities; one AI
     recommendation you rejected or modified, and why; what you would improve next without
     expanding the scope. -->

(write here)

## 11. Appendix A — AI exchanges

### B1

- **Tool:** Gemini
- **Model:** not displayed
- **Date:** 2026-12-01
- **Stage:** Plan
- **Source:** this SIS

**Prompt:**

~~~~text
Propose a short plan (checks, assumptions, boundary tests) for implementing `can_book(start, end, now, blocked, existing)` in Python using only the standard library under these rules:
- AC1: integer minutes after midnight, 0 <= start < end <= 1440, and start > now.
- AC2: duration (end - start) <= 120 (120 allowed, 121 rejected).
- AC3: if blocked is True, return False.
- AC4: reject overlap with any interval in existing (half-open [a, b)); touching at an endpoint (e.g. 660 == 660) does not overlap.
- AC5: do not mutate `existing`; return True only if AC1-AC4 all hold, False otherwise.
~~~~

**Response:**

~~~~text
### Assumptions

* Types: start, end, and now are integers (or int instances; in Python bool is a subclass of int, so guard against isinstance(..., bool) if strict integer types are expected). blocked is a boolean (bool).
* Existing intervals: existing is an iterable of (a, b) pairs representing half-open intervals [a, b) in minutes after midnight. Any iterable (list, tuple, generator) works without mutation if iterated once without mutating it or its elements.
* Malformed or inverted existing intervals: If an interval in existing has a greater than or equal to b (empty or inverted), it contains no minutes and overlaps nothing, or can be treated as non-overlapping.
* Return value on invalid inputs: Per AC5, invalid ranges or types return False rather than raising exceptions (unless strict type enforcement is desired—state this choice explicitly in code).

### Checks & Evaluation Order

1. Fast rejection flags (AC3): Check if blocked: first and return False.
2. Type and range check (AC1):
   - Verify start, end, and now are integers (and not booleans).
   - Check 0 <= start < end <= 1440 and start > now. Return False if any fail.
3. Duration check (AC2):
   - Check end - start <= 120. Return False if greater than 120.
4. Overlap check (AC4 & AC5):
   - Iterate over (a, b) in existing without modifying existing.
   - Two half-open intervals [start, end) and [a, b) overlap if and only if start < b and end > a (assuming a < b).
   - Return False on the first overlap; return True after checking all intervals.

### Boundary Tests

* AC1 boundaries: start = 0, end = 1, now = -1; start = -1, end = 30, now = -10; start = 1439, end = 1440, now = 1438; start = 1440, end = 1441, now = 1439; start = 600, end = 600, now = 599; start = 600, end = 540, now = 500; start = 600, end = 630, now = 600.
* AC2 boundaries: end - start == 120 (True) and end - start == 121 (False).
* AC3 boundaries: blocked = True returns False.
* AC4 boundaries: touching at 660 (True), 1-minute overlap (False), contained/containing intervals (False).
* AC5 boundaries: list of tuples unchanged before/after call; generator/iterator supported.
~~~~

### B2

- **Tool:** Gemini
- **Model:** not displayed
- **Date:** 2026-12-01
- **Stage:** Generate
- **Source:** this SIS

**Prompt:**

~~~~text
This plan looks solid and covers the boundaries for AC1-AC5, including half-open interval overlap (`start < b and end > a`), the 120-minute cap, `blocked`, `start > now`, and non-mutation of `existing`.

I approve this plan. Please generate `can_book(start, end, now, blocked, existing)` in Python using **only the standard library**.
~~~~

**Response:**

~~~~text
from collections.abc import Iterable


def _is_int(value: object) -> bool:
    return isinstance(value, int) and not isinstance(value, bool)


def can_book(
    start: int,
    end: int,
    now: int,
    blocked: bool,
    existing: Iterable[tuple[int, int]],
) -> bool:
    """Return True if [start, end) is bookable under AC1-AC5 without mutating existing."""
    # AC3: reject immediately if blocked
    if blocked:
        return False

    # AC1: integer minutes after midnight, 0 <= start < end <= 1440, and start > now
    if not (_is_int(start) and _is_int(end) and _is_int(now)):
        return False
    if not (0 <= start < end <= 1440 and start > now):
        return False

    # AC2: duration <= 120 minutes
    if end - start > 120:
        return False

    # AC4 & AC5: half-open interval [start, end) must not overlap [a, b); do not mutate existing
    for a, b in existing:
        if not (_is_int(a) and _is_int(b)):
            continue
        if a >= b:
            continue
        if start < b and end > a:
            return False

    return True
~~~~

### B3

- **Tool:** (write here)
- **Model:** (write here)
- **Date:** (write here)
- **Stage:** (write here)
- **Source:** (write here)

**Prompt:**

~~~~text
(paste here)
~~~~

**Response:**

~~~~text
(paste here)
~~~~

### B4

- **Tool:** (write here)
- **Model:** (write here)
- **Date:** (write here)
- **Stage:** (write here)
- **Source:** (write here)

**Prompt:**

~~~~text
(paste here)
~~~~

**Response:**

~~~~text
(paste here)
~~~~

## 12. Appendix B — Test output

### 12.1 Your suite

<!-- The complete terminal output of your final suite. Path A: python -m unittest -v, run inside
     code/ — the part ending in "Ran N tests" and OK or FAILED. -->

~~~~text
(paste here)
~~~~

### 12.2 Path B only — three faults you planted

<!-- Path A: leave this table as it is. Path B: three rows — the line you broke, the AC it
     breaks, the test that failed. -->

| # | Line you broke | AC | Test that failed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

## 13. Remaining limitations and known fails

<!-- One row per check ID in submission.yml known_fails, and any limitation you know of.
     If the checker is clean and you know of none, one row that says so. -->

| Check ID or limitation | Why it stays | What I would do next |
| --- | --- | --- |
| (write here) | (write here) | (write here) |
