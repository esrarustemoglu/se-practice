export interface Booking {
  id: string;
  title: string;
  organizer: string;
  start: number; // minutes after midnight
  end: number; // exclusive
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  features: string[];
  blocked: boolean;
  blockReason?: string;
  bookings: Booking[];
}

export type ValidationErrorCode =
  | 'NOT_A_NUMBER'
  | 'OUT_OF_RANGE'
  | 'START_NOT_BEFORE_END'
  | 'TOO_LONG'
  | 'START_IN_PAST';

export interface ValidationResult {
  ok: boolean;
  code?: ValidationErrorCode;
  message?: string;
}

export const MINUTES_IN_DAY = 1440;
export const MAX_DURATION = 120;

const MESSAGES: Record<ValidationErrorCode, string> = {
  NOT_A_NUMBER: 'Please enter a whole number of minutes.',
  OUT_OF_RANGE: 'Minutes must be between 0 and 1440.',
  START_NOT_BEFORE_END: 'Start must be earlier than end.',
  TOO_LONG: `Bookings can be at most ${MAX_DURATION} minutes.`,
  START_IN_PAST: 'Start must be later than the current time of day.',
};

export interface CheckOutcome {
  status: 'invalid' | 'blocked' | 'unavailable' | 'available';
  message: string;
  conflicts: Booking[];
  validated: ValidationResult;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function minutesToLabel(minutes: number): string {
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

export function labelToMinutes(label: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(label.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 24 || min > 59) return null;
  const total = h * 60 + min;
  return total > 1440 ? null : total;
}

/** AC1: integers in [0, 1440], start < end, end <= 1440. */
export function validateRange(start: number, end: number, nowMinutes: number): ValidationResult {
  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    return { ok: false, code: 'NOT_A_NUMBER', message: MESSAGES.NOT_A_NUMBER };
  }
  if (start < 0 || start > 1440 || end < 0 || end > 1440) {
    return { ok: false, code: 'OUT_OF_RANGE', message: MESSAGES.OUT_OF_RANGE };
  }
  if (start >= end) {
    return { ok: false, code: 'START_NOT_BEFORE_END', message: MESSAGES.START_NOT_BEFORE_END };
  }
  if (start <= nowMinutes) {
    return { ok: false, code: 'START_IN_PAST', message: MESSAGES.START_IN_PAST };
  }
  return { ok: true };
}

/** AC2: duration <= 120. */
export function validateDuration(start: number, end: number): ValidationResult {
  if (end - start > MAX_DURATION) {
    return { ok: false, code: 'TOO_LONG', message: MESSAGES.TOO_LONG };
  }
  return { ok: true };
}

/**
 * Pure availability check. Never mutates the room or its bookings.
 * Order: validation (AC1, AC2) -> block check (AC3) -> overlap check (AC4).
 */
export function checkAvailability(
  room: Room,
  start: number,
  end: number,
  nowMinutes: number,
): CheckOutcome {
  const range = validateRange(start, end, nowMinutes);
  if (!range.ok) {
    return {
      status: 'invalid',
      message: range.message ?? 'Invalid time range.',
      conflicts: [],
      validated: range,
    };
  }

  const duration = validateDuration(start, end);
  if (!duration.ok) {
    return {
      status: 'invalid',
      message: duration.message ?? 'Invalid duration.',
      conflicts: [],
      validated: duration,
    };
  }

  if (room.blocked) {
    return {
      status: 'blocked',
      message: room.blockReason
        ? `This room is currently blocked: ${room.blockReason}.`
        : 'This room is currently blocked.',
      conflicts: [],
      validated: { ok: true },
    };
  }

  // AC4: intervals [a, b) overlap iff a < end && start < b. Touching endpoints is fine.
  const conflicts = room.bookings.filter((b) => b.start < end && start < b.end);
  if (conflicts.length > 0) {
    const first = conflicts[0];
    return {
      status: 'unavailable',
      message: `Unavailable — overlaps ${conflicts.length} existing booking${
        conflicts.length > 1 ? 's' : ''
      }, e.g. "${first.title}" (${minutesToLabel(first.start)}–${minutesToLabel(first.end)}).`,
      conflicts,
      validated: { ok: true },
    };
  }

  return {
    status: 'available',
    message: `Available from ${minutesToLabel(start)} to ${minutesToLabel(end)}.`,
    conflicts: [],
    validated: { ok: true },
  };
}
