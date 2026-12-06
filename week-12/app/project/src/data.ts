import type { Booking } from "./types";

export const ROOM_NAME = "Room A-101";

export const FIXED_BOOKINGS: readonly Booking[] = Object.freeze([
  { id: "B1", title: "Existing Booking B1", start: "10:00", end: "11:00" },
  { id: "B2", title: "Existing Booking B2", start: "14:00", end: "15:00" },
]);