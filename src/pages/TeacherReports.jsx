import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const SEED = [
  {
    id: 1, date: "03 Nov 2026", cls: "A1", open: true,
    entries: [{
      id: 11, chapter: "2. Gewerberecht", progress: 72, completed: false, hour: "8",
      text: "Introduction to trade registration (Gewerbeanmeldung),licence types and reliability requirements. Group exercise on prohibited and permit-required trades.",
    }],
  },
  { id: 2, date: "02 Nov 2026", cls: "A1", open: false, entries: [] },
  { id: 3, date: "01 Nov 2026", cls: "A1", open: false, entries: [] },
  {
    id: 4, date: "28 Oct 2026", cls: "C3", open: true,
    entries: [{
      id: 41, chapter: "1. Recht der öffentlichen Sicherheit und Ordnung", progress: 100, completed: true, hour: "6",
      text: "Sie dürfen eigenverantwortlich Dritten z. B. nur die Rechte eigenverantwortlich ausüben, die jedermann zustehen, etwa die Notwehr oder den Notstand Sie dürfen eigenverantwortlich Polizeirechte ausüben, wenn sie die Grundsätze der Verhältnismäßigkeit und Zweckmäßigkeit beachten",
    }],
  },
];

const EMPTY = {
  date: "4 Nov 2026", cls: "A1", chapter: "2. Gewerberecht", hour: "8",
  text: "", progress: "25%", completed: false,
};

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-[11px] text-neutral-500 dark:text-slate-400">{label}</span>
    {children}
  </label>
);

const inputCls =
  "h-9 w-full rounded-md border border-neutral-200 bg-white px-3 text-[12px] text-neutral-800 outline-none focus:border-[#0f2557] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400";

const Chevron = ({ open }) => (
  <svg viewBox="0 0 20 20" className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 7l6 6 6-6" />
  </svg>
);

function StatusPill({ entry }) {
  return entry.completed ? (
    <span className="whitespace-nowrap rounded-full bg-[#d9f7e4] px-5 py-1 text-[10px] font-semibold text-[#1f9d55] dark:bg-green-500/15 dark:text-green-300">Completed</span>
  ) : (
    <span className="whitespace-nowrap rounded-full bg-[#fdf1c7] px-3 py-1 text-[10px] font-medium text-[#b7791f] dark:bg-amber-500/15 dark:text-amber-300">
      In progress - {entry.progress}%
    </span>
  );
}

