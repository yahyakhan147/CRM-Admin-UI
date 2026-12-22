import { useState } from "react";
import { Home, ChevronRight, ChevronLeft, ChevronDown, Pencil } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

/* ---------- sample data: one page of results (replace with your API data) ---------- */
const course = (code, status, program, participants, confirmed, start, end) => ({ code, status, program, participants, confirmed, capacity: 12, start, end, type: "BGS", archived: false });
const E = "Sachkunde §34a GewO - Erweiterungskurs";
const sampleCourses = [
  course("EK-PG-WSK-11-2026", "Active", E, 1, 1, "30.11.2026", "09.04.2027"),
  course("EK-PG-WSK-09-26", "Active", E, 1, 1, "28.09.2026", "02.02.2027"),
  course("EK-PG-09-2026", "Active", E, 2, 2, "30.09.2026", "21.01.2027"),
  course("EK-PG-11-2026", "Active", E, 10, 10, "30.11.2026", "24.03.2027"),
  course("FS-09-2026", "Active", "Sachkunde §34a GewO mit PKW Führerschein", 1, 1, "28.09.2026", "28.12.2026"),
  course("EK-11-2026", "Active", E, 1, 1, "30.11.2026", "26.02.2027"),
  course("GK-PG-10-2026", "Active", "Sachkunde §34a GewO - Grundkurs", 2, 2, "26.10.2026", "19.01.2027"),
  course("WSK-12-2026", "Planned", "Waffensachkunde §7 WaffG", 1, 1, "31.12.2026", "14.01.2027"),
  course("EK-12-26", "Planned", E, 1, 1, "28.12.2026", "30.03.2027"),
  course("EK-PG-12-26", "Planned", E, 2, 2, "28.12.2026", "22.04.2027"),
];

const groups = [
  ["Active", { wrap: "bg-emerald-100/70 dark:bg-emerald-950/40", dot: "bg-teal-700", bar: "bg-teal-700", count: "text-teal-800 dark:text-teal-300" }],
  ["Planned", { wrap: "bg-[#F3E8D6] dark:bg-orange-500/20", dot: "bg-[#B7791F]", bar: "bg-[#B7791F]", count: "text-[#B7791F] dark:text-[#F3E8D6]" }],
  ["Finished", { wrap: "bg-slate-200/70 dark:bg-slate-800/60", dot: "bg-slate-600", bar: "bg-slate-600", count: "text-slate-700 dark:text-slate-300" }],
];

const muted = "text-slate-500 dark:text-slate-400";
const unique = (key) => [...new Set(sampleCourses.map((c) => c[key]))];

const pageList = (page, pages) => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "…", pages];
  if (page >= pages - 3) return [1, "…", ...Array.from({ length: 5 }, (_, i) => pages - 4 + i)];
  return [1, "…", page - 1, page, page + 1, "…", pages];
};

