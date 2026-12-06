# AGENTS.md — Expense & Budget Calculator

## Purpose
This repository provides a lightweight, offline Python 3 utility for recording personal expenses, converting currencies (`KZT`, `USD`, `EUR`) to a base currency (`KZT`), tracking monthly category budgets, and persisting records to local JSON files.

## Architecture
- `src/expense_calc/__init__.py` — Package initialization marker.
- `src/expense_calc/models.py` — Defines the `Expense` dataclass and dictionary serialization (`to_dict`, `from_dict`).
- `src/expense_calc/calculator.py` — Contains static conversion rates (`RATES_TO_KZT`) and `ExpenseCalculator` business logic (`add_expense`, `to_base_currency`, `total_spent`, `category_totals`, `budget_status`). Keep the static `RATES_TO_KZT` dictionary lookup simple (no Strategy abstraction needed).
- `src/expense_calc/storage.py` — Handles local JSON file persistence (`save_expenses`, `load_expenses`).
- `src/expense_calc/cli.py` — Command-line demonstration entry point (`run_demo`).
- `tests/test_calculator.py` — `unittest` suite verifying currency conversion and budget status calculations.

## Setup
- Requires Python 3.9+ (uses standard library modules only; no `pip install` or virtual environment is required).
- Run all commands from `sis-05/project/`:
  ```bash
  cd sis-05/project
  python3 -m unittest discover -s tests -v
  python3 -m src.expense_calc.cli
  python3 -m compileall src tests
  ```
## Safe commands
Every command below exists and runs in `sis-05/project/`:
- Run all unit tests: `python3 -m unittest discover -s tests -v`
- Run the CLI demonstration: `python3 -m src.expense_calc.cli`
- Syntax/bytecode compilation check (build): `python3 -m compileall src tests`
*(Note: No external linter such as `flake8` or type checker such as `mypy` is installed in this repository.)*
## Coding conventions
- Follow PEP 8 naming (`snake_case` for functions/variables, `PascalCase` for classes, `UPPER_SNAKE_CASE` for constants).
- Keep full type annotations on all function signatures and class attributes (`typing` module).
- Keep business logic in `calculator.py` and file I/O in `storage.py` separate from CLI printing in `cli.py`.
- Round monetary totals to 2 decimal places (`round(..., 2)`) and percentage utilization to 1 decimal place (`round(..., 1)`).
- Avoid adding third-party dependencies unless explicitly approved.
## Test expectations
- All existing and new tests in `tests/` must pass (`python3 -m unittest discover -s tests -v` exiting with status `0`) before any task is considered complete.
- Every bug fix or risk mitigation must include a targeted regression test named `test_<risk_id>_<description>` (for example, `test_R1_...`) that fails before the fix and passes after it.
- Acceptance criteria AC1–AC4 in `report.md` §2.5 must remain satisfied after every edit.

## Forbidden actions
- **Never commit secrets:** Never commit `.env` files, API keys, tokens, passwords, or real personal/financial records.
- **Never deploy to production:** Never push to `main`, merge pull requests automatically, or deploy to external servers.
- **Never run destructive commands:** Never execute `rm -rf`, `git reset --hard`, `git push --force`, or delete baseline commits/files outside the scoped task.
- **Never change dependencies without review:** Never introduce third-party packages, `requirements.txt`, or `pyproject.toml` changes without explicit human approval.