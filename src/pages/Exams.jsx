import { useEffect, useMemo, useState } from "react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { Link } from "react-router-dom";

const CHAPTERS = [
  "Recht der öffentlichen Sicherheit und Ordnung",
  "Gewerberecht",
  "Straf und Strafverfahrensrecht",
  "Umgang mit Menschen",
  "All Chapters",
];
const QUESTION_COUNTS = ["05", "07", "10", "12", "15", "20", "82"];
const DURATIONS = [10, 15, 17, 30, 60, 120];
const EXAM_TYPES = ["Random", "Simulation", "Only MC", "Only SC"];
const RESULT_DATES = ["15 Nov 2026", "14 Nov 2026"];
const PAGE_SIZE = 5;

const STUDENTS = [
  { id: 1, name: "Fatima Al-Hassan", email: "fatima.alhassan@student.edu" },
  { id: 2, name: "Yahya Khan", email: "yahya.khan@student.edu" },
  { id: 3, name: "Mehmet Yilmaz", email: "mehmet.yilmaz@student.edu" },
  { id: 4, name: "Mustansar Aleem", email: "mustansar.aleem@student.edu" },
  { id: 5, name: "Rizwan Sheikh", email: "rizwan.sheikh@student.edu" },
  { id: 6, name: "Ayesha Malik", email: "ayesha.malik@student.edu" },
  { id: 7, name: "Hamza Ahmed", email: "hamza.ahmed@student.edu" },
  { id: 8, name: "Lena Fischer", email: "lena.fischer@student.edu" },
  { id: 9, name: "Murat Yilmaz", email: "murat.yilmaz@student.edu" },
  { id: 10, name: "Sofia Rossi", email: "sofia.rossi@student.edu" },
  { id: 11, name: "Jonas Weber", email: "jonas.weber@student.edu" },
  { id: 12, name: "Amina Hassan", email: "amina.hassan@student.edu" },
  { id: 13, name: "Omar Farouk", email: "omar.farouk@student.edu" },
  { id: 14, name: "Sara Mahmoud", email: "sara.mahmoud@student.edu" },
  { id: 15, name: "Daniel Schmidt", email: "daniel.schmidt@student.edu" },
  { id: 16, name: "Nour Khalil", email: "nour.khalil@student.edu" },
  { id: 17, name: "Emir Demir", email: "emir.demir@student.edu" },
  { id: 18, name: "Maya Schneider", email: "maya.schneider@student.edu" },
  { id: 19, name: "Ali Rahman", email: "ali.rahman@student.edu" },
  { id: 20, name: "Clara Hoffmann", email: "clara.hoffmann@student.edu" },
  { id: 21, name: "Bilal Hussain", email: "bilal.hussain@student.edu" },
  { id: 22, name: "Elena Romano", email: "elena.romano@student.edu" },
  { id: 23, name: "Tariq Iqbal", email: "tariq.iqbal@student.edu" },
  { id: 24, name: "Anna Becker", email: "anna.becker@student.edu" },
];

const INITIAL_SELECTED_STUDENTS = [1, 2, 3, 4];

const RESULTS = {
  "15 Nov 2026": [
    { id: 1, name: "Fatima Al-Hassan", course: "Sachkundeprüfung §34a GewO (IHK-Vorber…", type: "Simulation", score: 95, pct: 79, passed: true },
    { id: 2, name: "Yahya khan", course: "Sachkundeprüfung §34a GewO", type: "Simulation", score: 88, pct: 60, passed: true },
    { id: 3, name: "Mehmet Yilmaz", course: "Sachkundeprüfung §34a GewO (IHK-Vorber…", type: "Simulation", score: 62, pct: 55, passed: true },
    { id: 4, name: "Mustansar Aleem", course: "Sachkundeprüfung §34a GewO (IHK-Vorber…", type: "Simulation", score: 85, pct: 78, passed: true },
    { id: 5, name: "Rizwan sheikh", course: "Sachkundeprüfung §34a GewO (IHK-Vorber…", type: "Simulation", score: 50, pct: 43, passed: false },
  ],
};