function FilterSelect({ label, value, options, onChange }) {
  return (
    <div className="relative min-w-0">
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}
        className={`w-full appearance-none rounded-full border border-slate-300 bg-white py-3 pl-5 pr-11 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:[color-scheme:dark] ${value ? "" : muted}`}>
        <option value="">{label}</option>
        {options.map((o) => <option key={o} value={o} className="text-slate-900">{o}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2" />
    </div>
  );
}

function CourseCard({ c, tone, onEdit }) {
  return (
    <li className="rounded-2xl bg-white p-4 shadow-sm sm:p-5 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-sky-100 px-2.5 py-1 text-[11px] font-bold text-sky-700 dark:bg-sky-500/20 dark:text-sky-300">{c.type}</span>
        <h3 className="min-w-0 flex-1 break-words font-bold">{c.code}</h3>
        <button type="button" aria-label={`Edit ${c.code}`} onClick={() => onEdit?.(c)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><Pencil className="h-4 w-4" /></button>
      </div>
      <p className={`mt-3 text-sm ${muted}`}>{c.program}</p>
      <div className="mt-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-wide">
        <span className="text-slate-600 dark:text-slate-300">Participants</span>
        <span className="text-sm normal-case">{c.participants} / {c.confirmed} ({c.capacity})</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="img" aria-label={`${c.participants} of ${c.capacity} places taken`}>
        <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${Math.min(100, (c.participants / c.capacity) * 100)}%` }} />
      </div>
      <div className="mt-4 flex items-end gap-3 text-sm">
        <div><p className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">Start</p><p>{c.start}</p></div>
        <span aria-hidden="true" className="mb-2 min-w-4 flex-1 border-b-2 border-dotted border-slate-300 dark:border-slate-600" />
        <div className="text-right"><p className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">End</p><p>{c.end}</p></div>
      </div>
    </li>
  );
}

function Group({ name, tone, items, onEdit, className = "", cols = "" }) {
  return (
    <section className={`rounded-3xl p-4 sm:p-5 ${tone.wrap} ${className}`} aria-label={name}>
      <h2 className="flex items-center gap-3 text-xl font-bold">
        <span className={`h-3 w-3 rounded-full ${tone.dot}`} />{name}
        <span className={`rounded-full bg-white px-3 py-0.5 text-sm dark:bg-slate-900 ${tone.count}`}>{items.length}</span>
      </h2>
      {items.length ? (
        <ul className={`mt-4 grid gap-4 ${cols}`}>{items.map((c) => <CourseCard key={c.code} c={c} tone={tone} onEdit={onEdit} />)}</ul>
      ) : (
        <div className="mt-4 rounded-2xl border-2 border-dashed border-slate-400/50 px-4 py-10 text-center">
          <p className="font-semibold">No {name.toLowerCase()} courses on this page</p>
          <p className={`mt-2 text-sm ${muted}`}>Completed courses will appear here.</p>
        </div>
      )}
    </section>
  );
}

export default function CoursesAdmin({ courses = sampleCourses, total = 175, pageSize = 10, initialPage = 2, onPageChange, onFilterChange, onEdit, onMenuClick }) {
  const [filters, setFilters] = useState({ status: "", program: "", start: "", end: "", archived: "" });
  const [page, setPage] = useState(initialPage);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);

  const setFilter = (key) => (value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onFilterChange?.(next);
  };
  const go = (n) => { setPage(n); onPageChange?.(n); };

  const visible = courses.filter((c) =>
    (!filters.status || c.status === filters.status) && (!filters.program || c.program === filters.program) &&
    (!filters.start || c.start === filters.start) && (!filters.end || c.end === filters.end) &&
    (!filters.archived || (filters.archived === "Archived") === c.archived));
  const byStatus = (s) => visible.filter((c) => c.status === s);

  return (
    <>
    <Topbar
                title="Welcome, Fatima"
                subtitle="Student! You’re doing great."
                onMenuClick={onMenuClick}
              />
    
    <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <header>
          <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-sm ${muted}`}><Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Courses</nav>
          <h1 className="text-3xl font-bold sm:text-4xl">Courses</h1>
          <p className={`mt-1 text-sm ${muted}`}>{total} courses - showing {from}-{to}, groups by status (Active - Planned - Finished)</p>
        </header>

        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-slate-900" aria-label="Filters">
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-600 lg:mr-2 dark:text-slate-300">Filter</h2>
          <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <FilterSelect label="Status" value={filters.status} options={groups.map(([n]) => n)} onChange={setFilter("status")} />
            <FilterSelect label="Program" value={filters.program} options={unique("program")} onChange={setFilter("program")} />
            <FilterSelect label="Start date" value={filters.start} options={unique("start")} onChange={setFilter("start")} />
            <FilterSelect label="End date" value={filters.end} options={unique("end")} onChange={setFilter("end")} />
            <FilterSelect label="Archived" value={filters.archived} options={["Archived", "Not archived"]} onChange={setFilter("archived")} />
          </div>
        </section>

        <div className="grid items-start gap-5 lg:grid-cols-3">
          <Group name="Active" tone={groups[0][1]} items={byStatus("Active")} onEdit={onEdit} className="lg:col-span-2" cols="sm:grid-cols-2" />
          <div className="space-y-5">
            <Group name="Planned" tone={groups[1][1]} items={byStatus("Planned")} onEdit={onEdit} />
            <Group name="Finished" tone={groups[2][1]} items={byStatus("Finished")} onEdit={onEdit} />
          </div>
        </div>

        <nav aria-label="Pagination" className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
          <div><p className="text-sm font-bold">Showing {from}–{to} of {total}</p><p className={`text-sm ${muted}`}>Page {page} of {pages}</p></div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => go(page - 1)} className="grid h-11 w-11 place-items-center rounded-xl border border-slate-300 disabled:opacity-40 dark:border-slate-700"><ChevronLeft className="h-4 w-4" /></button>
            {pageList(page, pages).map((n, i) => n === "…" ? (
              <span key={`gap-${i}`} aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl border border-slate-300 dark:border-slate-700">…</span>
            ) : (
              <button key={n} type="button" aria-current={n === page ? "page" : undefined} onClick={() => go(n)}
                className={`h-11 w-11 rounded-xl border text-sm font-medium ${n === page ? "border-blue-950 bg-blue-950 text-white dark:border-blue-600 dark:bg-blue-600" : "border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"}`}>{n}</button>
            ))}
            <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => go(page + 1)} className="grid h-11 w-11 place-items-center rounded-xl border border-slate-300 disabled:opacity-40 dark:border-slate-700"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </nav>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
