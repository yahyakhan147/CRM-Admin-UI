import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Download, Pencil } from "lucide-react";
import { useState } from "react";

/* ---------- Data ---------- */

const TYPES = {
  presenz: { label: "Präsenz", dot: "bg-blue-800", card: "bg-blue-800 text-white" },
  online: { label: "Online", dot: "bg-orange-500", card: "bg-orange-500 text-white" },
  firstaid: { label: "First Aid", dot: "bg-green-500", card: "bg-green-500 text-white" },
  weapons: { label: "Weapons Training", dot: "bg-cyan-500", card: "bg-cyan-500 text-white" },
  fire: { label: "Fire Safety", dot: "bg-red-500", card: "bg-red-500 text-white" },
  public: { label: "Public", dot: "bg-yellow-600", card: "bg-yellow-600 text-white" },
  admin: { label: "Admin", dot: "bg-slate-500", card: "bg-black text-white" },
};

const T = "09:00–17:00";
const ev = (type, title, time = T) => ({ type, title, time });

const EVENTS = {
  "2026-11-02": [ev("presenz", "A1 · 2. Gewerberecht"), ev("admin", "Meeting with Admin", "13:00–13:30")],
  "2026-11-03": [ev("presenz", "A1 · 2. Gewerberecht")],
  "2026-11-04": [ev("presenz", "A1 · 2. Gewerberecht")],
  "2026-11-05": [ev("online", "B2 · 3. Datenschutz"), ev("fire", "Fire safety drill", "14:00–15:30")],
  "2026-11-06": [ev("online", "B2 · 3. Datenschutz"), ev("firstaid", "B2 · First aid course", "09:30–17:00")],
  "2026-11-09": [ev("presenz", "B2 · 3. Datenschutz")],
  "2026-11-10": [ev("presenz", "B2 · 3. Datenschutz")],
  "2026-11-11": [ev("presenz", "B2 · 3. Datenschutz")],
  "2026-11-12": [ev("weapons", "C3 · Weapons training", "08:30–16:00")],
  "2026-11-13": [ev("presenz", "B2 · 3. Datenschutz")],
  "2026-11-16": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-17": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-18": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-19": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-20": [ev("fire", "C3 · Fire safety course")],
  "2026-11-23": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-24": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-25": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-26": [ev("presenz", "D4 · Bürgerliches Recht")],
  "2026-11-27": [ev("firstaid", "B2 · First aid course")],
  "2026-12-01": [ev("presenz", "A1 · Straf und Strafverfahrensrecht")],
  "2026-12-02": [ev("presenz", "A1 · Straf und Strafverfahrensrecht")],
  "2026-12-03": [ev("presenz", "A1 · Straf und Strafverfahrensrecht")],
  "2026-12-04": [ev("presenz", "A1 · Straf und Strafverfahrensrecht")],
};

const HOLIDAYS = { "2026-11-30": "Holiday" };

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ---------- Helpers ---------- */

const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function buildMonthGrid(year, month) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // Monday first
  const start = new Date(year, month, 1 - offset);
  const weeks = Math.ceil((offset + new Date(year, month + 1, 0).getDate()) / 7);
  return Array.from({ length: weeks * 7 }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    return { date, key: toKey(date), inMonth: date.getMonth() === month };
  });
}

/* ---------- Components ---------- */

function EventCard({ event, compact = false }) {
  return (
    <div className={`rounded-md px-2 py-1.5 ${TYPES[event.type].card}`}>
      <p className="text-[10px] leading-tight opacity-90">{event.time}</p>
      <p className={`font-medium leading-tight ${compact ? "text-xs" : "text-sm"}`}>
        {event.title}
      </p>
    </div>
  );
}