const SEED_HISTORY = [
  { id: 1, date: "24 Nov 2026", chapter: "All Chapters", questions: 82, type: "Simulation", duration: 120, students: 24 },
  { id: 2, date: "21 Nov 2026", chapter: "Umgang mit Menschen", questions: 15, type: "Random", duration: 30, students: 18 },
  { id: 3, date: "18 Nov 2026", chapter: "Straf und Strafverfahrensrecht", questions: 10, type: "Only MC", duration: 15, students: 32 },
  { id: 4, date: "14 Nov 2026", chapter: "Gewerberecht", questions: 12, type: "Only SC", duration: 17, students: 24 },
  { id: 5, date: "10 Nov 2026", chapter: "All Chapters", questions: 82, type: "Simulation", duration: 120, students: 16 },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${d} ${MONTHS[+m - 1]} ${y}`;
};
const monthOf = (label) => label.split(" ").slice(1).join(" "); // "Nov 2026"

const initials = (n) => n.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
const barColor = (s) =>
  s >= 70 ? "bg-green-600 dark:bg-green-400" : s >= 55 ? "bg-amber-600 dark:bg-amber-400" : "bg-red-600 dark:bg-red-400";

/* ---------- shared bits ---------- */

const fieldCls =
  "h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-[13px] font-semibold text-slate-900 outline-none transition " +
  "focus:border-[#0f2557] focus:ring-2 focus:ring-[#0f2557]/15 " +
  "dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:focus:border-amber-400 dark:focus:ring-amber-400/20 dark:[color-scheme:dark]";

const Svg = ({ children, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const Chevron = () => (
  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400">
    <Svg><path d="M6 9l6 6 6-6" /></Svg>
  </span>
);

function Field({ label, required, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[12px] font-semibold text-slate-800 dark:text-slate-200">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}

function SelectField({ value, onChange, options, format = (v) => v, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${fieldCls} appearance-none pr-10`}>
        {options.map((o) => <option key={o} value={o}>{format(o)}</option>)}
      </select>
      <Chevron />
    </div>
  );
}

const Card = ({ children, className = "" }) => (
  <section className={`rounded-[28px] bg-white shadow-[0_2px_14px_rgba(15,37,87,0.08)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800 ${className}`}>
    {children}
  </section>
);

const ViewBtn = ({ children, onClick }) => (
  <Link to="/exam-question-sheet" className="inline-block">
    <button onClick={onClick} className="rounded-full bg-[#0f2557] px-3 py-1 text-[10px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#e8b324]">
      {children}
    </button>
  </Link>
);

/* ---------- Prepare Exam ---------- */

function PrepareExam({ onGenerate }) {
  const [f, setF] = useState({ chapter: CHAPTERS[0], questions: "07", date: "2026-09-28", duration: "10", type: "Random" });
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));

  return (
    <Card className="p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e6ecf8] text-[#0f2557] dark:bg-slate-800 dark:text-amber-300">
          <Svg className="h-[18px] w-[18px]">
            <rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4h6v3H9zM9 12h6M9 16h6" />
          </Svg>
        </span>
        <h2 className="text-[22px] font-bold text-[#0b1633] dark:text-white">Prepare Exam</h2>
      </div>

      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <Field label="Chapter" required>
          <SelectField value={f.chapter} onChange={set("chapter")} options={CHAPTERS} />
        </Field>
        <Field label="Questions" required>
          <SelectField value={f.questions} onChange={set("questions")} options={QUESTION_COUNTS} />
        </Field>
        <Field label="Date" required>
          <input type="date" value={f.date} onChange={(e) => set("date")(e.target.value)} className={fieldCls} />
        </Field>
        <Field label="Duration" required>
          <SelectField value={f.duration} onChange={set("duration")} options={DURATIONS.map(String)} format={(v) => `${v} min`} />
        </Field>
        <Field label="Type" required className="sm:col-span-2">
          <SelectField value={f.type} onChange={set("type")} options={EXAM_TYPES} format={(v) => (v === "Random" ? "Random" : v)} />
        </Field>
      </div>

      <button
        onClick={() => onGenerate(f)}
        className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0f2557] text-[13px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#e8b324]"
      >
        <Svg><path d="M5 4h11l3 3v13H5z" /><path d="M8 4v5h7V4M8 20v-6h8v6" /></Svg>
        Generate Exam
      </button>
    </Card>
  );
}

