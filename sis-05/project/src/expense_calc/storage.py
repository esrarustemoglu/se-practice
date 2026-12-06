import json
from pathlib import Path
from typing import List
from .models import Expense


def save_expenses(expenses: List[Expense], file_path: str) -> None:
    path = Path(file_path)
    payload = [exp.to_dict() for exp in expenses]
    path.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def load_expenses(file_path: str) -> List[Expense]:
    path = Path(file_path)
    if not path.exists():
        return []
    raw = json.loads(path.read_text(encoding="utf-8"))
    return [Expense.from_dict(item) for item in raw]