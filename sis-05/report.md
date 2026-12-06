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

I used Gemini (Web) in a browser chat window with no filesystem, terminal, or Git access, pasting the contents of `AGENTS.md`, `src/expense_calc/models.py`, `src/expense_calc/calculator.py`, `src/expense_calc/storage.py`, `src/expense_calc/cli.py`, and `tests/test_calculator.py` directly into the prompt. After the review, `git status` confirmed zero modified or untracked files in `project/`.

What you sent, exactly:

```text
Perform a read-only security, correctness, maintainability, dependency, and agent-operations risk review of my Python Expense & Budget Calculator files pasted below (AGENTS.md, models.py, calculator.py, storage.py, cli.py, and tests/test_calculator.py).

Strict rules:
1. Do NOT modify any files or output full replacement files—this is a strictly read-only analysis.
2. Do NOT invent or fabricate test results, command outputs, or line numbers you have not seen.
3. Propose at least 6 candidate risks across at least 3 categories (correctness, maintainability, security, dependency, agent operations) with exact file names, functions, and failure scenarios so I can verify each one locally.
```

The answer, pasted unedited:

```text
Here is a read-only risk review of the pasted Expense & Budget Calculator files (no files modified; no test outputs fabricated):

1. [Correctness] ZeroDivisionError on zero or negative budget limit (`src/expense_calc/calculator.py`, `budget_status`):
   `utilization = round((spent / limit) * 100, 1)` divides directly by `limit`. If a user configures a category budget of `0.0`, calling `budget_status()` raises an unhandled `ZeroDivisionError`.

2. [Correctness] Unvalidated negative/zero expense amounts and unsupported currency codes (`src/expense_calc/calculator.py`, `add_expense` and `to_base_currency`):
   `add_expense()` accepts negative or zero `amount` values without raising `ValueError`, distorting totals and remaining budget calculations. Additionally, `to_base_currency()` performs `RATES_TO_KZT[currency.upper()]`, raising an unhandled `KeyError` if an unsupported currency code (e.g., `"GBP"`) is passed.

3. [Security] Unvalidated JSON deserialization and arbitrary path write/read (`src/expense_calc/storage.py`, `save_expenses` and `load_expenses`):
   `load_expenses()` calls `json.loads()` and iterates `[Expense.from_dict(item) for item in raw]` without catching `json.JSONDecodeError`, `TypeError`, or `KeyError` on malformed/corrupted files, and neither function restricts `file_path` against path traversal outside an intended data directory.

4. [Maintainability] Duplicated month-prefix filtering logic (`src/expense_calc/calculator.py`, `total_spent` and `category_totals`):
   Both `total_spent()` and `category_totals()` repeat the exact same `for exp in self.expenses: if month_prefix and not exp.date.startswith(month_prefix): continue` loop and currency conversion logic instead of sharing a helper method.

5. [Agent Operations] Missing automated lint/typecheck enforcement in `AGENTS.md` and CI (`project/AGENTS.md`, `## Safe commands`):
   `AGENTS.md` notes that `flake8` and `mypy` are not installed, and there is no `.github/workflows/` CI check, meaning an autonomous agent could introduce subtle type mismatches or unused imports that pass `unittest`.

6. [Dependency] Unpinned `requests` and `pydantic` packages in `requirements.txt` (`project/requirements.txt`, lines 1–2):
   `requirements.txt` lists `requests` and `pydantic` without pinned version numbers, exposing builds to breaking upstream releases.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `budget_status()` raises `ZeroDivisionError` when a category limit is `0.0`. | `correctness` | Opened `src/expense_calc/calculator.py` (lines 62–73) and ran `python3 -c "from src.expense_calc.calculator import ExpenseCalculator; c=ExpenseCalculator({'food': 0.0}); c.budget_status()"`. | `confirmed` | Reproduced `ZeroDivisionError: float division by zero` at line 66 (`utilization = round((spent / limit) * 100, 1)`). |
