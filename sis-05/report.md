# SIS #05 — Report

**Name:**Rustemoglu  Esra Zhibek
**Group:**Monday 16:00
**Date:**6.12.26

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | |
| Language and stack | |
| Where it comes from (my own / Smart Campus / other: say what) | |
| Baseline commit — the project brought in unchanged (§3 of the README) | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | |

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Expense & Budget Calculator — records personal expenses, converts currencies to KZT, and tracks monthly category budgets. |
| Language and stack | Python 3 (standard library only: `dataclasses`, `json`, `pathlib`, `typing`, `unittest`) |
| Where it comes from (my own / Smart Campus / other: say what) | My own small standalone Python utility created for this repository |
| Baseline commit — the project brought in unchanged (§3 of the README) | `c7d2de3` |
| Assistant (tool) | Gemini (Web) |
| Exact model (with its version, or `not displayed`) | `not displayed` |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer (MacBook Air, macOS `zsh` terminal) |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `src/expense_calc/cli.py` (`run_demo()`, runnable via `python3 -m src.expense_calc.cli`) and library API in `src/expense_calc/calculator.py` (`ExpenseCalculator`). |
| Modules | `src/expense_calc/__init__.py` (package marker); `src/expense_calc/models.py` (`Expense` dataclass and dict serialization); `src/expense_calc/calculator.py` (`RATES_TO_KZT` table, currency conversion, total/category aggregation, and `budget_status` calculation); `src/expense_calc/storage.py` (`save_expenses` and `load_expenses` JSON persistence); `src/expense_calc/cli.py` (CLI demonstration script). |
| Dependencies (and where they are declared) | None — uses Python 3 standard library only (`dataclasses`, `json`, `pathlib`, `typing`, `unittest`); no `requirements.txt` or `pyproject.toml` is needed. |
| Tests | `tests/test_calculator.py` (`TestExpenseCalculator` with 2 unit tests covering currency conversion and under-limit budget status). |
| Build / run scripts | Documented in `README.md`: `python3 -m unittest discover -s tests` (tests) and `python3 -m src.expense_calc.cli` (CLI run). No separate build step or Makefile exists. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python3 -m unittest discover -s tests -v` | `test` | `yes` | `pass` | Ran 2 tests in 0.000s; both passed (`OK`). |
| `python3 -m src.expense_calc.cli` | `run` | `yes` | `pass` | Printed demo total (`22950.0 KZT`), category totals, and budget status. |
| `flake8` | `lint` | `no` | `missing` | `which flake8` returned `flake8 not found`; no linter config exists in `project/`. |
| `mypy` | `type` | `no` | `missing` | `which mypy` returned `mypy not found`; no static type-checking config exists in `project/`. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
esrarustemoglu@Esra-Air project % python3 -m unittest discover -s tests -v
test_budget_status_under_limit (test_calculator.TestExpenseCalculator.test_budget_status_under_limit) ... ok
test_total_and_currency_conversion (test_calculator.TestExpenseCalculator.test_total_and_currency_conversion) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.000s

OK
esrarustemoglu@Esra-Air project % python3 -m src.expense_calc.cli
Total spent (2026-12): 22950.0 KZT
Category totals: {'food': 14500.0, 'software': 4950.0, 'transport': 3500.0}
Budget status: {'food': {'limit': 60000.0, 'spent': 14500.0, 'remaining': 45500.0, 'utilization_pct': 24.2}, 'transport': {'limit': 20000.0, 'spent': 3500.0, 'remaining': 16500.0, 'utilization_pct': 17.5} }
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | `budget_status()` divides `spent / limit` without checking for `limit <= 0`, causing an unhandled `ZeroDivisionError` if a category limit is `0.0`. | `src/expense_calc/calculator.py`, lines 66–69 (`utilization = round((spent / limit) * 100, 1)`). | `fact` |
| 2 | `add_expense()` and `to_base_currency()` do not validate `amount` (allowing `amount <= 0` or `NaN`) or unsupported currency codes (raising an unhandled `KeyError` on `RATES_TO_KZT[currency.upper()]`). | `src/expense_calc/calculator.py`, lines 20–40 (`add_expense` and `to_base_currency`). | `fact` |
| 3 | `storage.py` has no unit tests and does not catch `json.JSONDecodeError` or non-list JSON roots in `load_expenses()`. | `src/expense_calc/storage.py`, lines 14–19; `tests/test_calculator.py` only tests `ExpenseCalculator`. | `fact` |
| 4 | No linter (`flake8`) or static type checker (`mypy`) is available or configured in the environment. | `which flake8 mypy ruff` output: `flake8 not found`, `mypy not found` (and no linter config file in `project/`). | `fact` |
### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Existing unit tests in `tests/test_calculator.py` pass without regression, and all new unit tests pass. | Run `python3 -m unittest discover -s tests -v` inside `sis-05/project/` and verify exit code `0` (`OK`). |
| AC2 | Currency conversion from `KZT`, `USD` (`495.0`), and `EUR` (`535.0`) to `KZT` produces exact 2-decimal rounded totals. | Verified by `test_total_and_currency_conversion` in `tests/test_calculator.py` (`total_spent("2026-12") == 7450.0`). |
| AC3 | Monthly category budget reporting accurately computes `limit`, `spent`, `remaining`, and `utilization_pct` for valid positive budgets. | Verified by `test_budget_status_under_limit` in `tests/test_calculator.py` (`remaining == 8500.0`, `utilization_pct == 15.0`). |
| AC4 | The CLI demo runs cleanly from a clean working directory using only the Python 3 standard library. | Run `python3 -m src.expense_calc.cli` inside `sis-05/project/` and verify exit code `0` and formatted output. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | `no, I pasted it` |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (lines 3–4) |
| Architecture | `## Architecture` (lines 6–12) |
| Setup | `## Setup` (lines 14–22) |
| Safe commands | `## Safe commands` (lines 23–28) |
| Coding conventions | `## Coding conventions` (lines 29–34) |
| Test expectations | `## Test expectations` (lines 35–38) |
| Forbidden actions | `## Forbidden actions` (lines 40–44) |