export default function TeacherReports({ onMenuClick }) {
  const [form, setForm] = useState(EMPTY);
  const [reports, setReports] = useState(SEED);
  const [editing, setEditing] = useState(null); // { reportId, entryId }
  const [notice, setNotice] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2500);
  };

  const toggle = (id) =>
    setReports((rs) => rs.map((r) => (r.id === id ? { ...r, open: !r.open } : r)));

  const submit = () => {
    if (!form.text.trim()) return flash("Please describe what was taught today.");
    const pct = form.completed ? 100 : parseInt(form.progress, 10) || 0;
    const entry = {
      id: Date.now(), chapter: form.chapter, hour: form.hour, text: form.text.trim(),
      progress: pct, completed: form.completed || pct >= 100,
    };
    const cls = form.cls.trim();

    setReports((rs) => {
      if (editing) {
        return rs.map((r) =>
          r.id === editing.reportId
            ? { ...r, entries: r.entries.map((e) => (e.id === editing.entryId ? { ...entry, id: e.id } : e)) }
            : r
        );
      }
      const existing = rs.find((r) => r.date === form.date && r.cls === cls);
      if (existing) {
        return rs.map((r) => (r === existing ? { ...r, open: true, entries: [...r.entries, entry] } : r));
      }
      return [{ id: Date.now(), date: form.date, cls, open: true, entries: [entry] }, ...rs];
    });
    setEditing(null);
    setForm((f) => ({ ...f, text: "", completed: false }));
    flash("Report submitted.");
  };

  const startEdit = (report, entry) => {
    setEditing({ reportId: report.id, entryId: entry.id });
    setForm({
      date: report.date, cls: report.cls, chapter: entry.chapter, hour: entry.hour || "",
      text: entry.text, progress: entry.progress + "%", completed: entry.completed,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
      />

      <main className="min-h-screen bg-[#f3f5f9] px-4 py-6 font-sans text-neutral-800 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto space-y-5">
        {/* Daily report form */}
        <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900 dark:shadow-none">
          <h1 className="mb-4 text-[19px] font-bold text-neutral-900 dark:text-slate-100">
            Daily Report {editing && <span className="ml-2 text-xs font-medium text-neutral-500 dark:text-slate-400">(editing)</span>}
          </h1>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1.3fr_1.3fr_1.3fr_1fr]">
            <Field label="Date"><input className={inputCls} value={form.date} onChange={set("date")} /></Field>
            <Field label="Class">
              <select className={inputCls} value={form.cls} onChange={set("cls")}>
                {form.cls !== "A1" && form.cls !== "Remote" && (
                  <option value={form.cls}>{form.cls}</option>
                )}
                <option value="A1">A1</option>
                <option value="Remote">Remote</option>
              </select>
            </Field>
            <Field label="Chapter Name"><input className={inputCls} value={form.chapter} onChange={set("chapter")} /></Field>
            <Field label="Lesson Hour"><input className={inputCls} value={form.hour} onChange={set("hour")} /></Field>
          </div>

          <label className="mt-5 block">
            <span className="mb-1.5 block text-[13px] text-neutral-500 dark:text-slate-400">What was taught today</span>
            <textarea
              rows={4}
              value={form.text}
              onChange={set("text")}
              placeholder="Introduction to trade registration…"
              className="w-full resize-none rounded-md border border-neutral-200 bg-white p-3 text-[12px] text-neutral-800 outline-none placeholder:text-neutral-400 focus:border-[#0f2557] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
          </label>

          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-[#f1f3f8] px-5 py-5 dark:bg-slate-800">
            <span className="text-[11px] font-bold text-neutral-800 dark:text-slate-100">Chapter Completion</span>
            <input
              value={form.progress}
              onChange={set("progress")}
              aria-label="Chapter completion percentage"
              className="h-8 w-[72px] rounded-md border border-neutral-200 bg-white px-3 text-[12px] outline-none focus:border-[#0f2557] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400"
            />
            <label className="flex cursor-pointer items-center gap-2 text-[11px] text-neutral-500 dark:text-slate-400">
              <input
                type="checkbox"
                checked={form.completed}
                onChange={(e) => setForm((f) => ({ ...f, completed: e.target.checked }))}
                className="h-4 w-4 rounded-full accent-[#3fb26b]"
              />
              Mark as a Completed
            </label>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={() => flash("Draft saved.")}
              className="rounded-md border border-neutral-300 bg-white px-4 py-2 text-[11px] font-semibold text-neutral-800 hover:bg-neutral-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              Save draft
            </button>
            <button
              onClick={submit}
              className="rounded-md bg-[#0f2557] px-4 py-2 text-[11px] font-semibold text-[#e8b324] hover:opacity-90 dark:bg-blue-500 dark:text-slate-950"
            >
              {editing ? "Update report" : "Submit report"}
            </button>
            {notice && <span role="status" className="text-[11px] text-neutral-500 dark:text-slate-400">{notice}</span>}
          </div>
        </section>

        {/* Submitted reports */}
        <section className="min-h-[300px] rounded-2xl bg-white p-4 pb-10 shadow-sm dark:bg-slate-900 dark:shadow-none">
          <h2 className="mb-3 mt-1 text-[12px] font-bold text-neutral-900 dark:text-slate-100">Submitted Reports</h2>

          <div className="space-y-2">
            {reports.map((r) => (
              <div key={r.id}>
                <button
                  onClick={() => toggle(r.id)}
                  aria-expanded={r.open}
                  className="flex w-full items-center justify-between rounded-lg bg-[#0f2557] px-4 py-2.5 text-left dark:bg-blue-900"
                >
                  <span className="text-[12px] font-bold text-[#e8b324]">{r.date}</span>
                  <span className="flex items-center gap-5 text-white">
                    <span className="text-[12px] font-bold">Class: {r.cls}</span>
                    <Chevron open={r.open} />
                  </span>
                </button>

                {r.open && r.entries.length > 0 && (
                  <div className="mt-2 space-y-2 px-1">
                    {r.entries.map((e) => (
                      <div key={e.id} className="flex items-start justify-between gap-4 rounded-lg bg-[#f1f3f8] px-4 py-3 dark:bg-slate-800">
                        <div className="min-w-0">
                          <p className="flex items-center gap-2 text-[12px] font-bold text-neutral-900 dark:text-slate-100">
                            {e.chapter}
                            <button
                              onClick={() => startEdit(r, e)}
                              className="rounded bg-neutral-300 px-1.5 py-px text-[9px] font-normal text-neutral-600 hover:bg-neutral-400 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
                            >
                              edit
                            </button>
                          </p>
                          <p className="mt-1 text-[11px] leading-snug text-neutral-600 dark:text-slate-300">{e.text}</p>
                        </div>
                        <StatusPill entry={e} />
                      </div>
                    ))}
                  </div>
                )}
                {r.open && r.entries.length === 0 && (
                  <p className="px-2 py-3 text-[11px] text-neutral-500 dark:text-slate-400">No lessons reported for this day.</p>
                )}
              </div>
            ))}
          </div>
        </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