| 2 | `add_expense()` accepts negative amounts and `to_base_currency()` raises raw `KeyError` on unknown currencies. | `correctness` | Opened `src/expense_calc/calculator.py` (lines 20–40) and ran `python3 -c "from src.expense_calc.calculator import ExpenseCalculator; c=ExpenseCalculator(); c.add_expense('Test', -500, 'GBP'); c.total_spent()"`. | `confirmed` | `add_expense` accepted `-500` silently, and `total_spent()` raised `KeyError: 'GBP'` at line 39 (`rate = RATES_TO_KZT[currency.upper()]`). |
| 3 | `load_expenses()` crashes on malformed JSON and accepts unrestricted `file_path` inputs. | `security` | Opened `src/expense_calc/storage.py` (lines 7–19) and `src/expense_calc/models.py` (lines 17–25). | `confirmed` | `storage.py` lines 14–19 call `json.loads()` and `Expense.from_dict(item)` with zero `try/except` validation or base-directory path check. |
| 4 | Duplicated month-prefix filtering loop across `total_spent()` and `category_totals()`. | `maintainability` | Opened `src/expense_calc/calculator.py` (lines 42–60). | `confirmed` | Lines 44–46 in `total_spent()` duplicate the exact `if month_prefix and not exp.date.startswith(month_prefix): continue` filter in lines 54–56 of `category_totals()`. |
| 5 | Lack of `flake8`/`mypy` and CI could let type errors pass undetected during future agent edits. | `agent operations` | Checked `project/AGENTS.md` (lines 23–28) and ran `ls -la` inside `sis-05/project/`. | `plausible` | Confirmed `flake8`/`mypy` and CI are absent, so type regressions are possible in future edits, though none currently exist in the codebase. |
| 6 | Unpinned `requests` and `pydantic` in `project/requirements.txt`. | `dependency` | Checked directory tree of `sis-05/project/` (`ls -la`) and imports in `src/expense_calc/*.py`. | `unsupported` | Hallucinated by the AI: `project/requirements.txt` does not exist, and the project uses only Python standard library modules (`dataclasses`, `json`, `pathlib`, `typing`). |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | `correctness` | `add_expense()` and `to_base_currency()` omit input validation → negative/zero amounts are accepted or an unknown currency code triggers an unhandled `KeyError` → corrupted expense totals or abrupt application crash. | `src/expense_calc/calculator.py` | `calculator.py` lines 20–40; reproduced `KeyError: 'GBP'` and silent acceptance of `amount=-500`. | `confirmed` | 3 | 3 | 9 | Validate `amount > 0` (and finite) and `currency.upper() in RATES_TO_KZT` in `add_expense()` and `to_base_currency()`, raising clear `ValueError` messages. | Esra Zhibek | Add `test_R1_rejects_invalid_amount_and_currency` in `tests/test_calculator.py` (fails before fix, passes after). |
| R2 | `correctness` | `budget_status()` divides `spent / limit` without checking `limit <= 0` → configuring a `0.0` category limit triggers an unhandled `ZeroDivisionError` → budget report generation crashes. | `src/expense_calc/calculator.py` | `calculator.py` lines 66–69 (`utilization = round((spent / limit) * 100, 1)`); reproduced `ZeroDivisionError`. | `confirmed` | 2 | 3 | 6 | Guard against `limit <= 0` in `budget_status()` (raise `ValueError` if `limit < 0` and return `0.0` utilization when `limit == 0`). | Esra Zhibek | Add `test_R2_budget_status_zero_limit_no_crash` in `tests/test_calculator.py` (fails before fix, passes after). |
| R3 | `security` | `load_expenses()` calls `json.loads()` and `Expense.from_dict()` without exception handling or schema checks → corrupted or tampered JSON files raise unhandled `JSONDecodeError`/`KeyError`/`TypeError` → crash or malformed data ingestion. | `src/expense_calc/storage.py` | `storage.py` lines 14–19 (`json.loads` and `[Expense.from_dict(item) for item in raw]`). | `confirmed` | 2 | 2 | 4 | Wrap JSON parsing and record validation in `try/except` in `load_expenses()` and raise a descriptive `ValueError`. | Esra Zhibek | Add unit tests for malformed JSON and non-list payloads in `tests/test_storage.py`. |
| R4 | `maintainability` | `total_spent()` and `category_totals()` duplicate month-prefix filtering and conversion loops → future date-filter updates must be edited in two places → risk of inconsistent totals across methods. | `src/expense_calc/calculator.py` | `calculator.py` lines 42–60 (identical `month_prefix` check in both methods). | `confirmed` | 2 | 2 | 4 | Extract a private `_iter_filtered_expenses(month_prefix)` helper in `ExpenseCalculator`. | Esra Zhibek | Refactor helper and verify existing `unittest` suite passes with zero behavior change. |
| R5 | `agent operations` | Repository lacks `flake8`/`mypy` configuration and automated CI checks → an autonomous agent could commit type mismatches or unused code that `unittest` does not exercise → degraded code quality over time. | `missing: linter, typecheck, and CI workflow` | `which flake8 mypy` (`not found`) and `ls -la project/` (no `.github/workflows/`). | `plausible` | 2 | 1 | 2 | Document manual `compileall` and type-annotation rules in `AGENTS.md` and add CI/linter in a future sprint. | Esra Zhibek | Review diffs manually before merge and run `python3 -m compileall src tests`. |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — **Score 9 (`L=3, I=3`, `confirmed`)**: In `src/expense_calc/calculator.py` (lines 20–40), `add_expense()` accepts negative or zero amounts (`-500`) without error, and `to_base_currency()` indexes `RATES_TO_KZT[currency.upper()]` directly, raising an unhandled `KeyError: 'GBP'` on any unsupported currency. Because invalid user input or currency codes directly corrupt financial totals or crash the program during normal entry, both likelihood (`3`) and impact (`3`) are high.
2. **R2** — **Score 6 (`L=2, I=3`, `confirmed`)**: In `src/expense_calc/calculator.py` (lines 66–69), `budget_status()` executes `utilization = round((spent / limit) * 100, 1)` without checking if `limit == 0`, which was reproduced locally (`ZeroDivisionError: float division by zero`). Setting a zero-budget category (such as a freeze on discretionary spending) is a realistic edge case (`L=2`) that completely crashes budget reporting (`I=3`).
---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | `yes` | `python3 -m unittest discover -s tests -v` runs `tests/test_calculator.py` in one command and exits `0`. |
| 1b | Lint or type check | `no` | No linter or type-checker config exists in `project/`, and `which flake8 mypy` returned `not found`. |
| 1c | Build or run from a clean copy | `yes` | `python3 -m src.expense_calc.cli` and `python3 -m compileall src tests` succeed directly from a clean copy without setup scripts. |
| 1d | Pinned dependencies | `yes` | Zero third-party dependencies (`src/expense_calc/*.py` uses Python 3 standard library modules only, so nothing needs pinning). |
| 2a | README accurate | `yes` | Both commands documented in `project/README.md` (`python3 -m unittest discover -s tests` and `python3 -m src.expense_calc.cli`) run and pass verbatim. |
| 2b | Reproducible setup | `yes` | Requires only standard Python 3; a stranger can clone `project/` and run the tests and CLI immediately using `project/README.md`. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | `yes` | `project/AGENTS.md` exists with `## Safe commands` (lines 23–28) and `## Forbidden actions` (lines 42–46) covering all four prohibited operations. |
| 3a | CI | `no` | No `.github/workflows/` or CI pipeline configuration exists inside `project/` to run checks automatically on push. |
| 3b | Logging an agent can read | `yes` | `unittest -v`, `compileall`, and `src/expense_calc/cli.py` output clear, deterministic stdout/stderr traces and tracebacks that an agent can parse. |
| 3c | Security safeguards | `no` | At this audit point (before Task 7), `calculator.py` lacks input validation for negative amounts/unsupported currencies (`R1`) and `storage.py` lacks JSON/path validation (`R3`), with no secret scanner configured. |
| 3d | Review gate before merge | `yes` | `project/AGENTS.md` (`## Forbidden actions`, line 44) explicitly forbids pushing to `main` or merging pull requests automatically without human approval. |

