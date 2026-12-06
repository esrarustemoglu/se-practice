# AI Usage Disclosure — SIS #03

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched | Reused from |
| --- | --- | --- | --- | --- |
| Gemini | not displayed | the plan (stage A) | `report.md` | this SIS |
| Gemini | not displayed | Python v1 (stage B) | `code/original/booking_v1.py` | this SIS |
| Bolt.new | not displayed | web prototype v1 (stage B) | `web/original/` | this SIS |
| Gemini | not displayed | critique (stage C) | `report.md`, `code/booking.py` | this SIS |
| Gemini | not displayed | repair (stage D) | `code/booking.py`, `code/test_booking.py`, `web/final/`, `report.md` | this SIS |

**The assistant wrote, or helped write, my tests in `code/`:** yes
<!-- Either answer is allowed. If "yes": say which tests, and how you checked that their EXPECTED
     values come from AC1–AC5 and not from what the generated code happens to return. -->
Gemini helped write and expand `code/test_booking.py` (`test_m3_ac1_bounds_and_order_edges`, `test_m8_ac4_enclosing_and_touching_edges`, `test_m10_ac5_bool_and_non_mutation`, and `test_m10_ac5_generator_existing_and_strict_bool`) alongside the `test_t1`–`test_t11` cases. Every expected `True`/`False` value and non-mutation check was verified directly against the specification rules in AC1–AC5 (bounds/ordering, duration limit, blocked room rule, overlap/touching endpoints, and strict boolean + non-mutation of inputs) before running against `booking.py` and the mutant suite.

**`code/original/` and `web/original/` hold the AI's first versions exactly as returned:** yes

**Every result in report.md section 5 was actually run or seen, not assumed:** yes

**Everything I submitted, I can explain and defend in class — including the overlap condition
and what the agent did in section 9:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the line. An honest entry here costs far less than a blank one that turns out to be untrue. -->
None. Every change in `code/booking.py`, `code/test_booking.py`, `web/final/`, and `report.md` was reviewed, tested, and verified against `check_sis.py` and `validate_submission.py`.

Signed: Rustemoglu Esra Zhibek
Date: 30.12