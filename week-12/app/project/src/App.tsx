import { useMemo, useState } from "react";
import { CalendarClock, CheckCircle2, DoorOpen, ShieldAlert, XCircle } from "lucide-react";
import { FIXED_BOOKINGS, ROOM_NAME } from "./data";
import type { RoomBlocked } from "./types";
import { checkAvailability } from "./utils/availability";

export function App() {
  const [bookings] = useState(() => [...FIXED_BOOKINGS]);
  const [start, setStart] = useState<string>("11:30");
  const [durationRaw, setDurationRaw] = useState<string>("60");
  const [roomBlocked, setRoomBlocked] = useState<RoomBlocked>("no");
  const [now, setNow] = useState<string>("09:00");

  const parsedDuration = durationRaw.trim() === "" ? NaN : Number(durationRaw);

  const result = useMemo(
    () =>
      checkAvailability({
        start,
        durationMinutes: parsedDuration,
        roomBlocked,
        now,
        bookings,
      }),
    [start, parsedDuration, roomBlocked, now, bookings]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-2xl px-4 py-6 sm:py-10">
        <header className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-sky-600 p-2.5 text-white shadow-sm">
            <DoorOpen size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight sm:text-2xl">
              Smart Campus — {ROOM_NAME}
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Check availability without modifying existing reservations.
            </p>
          </div>
        </header>

        <main className="space-y-6">
          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <h2 className="mb-4 text-base font-semibold text-slate-800">
              Availability Check
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="start" className="mb-1 block text-sm font-medium text-slate-700">
                  Start time (`start`, HH:MM)
                </label>
                <input
                  id="start"
                  type="text"
                  inputMode="numeric"
                  placeholder="11:30"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor="durationMinutes" className="mb-1 block text-sm font-medium text-slate-700">
                  Duration (`durationMinutes`)
                </label>
                <input
                  id="durationMinutes"
                  type="number"
                  step="1"
                  value={durationRaw}
                  onChange={(e) => setDurationRaw(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label htmlFor="roomBlocked" className="mb-1 block text-sm font-medium text-slate-700">
                  Room blocked (`roomBlocked`)
                </label>
                <select
                  id="roomBlocked"
                  value={roomBlocked}
                  onChange={(e) => setRoomBlocked(e.target.value as RoomBlocked)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="no">no</option>
                  <option value="yes">yes</option>
                </select>
              </div>

              <div>
                <label htmlFor="now" className="mb-1 block text-sm font-medium text-slate-700">
                  Current time (`now`, HH:MM)
                </label>
                <input
                  id="now"
                  type="text"
                  inputMode="numeric"
                  placeholder="09:00"
                  value={now}
                  onChange={(e) => setNow(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={`mt-6 rounded-xl p-4 ring-1 ${
                result.isAvailable
                  ? "bg-emerald-50 text-emerald-900 ring-emerald-200"
                  : "bg-rose-50 text-rose-900 ring-rose-200"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-semibold">
                  {result.isAvailable ? (
                    <CheckCircle2 size={20} className="text-emerald-600" />
                  ) : (
                    <XCircle size={20} className="text-rose-600" />
                  )}
                  <span>
                    {result.isAvailable ? "Available" : "Unavailable"} (
                    <code>isAvailable: {String(result.isAvailable)}</code>)
                  </span>
                </div>
                <span className="rounded-md bg-white/80 px-2.5 py-1 font-mono text-xs font-semibold ring-1 ring-slate-200">
                  reasonCode: {result.reasonCode}
                </span>
              </div>
              <p className="mt-2 text-sm">{result.message}</p>
            </div>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
                <CalendarClock size={18} className="text-sky-600" />
                Fixed Bookings ({ROOM_NAME})
              </h2>
              <span className="text-xs text-slate-500">Read-only ({bookings.length} items)</span>
            </div>

            <ul className="divide-y divide-slate-100 text-sm">
              {bookings.map((b) => (
                <li key={b.id} className="flex items-center justify-between py-2.5">
                  <span className="font-medium text-slate-800">
                    {b.id} — {b.title}
                  </span>
                  <span className="font-mono text-slate-600">
                    {b.start}–{b.end}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;