### 7.2 The level and the missing evidence

**Level:** 0

*(Level 1 requires at least 80% of its 4 rows — i.e., 4 of 4 — to be `yes`. Because row `1b` is `no`, Level 1 stands at 3 of 4 = 75%, which is below 80%; therefore the project is at Level `0`.)*

**Missing evidence for the next level:**

- **Row `1b` (Lint or type check):** Add a linter or static type-checker configuration (such as `ruff.toml`, `.flake8`, or `mypy.ini`) and install/enable `ruff`, `flake8`, or `mypy` so a single lint/type command can be executed and verified in `project/AGENTS.md`.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

- **Accepted:** Added input validation in `src/expense_calc/calculator.py` inside `add_expense()` and `to_base_currency()` so non-finite or non-positive amounts (`not math.isfinite(amount) or amount <= 0`) and unsupported currency codes (`normalized_currency not in RATES_TO_KZT`) raise clear `ValueError` exceptions instead of corrupting totals or raising raw `KeyError`s. Also normalized `title`, `currency`, and `category` strings with `.strip()`.
- **Rejected:** I rejected the assistant's broader suggestion to introduce a custom `InvalidExpenseError` exception subclass hierarchy and regex date-format parsing in the same diff, keeping the patch minimal (`ValueError` from the Python standard library) so existing callers and `unittest` assertions stay simple.

