import unittest
from src.expense_calc.calculator import ExpenseCalculator


class TestExpenseCalculator(unittest.TestCase):
    def test_total_and_currency_conversion(self) -> None:
        calc = ExpenseCalculator()
        calc.add_expense("Lunch", 2500.0, "KZT", "food", "2026-12-02")
        calc.add_expense("Book", 10.0, "USD", "education", "2026-12-03")
        self.assertEqual(calc.total_spent("2026-12"), 7450.0)

    def test_budget_status_under_limit(self) -> None:
        calc = ExpenseCalculator(monthly_budgets={"food": 10000.0})
        calc.add_expense("Coffee", 1500.0, "KZT", "food", "2026-12-04")
        status = calc.budget_status("2026-12")
        self.assertEqual(status["food"]["remaining"], 8500.0)
        self.assertEqual(status["food"]["utilization_pct"], 15.0)

    def test_R1_rejects_invalid_amount_and_currency(self) -> None:
        calc = ExpenseCalculator()
        with self.assertRaises(ValueError):
            calc.add_expense("Invalid negative", -500.0, "KZT", "food", "2026-12-05")
        with self.assertRaises(ValueError):
            calc.add_expense("Unsupported currency", 100.0, "GBP", "food", "2026-12-05")

    def test_R2_budget_status_zero_limit_no_crash(self) -> None:
        calc = ExpenseCalculator(monthly_budgets={"food": 0.0})
        calc.add_expense("Snack", 1000.0, "KZT", "food", "2026-12-05")
        status = calc.budget_status("2026-12")
        self.assertEqual(status["food"]["remaining"], -1000.0)
        self.assertEqual(status["food"]["utilization_pct"], 0.0)


if __name__ == "__main__":
    unittest.main()
