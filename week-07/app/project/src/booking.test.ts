import { describe, expect, test } from "vitest";
import { canBook } from "./booking";

const DEFAULT_NOW = 540;
const makeBookings = () => [{ start: 600, end: 660 }];

describe("canBook", () => {
  test("T01 AC4: 660-720 touching after existing booking is allowed", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 660,
        end: 720,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(true);
  });

  test("T02 AC1: 540-570 starting at current time now is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 540,
        end: 570,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T03 AC1: 720-720 zero duration interval is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 720,
        end: 720,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T04 AC1: 750-720 reversed start and end is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 750,
        end: 720,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T05 AC1: 1380-1441 past end of day (1440) is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 1380,
        end: 1441,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T06 AC2: 720-840 of exactly 120 minutes is allowed", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 720,
        end: 840,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(true);
  });

  test("T07 AC2: 720-841 of 121 minutes exceeds limit and is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 720,
        end: 841,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T08 AC4: 570-600 touching before existing booking is allowed", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 570,
        end: 600,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(true);
  });

  test("T09 AC4: 630-690 partial overlap with existing booking is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 630,
        end: 690,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T10 AC4: 570-690 containing existing booking is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 570,
        end: 690,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T11 AC4: 615-645 inside existing booking is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 615,
        end: 645,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T12 AC4: 600-660 identical interval to existing booking is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 600,
        end: 660,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });

  test("T13 AC3: 660-720 when room is blocked is rejected", () => {
    const bookings = makeBookings();
    expect(
      canBook({
        start: 660,
        end: 720,
        now: DEFAULT_NOW,
        blocked: true,
        bookings,
      })
    ).toBe(false);
  });

  test("T14 AC4: 630-690 with empty bookings list is allowed", () => {
    expect(
      canBook({
        start: 630,
        end: 690,
        now: DEFAULT_NOW,
        blocked: false,
        bookings: [],
      })
    ).toBe(true);
  });

  test("AC5: available request returns true and leaves bookings unchanged", () => {
    const bookings = [{ start: 600, end: 660 }];
    const snapshot = JSON.stringify(bookings);

    const allowed = canBook({
      start: 660,
      end: 720,
      now: DEFAULT_NOW,
      blocked: false,
      bookings,
    });

    expect(allowed).toBe(true);
    expect(JSON.stringify(bookings)).toBe(snapshot);
  });

  test("X1 AC1: 1320-1440 ending at exact day boundary 1440 is allowed", () => {
    expect(
      canBook({
        start: 1320,
        end: 1440,
        now: DEFAULT_NOW,
        blocked: false,
        bookings: [],
      })
    ).toBe(true);
  });

  test("X2 AC4: 620-680 spanning across two bookings is rejected", () => {
    const bookings = [
      { start: 600, end: 640 },
      { start: 660, end: 700 },
    ];
    expect(
      canBook({
        start: 620,
        end: 680,
        now: DEFAULT_NOW,
        blocked: false,
        bookings,
      })
    ).toBe(false);
  });
});