# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Gemini (Web) | `not displayed` | `AGENTS.md` structure, `README.md` draft, and YAGNI pattern justification (Tasks 2–3) | `project/AGENTS.md`, `project/README.md` (reviewed and applied manually by me) |
| Gemini (Web) | `not displayed` | read-only risk review (Task 4) | none — "do not modify files" |
| Gemini (Web) | `not displayed` | Minimal mitigations and targeted regression tests for `R1` and `R2` (Task 7) | `project/src/expense_calc/calculator.py`, `project/tests/test_calculator.py` (reviewed via `git diff` and applied manually by me) |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted `AGENTS.md` directly into the Gemini (Web) chat prompt along with the source files (`models.py`, `calculator.py`, `storage.py`, `cli.py`, and `tests/test_calculator.py`), because the browser session had no direct filesystem access.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
None — every line added to `calculator.py`, `test_calculator.py`, `AGENTS.md`, and `README.md` uses standard Python 3 constructs (`math.isfinite`, `ValueError`, `unittest`) that I inspected via `git diff` and verified locally.

Signed: Rustemoglu Esra Zhibek
Date: 2026-12-06