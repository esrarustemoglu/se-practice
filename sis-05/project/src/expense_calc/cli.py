from .calculator import ExpenseCalculator


def run_demo() -> None:
    calc = ExpenseCalculator(monthly_budgets={"food": 60000.0, "transport": 20000.0})
    calc.add_expense("Groceries", 14500.0, "KZT", "food", "2026-12-03")
    calc.add_expense("Cloud subscription", 10.0, "USD", "software", "2026-12-04")
    calc.add_expense("Metro card", 3500.0, "KZT", "transport", "2026-12-05")

    print(f"Total spent (2026-12): {calc.total_spent('2026-12')} KZT")
    print("Category totals:", calc.category_totals("2026-12"))
    print("Budget status:", calc.budget_status("2026-12"))


if __name__ == "__main__":
    run_demo()