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
    # AC3: reject immediately if blocked
    if blocked:
        return False

    # AC1: integer minutes after midnight, 0 <= start < end <= 1440, and start > now
    if not (_is_int(start) and _is_int(end) and _is_int(now)):
        return False
    if not (0 <= start < end <= 1440 and start > now):
        return False

    # AC2: duration <= 120 minutes
    if end - start > 120:
        return False

    # AC4 & AC5: half-open interval [start, end) must not overlap [a, b); do not mutate existing
    for a, b in existing:
        if not (_is_int(a) and _is_int(b)):
            continue
        if a >= b:
            continue
        if start < b and end > a:
            return False

    return True