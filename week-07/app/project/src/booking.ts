export interface TimeRange {
  start: number;
  end: number;
}

export interface CanBookInput {
  start: number;
  end: number;
  now: number;
  blocked?: boolean | TimeRange[];
  bookings?: TimeRange[];
}

function overlaps(a: TimeRange, b: TimeRange): boolean {
  // Touching endpoints (a.end === b.start or a.start === b.end) are allowed per AC4.
  return a.start < b.end && a.end > b.start;
}

export function canBook({
  start,
  end,
  now,
  blocked = false,
  bookings = [],
}: CanBookInput): boolean {
  // AC3: Reject when the room is blocked.
  if (typeof blocked === "boolean") {
    if (blocked) return false;
  } else if (Array.isArray(blocked) && blocked.some((range) => overlaps({ start, end }, range))) {
    return false;
  }

  // AC1: 0 <= start < end <= 1440 and start strictly after now.
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    !Number.isFinite(now) ||
    start < 0 ||
    start >= end ||
    end > 1440 ||
    start <= now
  ) {
    return false;
  }

  // AC2: Reject bookings longer than 120 minutes (120 is allowed).
  if (end - start > 120) {
    return false;
  }

  // AC4 & AC5: Reject overlapping bookings without mutating `bookings`.
  if (bookings.some((existing) => overlaps({ start, end }, existing))) {
    return false;
  }

  return true;
}