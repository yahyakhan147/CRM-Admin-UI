import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

/*
  Dark mode uses Tailwind's `dark:` variant.
  - Tailwind v3: set  darkMode: "class"  in tailwind.config.js
  - Tailwind v4: add  @custom-variant dark (&:where(.dark, .dark *));  to your CSS
  Add/remove the `dark` class on <html> (or any parent) from your own theme switch.
*/

const CHAPTERS = [
  "Recht der öffentlichen Sicherheit und Ordnung",
  "Gewerberecht",
  "Straf und Strafverfahrensrecht",
  "Umgang mit Menschen",
];
const QUESTION_COUNTS = ["5", "10", "15", "20"];
const TYPES = ["Multiple Choice / Single Choice", "Multiple Choice", "Single Choice"];
const STUDENTS = ["Rizwan Sheikh", "Yahya Khan", "Mustansar", "Onur Kabaca", "Fatima Al-Hassan", "Mehmet Yilmaz"];
const COURSE = "Sachkundeprüfung §34a GewO (IHK-Vorbereitung)";
const DEFAULT_DATE = "15 Nov 2026";

const SEED = [
  { id: 1, student: "Rizwan Sheikh", title: COURSE, due: "10/3/2026", status: "Submitted", submissions: 1, date: DEFAULT_DATE },
  { id: 2, student: "Yahya Khan", title: COURSE, due: "9/25/2026", status: "Overdue", submissions: 1, date: DEFAULT_DATE },
  { id: 3, student: "Mustansar", title: COURSE, due: "8/28/2026", status: "Overdue", submissions: 0, date: DEFAULT_DATE },
  { id: 4, student: "Onur Kabaca", title: COURSE, due: "8/30/2026", status: "Overdue", submissions: 1, date: DEFAULT_DATE },
];

const TILE = [
  "bg-indigo-200 dark:bg-indigo-400/25",
  "bg-pink-200 dark:bg-pink-400/25",
  "bg-yellow-200 dark:bg-yellow-400/25",
  "bg-teal-200 dark:bg-teal-400/25",
];
const STATUS = {
  Submitted: "bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300",
  Overdue: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
  Pending: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
};

const toUS = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${+m}/${+d}/${y}`;
};

const Svg = ({ children, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const fieldCls =
  "h-[52px] w-full rounded-2xl border-2 border-[#dfe2fa] bg-[#f7f8fe] px-4 text-[15px] font-medium text-slate-700 outline-none transition " +
  "placeholder:text-slate-400 focus:border-indigo-400 " +
  "dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:[color-scheme:dark]";

const Chevron = () => (
  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400">
    <Svg className="h-5 w-5"><path d="M6 9l6 6 6-6" /></Svg>
  </span>
);

function Field({ label, required, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[14px] font-semibold text-slate-900 dark:text-slate-100">
        {label}{required && " *"}
      </span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-red-500">{error}</span>}
    </label>
  );
}

function Select({ value, onChange, options, placeholder, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${fieldCls} appearance-none pr-12`}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <Chevron />
    </div>
  );
}