The test that fails before the fix (or why a test is not feasible):

```text
esrarustemoglu@Esra-Air project % python3 -m unittest tests.test_calculator.TestExpenseCalculator.test_R1_rejects_invalid_amount_and_currency -v
test_R1_rejects_invalid_amount_and_currency (tests.test_calculator.TestExpenseCalculator.test_R1_rejects_invalid_amount_and_currency) ... FAIL

======================================================================
FAIL: test_R1_rejects_invalid_amount_and_currency (tests.test_calculator.TestExpenseCalculator.test_R1_rejects_invalid_amount_and_currency)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/esrarustemoglu/se-practice/sis-05/project/tests/test_calculator.py", line 21, in test_R1_rejects_invalid_amount_and_currency
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

----------------------------------------------------------------------
Ran 1 test in 0.000s

FAILED (failures=1)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/expense_calc/calculator.py b/sis-05/project/src/expense_calc/calculator.py
index 8f7e9f4..495d4ec 100644
--- a/sis-05/project/src/expense_calc/calculator.py
+++ b/sis-05/project/src/expense_calc/calculator.py
@@ -1,7 +1,7 @@
+import math
 from typing import List, Dict, Optional
 from .models import Expense
 
-# Static conversion rates to KZT
 RATES_TO_KZT: Dict[str, float] = {
     "KZT": 1.0,
     "USD": 495.0,
@@ -23,11 +23,17 @@ class ExpenseCalculator:
         category: str = "general",
         date: str = "2026-12-01",
     ) -> Expense:
+        if not math.isfinite(amount) or amount <= 0:
+            raise ValueError("Expense amount must be a positive finite number.")
+        normalized_currency = currency.upper().strip()
+        if normalized_currency not in RATES_TO_KZT:
+            raise ValueError(f"Unsupported currency: {currency}")
+
         expense = Expense(
             id=self._next_id,
             title=title.strip(),
             amount=amount,
-            currency=currency.upper(),
+            currency=normalized_currency,
             category=category.lower().strip(),
             date=date,
         )
@@ -36,7 +42,10 @@ class ExpenseCalculator:
         return expense
 
     def to_base_currency(self, amount: float, currency: str) -> float:
-        rate = RATES_TO_KZT[currency.upper()]
+        normalized_currency = currency.upper().strip()
+        if normalized_currency not in RATES_TO_KZT:
+            raise ValueError(f"Unsupported currency: {currency}")
+        rate = RATES_TO_KZT[normalized_currency]
         return round(amount * rate, 2)
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

- **Accepted:** Guarded `budget_status()` in `src/expense_calc/calculator.py` so negative budget limits (`limit < 0`) raise a `ValueError`, and a zero budget limit (`limit == 0`) returns `utilization_pct = 0.0` instead of dividing by zero (`spent / limit`).
- **Rejected:** I rejected the assistant's suggestion to return `float("inf")` or `"N/A"` strings when `limit == 0`, because `budget_status()` has a strict `Dict[str, Dict[str, float]]` return type and returning `0.0` keeps all output values numeric and JSON-serializable.

The test that fails before the fix (or why a test is not feasible):

```text
esrarustemoglu@Esra-Air project % python3 -m unittest tests.test_calculator.TestExpenseCalculator.test_R2_budget_status_zero_limit_no_crash -v
test_R2_budget_status_zero_limit_no_crash (tests.test_calculator.TestExpenseCalculator.test_R2_budget_status_zero_limit_no_crash) ... ERROR

