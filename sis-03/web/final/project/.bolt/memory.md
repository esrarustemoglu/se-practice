# Project memory

## Product intent & audience

- Single-page meeting room booking **availability checker** demo, not a real booking system.
- Audience: developer/tester validating booking-eligibility rules via on-page test controls.
- Scope strictly limited to checking availability against fictional in-memory data.

## Brand personality & voice

- Production-worthy, polished, non-cookie-cutter UI despite the narrow demo scope.
- Practical and clear; status/results communicate plainly without playful or marketing tone.

## Visual design & UX direction

- Mobile-first single-column layout constrained to ~375px width.
- Compact "Test scenario controls" panel pinned at the top of the page.
- Core UI elements: availability form, quick-slot buttons, result banner, today's schedule list — all reactive to selected scenario.
- Uses Tailwind classes, React hooks, `lucide-react` icons, and `@/` path alias per global `.bolt/prompt`.
- Gentle inline validation notes (e.g., invalid "Now" falls back to real clock time) rather than blocking errors.

## Decisions, constraints & rationale

- No login, backend, database, booking creation, or extra rules; in-memory fictional data only.
- Test controls:
  - "Now" input defaults to 09:00 (540 min), accepts HH:MM, drives start-must-be-after-now checks.
  - "Room blocked" toggle (off by default) targets room AC3 and rejects all requests when on.
  - Booking presets for room T10: "Default (10:00–11:00)" and "Two slots (10:00–11:00, 11:40–12:40)".
- Availability checks always run against a **copy** of the active preset so presets are never mutated.
- Switching presets restores canonical state, ensuring repeatable test scenarios.

## Open questions & assumptions

- Exact full rule set beyond "start after now" and "room blocked" is inferred only from test scenarios; additional rules may emerge.
- Meaning of identifiers AC3 and T10 (room codes vs. resource types) not yet clarified.
- Whether time input should support minutes-only vs. HH:MM interchangeably is assumed handled gracefully with fallback.