/* Multi-select with checkboxes: "All" + individual students */
function StudentPicker({ value, onChange, error }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const all = value.length === STUDENTS.length;
  const toggleAll = () => onChange(all ? [] : [...STUDENTS]);
  const toggleOne = (s) => onChange(value.includes(s) ? value.filter((x) => x !== s) : [...value, s]);
  const label = all ? "All students" : value.length ? value.join(", ") : "All / Students with name";

  const box = "h-[18px] w-[18px] rounded accent-indigo-600";
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`${fieldCls} flex items-center gap-4 text-left ${error ? "!border-red-400" : ""}`}
      >
        <span className={`h-[22px] w-[22px] shrink-0 rounded-md ${value.length ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-600"}`} />
        <span className="flex-1 truncate">{label}</span>
        <span className={`text-slate-600 transition-transform dark:text-slate-400 ${open ? "rotate-180" : ""}`}>
          <Svg><path d="M6 9l6 6 6-6" /></Svg>
        </span>
      </button>

      {open && (
        <ul className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-2xl border-2 border-[#dfe2fa] bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <li>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-semibold text-slate-800 hover:bg-indigo-50 dark:text-slate-100 dark:hover:bg-slate-700">
              <input type="checkbox" checked={all} onChange={toggleAll} className={box} /> All students
            </label>
          </li>
          {STUDENTS.map((s) => (
            <li key={s}>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-[14px] text-slate-700 hover:bg-indigo-50 dark:text-slate-200 dark:hover:bg-slate-700">
                <input type="checkbox" checked={value.includes(s)} onChange={() => toggleOne(s)} className={box} /> {s}
              </label>
            </li>
          ))}
        </ul>
      )}
      {error && <span className="mt-1 block text-[12px] text-red-500">{error}</span>}
    </div>
  );
}

const EMPTY = { chapter: "", due: "", questions: "", type: TYPES[0], instructions: "", students: [] };

