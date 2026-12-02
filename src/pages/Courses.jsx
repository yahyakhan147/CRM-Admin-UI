import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const STATUS = {
  active:    { label: "ACTIVE",    bar: "bg-[#22c55e]", edge: "border-l-[#22c55e]", pill: "bg-[#dcfce7] text-[#16a34a] dark:bg-green-500/15 dark:text-green-300", dot: "bg-[#22c55e]" },
  planned:   { label: "PLANNED",   bar: "bg-[#3b82f6]", edge: "border-l-[#3b82f6]", pill: "bg-[#dbeafe] text-[#2563eb] dark:bg-blue-500/15 dark:text-blue-300", dot: "bg-[#3b82f6]" },
  completed: { label: "COMPLETED", bar: "bg-[#22c55e]", edge: "border-l-[#22c55e]", pill: "bg-[#e5e7eb] text-[#4b5563] dark:bg-slate-700 dark:text-slate-300", dot: "bg-[#6b7280]" },
  cancelled: { label: "CANCELLED", bar: "bg-[#ef4444]", edge: "border-l-[#ef4444]", pill: "bg-[#fee2e2] text-[#dc2626] dark:bg-red-500/15 dark:text-red-300", dot: "bg-[#ef4444]" },
};

const COURSES = [
  {
    id: 1, code: "SACHKUNDE_34A", title: "Sachkundeprüfung §34a GewO (IHK-Vorbereitung)", status: "active",
    dates: "12.10.2026 – 4.12.2026", place: "Raum A1", progress: 47, progressLabel: "Day 25 of 53 · 47%",
    students: "12", sessions: "24", attendance: "94%", reports: "11/24",
  },
  {
    id: 2, code: "UNTERRICHTUNG_34A", title: "Online Sachkunde §34a GewO", status: "planned",
    dates: "18.01.2027 – 18.07.2027", place: "Remote", progress: 0, progressLabel: "Starts in 59 days",
    students: "40", sessions: "50", attendance: null, reports: null,
  },
  {
    id: 3, code: "SACHKUNDE_34A", title: "Sachkundeprüfung §34a GewO (IHK-Vorbereitung)", status: "completed",
    dates: "3.8.2026 – 25.9.2026", place: "Raum A1", progress: 100, progressLabel: "Finished · 100%",
    students: "2", sessions: "10", attendance: "100%", reports: "10/10",
  },
  {
    id: 4, code: "FIRST_AID", title: "Erste Hilfe Grundkurs", status: "cancelled",
    dates: "02.11.2026", place: "Raum C3", progress: 0, progressLabel: "Cancelled",
    students: "8", sessions: "01", attendance: null, reports: null,
  },
];

const CalendarIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="4.5" width="14" height="12" rx="2" /><path d="M3 8.5h14M7 3v3M13 3v3" />
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M10 17s5-4.5 5-8.5a5 5 0 10-10 0C5 12.5 10 17 10 17z" /><circle cx="10" cy="8.5" r="1.8" />
  </svg>
);
const UsersIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="7.5" cy="7" r="2.7" /><path d="M2.5 16c0-3 2.3-4.8 5-4.8s5 1.8 5 4.8" />
    <circle cx="14" cy="7.8" r="2.1" /><path d="M14.5 11.5c2 .3 3.2 1.8 3.2 4" />
  </svg>
);
const ClipboardIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
    <path d="M7 2.5h6v2H7z" /><path fillRule="evenodd" d="M5 4h1.5v1.5h7V4H15a1 1 0 011 1v11a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zm2 5v1.2h6V9zm0 3v1.2h6V12z" clipRule="evenodd" />
  </svg>
);

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-[#f3f4f8] px-4 py-3.5 dark:bg-slate-800">
      <p className="text-[10px] text-neutral-500 dark:text-slate-400">{label}</p>
      <p className={`mt-1.5 text-[26px] font-semibold leading-none ${value ? "text-neutral-900 dark:text-slate-100" : "text-neutral-300 dark:text-slate-600"}`}>
        {value ?? "—"}
      </p>
    </div>
  );
}

function CourseCard({ c, onStudents, onResults }) {
  const s = STATUS[c.status];
  return (
    <article className={`overflow-hidden rounded-2xl border-l-[5px] bg-white p-4 shadow-[0_2px_10px_rgba(15,37,87,0.10)] dark:bg-slate-900 dark:shadow-none ${s.edge}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-slate-400">{c.code}</p>
          <h2 className="mt-1 text-[19px] font-semibold leading-snug text-neutral-950 dark:text-slate-100">{c.title}</h2>
        </div>
        <span className={`mt-0.5 flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-bold ${s.pill}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      </div>

      <p className="mt-2 flex items-center gap-1.5 text-[10px] text-neutral-600 dark:text-slate-300">
        <CalendarIcon /> {c.dates} <span className="text-neutral-400 dark:text-slate-500">·</span> <PinIcon /> {c.place}
      </p>

      <div className="mt-3 flex items-center gap-3">
        <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-neutral-200 dark:bg-slate-700" role="progressbar" aria-valuenow={c.progress} aria-valuemin={0} aria-valuemax={100}>
          <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${c.progress}%` }} />
        </div>
        <span className="whitespace-nowrap text-[9px] text-neutral-500 dark:text-slate-400">{c.progressLabel}</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <Stat label="Students" value={c.students} />
        <Stat label="Sessions" value={c.sessions} />
        <Stat label="Attendance" value={c.attendance} />
        <Stat label="Reports filed" value={c.reports} />
      </div>

      <div className="mt-3.5 flex flex-wrap gap-2.5">
        <Link to="/class"
          onClick={() => onStudents(c)}
          className="flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-3.5 py-2 text-[10px] font-semibold text-neutral-900 hover:bg-neutral-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <UsersIcon /> View Students
        </Link>
        <button
          onClick={() => onResults(c)}
          className="flex items-center gap-1.5 rounded-md bg-[#0f2557] px-3.5 py-2 text-[10px] font-semibold text-[#e8b324] hover:opacity-90 dark:bg-blue-500 dark:text-slate-950"
        >
          <ClipboardIcon /> Practical Results / Grades
        </button>
      </div>
    </article>
  );
}

export default function Courses({ onMenuClick, onViewStudents = () => {}, onViewResults = () => {} }) {
  const [filter, setFilter] = useState(null);
  const counts = Object.keys(STATUS).reduce(
    (acc, k) => ({ ...acc, [k]: COURSES.filter((c) => c.status === k).length }),
    {}
  );
  const list = filter ? COURSES.filter((c) => c.status === filter) : COURSES;

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
      />

      <main className="min-h-screen bg-[#f1f4fb] px-0 py-0 font-sans dark:bg-slate-950">
        <div className="mx-auto">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[26px] font-bold tracking-tight text-neutral-950 dark:text-white">Courses</h1>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(STATUS).map(([k, s]) => (
              <button
                key={k}
                onClick={() => setFilter(filter === k ? null : k)}
                aria-pressed={filter === k}
                className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[8px] font-bold ring-1 ring-inset ${s.pill} ${
                  filter === k ? "ring-current" : "ring-transparent"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                {s.label} · {counts[k]}
              </button>
            ))}
          </div>
        </header>

        <div className="space-y-3">
          {list.map((c) => (
            <CourseCard key={c.id} c={c} onStudents={onViewStudents} onResults={onViewResults} />
          ))}
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
