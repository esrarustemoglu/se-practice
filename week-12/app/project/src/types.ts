export type RoomBlocked = "yes" | "no";

export type ReasonCode =
  | "invalid_time"
  | "past_time"
  | "too_long"
  | "room_blocked"
  | "overlap"
  | "available";

export interface Booking {
  id: string;
  title: string;
  start: string; // HH:MM
  end: string;   // HH:MM
}

export interface AvailabilityInput {
  start: string;
  durationMinutes: number;
  roomBlocked: RoomBlocked;
  now: string;
  bookings: readonly Booking[];
}

export interface AvailabilityResult {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
}