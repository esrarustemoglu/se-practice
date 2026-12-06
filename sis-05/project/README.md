# Expense & Budget Calculator

A lightweight, offline Python 3 utility for recording personal expenses, converting currencies (`KZT`, `USD`, `EUR`) to a base currency (`KZT`), tracking monthly category budgets, and persisting records to local JSON files.

## Project Structure

- `src/expense_calc/__init__.py` — Package initialization marker.
- `src/expense_calc/models.py` — `Expense` dataclass and dictionary serialization (`to_dict`, `from_dict`).
- `src/expense_calc/calculator.py` — Currency conversion (`RATES_TO_KZT`) and `ExpenseCalculator` aggregation and monthly budget reporting.
- `src/expense_calc/storage.py` — JSON file persistence (`save_expenses`, `load_expenses`).
- `src/expense_calc/cli.py` — Command-line demonstration script (`run_demo`).
- `tests/test_calculator.py` — `unittest` suite verifying currency conversion and budget status calculations.
- `AGENTS.md` — Agent instructions, safe commands, coding conventions, and forbidden actions.

## Setup

- Requires **Python 3.9+** (standard library only; no external packages or virtual environment required).
- Run all commands from `sis-05/project/`:

```bash
cd sis-05/project
python3 -m unittest discover -s tests -v
python3 -m src.expense_calc.cli
python3 -m compileall src tests
```