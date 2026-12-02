import { useState } from "react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

const STUDENTS = ["Mehmet Yilmaz", "Fatima Al-Hassan", "Lena Fischer", "Murat Yilmaz", "Sofia Rossi", "Jonas Weber"];

const TAGS = {
  understanding: {
    pill: "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300",
    edge: "border-l-purple-600 dark:border-l-purple-400",
  },
  performance: {
    pill: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
    edge: "border-l-blue-600 dark:border-l-blue-400",
  },
  attendance: {
    pill: "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
    edge: "border-l-orange-600 dark:border-l-orange-400",
  },
  other: {
    pill: "bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300",
    edge: "border-l-teal-600 dark:border-l-teal-400",
  },
};
const FOLLOW_UP_PILL = "bg-yellow-100 text-orange-800 dark:bg-yellow-500/20 dark:text-yellow-300";

const tagFor = (reason) => {
  const r = reason.toLowerCase();
  if (r.includes("understand") || r.includes("verständ")) return "understanding";
  if (r.includes("perform") || r.includes("leistung")) return "performance";
  if (r.includes("attend") || r.includes("late") || r.includes("anwesen")) return "attendance";
  return "other";
};

const SEED = [
  {
    id: 1, student: "Mehmet Yilmaz", date: "2026-09-24", reason: "Understanding", followUp: true,
    text: "Verständnisprobleme beim Datenschutzrecht, insbesondere Art. 6 DSGVO.",
    action: "Wiederholungstermin am kommenden Freitag vereinbart.",
  },
  {
    id: 2, student: "Fatima Al-Hassan", date: "2026-09-19", reason: "Performance", followUp: false,
    text: "Sehr gute Leistungen in den Übungsprüfungen. Teilnehmerin fragte nach zusätzlichem Übungsmaterial.",
    action: "Zusätzliche Lernkarten zum Thema Sicherheitstechnik bereitgestellt.",
  },
  {
    id: 3, student: "Mehmet Yilmaz", date: "2026-09-08", reason: "Attendance", followUp: true,
    text: "Mehrfaches Zuspätkommen besprochen. Teilnehmer nannte Probleme mit der Verkehrsanbindung.",
    action: "Teilnehmer nimmt künftig die frühere Verbindung. Bei erneutem Zuspätkommen folgt ein weiteres Gespräch.",
  },
];

const fmtDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });

const fieldCls =
  "w-full rounded-xl border bg-slate-50 px-4 text-[13px] text-slate-900 outline-none transition " +
  "placeholder:text-slate-400 focus:border-[#0f2557] focus:ring-2 focus:ring-[#0f2557]/15 " +
  "dark:bg-slate-900/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-orange-400 dark:focus:ring-orange-400/20";
const borderOk = "border-slate-200 dark:border-slate-700";
const borderErr = "border-red-400 dark:border-red-500";