---

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->
In `src/expense_calc/calculator.py`, lines 5–9 (`RATES_TO_KZT`) and lines 38–40 (`ExpenseCalculator.to_base_currency`), exchange rates (`KZT`, `USD`, `EUR`) are hardcoded in a static module-level dictionary directly referenced inside `to_base_currency()`. If the project later needs live exchange rates from an external API, historical date-based rates, or user-defined rate tables, `calculator.py` would have to be modified directly rather than swapping a rate provider.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
I evaluated the **Strategy** pattern (`ExchangeRateProvider` protocol/interface with concrete strategies such as `StaticRateStrategy` and `ApiRateStrategy` injected into `ExpenseCalculator.__init__`). Introducing Strategy would decouple currency rate lookup from expense aggregation so new exchange-rate sources could be added without modifying `ExpenseCalculator`.

### 4.3 My decision, before and after

**Decision:**  not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->
Under YAGNI, adding an abstract `ExchangeRateProvider` interface, concrete strategy classes, and constructor injection boilerplate to a 70-line offline utility would increase indirection and file count without solving an active requirement. Only three static currencies (`KZT`, `USD`, `EUR`) exist, and `to_base_currency()` (lines 38–40) already isolates the dictionary lookup in a single 3-line method if extraction is ever needed later.

```text
Before:
  RATES_TO_KZT (dict, lines 5-9) ──> ExpenseCalculator.to_base_currency(amount, currency) (lines 38-40)

After (unchanged):
  RATES_TO_KZT (dict, lines 5-9) ──> ExpenseCalculator.to_base_currency(amount, currency) (lines 38-40)
  ```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
esrarustemoglu@Esra-Air project % python3 -m unittest discover -s tests -v
test_budget_status_under_limit (test_calculator.TestExpenseCalculator.test_budget_status_under_limit) ... ok
test_total_and_currency_conversion (test_calculator.TestExpenseCalculator.test_total_and_currency_conversion) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.000s

OK
esrarustemoglu@Esra-Air project % python3 -m src.expense_calc.cli
Total spent (2026-12): 22950.0 KZT
Category totals: {'food': 14500.0, 'software': 4950.0, 'transport': 3500.0}
Budget status: {'food': {'limit': 60000.0, 'spent': 14500.0, 'remaining': 45500.0, 'utilization_pct': 24.2}, 'transport': {'limit': 20000.0, 'spent': 3500.0, 'remaining': 16500.0, 'utilization_pct': 17.5} }
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
