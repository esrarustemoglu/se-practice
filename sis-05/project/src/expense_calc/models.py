from dataclasses import dataclass, asdict
from typing import Dict, Any


@dataclass
class Expense:
    id: int
    title: str
    amount: float
    currency: str
    category: str
    date: str  # YYYY-MM-DD

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> "Expense":
        return cls(
            id=int(data["id"]),
            title=str(data["title"]),
            amount=float(data["amount"]),
            currency=str(data["currency"]),
            category=str(data["category"]),
            date=str(data["date"]),
        )