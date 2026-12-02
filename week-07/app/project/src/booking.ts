export interface TimeRange {
  start: number;
  end: number;
}

export interface CanBookInput {
  start: number;
  end: number;
  now: number;
  blocked?: TimeRange[];
  bookings?: TimeRange[];
}

export function canBook({
  start,
  end,
  now,
  blocked = [],
  bookings = [],
}: CanBookInput): boolean {
  // Paste the exact existing availability conditions here without altering logic.
  // Keep HH:MM -> minutes conversion and validation messages in the page component.
  void now;
  void blocked;
  void bookings;

  return start < end;
}