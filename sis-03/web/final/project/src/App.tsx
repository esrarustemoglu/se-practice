import { useMemo, useState } from 'react';
import {
  Building2,
  CalendarCheck,
  CalendarDays,
  CalendarX2,
  CheckCircle2,
  Clock,
  FlaskConical,
  ShieldAlert,
  Users,
  XCircle,
} from 'lucide-react';
import {
  checkAvailability,
  labelToMinutes,
  MAX_DURATION,
  minutesToLabel,
  type Booking,
  type CheckOutcome,
  type Room,
} from './availability';

type PresetKey = 'default' | 'two';

const PRESETS: Record<PresetKey, { label: string; bookings: Booking[] }> = {
  default: {
    label: 'Default (10:00–11:00)',
    bookings: [
      { id: 'p1', title: 'Linear Algebra tutorial', organizer: 'Dr. Iyer', start: 600, end: 660 },
    ],
  },
  two: {
    label: 'Two slots (10:00–11:00, 11:40–12:40)',
    bookings: [
      { id: 'p1', title: 'Linear Algebra tutorial', organizer: 'Dr. Iyer', start: 600, end: 660 },
      { id: 'p2', title: 'Study group', organizer: 'Priya & team', start: 700, end: 760 },
    ],
  },
};

function nowMinutesNow(): number {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

const VALIDATION_COPY = `Times use minutes after midnight (0–1440), start must be before end, sessions may last at most ${MAX_DURATION} minutes, and the start must be in the future.`;

function ResultBanner({ outcome }: { outcome: CheckOutcome }) {
  const map = {
    available: {
      cls: 'bg-emerald-50 border-emerald-300 text-emerald-900',
      icon: <CheckCircle2 className="h-6 w-6 text-emerald-600" />,
      badge: 'Available',
      badgeCls: 'bg-emerald-600 text-white',
    },
    unavailable: {
      cls: 'bg-rose-50 border-rose-300 text-rose-900',
      icon: <XCircle className="h-6 w-6 text-rose-600" />,
      badge: 'Unavailable',
      badgeCls: 'bg-rose-600 text-white',
    },
    blocked: {
      cls: 'bg-rose-50 border-rose-300 text-rose-900',
      icon: <ShieldAlert className="h-6 w-6 text-rose-600" />,
      badge: 'Unavailable',
      badgeCls: 'bg-rose-600 text-white',
    },
    invalid: {
      cls: 'bg-amber-50 border-amber-300 text-amber-900',
      icon: <CalendarX2 className="h-6 w-6 text-amber-600" />,
      badge: 'Invalid input',
      badgeCls: 'bg-amber-500 text-white',
    },
  } as const;

  const v = map[outcome.status];
  return (
    <div
      data-testid="result-banner"
      role="status"
      aria-live="polite"
      className={`flex items-start gap-3 rounded-2xl border-2 p-4 sm:p-5 ${v.cls} transition-colors`}
    >
      <span className="mt-0.5 shrink-0">{v.icon}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span
            data-testid="result-status"
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${v.badgeCls}`}
          >
            {v.badge}
          </span>
          <span className="text-sm font-semibold">{outcome.message}</span>
        </div>
        {outcome.conflicts.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm text-rose-800">
            {outcome.conflicts.map((b) => (
              <li key={b.id}>
                {b.title} — {minutesToLabel(b.start)} to {minutesToLabel(b.end)} ({b.organizer})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
      <XCircle className="h-3.5 w-3.5 shrink-0" /> {message}
    </p>
  );
}

export default function App() {
  const [nowInput, setNowInput] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [presetKey, setPresetKey] = useState<PresetKey>('default');
  const [startInput, setStartInput] = useState('');
  const [endInput, setEndInput] = useState('');
  const [outcome, setOutcome] = useState<CheckOutcome | null>(null);

  const nowMinutes = labelToMinutes(nowInput) ?? nowMinutesNow();
  const nowInvalid = !labelToMinutes(nowInput);

  const room: Room = useMemo(
    () => ({
      id: 'lib-204',
      name: 'Room 204 — Cedar Hall',
      building: 'Library, Level 2',
      capacity: 8,
      features: ['Whiteboard', 'Display screen', 'Wi-Fi'],
      blocked,
      blockReason: blocked ? 'scheduled maintenance' : undefined,
      // Presets are copied so a check can never mutate them (AC5).
      bookings: PRESETS[presetKey].bookings.map((b) => ({ ...b })),
    }),
    [blocked, presetKey],
  );

  const startValue = labelToMinutes(startInput);
  const endValue = labelToMinutes(endInput);

  const startError = startInput.trim() && startValue === null ? 'Use HH:MM, e.g. 14:30.' : undefined;
  const endError = endInput.trim() && endValue === null ? 'Use HH:MM, e.g. 15:30.' : undefined;

  const duration =
    startValue !== null && endValue !== null && startValue < endValue ? endValue - startValue : null;
  const tooLong = duration !== null && duration > MAX_DURATION;

  function handleCheck() {
    if (startValue === null || endValue === null) {
      setOutcome(null);
      return;
    }
    setOutcome(checkAvailability(room, startValue, endValue, nowMinutes));
  }

  function applyQuick(slot: { start: number; end: number }) {
    setStartInput(minutesToLabel(slot.start));
    setEndInput(minutesToLabel(slot.end));
    setOutcome(checkAvailability(room, slot.start, slot.end, nowMinutes));
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 font-sans text-slate-800 sm:px-6">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
            <CalendarDays className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Smart Campus Room Availability
            </h1>
            <p className="text-sm text-slate-500">Check a slot before you book — results are advisory.</p>
          </div>
        </header>

        <section
          aria-label="Test scenario controls"
          className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-4 sm:p-5"
        >
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
            <FlaskConical className="h-4 w-4" /> Test scenario controls
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="now" className="text-sm font-medium text-slate-700">
                Simulated "now"
              </label>
              <input
                id="now"
                type="time"
                inputMode="numeric"
                value={nowInput}
                onChange={(e) => {
                  setNowInput(e.target.value);
                  setOutcome(null);
                }}
                className={`mt-1 w-full rounded-xl border px-3.5 py-2.5 text-sm shadow-sm outline-none transition-colors focus:ring-2 ${
                  nowInvalid
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:border-slate-800 focus:ring-slate-200'
                }`}
              />
              <p className="mt-1 text-xs text-slate-500">
                {nowInvalid
                  ? 'Use HH:MM — falls back to your real clock time until valid.'
                  : `Currently ${nowMinutes} minutes after midnight.`}
              </p>
            </div>
            <div>
              <span className="text-sm font-medium text-slate-700">Room state</span>
              <button
                type="button"
                role="switch"
                aria-checked={blocked}
                onClick={() => {
                  setBlocked((b) => !b);
                  setOutcome(null);
                }}
                className={`mt-1 flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm shadow-sm transition-colors ${
                  blocked
                    ? 'border-rose-300 bg-rose-50 text-rose-800'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                Room blocked
                <span
                  className={`relative h-5 w-9 rounded-full transition-colors ${
                    blocked ? 'bg-rose-500' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                      blocked ? 'left-[18px]' : 'left-0.5'
                    }`}
                  />
                </span>
              </button>
              <p className="mt-1 text-xs text-slate-500">
                {blocked ? 'Every request will be rejected (AC3).' : 'Room is open for checks.'}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <span className="text-sm font-medium text-slate-700">Booking data preset</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setPresetKey(key);
                    setOutcome(null);
                  }}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    presetKey === key
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 text-slate-600 hover:border-slate-800'
                  }`}
                >
                  {PRESETS[key].label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">{room.name}</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
                <Building2 className="h-4 w-4" /> {room.building}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                <Users className="h-3.5 w-3.5" /> {room.capacity} seats
              </span>
              {room.features.map((f) => (
                <span
                  key={f}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <Clock className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              Current time on campus: <strong className="text-slate-800">{minutesToLabel(nowMinutes)}</strong>{' '}
              — starts must be strictly after this.
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="start" className="text-sm font-medium text-slate-700">
                Start time
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  id="start"
                  type="time"
                  inputMode="numeric"
                  value={startInput}
                  onChange={(e) => {
                    setStartInput(e.target.value);
                    setOutcome(null);
                  }}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm shadow-sm outline-none transition-colors focus:ring-2 ${
                    startError
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-slate-800 focus:ring-slate-200'
                  }`}
                />
                {startValue !== null && (
                  <span className="whitespace-nowrap text-xs text-slate-500">= {startValue} min</span>
                )}
              </div>
              <FieldError message={startError} />
            </div>
            <div>
              <label htmlFor="end" className="text-sm font-medium text-slate-700">
                End time
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  id="end"
                  type="time"
                  inputMode="numeric"
                  value={endInput}
                  onChange={(e) => {
                    setEndInput(e.target.value);
                    setOutcome(null);
                  }}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm shadow-sm outline-none transition-colors focus:ring-2 ${
                    endError || tooLong
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-slate-800 focus:ring-slate-200'
                  }`}
                />
                {duration !== null && (
                  <span
                    className={`whitespace-nowrap text-xs ${tooLong ? 'font-medium text-rose-600' : 'text-slate-500'}`}
                  >
                    {duration} min{tooLong ? ` (max ${MAX_DURATION})` : ''}
                  </span>
                )}
              </div>
              <FieldError
                message={endError ?? (tooLong ? `Bookings can be at most ${MAX_DURATION} minutes.` : undefined)}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: '10:00–12:00', start: 600, end: 720 },
              { label: '11:00–11:40', start: 660, end: 700 },
              { label: '11:40–12:40', start: 700, end: 760 },
            ].map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => applyQuick(s)}
                className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-800 hover:bg-slate-900 hover:text-white"
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCheck}
            disabled={startValue === null || endValue === null}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto sm:px-8"
          >
            <CalendarCheck className="h-4 w-4" /> Check availability
          </button>

          {outcome && (
            <div className="mt-5">
              <ResultBanner outcome={outcome} />
            </div>
          )}
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
          <h2 className="text-lg font-semibold">Today's schedule</h2>
          {room.bookings.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No bookings for this preset.</p>
          ) : (
            <div className="mt-3 space-y-2">
              {room.bookings.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-800">{b.title}</p>
                    <p className="text-xs text-slate-500">{b.organizer}</p>
                  </div>
                  <span className="shrink-0 tabular-nums text-slate-600">
                    {minutesToLabel(b.start)}–{minutesToLabel(b.end)}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-3 text-xs text-slate-500">{VALIDATION_COPY}</p>
        </section>

        <footer className="pb-4 text-center text-xs text-slate-400">
          Fictional demo data — nothing is saved and no bookings are created.
        </footer>
      </div>
    </div>
  );
}
