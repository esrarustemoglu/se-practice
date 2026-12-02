# AI Usage Disclosure — Week 07

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Bolt.new / Gemini | not displayed | the first test suite (Task 3) | `week-07/app/project/src/booking.test.ts` (and `week-07/suites/first/` copy) |
| Gemini | not displayed | the improvement prompt (Task 5) & `canBook` implementation / check fixes | `week-07/app/project/src/booking.ts`, `week-07/lab-report.md`, `week-07/submission.yml` |
| | | | |

**I used an assistant to extract `canBook` (Task 1), or to fix a defect in it:** yes
<!-- If "yes": which change, in which file, and how you checked that the behaviour did not change. -->
Added missing validation and overlap checks (`start > now`, `end <= 1440`, duration `<= 120`, `!blocked`, and non-mutating interval overlap checks) in `week-07/app/project/src/booking.ts`, verified with the 17-test Vitest suite (`17 passed`) and manual/UI checks (`ui-1`–`ui-5`).

**I used another assistant as well (to explain a failure, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
Gemini (exact model not displayed) for diagnosing `check_suite.py` / `validate_submission.py` checks, formatting `lab-report.md` sections (§6.1, §6.2, §7, §9.1), and structuring `submission.yml` and `AI_USAGE.md`.

**`suites/first/` holds the assistant's first test file exactly as it generated it:** no

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain every test in my final suite — its input, its expected result and the AC behind
it — without the assistant:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
None that I left unverified; all test cases (`T01`–`T14`, `AC5`, `X1`, `X2`), mutant trials (`M1`–`M3`), and `canBook` logic were reviewed and run against Vitest and the checker scripts.

Signed: Rustemoglu Esra Zhibek
Date: 2026-12-02