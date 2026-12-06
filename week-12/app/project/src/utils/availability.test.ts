import { describe, expect, it } from "vitest";
import { FIXED_BOOKINGS } from "../data";
import { checkAvailability } from "./availability";

describe("Smart Campus Availability Contract (T1–T8)", () => {
  it("T1: valid free interval (11:30, 60 min) -> available", () => {
    const res = checkAvailability({
      start: "11:30",
      durationMinutes: 60,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe("available");
  });

  it("T2: overlap with existing booking B1 (10:30, 60 min) -> overlap", () => {
    const res = checkAvailability({
      start: "10:30",
      durationMinutes: 60,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("overlap");
  });

  it("T3: blocked room (11:30, 60 min, blocked = yes) -> room_blocked", () => {
    const res = checkAvailability({
      start: "11:30",
      durationMinutes: 60,
      roomBlocked: "yes",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("room_blocked");
  });

  it("T4: duration = 0 (11:30, 0 min) -> invalid_time", () => {
    const res = checkAvailability({
      start: "11:30",
      durationMinutes: 0,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("invalid_time");
  });

  it("T5: duration = 121 minutes (11:30, 121 min) -> too_long", () => {
    const res = checkAvailability({
      start: "11:30",
      durationMinutes: 121,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("too_long");
  });

  it("T6: past start time (08:00, 30 min) -> past_time", () => {
    const res = checkAvailability({
      start: "08:00",
      durationMinutes: 30,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(false);
    expect(res.reasonCode).toBe("past_time");
  });

  it("T7: adjacent, non-overlapping interval (13:00, 60 min touching B2 at 14:00) -> available", () => {
    const res = checkAvailability({
      start: "13:00",
      durationMinutes: 60,
      roomBlocked: "no",
      now: "09:00",
      bookings: FIXED_BOOKINGS,
    });
    expect(res.isAvailable).toBe(true);
    expect(res.reasonCode).toBe("available");
  });

  it("T8: booking data remains unchanged (still B1 and B2) after T1–T7", () => {
    expect(FIXED_BOOKINGS).toEqual([
      { id: "B1", title: "Existing Booking B1", start: "10:00", end: "11:00" },
      { id: "B2", title: "Existing Booking B2", start: "14:00", end: "15:00" },
    ]);
  });
});