import type { AvailabilityInput, AvailabilityResult } from "../types";
import { ROOM_NAME } from "../data";
import {
  formatMinutesToTime,
  parseTimeToMinutes,
  validateBookingInputs,
} from "./validation";

export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  // Rules 1, 2, 3 (in exact contract order)
  const validation = validateBookingInputs(
    input.start,
    input.durationMinutes,
    input.now
  );
  if (!validation.ok) {
    return validation.error;
  }

  const { startMin, endMin } = validation.value;

  // Rule 4: room is blocked
  if (input.roomBlocked === "yes") {
    return {
      isAvailable: false,
      reasonCode: "room_blocked",
      message: `${ROOM_NAME} is blocked.`,
    };
  }

  // Rule 5: overlaps an existing booking (touching boundaries allowed)
  for (const booking of input.bookings) {
    const bStart = parseTimeToMinutes(booking.start);
    const bEnd = parseTimeToMinutes(booking.end);
    if (bStart !== null && bEnd !== null && startMin < bEnd && endMin > bStart) {
      return {
        isAvailable: false,
        reasonCode: "overlap",
        message: `Overlaps the booking ${booking.id} (${booking.start}-${booking.end}).`,
      };
    }
  }

  // Rule 6: available
  return {
    isAvailable: true,
    reasonCode: "available",
    message: `${ROOM_NAME} is available ${input.start}-${formatMinutesToTime(endMin)}.`,
  };
}