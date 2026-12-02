import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
/*
  Dark mode uses Tailwind's `dark:` variant.
  - Tailwind v3: set  darkMode: "class"  in tailwind.config.js
  - Tailwind v4: add  @custom-variant dark (&:where(.dark, .dark *));  to your CSS
  Add/remove the `dark` class on <html> (or any parent) from your own theme switch.

  Props: onBack()  ·  onSave({ studentId, date, stars, feedback })
*/

const COURSE = "Sachkundeprüfung §34a GewO (IHK-Vorbereitung)";

// Replace with your API data
const DATA = {
  "15 Nov 2026": [
    { id: 1, name: "Fatima Al-Hassan", submitted: false },
    { id: 2, name: "Mehmet Yilmaz", submitted: false },
    { id: 3, name: "Anna Fischer", submitted: true, submittedOn: "10/1/2026", stars: 1, feedback: "" },
    { id: 6, name: "Murat Yilmaz", submitted: false },
    { id: 7, name: "Amina Hassan", submitted: false },
    { id: 8, name: "Rizwan Sheikh", submitted: false },
  ],
  "14 Nov 2026": [
    { id: 4, name: "Jonas Weber", submitted: true, submittedOn: "9/28/2026", stars: 4, feedback: "Well structured answers." },
    { id: 5, name: "Sofia Rossi", submitted: false },
  ],
};