function Field({ label, required, error, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[12px] font-semibold text-slate-800 dark:text-slate-200">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-[11px] text-red-500">{error}</span>}
    </label>
  );
}

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);
const UsersD = (<><circle cx="9" cy="8" r="3.2" /><path d="M3 19c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5" /><circle cx="17" cy="9" r="2.4" /><path d="M17.5 13.6c2.2.3 3.5 2 3.5 4.4" /></>);
const DocD = (<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>);
const SaveD = (<><path d="M5 4h11l3 3v13H5z" /><path d="M8 4v5h7V4M8 20v-6h8v6" /></>);
function ReportCard({ r }) {
  const tag = TAGS[tagFor(r.reason)];
  return (
    <article className={`rounded-2xl border-l-[5px] bg-white p-4 shadow-[0_2px_10px_rgba(15,37,87,0.08)] dark:bg-slate-800/70 dark:shadow-none dark:ring-1 dark:ring-slate-700 ${tag.edge}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[14px] font-bold text-slate-900 dark:text-slate-50">{r.student}</h3>
        <div className="flex gap-1.5">
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${tag.pill}`}>{r.reason}</span>
          {r.followUp && <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${FOLLOW_UP_PILL}`}>Follow-up</span>}
        </div>
      </div>
      <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{fmtDate(r.date)}</p>
      <p className="mt-2 text-[12.5px] leading-snug text-slate-800 dark:text-slate-200">{r.text}</p>
      {r.action && (
        <p className="mt-2 line-clamp-2 text-[10.5px] italic leading-snug text-slate-500 dark:text-slate-400">Action: {r.action}</p>
      )}
    </article>
  );
}

const EMPTY = {
  student: "", date: "2026-09-28", time: "11:45", reason: "",
  text: "", action: "", followUp: false, followNotes: "",
};

export default function MeetingReport({ onMenuClick }) {
  const [f, setF] = useState(EMPTY);
    const [reports, setReports] = useState(SEED);
    const [errors, setErrors] = useState({});
    const [saved, setSaved] = useState(false);
    const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  
    const save = () => {
      const err = {};
      if (!f.student) err.student = "Select a student.";
      if (!f.date) err.date = "Pick a date.";
      if (!f.time) err.time = "Pick a time.";
      if (!f.reason.trim()) err.reason = "Enter a reason.";
      if (!f.text.trim()) err.text = "Describe the discussion.";
      setErrors(err);
      if (Object.keys(err).length) return;
  
      setReports((rs) => [
        { id: Date.now(), student: f.student, date: f.date, reason: f.reason.trim(), followUp: f.followUp, text: f.text.trim(), action: f.action.trim() },
        ...rs,
      ]);
      setF({ ...EMPTY, date: f.date });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    };

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
      />
    <div className="min-h-screen bg-[#f3f6fd] px-4 py-5 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        <header className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-bold tracking-tight text-[#0b1633] dark:text-white">Student Reports</h1>
            <p className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">
              Document individual student conversations — attendance, performance, behavior, and agreed actions.
            </p>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          {/* New report form */}
          <section className="self-start rounded-[28px] bg-white p-8 shadow-[0_2px_14px_rgba(15,37,87,0.08)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
            <div className="mb-5 flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e6ecf8] text-[#0f2557] dark:bg-slate-800 dark:text-secondary">
                <Icon d={UsersD} className="h-5 w-5" />
              </span>
              <h2 className="text-[22px] font-bold text-[#0b1633] dark:text-white">New Report</h2>
            </div>

            <div className="space-y-3">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Student" required error={errors.student}>
                  <select value={f.student} onChange={set("student")} className={`h-11 ${fieldCls} ${errors.student ? borderErr : borderOk}`}>
                    <option value="">— Select student —</option>
                    {STUDENTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Date" required error={errors.date}>
                  <input type="date" value={f.date} onChange={set("date")} className={`h-11 ${fieldCls} dark:[color-scheme:dark] ${errors.date ? borderErr : borderOk}`} />
                </Field>
              </div>

              <Field label="Time" required error={errors.time}>
                <input type="time" value={f.time} onChange={set("time")} className={`h-12 ${fieldCls} dark:[color-scheme:dark] ${errors.time ? borderErr : borderOk}`} />
              </Field>

              <Field label="Reason" required error={errors.reason}>
                <input value={f.reason} onChange={set("reason")} placeholder="e.g. Understanding, Performance, Attendance" className={`h-11 ${fieldCls} ${errors.reason ? borderErr : borderOk}`} />
              </Field>

              <Field label="Discussion / Findings" required error={errors.text} className="pt-1">
                <textarea rows={4} value={f.text} onChange={set("text")} placeholder="What was discussed? What did the student say? What was observed?" className={`resize-none py-3 ${fieldCls} ${errors.text ? borderErr : borderOk}`} />
              </Field>

              <Field label="Agreed Actions" className="pt-1">
                <textarea rows={2} value={f.action} onChange={set("action")} placeholder="What was agreed upon? What will the student do differently?" className={`resize-none py-3 ${fieldCls} ${borderOk}`} />
              </Field>

              <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-[#f3f6fd] px-4 py-4 text-[13px] font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100">
                <input type="checkbox" checked={f.followUp} onChange={set("followUp")} className="h-5 w-5 rounded-md border-slate-300 accent-[#0f2557] dark:accent-orange-400" />
                Follow-up required
              </label>

              <Field label="Follow-up notes" className="pt-1">
                <textarea
                  rows={2}
                  value={f.followNotes}
                  onChange={set("followNotes")}
                  disabled={!f.followUp}
                  placeholder="What needs to be checked or followed up on?"
                  className={`resize-none py-3 disabled:cursor-not-allowed disabled:opacity-60 ${fieldCls} ${borderOk}`}
                />
              </Field>

              <div className="flex items-center justify-end gap-3 pt-1">
                {saved && <span role="status" className="text-[12px] text-emerald-600 dark:text-emerald-400">Report saved.</span>}
                <button
                  onClick={save}
                  className="flex h-11 items-center gap-2 rounded-xl bg-[#0f2557] px-6 text-[13px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-orange-400 dark:text-[#0f2557]"
                >
                  <Icon d={SaveD} className="h-4 w-4" />
                  Save Report
                </button>
              </div>
            </div>
          </section>

          {/* Previous reports */}
          <section>
            <h2 className="mb-3 mt-2 flex items-center gap-3 text-[20px] font-bold text-[#0b1633] dark:text-white">
              <span className="text-slate-500 dark:text-slate-400"><Icon d={DocD} className="h-[18px] w-[18px]" /></span>
              Previous Reports ({reports.length})
            </h2>
            <div className="space-y-3">
              {reports.map((r) => <ReportCard key={r.id} r={r} />)}
            </div>
          </section>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}