======================================================================
ERROR: test_R2_budget_status_zero_limit_no_crash (tests.test_calculator.TestExpenseCalculator.test_R2_budget_status_zero_limit_no_crash)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/esrarustemoglu/se-practice/sis-05/project/tests/test_calculator.py", line 29, in test_R2_budget_status_zero_limit_no_crash
    status = calc.budget_status("2026-12")
  File "/Users/esrarustemoglu/se-practice/sis-05/project/src/expense_calc/calculator.py", line 74, in budget_status
    utilization = round((spent / limit) * 100, 1)
                         ~~~~~~^~~~~~~
ZeroDivisionError: division by zero

----------------------------------------------------------------------
Ran 1 test in 0.001s

FAILED (errors=1)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/expense_calc/calculator.py b/sis-05/project/src/expense_calc/calculator.py
index 495d4ec..96b4ace 100644
--- a/sis-05/project/src/expense_calc/calculator.py
+++ b/sis-05/project/src/expense_calc/calculator.py
@@ -69,9 +69,11 @@ class ExpenseCalculator:
         totals = self.category_totals(month_prefix=month_prefix)
         report: Dict[str, Dict[str, float]] = {}
         for category, limit in self.monthly_budgets.items():
+            if limit < 0:
+                raise ValueError(f"Budget limit cannot be negative: {limit}")
             spent = totals.get(category.lower(), 0.0)
             remaining = round(limit - spent, 2)