export default function DutyRoster({
  onMenuClick,
  onEdit = () => {},
  onDownload = () => window.print(),
  initialDate = new Date(2026, 10, 1),
}) {
  const [cursor, setCursor] = useState({
    year: initialDate.getFullYear(),
    month: initialDate.getMonth(),
  });

  const todayKey = toKey(new Date());
  const days = buildMonthGrid(cursor.year, cursor.month);
  const monthLabel = new Date(cursor.year, cursor.month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const shiftMonth = (delta) => {
    const d = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: d.getFullYear(), month: d.getMonth() });
  };

  const monthDays = days.filter((d) => d.inMonth);
  const agendaDays = monthDays.filter((d) => EVENTS[d.key] || HOLIDAYS[d.key]);

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Student! You’re doing great."
        onMenuClick={onMenuClick}
      />
      <div className="min-h-screen bg-slate-100 px-3 py-4 text-slate-900 lg:px-0 sm:px-6 sm:py-6">
        <div className="mx-auto">
          <div className="rounded-3xl bg-white p-4 shadow-lg ring-1 ring-slate-200 sm:p-6">
            {/* Header */}
            <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">My Duty Roster</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Your working days, times, classes and rooms at a glance
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onEdit}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-slate-800 ring-1 ring-slate-200 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f2a5e] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#16377a] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download roster
                </button>
              </div>
            </header>

            {/* Month switcher */}
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="rounded-lg bg-indigo-50 p-2 text-slate-700 hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <h2 className="min-w-[9rem] text-center text-sm font-semibold text-slate-900">
                {monthLabel}
              </h2>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="rounded-lg bg-indigo-50 p-2 text-slate-700 hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Desktop / tablet: month grid */}
            <div className="mt-5 hidden overflow-x-auto md:block">
              <div className="min-w-[44rem] overflow-hidden rounded-lg border border-slate-200">
                <div className="grid grid-cols-7 bg-slate-50">
                  {WEEKDAYS.map((d) => (
                    <div
                      key={d}
                      className="border-l border-slate-200 px-3 py-2.5 text-xs font-medium text-slate-500 first:border-l-0"
                    >
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7">
                  {days.map(({ date, key, inMonth }) => {
                    const events = EVENTS[key] || [];
                    const holiday = HOLIDAYS[key];
                    const isToday = key === todayKey;
                    return (
                      <div
                        key={key}
                        className={`min-h-[7.5rem] border-l border-t border-slate-200 p-2 [&:nth-child(7n+1)]:border-l-0 ${
                          holiday
                            ? "bg-yellow-600"
                            : isToday
                            ? "bg-indigo-50 ring-2 ring-inset ring-indigo-500"
                            : ""
                        }`}
                      >
                        <p
                          className={`text-base font-bold ${
                            holiday
                              ? "text-white"
                              : inMonth
                              ? "text-slate-900"
                              : "text-slate-400"
                          }`}
                        >
                          {date.getDate()}
                        </p>
                        {holiday && (
                          <p className="mt-1 text-xs font-medium text-white">{holiday}</p>
                        )}
                        <div className="mt-1.5 space-y-1.5">
                          {events.map((e, i) => (
                            <EventCard key={i} event={e} compact />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile: agenda list */}
            <ol className="mt-5 space-y-3 md:hidden">
              {agendaDays.length === 0 && (
                <li className="rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                  No duties scheduled this month.
                </li>
              )}
              {agendaDays.map(({ date, key }) => {
                const events = EVENTS[key] || [];
                const holiday = HOLIDAYS[key];
                const isToday = key === todayKey;
                return (
                  <li
                    key={key}
                    className={`flex gap-3 rounded-xl p-3 ${
                      holiday
                        ? "bg-yellow-600 text-white"
                        : isToday
                        ? "bg-indigo-50 ring-2 ring-indigo-500"
                        : "bg-slate-50 ring-1 ring-slate-200"
                    }`}
                  >
                    <div className="w-12 shrink-0 text-center">
                      <p className={`text-xs ${holiday ? "text-white/90" : "text-slate-500"}`}>
                        {WEEKDAYS[(date.getDay() + 6) % 7]}
                      </p>
                      <p className="text-xl font-bold">{date.getDate()}</p>
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      {holiday && <p className="py-2 text-sm font-medium">{holiday}</p>}
                      {events.map((e, i) => (
                        <EventCard key={i} event={e} />
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Legend */}
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 px-2 text-xs text-slate-500">
            {Object.entries(TYPES)
              .filter(([k]) => k !== "admin")
              .map(([key, t]) => (
                <li key={key} className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${t.dot}`} aria-hidden="true" />
                  {t.label}
                </li>
              ))}
          </ul>
        </div>
      </div>

      <section className="mt-8">
        <Footer />
      </section>
    </>
  );
}