export default function Homework({ onView, onFeedback = () => {}, onMenuClick }) {
  const [items, setItems] = useState(SEED);
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [date, setDate] = useState(DEFAULT_DATE);
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));

  const dates = [...new Set([DEFAULT_DATE, ...items.map((i) => i.date)])];
  const visible = items.filter((i) => i.date === date);
  const submissionTotal = items.reduce((n, i) => n + i.submissions, 0);

  const create = () => {
    const err = {};
    if (!f.due) err.due = "Pick a due date.";
    if (!f.questions) err.questions = "Select how many questions.";
    if (!f.instructions.trim()) err.instructions = "Add instructions.";
    if (!f.students.length) err.students = "Select at least one student.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const now = Date.now();
    setItems((list) => [
      ...f.students.map((student, i) => ({
        id: now + i, student, title: f.chapter || "General homework", due: toUS(f.due),
        status: "Pending", submissions: 0, date,
      })),
      ...list,
    ]);
    setF(EMPTY);
  };

  return (
    <>
    <Topbar
              title="Welcome, Fatima"
              subtitle="Teacher! You’re doing great."
              onMenuClick={onMenuClick}
            />
    <div className="min-h-screen bg-[#f3f6fd] px-3 py-3 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-[1340px]">
        {/* Hero */}
        <header className="flex flex-wrap items-center justify-between gap-5 rounded-[32px] bg-gradient-to-r from-indigo-600 via-violet-500 to-pink-500 px-10 py-8 text-white shadow-lg dark:from-indigo-800 dark:via-violet-700 dark:to-pink-700">
          <div>
            <h1 className="text-[40px] font-bold leading-none tracking-tight">Homework</h1>
            <p className="mt-3 text-[16px] text-white/90">Assign and manage homework for your students.</p>
          </div>
          <div className="flex gap-4">
            {[[items.length, "Assignments"], [submissionTotal, "Submissions"]].map(([n, l]) => (
              <div key={l} className="min-w-[156px] rounded-2xl bg-white/20 px-6 py-4 backdrop-blur-sm">
                <p className="text-[26px] font-bold leading-none">{n}</p>
                <p className="mt-2 text-[14px] text-white/85">{l}</p>
              </div>
            ))}
          </div>
        </header>

        {/* New assignment */}
        <section className="mt-6 rounded-[36px] bg-white px-9 py-9 shadow-[0_2px_14px_rgba(15,37,87,0.06)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
          <h2 className="mb-6 text-[22px] font-bold text-[#0b1633] dark:text-white">New Assignment</h2>

          <div className="grid gap-x-5 gap-y-5 md:grid-cols-2">
            <Field label="Chapter">
              <Select value={f.chapter} onChange={set("chapter")} options={CHAPTERS} placeholder="Select Chapter…" />
            </Field>
            <Field label="Due Date" required error={errors.due}>
              <input type="date" value={f.due} onChange={(e) => set("due")(e.target.value)} className={fieldCls} />
            </Field>
            <Field label="Questions" required error={errors.questions}>
              <Select value={f.questions} onChange={set("questions")} options={QUESTION_COUNTS} placeholder="" />
            </Field>
            <Field label="Type" required>
              <Select value={f.type} onChange={set("type")} options={TYPES} />
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Instructions" required error={errors.instructions}>
              <textarea
                rows={5}
                value={f.instructions}
                onChange={(e) => set("instructions")(e.target.value)}
                className={`${fieldCls} h-auto resize-none py-3`}
              />
            </Field>
          </div>

          <div className="mt-5">
            <span className="mb-2 block text-[14px] font-semibold text-slate-900 dark:text-slate-100">Students *</span>
            <StudentPicker value={f.students} onChange={set("students")} error={errors.students} />
          </div>

          <button
            onClick={create}
            className="mt-7 h-14 rounded-2xl bg-[#0f2557] px-8 text-[16px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]"
          >
            Create Assignment
          </button>
        </section>

        {/* Student assignments */}
        <section className="mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[22px] font-bold text-[#0b1633] dark:text-white">Student Assignments</h2>
            <div className="flex w-full gap-3 sm:w-auto sm:flex-1 sm:justify-end md:max-w-[850px]">
              <Link
                to="/home-work-details"
                onClick={onFeedback}
                className="h-[50px] w-[185px] shrink-0 rounded-xl bg-[#0f2557] text-[16px] font-bold justify-center items-center flex text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]"
              >
                Feedback
              </Link>
              <div className="relative flex-1">
                <select
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-[50px] w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 pr-10 text-[14px] text-slate-800 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:[color-scheme:dark]"
                >
                  {dates.map((d) => <option key={d}>{d}</option>)}
                </select>
                <Chevron />
              </div>
            </div>
          </div>

          <ul className="space-y-3">
            {visible.map((a, i) => (
              <li
                key={a.id}
                className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[22px] bg-white px-6 py-5 shadow-[0_1px_8px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800"
              >
                <Link
                  to="/home-work-questions"
                  className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-300"
                >
                  <span className={`grid h-[54px] w-[54px] shrink-0 place-items-center rounded-2xl text-slate-900 dark:text-slate-100 ${TILE[i % TILE.length]}`}>
                    <Svg className="h-[26px] w-[26px]">
                      <rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 3v3M15 3v3M8.5 10h7M8.5 13.5h7M8.5 17h5" />
                    </Svg>
                  </span>

                  <div className="min-w-0 flex-1 basis-[260px]">
                    <p className="text-[17px] font-bold text-[#0b1633] dark:text-white">{a.student}</p>
                    <p className="mt-0.5 truncate text-[15px] text-slate-600 dark:text-slate-400">{a.title} · Due {a.due}</p>
                  </div>

                  <span className={`rounded-full px-5 py-2 text-[14px] font-semibold ${STATUS[a.status]}`}>{a.status}</span>
                  <span className="w-[100px] text-[14px] text-slate-500 dark:text-slate-400">{a.submissions} submissions</span>
                </Link>
                {onView ? (
                  <button
                    onClick={() => onView(a)}
                    className="flex items-center gap-1 text-[15px] font-bold text-indigo-700 hover:underline dark:text-indigo-300"
                  >
                    View <Svg className="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
                  </button>
                ) : (
                  <Link
                    to="/home-work-questions"
                    className="flex items-center gap-1 text-[15px] font-bold text-indigo-700 hover:underline dark:text-indigo-300"
                  >
                    View <Svg className="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
                  </Link>
                )}
              </li>
            ))}
            {!visible.length && (
              <li className="rounded-[22px] bg-white px-6 py-10 text-center text-[14px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                No assignments for this date.
              </li>
            )}
          </ul>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
}
