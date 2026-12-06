from collections.abc import Iterable


def _is_int(value: object) -> bool:
    return isinstance(value, int) and not isinstance(value, bool)


def can_book(
    start: int,
    end: int,
    now: int,
    blocked: bool,
    existing: Iterable[tuple[int, int]],
) -> bool:
    """Return True if [start, end) is bookable under AC1-AC5 without mutating existing."""
    if not isinstance(blocked, bool) or blocked:
        return False

    if not (_is_int(start) and _is_int(end) and _is_int(now)):
        return False

    if not (0 <= start < end <= 1440):
        return False

    if not (0 <= now < 1440 and start > now):
        return False

    if end - start > 120:
        return False

    for item in existing:
        if not isinstance(item, tuple) or len(item) != 2:
            return False
        a, b = item
        if not (_is_int(a) and _is_int(b)):
            return False
        if not (0 <= a < b <= 1440):
            return False
        if start < b and end > a:
            return False

    return True