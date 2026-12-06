import math
from typing import List, Dict, Optional
from .models import Expense

RATES_TO_KZT: Dict[str, float] = {
    "KZT": 1.0,
    "USD": 495.0,
    "EUR": 535.0,
}


class ExpenseCalculator:
    def __init__(self, monthly_budgets: Optional[Dict[str, float]] = None) -> None:
        self.expenses: List[Expense] = []
        self.monthly_budgets: Dict[str, float] = monthly_budgets or {}
        self._next_id: int = 1

    def add_expense(
        self,
        title: str,
        amount: float,
        currency: str = "KZT",
        category: str = "general",
        date: str = "2026-12-01",
    ) -> Expense:
        if not math.isfinite(amount) or amount <= 0:
            raise ValueError("Expense amount must be a positive finite number.")
        normalized_currency = currency.upper().strip()
        if normalized_currency not in RATES_TO_KZT:
            raise ValueError(f"Unsupported currency: {currency}")

        expense = Expense(
            id=self._next_id,
            title=title.strip(),
            amount=amount,
            currency=normalized_currency,
            category=category.lower().strip(),
            date=date,
        )
        self.expenses.append(expense)
        self._next_id += 1
        return expense

    def to_base_currency(self, amount: float, currency: str) -> float:
        normalized_currency = currency.upper().strip()
        if normalized_currency not in RATES_TO_KZT:
            raise ValueError(f"Unsupported currency: {currency}")
        rate = RATES_TO_KZT[normalized_currency]
        return round(amount * rate, 2)

    def total_spent(self, month_prefix: Optional[str] = None) -> float:
        total = 0.0
        for exp in self.expenses:
            if month_prefix and not exp.date.startswith(month_prefix):
                continue
            total += self.to_base_currency(exp.amount, exp.currency)
        return round(total, 2)

    def category_totals(self, month_prefix: Optional[str] = None) -> Dict[str, float]:
        totals: Dict[str, float] = {}
        for exp in self.expenses:
            if month_prefix and not exp.date.startswith(month_prefix):
                continue
            converted = self.to_base_currency(exp.amount, exp.currency)
            totals[exp.category] = round(totals.get(exp.category, 0.0) + converted, 2)
        return totals

    def budget_status(self, month_prefix: Optional[str] = None) -> Dict[str, Dict[str, float]]:
        totals = self.category_totals(month_prefix=month_prefix)
        report: Dict[str, Dict[str, float]] = {}
        for category, limit in self.monthly_budgets.items():
            if limit < 0:
                raise ValueError(f"Budget limit cannot be negative: {limit}")
            spent = totals.get(category.lower(), 0.0)
            remaining = round(limit - spent, 2)
            utilization = 0.0 if limit == 0 else round((spent / limit) * 100, 1)
            report[category] = {
                "limit": limit,
                "spent": spent,
                "remaining": remaining,
                "utilization_pct": utilization,
            }
        return report
