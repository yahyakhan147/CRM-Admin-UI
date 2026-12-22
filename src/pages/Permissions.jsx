import { useState } from "react";
import { Home, ChevronRight, Search } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

const actions = ["View", "Create", "Edit", "Delete", "Manage"];
const modules = [
  ["Dashboard", "View business overview and key metrics"],
  ["Students", "Student profiles and records"],
  ["Employees", "Employee accounts and details"],
  ["Classes & Courses", "Class schedules and course setup"],
  ["Attendance", "Daily attendance and corrections"],
  ["Products", "Courses & offers"],
  ["Reports", "Operational and performance reports"],
];

// Permissions are listed per module in the order of `actions`: 1 = allowed
const grid = (rows) => Object.fromEntries(modules.map(([name], i) => [name, rows[i].map(Boolean)]));
const viewOnly = grid(modules.map((_, i) => [i === 0 ? 1 : 0, 0, 0, 0, 0]));

// Sample data; only Sarah's permissions come from the design
const initialEmployees = [
  { id: 1, name: "Sarah Ahmed", initials: "SA", title: "Branch Manager", branch: "Lahore Main Branch", tag: "Manager", custom: true, updated: "Today, 10:42 AM",
    permissions: grid([[1, 0, 0, 0, 0], [1, 1, 1, 0, 1], [1, 1, 1, 0, 1], [1, 1, 1, 0, 1], [1, 1, 1, 0, 0], [1, 0, 0, 0, 0], [1, 1, 0, 0, 0]]) },
  { id: 2, name: "Ali Malik", initials: "AM", title: "Receptionist", branch: "Lahore Main Branch", tag: "Sales", permissions: viewOnly },
  { id: 3, name: "Fatima Khan", initials: "FK", title: "Teacher", branch: "Lahore Main Branch", tag: "Teacher", permissions: viewOnly },
  { id: 4, name: "Usman Hassan", initials: "UH", title: "Quality Manager", branch: "Lahore Main Branch", tag: "Manager", permissions: viewOnly },
  { id: 5, name: "Zara Noor", initials: "ZN", title: "Teacher", branch: "Lahore Main Branch", tag: "Teacher", permissions: viewOnly },
  { id: 6, name: "Hamza Khalid", initials: "HK", title: "Receptionist", branch: "Lahore Main Branch", tag: "Sales", permissions: viewOnly },
];

const stats = [
  ["Employees", 24, "Across all branches"],
  ["Custom access", 8, "Employees with tailored access"],
  ["Pending review", 3, "Access changes to confirm"],
];

const card = "rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const avatarTones = [
  "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300",
  "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
];
const rowGrid = "md:grid md:grid-cols-[minmax(0,1fr)_repeat(5,4.5rem)] md:items-center lg:grid-cols-[minmax(0,1fr)_repeat(5,5rem)]";