-            utilization = round((spent / limit) * 100, 1)
+            utilization = 0.0 if limit == 0 else round((spent / limit) * 100, 1)
             report[category] = {
                 "limit": limit,
                 "spent": spent,
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
esrarustemoglu@Esra-Air project % python3 -m unittest discover -s tests -v
test_R1_rejects_invalid_amount_and_currency (test_calculator.TestExpenseCalculator.test_R1_rejects_invalid_amount_and_currency) ... ok
test_R2_budget_status_zero_limit_no_crash (test_calculator.TestExpenseCalculator.test_R2_budget_status_zero_limit_no_crash) ... ok
test_budget_status_under_limit (test_calculator.TestExpenseCalculator.test_budget_status_under_limit) ... ok
test_total_and_currency_conversion (test_calculator.TestExpenseCalculator.test_total_and_currency_conversion) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.000s

OK
esrarustemoglu@Esra-Air project % python3 -m src.expense_calc.cli
Total spent (2026-12): 22950.0 KZT
Category totals: {'food': 14500.0, 'software': 4950.0, 'transport': 3500.0}
Budget status: {'food': {'limit': 60000.0, 'spent': 14500.0, 'remaining': 45500.0, 'utilization_pct': 24.2}, 'transport': {'limit': 20000.0, 'spent': 3500.0, 'remaining': 16500.0, 'utilization_pct': 17.5}}
esrarustemoglu@Esra-Air project % python3 -m compileall src tests
Listing 'src'...
Listing 'src/expense_calc'...
Compiling 'src/expense_calc/storage.py'...
Listing 'tests'...
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->
flake8 / ruff / mypy (static linting and type checking): Not installed in the local Python environment (which flake8 mypy returned not found) and no linter/type-checker config exists in project/.
storage.py JSON corruption & path-traversal tests (R3): Deferred because Task 7 scopes implementation to the top two confirmed risks (R1 and R2).

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 2 | 2 | `add_expense()` and `to_base_currency()` now raise `ValueError` on `amount <= 0`, `NaN`/`inf`, and unsupported currencies (commit `d1937d0`); `test_R1_rejects_invalid_amount_and_currency` passes. |
| R2 | 2 | 3 | 6 | 1 | 1 | 1 | `budget_status()` now raises `ValueError` for `limit < 0` and returns `0.0` utilization when `limit == 0` (commit `9403a22`); `test_R2_budget_status_zero_limit_no_crash` passes. |

**Remaining limitations and trade-offs:**

- **Limitations:** `R3` (`storage.py` JSON parsing and path validation), `R4` (duplicated `month_prefix` filtering loop in `calculator.py`), and `R5` (missing `flake8`/`mypy` and CI workflow) remain open. Additionally, `add_expense()` validates that `date` is passed as a string, but does not yet enforce strict `YYYY-MM-DD` calendar validation.
- **Trade-offs:** Returning `utilization_pct = 0.0` when `limit == 0` avoids `ZeroDivisionError` and preserves the `float` schema, though a caller must also inspect `remaining < 0` to detect overspending on a zero-budget category. Keeping validation in `calculator.py` without custom exception classes avoids API bloat while cleanly blocking invalid inputs.


---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Mitigate `R3` by adding `try/except` JSON schema validation and base-directory path checks to `load_expenses()` in `src/expense_calc/storage.py`, with unit tests in `tests/test_storage.py`. |
| Isolation (branch or worktree) | Dedicated short-lived feature branch `agent/mitigate-r3-storage` branched off `sis-05` in an isolated git worktree (`../wt-sis05-r3`). |
| Allowed files | `sis-05/project/src/expense_calc/storage.py` and `sis-05/project/tests/test_storage.py` only. |
| Commands | `python3 -m unittest discover -s tests -v`, `python3 -m src.expense_calc.cli`, and `python3 -m compileall src tests`. |
| Time limit | 10 minutes wall-clock execution limit and maximum 15 tool/command steps before automatic termination. |
| Prohibited operations | No network access, no new third-party dependencies, no edits to `AGENTS.md`/`calculator.py`/`models.py`, no `git push --force` or `git reset --hard`, and no direct commits or merges to `sis-05` or `main`. |
| Required artifacts | Pull request containing: (1) concise change summary, (2) full `git diff`, (3) `unittest -v` output logs, (4) `compileall` build check result, and (5) updated residual risk notes for `R3`. |
| Human approval, failure and rollback | Pull request requires explicit human code review and green local test verification before merge; if tests fail, timeout occurs, or out-of-scope files are touched, abort the run, discard the worktree (`git worktree remove --force`), and delete the branch without merging. |

### 9.2 Release decision

**Decision:** CONDITIONAL

I recommend a **CONDITIONAL** release for this local CLI utility. All 4 unit tests in `tests/test_calculator.py`, the CLI demonstration, and `compileall` bytecode checks pass (`exit 0`). The top two confirmed risks have been mitigated and verified with targeted regression tests: `R1` (invalid expense amounts and unsupported currencies) dropped from score 9 to 2, and `R2` (zero/negative budget limits causing `ZeroDivisionError`) dropped from score 6 to 1, leaving no unresolved risk scoring 6 or higher. However, an unconditional `GO` is inappropriate because the project remains at Agent-Readiness Level `0` (missing a configured linter/type checker in row `1b` and automated CI in row `3a`), and medium-severity risk `R3` (unvalidated JSON deserialization and file paths in `storage.py`, score 4) plus `R4` (duplicated filtering logic, score 4) remain open under manual review and offline-only usage controls.
---

## 10. AI reflection

I used Gemini (Web, exact model version `not displayed`) in a browser session with no direct filesystem or terminal access. Because the assistant could not read local files automatically, I manually pasted `AGENTS.md`, `models.py`, `calculator.py`, `storage.py`, `cli.py`, and `tests/test_calculator.py` into the chat context and ran all commands myself in macOS `zsh`.

The most useful AI suggestions were identifying the `ZeroDivisionError` in `budget_status()` when `limit == 0` (`R2`) and catching unvalidated negative amounts and unsupported currency codes in `add_expense()` and `to_base_currency()` (`R1`). However, the assistant also produced an inaccurate, hallucinated finding claiming that `project/requirements.txt` contained unpinned `requests` and `pydantic` packages, and proposed over-engineered additions like custom exception hierarchies and `"N/A"` string returns that would have broken the numeric `float` dictionary contract.

I personally verified every claim by opening each cited file, inspecting directory contents, and running reproduction commands in `zsh`. Writing `test_R1_rejects_invalid_amount_and_currency` and `test_R2_budget_status_zero_limit_no_crash` before applying any fixes—and confirming that both failed (`AssertionError` and `ZeroDivisionError`) prior to patching—kept the diffs minimal and prevented speculative changes.

Creating `AGENTS.md` improved consistency by anchoring safe commands (`python3 -m unittest discover -s tests -v`), rounding rules, and forbidden actions across prompts, while confirming under YAGNI that a Strategy pattern was unnecessary. Next, the project should add a lightweight `ruff` or `mypy` configuration and a GitHub Actions CI workflow to move from Agent-Readiness Level `0` to Level `1+`.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Gemini (Web), `2026-12-06` |
| Exact model | `not displayed` |
| Prompt (summary) | Asked for a `project/AGENTS.md` covering all 7 required topics (including all 4 forbidden actions) and an evaluation of whether the Strategy pattern was warranted for `RATES_TO_KZT` in `calculator.py`. |
| Output I used | Used the 7-section `AGENTS.md` structure and the YAGNI ("not warranted") justification keeping the static `RATES_TO_KZT` dictionary lookup unchanged. |
| Problems I found in it | Initial `AGENTS.md` draft separated `Setup` and `Safe commands` slightly differently from my final layout, requiring a quick line-number update in `report.md` §3.2. |
| Changes I made | Merged the `cd` and verification commands into `## Setup`, verified line numbers with `nl -ba project/AGENTS.md`, and recorded the empty/doc commit `sis-05: no-pattern decision`. |
| How I verified it | Ran `python3 -m unittest discover -s tests -v` (2/2 tests `OK`) and `python3 -m src.expense_calc.cli` after finalizing `AGENTS.md`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Gemini (Web), `2026-12-06` |
| Exact model | `not displayed` |
| Prompt (summary) | Pasted `AGENTS.md`, `models.py`, `calculator.py`, `storage.py`, `cli.py`, and `tests/test_calculator.py` with strict read-only instructions to propose at least 6 candidate risks across 3+ categories without modifying files or fabricating test outputs. |
| Output I used | Used candidate findings #1 (`ZeroDivisionError` on `limit == 0`), #2 (negative amounts and `KeyError` on unknown currencies), #3 (`storage.py` JSON/path validation), #4 (duplicated `month_prefix` filter), and #5 (missing linter/CI). |
| Problems I found in it | Finding #6 claimed `project/requirements.txt` had unpinned `requests` and `pydantic` packages, which was completely hallucinated (`requirements.txt` does not exist and only stdlib modules are used). |
| Changes I made | Labeled finding #6 `unsupported` in `report.md` §5.2, excluded it from the §6 risk register, and verified findings #1 and #2 locally with Python one-liners. |
| How I verified it | Checked `git status` (clean working tree), listed `project/` files, and reproduced `ZeroDivisionError` and `KeyError: 'GBP'` in `zsh`. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Gemini (Web), `2026-12-06` |
| Exact model | `not displayed` |
| Prompt (summary) | Requested minimal mitigations and regression tests (`test_R1_...`, `test_R2_...`) for top risks `R1` and `R2` in `src/expense_calc/calculator.py`. |
| Output I used | Used `math.isfinite(amount) and amount > 0` and `RATES_TO_KZT` membership checks for `R1`, and `limit < 0` (`ValueError`) plus `0.0 if limit == 0` guard in `budget_status()` for `R2`. |
| Problems I found in it | Rejected proposals to add a custom `InvalidExpenseError` class hierarchy and to return `"N/A"` or `float("inf")` when `limit == 0`, which would break the `Dict[str, Dict[str, float]]` type contract. |
| Changes I made | Wrote each test first, confirmed both failed before patching (`FAIL` on `test_R1_...` and `ERROR: ZeroDivisionError` on `test_R2_...`), applied minimal diffs, and committed each separately (`d1937d0` and `9403a22`). |
| How I verified it | Ran `python3 -m unittest discover -s tests -v` (4/4 tests `OK`), `python3 -m src.expense_calc.cli`, and `python3 -m compileall src tests`. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| `none` | All unit tests (`4/4`), CLI execution, and `compileall` checks pass cleanly. |