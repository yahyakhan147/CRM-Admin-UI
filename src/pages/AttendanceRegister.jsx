import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

const DATES = ["15 Nov 2026", "14 Nov 2026", "13 Nov 2026", "12 Nov 2026"];

const COURSE = { title: "Sachkundeprüfung §34a GewO (IHK-Vorbereitung)", time: "08:00–16:00", room: "Raum A1" };

const STUDENTS = [
  { id: 1, name: "Lena Fischer", rate: 95, status: "Completed" },
  { id: 2, name: "Murat Yilmaz", rate: 85, status: "Completed" },
  { id: 3, name: "Sofia Rossi", rate: 55, status: "Pending" },
  { id: 4, name: "Jonas Weber", rate: 90, status: "Pending" },
  { id: 5, name: "Amina Hassan", rate: 65, status: "Pending" },
].map((s) => ({ ...s, period: "1 Nov 2026 to 30 Jan 2027" }));

const STATUS_STYLE = {
  Completed: "bg-[#16a34a]",
  Pending: "bg-[#d97706]",
};

const initials = (name) =>
  name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

const BooksIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
    <rect x="4" y="4" width="4" height="16" rx="1" />
    <rect x="9.5" y="4" width="4" height="16" rx="1" />
    <path d="M15.5 6.5l3.6-1 3 13-3.6 1z" />
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="10" cy="10" r="7" /><path d="M10 6v4.2l2.6 1.6" />
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M10 17s5-4.5 5-8.5a5 5 0 10-10 0C5 12.5 10 17 10 17z" /><circle cx="10" cy="8.5" r="1.8" />
  </svg>
);
const Chevron = () => (
  <svg viewBox="0 0 20 20" className="h-4 w-4 text-neutral-500 dark:text-slate-400" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 8l5 5 5-5" />
  </svg>
);

const Pill = ({ icon, children }) => (
  <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-neutral-600 shadow-[0_0_0_1px_rgba(0,0,0,0.04)] dark:bg-slate-800 dark:text-slate-300 dark:shadow-none">
    {icon}
    {children}
  </span>
);

function RateBar({ rate }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-7 text-right text-[16px] font-bold text-neutral-900 dark:text-slate-100">{rate}</span>
      <div
        className="h-[9px] w-[120px] overflow-hidden rounded-full bg-[#eef1f6] dark:bg-slate-700"
        role="progressbar"
        aria-valuenow={rate}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full rounded-full bg-[#16a34a]" style={{ width: `${rate}%` }} />
      </div>
    </div>
  );
}

function StatusButton({ status, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label={`Status ${status}. Click to change`}
      className="flex h-9 w-full max-w-[180px] items-center gap-2.5 rounded-lg border border-neutral-300 bg-white px-3.5 text-[12px] font-semibold text-neutral-900 shadow-sm hover:bg-neutral-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:shadow-none dark:hover:bg-slate-700"
    >
      <span className={`h-2 w-2 rounded-full ${STATUS_STYLE[status]}`} />
      {status}
    </button>
  );
}

export default function AttendanceRegister({ onMenuClick }) {
  const [date, setDate] = useState(DATES[0]);
  const [rows, setRows] = useState(STUDENTS);

  const toggle = (id) =>
    setRows((rs) =>
      rs.map((r) => (r.id === id ? { ...r, status: r.status === "Completed" ? "Pending" : "Completed" } : r))
    );

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
      />
    <div className="min-h-screen bg-[#f3f6fd] px-3 py-3 font-sans text-neutral-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        <h1 className="mb-3 text-[28px] font-bold tracking-tight text-[#0b1633] dark:text-white">Attendance Register</h1>

        {/* Course banner */}
        <section className="flex items-center gap-4 rounded-2xl border border-[#86efac] bg-[#edfcf2] px-5 py-4 dark:border-emerald-900 dark:bg-emerald-950/40">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-[#16a34a] shadow-sm dark:bg-slate-800 dark:text-emerald-400 dark:shadow-none">
            <BooksIcon />
          </div>
          <div className="min-w-0">
            <h2 className="text-[17px] font-bold leading-tight text-[#0b1633] dark:text-slate-100">{COURSE.title}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              <Pill icon={<ClockIcon />}>{COURSE.time}</Pill>
              <Pill icon={<PinIcon />}>{COURSE.room}</Pill>
            </div>
          </div>
        </section>

        {/* Date picker */}
        <div className="mt-3.5 flex justify-end">
          <label className="relative block w-full sm:w-[557px]">
            <select
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-neutral-300 bg-white px-4 text-[13px] text-neutral-800 outline-none focus:border-[#0f2557] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400"
            >
              {DATES.map((d) => <option key={d}>{d}</option>)}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"><Chevron /></span>
          </label>
        </div>

        {/* Table */}
        <section className="mt-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white pb-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-none">
          <div className="overflow-x-auto">
            <div className="min-w-[720px]">
              <div className="grid grid-cols-[1.4fr_1.2fr_1fr] items-center border-b border-neutral-200 bg-[#f8f9fc] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-neutral-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                <span>Student</span>
                <span>Attendance Rate</span>
                <span className="text-center">Status</span>
              </div>

              <ul>
                {rows.map((s) => (
                  <li
                    key={s.id}
                    className="grid grid-cols-[1.4fr_1.2fr_1fr] items-center border-b border-neutral-200 px-6 py-3 last:border-b-0 dark:border-slate-700"
                  >
                    <Link
                      to="/attendance-history"
                      className="col-span-2 grid grid-cols-[1.4fr_1.2fr] items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0f2557] dark:focus-visible:ring-sky-400"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e6ecf8] text-[11px] font-bold text-[#1e3a6e] dark:bg-slate-700 dark:text-slate-200">
                          {initials(s.name)}
                        </span>
                        <div>
                          <p className="text-[14px] font-semibold leading-tight text-neutral-900 dark:text-slate-100">{s.name}</p>
                          <p className="mt-0.5 text-[10.5px] text-neutral-500 dark:text-slate-400">{s.period}</p>
                        </div>
                      </div>
                      <RateBar rate={s.rate} />
                    </Link>
                    <div className="flex justify-end pr-0 sm:justify-center">
                      <StatusButton status={s.status} onToggle={() => toggle(s.id)} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
}