const clone = (p) => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, [...v]]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export default function Permissions ({ onSave, onMenuClick }) {
  const [employees, setEmployees] = useState(initialEmployees);
  const [selectedId, setSelectedId] = useState(1);
  const [draft, setDraft] = useState(() => clone(initialEmployees[0].permissions));
  const [query, setQuery] = useState("");

  const selected = employees.find((e) => e.id === selectedId);
  const dirty = !same(draft, selected.permissions);
  const list = employees.filter((e) => `${e.name} ${e.title} ${e.tag}`.toLowerCase().includes(query.trim().toLowerCase()));

  const select = (emp) => {
    if (emp.id === selectedId) return;
    if (dirty && !window.confirm("Discard unsaved changes?")) return;
    setSelectedId(emp.id);
    setDraft(clone(emp.permissions));
  };

  const toggle = (module, index) =>
    setDraft((d) => ({ ...d, [module]: d[module].map((v, i) => (i === index ? !v : v)) }));

  const save = () => {
    const updated = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setEmployees((list) => list.map((e) => (e.id === selectedId ? { ...e, permissions: clone(draft), custom: true, updated: `Today, ${updated}` } : e)));
    onSave?.(selectedId, draft);
  };

  return (
    <>
    <Topbar
      title="Welcome, Fatima"
      subtitle="Student! You’re doing great."
      onMenuClick={onMenuClick}
      />
    <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-6">
        <header>
          <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-sm ${muted}`}>
            <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Permissions
          </nav>
          <h1 className="text-3xl font-bold sm:text-4xl">Permissions</h1>
          <p className={`mt-1 text-sm sm:text-base ${muted}`}>Control what each employee can view, create, edit, and manage.</p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {stats.map(([label, value, note]) => (
            <div key={label} className={`${card} p-5`}>
              <p className={`text-sm ${muted}`}>{label}</p>
              <p className="mt-2 text-3xl font-bold">{value}</p>
              <p className={`mt-2 text-xs ${muted}`}>{note}</p>
            </div>
          ))}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {/* Employees */}
          <section className={`${card} p-5 sm:p-6`}>
            <h2 className="text-xl font-bold">Employees</h2>
            <p className={`text-sm ${muted}`}>24 total</p>
            <label className="mt-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-800">
              <Search className={`h-4 w-4 shrink-0 ${muted}`} />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search employees..." aria-label="Search employees"
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400" />
            </label>
            <ul className="mt-4 max-h-96 space-y-1 overflow-y-auto lg:max-h-[34rem]">
              {list.map((e, i) => {
                const active = e.id === selectedId;
                return (
                  <li key={e.id}>
                    <button type="button" onClick={() => select(e)} aria-pressed={active}
                      className={`flex w-full items-center gap-4 rounded-2xl p-3 text-left ${active ? "bg-blue-100 dark:bg-blue-500/15" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-xs font-bold ${avatarTones[(e.id - 1) % 4]}`}>{e.initials}</span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{e.name}</span>
                        <span className={`block truncate text-xs ${muted}`}>{e.title}</span>
                        <span className="block text-xs font-medium text-blue-600 dark:text-blue-400">{e.tag}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {list.length === 0 && <p className={`py-6 text-center text-sm ${muted}`}>No employees found.</p>}
          </section>

          {/* Module access */}
          <section className={`${card} p-5 sm:p-8 lg:col-span-2`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="break-words text-2xl font-bold">{selected.name}</h2>
                <p className={`mt-1 text-sm ${muted}`}>{selected.title} • {selected.branch}</p>
              </div>
              <span className={`rounded-full px-4 py-2 text-xs font-bold uppercase ${selected.custom
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
                {selected.custom ? "Custom permissions" : "Role default"}
              </span>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
              <h3 className="text-lg font-bold">Module access</h3>
              <p className={`text-sm ${muted}`}>Choose the actions this employee is allowed to perform.</p>

              <div className="mt-6">
                <div className={`${rowGrid} hidden border-b border-slate-200 pb-3 text-center text-xs font-medium dark:border-slate-800 ${muted}`} aria-hidden="true">
                  <span />
                  {actions.map((a) => <span key={a}>{a}</span>)}
                </div>

                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {modules.map(([name, note]) => (
                    <li key={name} className={`${rowGrid} py-4`}>
                      <div className="min-w-0">
                        <p className="font-semibold">{name}</p>
                        <p className={`text-xs ${muted}`}>{note}</p>
                      </div>
                      <div className="mt-3 grid grid-cols-5 gap-2 md:contents">
                        {actions.map((a, i) => (
                          <label key={a} className="flex cursor-pointer flex-col items-center gap-1.5 md:justify-self-center">
                            <input type="checkbox" checked={draft[name][i]} onChange={() => toggle(name, i)} aria-label={`${a} ${name}`}
                              className="h-5 w-5 cursor-pointer accent-blue-900 dark:accent-blue-500 dark:[color-scheme:dark]" />
                            <span className={`text-[11px] md:hidden ${muted}`} aria-hidden="true">{a}</span>
                          </label>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
              <p className={`text-xs ${muted}`}>Last updated: {selected.updated}</p>
              <div className="flex gap-3">
                <button type="button" disabled={!dirty} onClick={() => setDraft(clone(selected.permissions))}
                  className="flex-1 rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium hover:bg-slate-50 disabled:opacity-50 sm:flex-none dark:border-slate-700 dark:hover:bg-slate-800">
                  Reset changes
                </button>
                <button type="button" disabled={!dirty} onClick={save}
                  className="flex-1 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-50 sm:flex-none dark:bg-blue-600 dark:hover:bg-blue-500">
                  Save permissions
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
