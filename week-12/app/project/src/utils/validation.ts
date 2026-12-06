import type { AvailabilityResult } from "../types";

export function parseTimeToMinutes(value: string): number | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  const match = /^(\d{2}):(\d{2})$/.exec(trimmed);
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours === 24 && minutes === 0) return 1440;
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;

  return hours * 60 + minutes;
}

export function formatMinutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export interface ParsedWindow {
  startMin: number;
  endMin: number;
  nowMin: number;
}

export function validateBookingInputs(
  start: string,
  durationMinutes: number,
  now: string
): { ok: true; value: ParsedWindow } | { ok: false; error: AvailabilityResult } {
  const startMin = parseTimeToMinutes(start);
  const nowMin = parseTimeToMinutes(now);

  // Rule 1: invalid HH:MM, non-whole duration, duration <= 0, or end > 24:00 (1440 min)
  if (
    startMin === null ||
    nowMin === null ||
    typeof durationMinutes !== "number" ||
    !Number.isFinite(durationMinutes) ||
    !Number.isInteger(durationMinutes) ||
    durationMinutes <= 0 ||
    startMin + durationMinutes > 1440
  ) {
    return {
      ok: false,
      error: {
        isAvailable: false,
        reasonCode: "invalid_time",
        message: "Enter a valid start time (HH:MM) and a whole duration from 1 to 120 minutes ending by 24:00.",
      },
    };
  }

  // Rule 2: start is not after current time (now)
  if (startMin <= nowMin) {
    return {
      ok: false,
      error: {
        isAvailable: false,
        reasonCode: "past_time",
        message: `Choose a start time later than now (${now}).`,
      },
    };
  }

  // Rule 3: duration > 120 minutes
  if (durationMinutes > 120) {
    return {
      ok: false,
      error: {
        isAvailable: false,
        reasonCode: "too_long",
        message: "A booking can last at most 120 minutes.",
      },
    };
  }

  return {
    ok: true,
    value: {
      startMin,
      endMin: startMin + durationMinutes,
      nowMin,
    },
  };
}