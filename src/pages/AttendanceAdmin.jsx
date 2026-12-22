import { useEffect, useRef, useState } from "react";
import { Building2, Monitor, Clock, MapPin, Library, ChevronDown, Check, Repeat } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

/* ---------- sample data (replace with your API) ---------- */
const session = { title: "Sachkundeprüfung §34a GewO (IHK-Vorbereitung)", time: "08:00–16:00", room: "Raum A1" };
const dates = ["15 Nov 2026", "14 Nov 2026", "13 Nov 2026"];
const period = "1 Nov 2026 to 30 Jan 2027";
const people = { LF: ["Lena Fischer", 95], MY: ["Murat Yilmaz", 85], SR: ["Sofia Rossi", 55], JW: ["Jonas Weber", 90], AH: ["Amina Hassan", 65] };
const initialRows = [
  ["LF", "Present"], ["MY", "Present"], ["SR", "Present"], ["JW", "Present"], ["LF", "Completed"], ["MY", "Completed"], ["SR", "Sick"],
  ["JW", "Absent"], ["JW", "Sick"], ["LF", "Late"], ["MY", "Present"], ["SR", "Sick"], ["JW", "Sick"], ["AH", "Pending"],
].map(([key, status], id) => ({ id, initials: key, name: people[key][0], rate: people[key][1], status }));

/* ---------- styles ---------- */
const muted = "text-slate-500 dark:text-slate-400";
const dot = { Present: "bg-green-500", Absent: "bg-red-500", Sick: "bg-orange-500", Late: "bg-blue-500", Completed: "bg-green-600", Pending: "bg-amber-600" };
// Options you can pick, as [value, label]
const options = [["Present", "Present"], ["Absent", "Absent"], ["Sick", "Sick (K)"], ["Late", "Late"]];

function StatusMenu({ student, onChange, onMove }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label={`Status for ${student.name}: ${student.status}`} onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-xs font-semibold hover:bg-slate-50 sm:w-40 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800">
        <span className={`h-2 w-2 shrink-0 rounded-full ${dot[student.status] ?? "bg-slate-400"}`} />
        <span className="flex-1">{student.status}</span>
        <ChevronDown className={`h-4 w-4 transition-transform ${muted} ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-20 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 text-sm shadow-xl dark:border-slate-700 dark:bg-slate-800">
          {options.map(([value, label]) => (
            <button key={value} role="menuitem" type="button" onClick={() => { onChange(value); setOpen(false); }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-700 ${student.status === value ? "bg-slate-100 dark:bg-slate-700" : ""}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${dot[value]}`} />{label}
              {student.status === value && <Check className="ml-auto h-4 w-4 text-green-600" />}
            </button>
          ))}
          <button role="menuitem" type="button" onClick={() => { onMove?.(student); setOpen(false); }}
            className="mt-1 flex w-full items-center gap-3 rounded-lg border-t border-slate-200 px-3 py-2 text-left text-indigo-600 hover:bg-slate-100 dark:border-slate-700 dark:text-indigo-300 dark:hover:bg-slate-700">
            <Repeat className="h-4 w-4" />Move to another room
          </button>
        </div>
      )}
    </div>
  );
}

export default function AttendanceAdmin({ onStatusChange, onMove, onDateChange, onMenuClick }) {
  const [mode, setMode] = useState("in-person");
  const [date, setDate] = useState(dates[0]);
  const [rows, setRows] = useState(initialRows);
  const list = mode === "in-person" ? rows : [];

  const setStatus = (student, status) => {
    setRows((rs) => rs.map((r) => (r.id === student.id ? { ...r, status } : r)));
    onStatusChange?.(student, status);
  };

  return (
    <>
    <Topbar
                title="Welcome, Fatima"
                subtitle="Student! You’re doing great."
                onMenuClick={onMenuClick}
              />
    <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <h1 className="text-3xl font-bold sm:text-4xl">Attendance</h1>

        <section className="flex items-center gap-4 rounded-3xl border border-green-200 bg-green-50 p-4 sm:p-5 dark:border-green-500/30 dark:bg-green-500/10">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-green-600 dark:bg-slate-900 dark:text-green-400"><Library className="h-6 w-6" /></span>
          <div className="min-w-0">
            <h2 className="break-words font-bold">{session.title}</h2>
            <p className="mt-1.5 flex flex-wrap gap-2 text-xs">
              {[[Clock, session.time], [MapPin, session.room]].map(([Icon, text]) => (
                <span key={text} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 dark:bg-slate-900"><Icon className="h-3.5 w-3.5" />{text}</span>
              ))}
            </p>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1 sm:w-80 dark:border-slate-800 dark:bg-slate-900">
            {[["in-person", "In-person", Building2], ["online", "Online", Monitor]].map(([id, label, Icon]) => (
              <button key={id} type="button" onClick={() => setMode(id)} aria-pressed={mode === id}
                className={`inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${mode === id ? "bg-blue-950 text-white dark:bg-blue-600" : muted}`}>
                <Icon className="h-4 w-4" />{label}
              </button>
            ))}
          </div>
          <div className="relative sm:w-96 lg:w-[34rem]">
            <select value={date} aria-label="Date" onChange={(e) => { setDate(e.target.value); onDateChange?.(e.target.value); }}
              className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:[color-scheme:dark]">
              {dates.map((d) => <option key={d}>{d}</option>)}
            </select>
            <ChevronDown className={`pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 ${muted}`} />
          </div>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className={`hidden rounded-t-3xl border-b border-slate-200 px-6 py-4 text-[11px] font-semibold uppercase tracking-wider md:grid md:grid-cols-[1.5fr_1fr_auto] md:gap-6 dark:border-slate-800 ${muted}`} aria-hidden="true">
            <span>Student</span><span>Attendance rate</span><span className="w-40 text-center">Status</span>
          </div>

          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {list.map((s) => (
              <li key={s.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-4 sm:px-6 md:grid-cols-[1.5fr_1fr_auto] md:gap-6">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{s.initials}</span>
                  <div className="min-w-0"><p className="truncate font-semibold">{s.name}</p><p className={`text-xs ${muted}`}>{period}</p></div>
                </div>
                <div className="col-span-2 row-start-2 flex items-center gap-3 md:col-span-1 md:row-start-auto">
                  <b className="w-7 shrink-0 text-lg">{s.rate}</b>
                  <div className="h-2 max-w-[8rem] flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" role="img" aria-label={`Attendance rate ${s.rate}%`}>
                    <div className="h-full rounded-full bg-green-600" style={{ width: `${s.rate}%` }} />
                  </div>
                </div>
                <div className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto">
                  <StatusMenu student={s} onChange={(status) => setStatus(s, status)} onMove={onMove} />
                </div>
              </li>
            ))}
          </ul>
          {list.length === 0 && <p className={`py-16 text-center ${muted}`}>No online attendance for this date.</p>}
        </section>
      </div>
    </div>
    <Footer />
    </>
  
  );
}