function SendExamModal({
  search,
  onSearchChange,
  selectedStudentIds,
  onToggleStudent,
  onToggleAll,
  onClose,
  onSend,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const query = search.trim().toLowerCase();
  const filteredStudents = STUDENTS.filter(
    (student) =>
      student.name.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query)
  );
  const allSelected = selectedStudentIds.length === STUDENTS.length;
  const partiallySelected = selectedStudentIds.length > 0 && !allSelected;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="send-exam-title"
        className="flex max-h-[min(90vh,680px)] w-full max-w-[500px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-start justify-between gap-4 px-5 pb-3 pt-5">
          <div>
            <h2 id="send-exam-title" className="text-[18px] font-bold text-slate-900 dark:text-slate-100">
              Send Exam to Students
            </h2>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Choose which students should receive this exam.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <Svg className="h-4 w-4"><path d="M6 6l12 12M18 6L6 18" /></Svg>
          </button>
        </header>

        <div className="px-5">
          <label className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 focus-within:border-blue-500 dark:border-slate-700 dark:focus-within:border-blue-400">
            <Svg className="h-4 w-4 shrink-0"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4-4" /></Svg>
            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search students by name or email..."
              aria-label="Search students by name or email"
              className="h-full w-full bg-transparent text-[11px] text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </label>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 dark:border-slate-800">
          <label className="flex cursor-pointer items-center gap-2 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
            <input
              type="checkbox"
              checked={allSelected}
              ref={(input) => {
                if (input) input.indeterminate = partiallySelected;
              }}
              onChange={onToggleAll}
              aria-label="Select all students"
              className="h-4 w-4 rounded accent-[#0f2557] dark:accent-amber-400"
            />
            Select all students
          </label>
          <span className="text-[10px] text-slate-500 dark:text-slate-400">
            {selectedStudentIds.length} of {STUDENTS.length} selected
          </span>
        </div>

        <ul className="min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto px-5 dark:divide-slate-800">
          {filteredStudents.map((student) => {
            const selected = selectedStudentIds.includes(student.id);
            return (
              <li key={student.id}>
                <label className="flex cursor-pointer items-center gap-3 py-2.5">
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => onToggleStudent(student.id)}
                    aria-label={`Select ${student.name}`}
                    className="h-4 w-4 shrink-0 rounded accent-[#0f2557] dark:accent-amber-400"
                  />
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e6ecf8] text-[9px] font-bold text-[#1e3a6e] dark:bg-slate-700 dark:text-slate-200">
                    {initials(student.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-semibold text-slate-900 dark:text-slate-100">
                      {student.name}
                    </span>
                    <span className="block truncate text-[9px] text-slate-500 dark:text-slate-400">
                      {student.email}
                    </span>
                  </span>
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-[9px] font-semibold text-green-700 dark:bg-green-500/15 dark:text-green-300">
                    Active
                  </span>
                </label>
              </li>
            );
          })}
          {!filteredStudents.length && (
            <li className="py-8 text-center text-[11px] text-slate-500 dark:text-slate-400">
              No students match your search.
            </li>
          )}
        </ul>

        <div className="border-t border-slate-100 px-5 py-4 dark:border-slate-800">
          <p className="mb-3 text-[10px] text-slate-500 dark:text-slate-400">
            One email will be sent to selected students only.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[10px] text-slate-500 dark:text-slate-400">
              {selectedStudentIds.length} students selected
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-[10px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onSend}
                disabled={!selectedStudentIds.length}
                className="rounded-lg bg-[#0f2557] px-3.5 py-2 text-[10px] font-semibold text-white hover:bg-[#183775] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-amber-400 dark:text-[#0f2557] dark:hover:bg-amber-300"
              >
                Send Exam to {selectedStudentIds.length} Students
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Practical results ---------- */

function PracticalResults() {
  const [date, setDate] = useState(RESULT_DATES[0]);
  const rows = RESULTS[date] || [];

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-[26px] font-bold tracking-tight text-[#0b1633] dark:text-white">Practical Results / Grades</h2>
        <Field label="Select Date" required className="w-full sm:w-[518px]">
          <SelectField value={date} onChange={setDate} options={RESULT_DATES} />
        </Field>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-[#f8f9fc] text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
                <th className="px-5 py-3.5">Student</th>
                <th className="px-3 py-3.5">Course</th>
                <th className="px-3 py-3.5">Type</th>
                <th className="px-3 py-3.5">Score</th>
                <th className="px-3 py-3.5 normal-case tracking-normal">Percentage</th>
                <th className="px-5 py-3.5"><span className="sr-only">Action</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-slate-200 last:border-b-0 dark:border-slate-800">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e6ecf8] text-[10px] font-bold text-[#1e3a6e] dark:bg-slate-800 dark:text-slate-200">
                        {initials(r.name)}
                      </span>
                      <span className="text-[13px] font-semibold text-slate-900 dark:text-slate-100">{r.name}</span>
                    </div>
                  </td>
                  <td className="px-3 text-[12px] text-slate-500 dark:text-slate-400">{r.course}</td>
                  <td className="px-3">
                    <span className="rounded-full bg-purple-100 px-3 py-0.5 text-[10px] font-semibold text-purple-700 dark:bg-purple-500/20 dark:text-purple-300">
                      {r.type}
                    </span>
                  </td>
                  <td className="px-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 text-[15px] font-bold text-slate-900 dark:text-white">{r.score}</span>
                      <div className="h-1.5 w-[52px] overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={r.score} aria-valuemin={0} aria-valuemax={100}>
                        <div className={`h-full rounded-full ${barColor(r.score)}`} style={{ width: `${r.score}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-3">
                    {r.passed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-[10px] font-semibold text-green-700 dark:bg-green-500/20 dark:text-green-300">
                        <Svg className="h-3 w-3"><path d="M5 12l5 5 9-10" /></Svg> Passed {r.pct}%
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-[10px] font-semibold text-red-700 dark:bg-red-500/20 dark:text-red-300">
                        <Svg className="h-3 w-3"><path d="M6 6l12 12M18 6L6 18" /></Svg> Failed {r.pct}%
                      </span>
                    )}
                  </td>
                  <td className="px-5 text-right"><ViewBtn>View Result</ViewBtn></td>
                </tr>
              ))}
              {!rows.length && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-[13px] text-slate-500 dark:text-slate-400">No results for this date.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ---------- Sent exam history ---------- */

const smallSelect =
  "rounded-md border border-slate-300 bg-white px-3 py-2 text-[10px] font-semibold text-slate-800 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:[color-scheme:dark]";

function SentHistory({ exams }) {
  const [q, setQ] = useState("");
  const [month, setMonth] = useState("All dates");
  const [type, setType] = useState("All types");
  const [page, setPage] = useState(1);

  const months = useMemo(() => ["All dates", ...new Set(exams.map((e) => monthOf(e.date)))], [exams]);
  const list = exams.filter(
    (e) =>
      e.chapter.toLowerCase().includes(q.toLowerCase()) &&
      (month === "All dates" || monthOf(e.date) === month) &&
      (type === "All types" || e.type === type)
  );
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const slice = list.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);
  const from = list.length ? (cur - 1) * PAGE_SIZE + 1 : 0;
  const reset = (fn) => (v) => { fn(v); setPage(1); };

  const heads = ["Date", "Chapter", "Questions", "Exam type", "Duration", "Sent to", "Status", "Action"];
  const cell = "px-3 py-5 text-[11px] text-slate-800 dark:text-slate-200";

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#0b1633] dark:text-white">Sent Exam History</h2>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">Review exams you've generated and sent to your students.</p>
        </div>
        <span className="rounded-full bg-[#e6ecf8] px-3 py-1.5 text-[10px] font-semibold text-[#0f2557] dark:bg-blue-900 dark:text-orange-300">
          {exams.length} exams sent
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex h-9 w-full items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 sm:w-[232px] dark:border-slate-700 dark:bg-slate-800/60">
          <Svg className="h-3 w-3 text-slate-400"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4-4" /></Svg>
          <input
            value={q}
            onChange={(e) => reset(setQ)(e.target.value)}
            placeholder="Search by chapter..."
            className="w-full bg-transparent text-[11px] text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
          />
        </div>
        <div className="flex gap-2">
          <select value={month} onChange={(e) => reset(setMonth)(e.target.value)} className={smallSelect}>
            {months.map((m) => <option key={m}>{m}</option>)}
          </select>
          <select value={type} onChange={(e) => reset(setType)(e.target.value)} className={smallSelect}>
            {["All types", ...EXAM_TYPES.slice(1)].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="bg-[#f8f9fc] text-[8.5px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              {heads.map((h) => <th key={h} className="px-3 py-4 first:pl-3">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {slice.map((e) => (
              <tr key={e.id}>
                <td className={cell}>{e.date}</td>
                <td className={cell}>{e.chapter}</td>
                <td className={cell}>{e.questions}</td>
                <td className={cell}>{e.type}</td>
                <td className={cell}>{e.duration} min</td>
                <td className={cell}>{e.students} students</td>
                <td className={cell}>Sent</td>
                <td className={cell}>
                  <button className="hover:underline">View</button>
                </td>
              </tr>
            ))}
            {!slice.length && (
              <tr><td colSpan={8} className="px-3 py-10 text-center text-[12px] text-slate-500 dark:text-slate-400">No exams match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] text-slate-500 dark:text-slate-400">
        <span>Showing {from}–{from ? from + slice.length - 1 : 0} of {list.length} exams</span>
        <div className="flex gap-1.5">
          <button onClick={() => setPage(Math.max(1, cur - 1))} disabled={cur === 1} aria-label="Previous page"
            className="grid h-7 w-7 place-items-center rounded-md bg-slate-100 disabled:opacity-50 dark:bg-slate-800">‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} onClick={() => setPage(n)} aria-current={n === cur}
              className={`grid h-7 w-7 place-items-center rounded-md font-bold ${n === cur ? "bg-[#0f2557] text-white dark:bg-amber-400 dark:text-[#e8b324]" : "bg-slate-100 dark:bg-slate-800"}`}>
              {n}
            </button>
          ))}
          <button onClick={() => setPage(Math.min(pages, cur + 1))} disabled={cur === pages} aria-label="Next page"
            className="grid h-7 w-7 place-items-center rounded-md bg-slate-100 disabled:opacity-50 dark:bg-slate-800">›</button>
        </div>
      </div>
    </Card>
  );
}

/* ---------- page ---------- */

export default function Exams({ onMenuClick }) {
  const [history, setHistory] = useState(SEED_HISTORY);
  const [pendingExam, setPendingExam] = useState(null);
  const [sendDialogOpen, setSendDialogOpen] = useState(false);
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudentIds, setSelectedStudentIds] = useState(INITIAL_SELECTED_STUDENTS);

  const generate = (f) => {
    setPendingExam(f);
    setStudentSearch("");
    setSendDialogOpen(true);
  };

  const closeSendDialog = () => {
    setSendDialogOpen(false);
    setPendingExam(null);
  };

  const toggleStudent = (studentId) =>
    setSelectedStudentIds((selected) =>
      selected.includes(studentId)
        ? selected.filter((id) => id !== studentId)
        : [...selected, studentId]
    );

  const toggleAllStudents = () =>
    setSelectedStudentIds((selected) =>
      selected.length === STUDENTS.length ? [] : STUDENTS.map((student) => student.id)
    );

  const sendExam = () => {
    if (!pendingExam || !selectedStudentIds.length) return;
    setHistory((h) => [
      {
        id: Date.now(), date: fmtDate(pendingExam.date), chapter: pendingExam.chapter,
        questions: +pendingExam.questions, type: pendingExam.type,
        duration: +pendingExam.duration, students: selectedStudentIds.length,
      },
      ...h,
    ]);
    closeSendDialog();
  };

  return (
    <>
  <Topbar
          title="Welcome, Fatima"
          subtitle="Teacher! You’re doing great."
          onMenuClick={onMenuClick}
        />
    <div className="min-h-screen bg-[#f3f6fd] px-0 py-0 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-8">
        <h1 className="text-[34px] font-bold tracking-tight text-[#0b1633] dark:text-white">Exams</h1>
        <PrepareExam onGenerate={generate} />
        <PracticalResults />
        <SentHistory exams={history} />
      </div>
    </div>
    <Footer />
    {sendDialogOpen && (
      <SendExamModal
        search={studentSearch}
        onSearchChange={setStudentSearch}
        selectedStudentIds={selectedStudentIds}
        onToggleStudent={toggleStudent}
        onToggleAll={toggleAllStudents}
        onClose={closeSendDialog}
        onSend={sendExam}
      />
    )}
    </>
  );
}