const AVATAR = [
  "bg-pink-200 text-pink-900 dark:bg-pink-400/25 dark:text-pink-200",
  "bg-teal-200 text-teal-900 dark:bg-teal-400/25 dark:text-teal-200",
  "bg-blue-200 text-blue-900 dark:bg-blue-400/25 dark:text-blue-200",
  "bg-yellow-200 text-yellow-900 dark:bg-yellow-400/25 dark:text-yellow-200",
];
const initials = (n) => n.split(/[\s-]+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

const Svg = ({ children, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const Avatar = ({ name, tone, size = "h-[30px] w-[30px] text-[13px]" }) => (
  <span className={`grid shrink-0 place-items-center rounded-full font-bold ${size} ${AVATAR[tone % AVATAR.length]}`}>
    {initials(name)}
  </span>
);

const StudentChip = ({ s, tone, selected, onSelect }) => (
  <li>
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex min-w-[240px] items-center gap-3 rounded-full border bg-white px-3 py-2 pr-8 text-left dark:bg-slate-900 ${
        selected
          ? "border-indigo-500 ring-2 ring-indigo-200 dark:border-indigo-400 dark:ring-indigo-500/30"
          : "border-[#e4e6f7] dark:border-slate-700"
      }`}
    >
      <Avatar name={s.name} tone={tone} />
      <span className="text-[15px] font-semibold text-[#1e2a55] dark:text-slate-100">{s.name}</span>
    </button>
  </li>
);

function Stars({ value, onChange }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div
      role="radiogroup"
      aria-label="Star rating"
      onMouseLeave={() => setHover(0)}
      className="flex h-[54px] w-[214px] items-center justify-center gap-1.5 rounded-2xl border-2 border-[#dfe2fa] bg-[#f7f8fe] dark:border-slate-700 dark:bg-slate-800/60"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(value === n ? 0 : n)}
          className="rounded p-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <svg viewBox="0 0 24 24" className={`h-[26px] w-[26px] transition-colors ${n <= shown ? "fill-yellow-400 text-yellow-400" : "fill-slate-300 text-slate-300 dark:fill-slate-600 dark:text-slate-600"}`}>
            <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

function GradingCard({ s, tone, date, onSave }) {
  const [stars, setStars] = useState(s.stars ?? 0);
  const [text, setText] = useState(s.feedback ?? "");
  const [saved, setSaved] = useState(false);

  const save = () => {
    onSave({ studentId: s.id, date, stars, feedback: text.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <article className="rounded-[32px] bg-white px-9 py-7 shadow-[0_2px_14px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
      <div className="flex items-center gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <Avatar name={s.name} tone={tone} />
        <div>
          <p className="text-[17px] font-bold text-[#0b1633] dark:text-white">{s.name}</p>
          <p className="mt-0.5 text-[15px] text-slate-600 dark:text-slate-400">
            {s.submittedOn ? `Submitted ${s.submittedOn}` : "Not submitted yet"}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-end gap-5">
        <div>
          <p className="mb-2 text-[14px] font-bold text-[#0b1633] dark:text-slate-100">Stars</p>
          <Stars value={stars} onChange={setStars} />
        </div>
        <label className="min-w-[260px] flex-1">
          <span className="mb-2 block text-[14px] font-bold text-[#0b1633] dark:text-slate-100">Feedback</span>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Optional feedback…"
            className="h-[54px] w-full rounded-2xl border-2 border-[#dfe2fa] bg-[#f7f8fe] px-5 text-[15px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
          />
        </label>
        <button
          onClick={save}
          className="h-[54px] w-[206px] rounded-2xl bg-[#0b2252] text-[15px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]"
        >
          {saved ? "Saved ✓" : "Save"}
        </button>
      </div>
    </article>
  );
}

export default function HomeworkDetails({ onBack = () => {}, onSave = () => {}, onMenuClick = () => {} }) {
  const dates = Object.keys(DATA);
  const [date, setDate] = useState(dates[0]);
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  const students = DATA[date] ?? [];
  const submitted = students.filter((s) => s.submitted);
  const pending = students.filter((s) => !s.submitted);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);
  const selectedTone = selectedStudent?.submitted
    ? submitted.findIndex((s) => s.id === selectedStudent.id) + 2
    : pending.findIndex((s) => s.id === selectedStudentId);

  return (
    <>
    <Topbar
      title="Welcome, Fatima"
      subtitle="Teacher! You’re doing great."
      onMenuClick={onMenuClick}
      />
    <div className="min-h-screen bg-[#f3f6fd] px-3 py-3 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-[1660px]">
        {/* Header */}
        <header className="grid gap-6 rounded-[40px] bg-white px-12 py-9 shadow-[0_2px_14px_rgba(15,37,87,0.05)] md:grid-cols-2 dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
          <div>
            <Link to="/homeworks" onClick={onBack} className="flex items-center gap-1.5 text-[14px] font-semibold text-[#0b1633] hover:underline dark:text-slate-100">
              <Svg className="h-4 w-4"><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>
              Back to Homework
            </Link>
            <h1 className="mt-3 text-[28px] font-bold leading-none tracking-tight text-[#0f2557] dark:text-white">Feedback</h1>
            <p className="mt-4 text-[14px] text-slate-800 dark:text-slate-300">{COURSE}</p>
          </div>

          <label className="block self-end md:pt-6">
            <span className="mb-2 block text-[14px] font-semibold text-slate-800 dark:text-slate-200">
              Select Date <span className="text-red-500">*</span>
            </span>
            <span className="relative block">
              <select
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setSelectedStudentId(null);
                }}
                className="h-[42px] w-full appearance-none rounded-2xl border border-[#d8dcf3] bg-[#f9faff] px-5 pr-12 text-[14px] text-slate-800 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:[color-scheme:dark]"
              >
                {dates.map((d) => <option key={d}>{d}</option>)}
              </select>
              <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-slate-700 dark:text-slate-300">
                <Svg><path d="M6 9l6 6 6-6" /></Svg>
              </span>
            </span>
          </label>
        </header>

        {/* Counters */}
        <div className="mt-6 flex flex-wrap gap-4">
          <span className="rounded-full bg-[#e6e9f8] px-9 py-2 text-[14px] font-semibold text-[#0b1633] dark:bg-indigo-500/20 dark:text-indigo-200">
            {submitted.length} submitted
          </span>
          <span className="rounded-full border border-[#e4e6f7] bg-white px-9 py-2 text-[14px] text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {pending.length} not submitted
          </span>
        </div>

        {/* Not submitted */}
        <section className="mt-8">
          <h2 className="mb-4 text-[22px] font-bold text-[#0b1633] dark:text-white">Not Submitted</h2>
          {pending.length ? (
            <ul className="flex flex-wrap gap-4">
              {pending.map((s, i) => (
                <StudentChip
                  key={s.id}
                  s={s}
                  tone={i}
                  selected={selectedStudentId === s.id}
                  onSelect={() => setSelectedStudentId(s.id)}
                />
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-slate-500 dark:text-slate-400">Everyone has submitted.</p>
          )}
        </section>

        {/* Submitted */}
        <section className="mt-8">
          <h2 className="mb-4 text-[22px] font-bold text-[#0b1633] dark:text-white">Submitted</h2>
          {submitted.length ? (
            <ul className="flex flex-wrap gap-4">
              {submitted.map((s, i) => (
                <StudentChip
                  key={s.id}
                  s={s}
                  tone={i + 2}
                  selected={selectedStudentId === s.id}
                  onSelect={() => setSelectedStudentId(s.id)}
                />
              ))}
            </ul>
          ) : (
            <p className="text-[14px] text-slate-500 dark:text-slate-400">No submissions yet.</p>
          )}
        </section>

        {selectedStudent ? (
          <div className="mt-10">
            <GradingCard
              key={`${date}-${selectedStudent.id}`}
              s={selectedStudent}
              tone={selectedTone}
              date={date}
              onSave={onSave}
            />
          </div>
        ) : (
          <p className="mt-8 text-[14px] text-slate-500 dark:text-slate-400">
            Select a student to add a star rating and feedback.
          </p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
}
