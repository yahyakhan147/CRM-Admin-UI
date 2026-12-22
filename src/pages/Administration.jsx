import { useState } from "react";
import {
  Building2, Monitor, Users, CircleAlert, Clock, CircleCheck,
  BookOpen, Calendar, ChevronLeft, ChevronRight,
} from "lucide-react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

export default function Administration({ onMenuClick }) {
  
  // Full class strings, so Tailwind can detect them at build time.
  const tones = {
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    sky: "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300",
    violet: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
    emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    red: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  };
  
  const card = "group rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-violet-50 hover:shadow-lg hover:shadow-violet-100/80 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-500/50 dark:hover:bg-slate-800 dark:hover:shadow-violet-950/40";
  const muted = "text-slate-500 dark:text-slate-400";
  
  const stats = [
    { title: "Missing Reports", value: 2, unit: "reports", note: "3 of 5 teacher reports submitted", icon: CircleAlert, tone: "red", badge: "Action needed" },
    { title: "IHK Pending", value: 14, unit: "students", note: "Course completed — exam appointment still to be booked", icon: Clock, tone: "amber", badge: "Pending" },
    { title: "IHK Confirmed", value: 9, unit: "students", note: "IHK exam appointment already booked", icon: CircleCheck, tone: "emerald", badge: "Confirmed" },
    { title: "Active Courses", value: 5, unit: "courses", note: "Classes running at the institute", icon: BookOpen, tone: "sky" },
    { title: "Future Participants", value: 38, unit: "students", note: "Enrolled for upcoming batches", icon: Calendar, tone: "violet" },
  ];
  
  const courses = [
    { code: "EK-09-2026", teacher: "Anna Müller", students: 18, submitted: true, tone: "indigo" },
    { code: "EK-11-2026", teacher: "Hassan Raza", students: 16, submitted: true, tone: "sky" },
    { code: "EK-PG-11-2026", teacher: "Sara Khan", students: 19, submitted: false, tone: "violet" },
    { code: "EK-PG-08-2026", teacher: "Bilal Ahmed", students: 17, submitted: true, tone: "emerald" },
    { code: "EK-PG-WSK-08-2026", teacher: "Maria Schmidt", students: 16, submitted: false, tone: "amber" },
  ];
  const dates = "28-09-2026 - 23-12-26";
  
  const Badge = ({ tone, children }) => (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
  
  const IconBox = ({ icon: Icon, tone, round = "rounded-xl" }) => (
    <div className={`grid h-12 w-12 shrink-0 place-items-center ${round} ${tones[tone]}`}>
      <Icon className="h-6 w-6" aria-hidden="true" />
    </div>
  );
  
  const Teacher = ({ name, tone }) => (
    <div className="flex items-center gap-3">
      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold ${tones[tone]}`}>
        {name.split(" ").map((n) => n[0]).join("")}
      </div>
      <span className="font-medium">{name}</span>
    </div>
  );
  
  const StudentCount = ({ n }) => (
    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold dark:bg-slate-800">
      <Users className={`h-4 w-4 ${muted}`} aria-hidden="true" />
      {n} students
    </span>
  );
  
  const Report = ({ ok }) => <Badge tone={ok ? "emerald" : "red"}>{ok ? "Submitted" : "Missing"}</Badge>;
  
  const CourseName = ({ course }) => (
    <div className="flex items-center gap-3">
      <IconBox icon={BookOpen} tone={course.tone} />
      <div className="min-w-0">
        <p className="break-words font-semibold">{course.code}</p>
        <p className={`text-sm ${muted}`}>{dates}</p>
      </div>
    </div>
  );

    const [mode, setMode] = useState("in-person");
    const active = 86;
    const total = 112;
    const percent = Math.round((active / total) * 100);
  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Student! You’re doing great."
        onMenuClick={onMenuClick}
      />

      <div className="min-h-screen bg-slate-50 p-4 text-slate-900 sm:p-6 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Toolbar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="grid grid-cols-2 rounded-2xl bg-slate-200/70 p-1 sm:w-96 dark:bg-slate-800">
              {[["in-person", "In-person", Building2], ["online", "Online", Monitor]].map(([id, label, Icon]) => (
                <button
                  key={id}
                  onClick={() => setMode(id)}
                  aria-pressed={mode === id}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
                    mode === id ? "bg-blue-950 text-white dark:bg-indigo-600" : muted
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
            <p className={`flex-1 text-sm sm:text-base ${muted}`}>
              Showing students who {mode === "online" ? "attend classes online" : "attend classes at the institute"}
            </p>
          </div>

            <>
              {/* Stat cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                <div className="group rounded-2xl border border-violet-300 bg-gradient-to-br from-violet-100 to-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-400 hover:bg-violet-50 hover:shadow-lg hover:shadow-violet-100/80 dark:border-violet-500/40 dark:from-violet-950 dark:to-slate-900 dark:hover:border-violet-400 dark:hover:bg-slate-800 dark:hover:shadow-violet-950/40">
                  <div className="flex items-center gap-4">
                    <IconBox icon={Users} tone="indigo" />
                    <h3 className="text-lg font-semibold">Active Students</h3>
                  </div>
                  <div className="mt-4 flex divide-x divide-violet-200 dark:divide-slate-700">
                    <div className="pr-6">
                      <p className={`text-sm ${muted}`}>Active</p>
                      <p className="text-5xl font-bold text-blue-950 dark:text-white">{active}</p>
                    </div>
                    <div className="pl-6">
                      <p className={`text-sm ${muted}`}>Total participants</p>
                      <p className="text-5xl font-bold text-slate-600 dark:text-slate-300">{total}</p>
                    </div>
                  </div>
                  <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-violet-200 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-950 to-violet-500 dark:from-indigo-500 dark:to-violet-400" style={{ width: `${percent}%` }} />
                  </div>
                  <p className={`mt-3 text-sm ${muted}`}>{percent}% of participants are currently active</p>
                </div>

                {stats.map((s) => (
                  <div key={s.title} className={`p-6 ${card}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <IconBox icon={s.icon} tone={s.tone} />
                      <h3 className="flex-1 text-lg font-semibold">{s.title}</h3>
                      {s.badge && <Badge tone={s.tone}>{s.badge}</Badge>}
                    </div>
                    <p className="mt-6">
                      <span className="mr-3 text-5xl font-bold">{s.value}</span>
                      <span className={muted}>{s.unit}</span>
                    </p>
                    <p className={`mt-4 text-sm ${muted}`}>{s.note}</p>
                  </div>
                ))}
              </div>

              {/* Active courses */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-3 p-4 sm:p-6">
                  <div>
                    <h2 className="text-xl font-bold sm:text-2xl">Active Courses</h2>
                    <p className={`text-sm ${muted}`}>5 classes running at the institute</p>
                  </div>
                  <button className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold ${tones.indigo}`}>View all</button>
                </div>

                {/* Table: tablet and up */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-left">
                    <thead className={`bg-slate-100 text-xs uppercase tracking-wider dark:bg-slate-800 ${muted}`}>
                      <tr>
                        {["Class", "Teacher", "Students", "Report"].map((h) => (
                          <th key={h} className="px-6 py-3 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {courses.map((c) => (
                        <tr key={c.code} className="even:bg-slate-50 transition-colors hover:bg-violet-50 dark:even:bg-slate-800/40 dark:hover:bg-slate-800">
                          <td className="px-6 py-4"><CourseName course={c} /></td>
                          <td className="px-6 py-4"><Teacher name={c.teacher} tone={c.tone} /></td>
                          <td className="px-6 py-4"><StudentCount n={c.students} /></td>
                          <td className="px-6 py-4"><Report ok={c.submitted} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Cards: mobile */}
                <div className="divide-y divide-slate-200 border-t border-slate-200 md:hidden dark:divide-slate-800 dark:border-slate-800">
                  {courses.map((c) => (
                    <div key={c.code} className="space-y-3 p-4 transition-colors hover:bg-violet-50 dark:hover:bg-slate-800">
                      <CourseName course={c} />
                      <Teacher name={c.teacher} tone={c.tone} />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <StudentCount n={c.students} />
                        <Report ok={c.submitted} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination (single page) */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className={`text-xs ${muted}`}>Showing 1–5 of 5 classes</p>
                <div className="flex gap-2">
                  <button disabled aria-label="Previous page" className="rounded-lg bg-slate-200 p-2 opacity-50 dark:bg-slate-800">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button aria-current="page" className="h-8 w-8 rounded-lg bg-blue-950 text-xs font-bold text-white dark:bg-indigo-600">1</button>
                  <button disabled aria-label="Next page" className="rounded-lg bg-slate-200 p-2 opacity-50 dark:bg-slate-800">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
        </div>
      </div>

      <section>
        <Footer />
      </section>
    </>
  );
}
