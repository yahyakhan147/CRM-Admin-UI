import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Home, ChevronRight, ChevronLeft, Download, Plus, RotateCcw, Pencil, SlidersHorizontal, ArrowDown, ArrowUp, ChevronsUpDown, Building2, Monitor } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const A = "Admin", D = "Dozent", M = "Mitarbeiter";
// [name, initials, phone, department, function, email, permissions]
const users = [
  ["Herr Said Abdel-Fattah", "SA", "017664742223", "Weiterbildung", "Dozent", "Said.abdel-fattah@outlook.de", [D]],
  ["Tariq-Syed Ahmad", "TA", "", "Weiterbildung", "GF", "tariqsyedahmad@outlook.com", [D]],
  ["Tariq-Syed Ahmad", "TA", "015561250072", "Geschäftsführung", "Geschäftsführer", "T.S.Ahmad@sicherheitsausbildung-berlin.de", [A, D]],
  ["Jeanette Barleben", "JB", "0155 61251092", "Buchhaltung", "Office Manager", "buchhaltung@sicherheitsausbildung-berlin.de", [A, M]],
  ["Frank Behr", "FB", "", "Weiterbildung", "Bereichsleiter", "f.behr@mab-bildung.de", [A, M]],
  ["Herr Ben Crane", "BC", "", "Bildung", "Dozent", "b.crane@mab-bildung.de", [D]],
  ["Extern Freiberufler", "F", "", "Weiterbildung", "Dozent", "t.s.ahmad@mab.outlook.de", [D]],
  ["Herr Tareq Jacob Fritsch", "TJ", "01755993375", "Weiterbildung", "Dozent", "tareq.f.work@gmail.com", [D]],
  ["Eric Golembiewski", "EG", "0163 44 86 991", "Geschäftsführung", "Geschäftsführer", "e.golembiewski@sicherheitsausbildung-berlin.de", [A, D]],
  ["Onur Kabaca", "OK", "015785087359", "Geschäftsführung", "Geschäftsführer", "o.kabaca.mab@outlook.de", [A, D, M]],
].map(([name, initials, phone, department, role, email, permissions], id) => ({
  id, name, initials, phone, department, role, email, permissions, location: "", status: "Active",
}));

const blue = "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300";
const violet = "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300";
const green = "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300";
const orange = "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300";
const pink = "bg-pink-50 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300";
const avatarTones = [blue, violet, green, orange, pink];
const permissionTones = { Admin: blue, Dozent: violet, Mitarbeiter: green };

const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const outline = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold dark:border-slate-700 dark:bg-slate-900";
const field = "w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const pageBtn = "h-10 w-10 shrink-0 rounded-xl bg-slate-100 text-sm font-bold disabled:opacity-40 dark:bg-slate-800";

const emptyFilters = { name: "", email: "", department: "", role: "", location: "", permissions: "", status: "Active" };
const PAGE_SIZE = 10;
const columns = [["Name", "name"], ["Phone"], ["Department", "department"], ["Function", "role"], ["Email", "email"], ["Permissions"]];

const Avatar = ({ user }) => (
  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold ${avatarTones[user.id % 5]}`}>{user.initials}</span>
);
const Permissions = ({ list }) => (
  <div className="flex flex-wrap gap-2">
    {list.map((p) => <span key={p} className={`rounded-full px-3 py-1 text-xs font-semibold ${permissionTones[p]}`}>{p}</span>)}
  </div>
);
const Email = ({ value }) => (
  <a href={`mailto:${value}`} className="break-all text-blue-600 hover:underline dark:text-blue-400">{value}</a>
);
const Edit = ({ user, onEdit }) => (
  <button type="button" aria-label={`Edit ${user.name}`} onClick={() => onEdit?.(user)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800">
    <Pencil className="h-4 w-4" />
  </button>
);

export default function Users({ onAdd, onEdit, onExport, onMenuClick }) {
  const navigate = useNavigate();
  const [filters, setFilters] = useState(emptyFilters);
  const [sort, setSort] = useState({ key: "name", asc: true });
  const [page, setPage] = useState(1);
  const [mode, setMode] = useState("in-person");

  const setFilter = (key, value) => { setFilters((f) => ({ ...f, [key]: value })); setPage(1); };
  const activeCount = Object.values(filters).filter(Boolean).length;

  const filtered = users.filter((u) =>
    Object.entries(filters).every(([key, value]) => {
      if (!value) return true;
      if (key === "status" || key === "location") return u[key] === value;
      return String(u[key]).toLowerCase().includes(value.toLowerCase());
    })
  );
  // Default order is the API order (by last name in this data)
  const sorted = [...filtered].sort((a, b) =>
    sort.key === "name" ? (sort.asc ? a.id - b.id : b.id - a.id)
      : a[sort.key].localeCompare(b[sort.key], "de") * (sort.asc ? 1 : -1)
  );
  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const rows = sorted.slice(start, start + PAGE_SIZE);
  const sortBy = (key) => { setSort((s) => ({ key, asc: s.key === key ? !s.asc : true })); setPage(1); };
  const locations = [...new Set(users.map((u) => u.location).filter(Boolean))];
  const openUser = (user) => navigate("/user-details", { state: { user } });

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Student! You’re doing great."
        onMenuClick={onMenuClick}
      />

<div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-sm ${muted}`}>
              <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Users
            </nav>
            <h1 className="text-3xl font-bold sm:text-4xl">Users</h1>
          </div>
          <div className="flex gap-3">
            <button type="button" className={outline} onClick={() => onExport?.(sorted)}><Download className="h-4 w-4" />Export</button>
            <button type="button" onClick={() => {
              onAdd?.();
              navigate("/create-user");
            }} className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white dark:bg-blue-600">
              <Plus className="h-4 w-4" />User
            </button>
          </div>
        </header>

        <div className="grid grid-cols-2 rounded-2xl bg-slate-200/70 p-1 sm:w-96 dark:bg-slate-800">
          {[["in-person", "In-Person", Building2], ["online", "Online", Monitor]].map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              aria-pressed={mode === id}
              className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${
                mode === id ? "bg-blue-950 text-white dark:bg-indigo-600" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-3 text-lg font-bold">
              Filters <span className={`rounded-full px-3 py-0.5 text-xs ${blue}`}>{activeCount}</span>
            </h2>
            <button type="button" onClick={() => { setFilters(emptyFilters); setPage(1); }} className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 dark:bg-red-500/15 dark:text-red-400">
              <RotateCcw className="h-4 w-4" />Reset
            </button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {[["name", "Name"], ["email", "Email"], ["department", "Department"], ["role", "Function"]].map(([key, label]) => (
              <input key={key} value={filters[key]} onChange={(e) => setFilter(key, e.target.value)} placeholder={label} aria-label={label} className={field} />
            ))}
            <select value={filters.location} onChange={(e) => setFilter("location", e.target.value)} aria-label="Location" className={field}>
              <option value="">Location</option>
              {locations.map((l) => <option key={l}>{l}</option>)}
            </select>
            <input value={filters.permissions} onChange={(e) => setFilter("permissions", e.target.value)} placeholder="Permission Group" aria-label="Permission Group" className={field} />
            <select value={filters.status} onChange={(e) => setFilter("status", e.target.value)} aria-label="Status" className={field}>
              <option value="">All statuses</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </section>

        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              All users <span className={`rounded-full px-3 py-0.5 text-sm ${blue}`}>{filtered.length}</span>
            </h2>
            <button type="button" className={outline}><SlidersHorizontal className="h-4 w-4" />Display</button>
          </div>

          {/* Table: extra-large screens */}
          <div className="mt-4 hidden overflow-x-auto xl:block">
            <table className="w-full text-left text-sm">
              <thead className={`bg-slate-50 dark:bg-slate-800 ${muted}`}>
                <tr>
                  {columns.map(([label, key]) => {
                    const Icon = sort.key !== key ? ChevronsUpDown : sort.asc ? ArrowDown : ArrowUp;
                    return (
                      <th key={label} className="p-3" aria-sort={key && sort.key === key ? (sort.asc ? "ascending" : "descending") : undefined}>
                        {key ? (
                          <button type="button" onClick={() => sortBy(key)} className="inline-flex items-center gap-2 font-semibold">
                            {label}<Icon className="h-4 w-4" />
                          </button>
                        ) : label}
                      </th>
                    );
                  })}
                  <th className="p-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {rows.map((u) => (
                  <tr
                    key={u.id}
                    onClick={() => openUser(u)}
                    onKeyDown={(event) => {
                      if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        openUser(u);
                      }
                    }}
                    tabIndex={0}
                    role="link"
                    className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="p-3"><div className="flex items-center gap-3 font-semibold"><Avatar user={u} />{u.name}</div></td>
                    <td className="whitespace-nowrap p-3">{u.phone || "-"}</td>
                    <td className="p-3">{u.department}</td>
                    <td className="p-3">{u.role}</td>
                    <td className="max-w-[18rem] p-3"><Email value={u.email} /></td>
                    <td className="p-3"><Permissions list={u.permissions} /></td>
                    <td className="p-3" onClick={(event) => event.stopPropagation()}><Edit user={u} onEdit={onEdit} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: smaller screens */}
          <ul className="mt-4 grid gap-3 md:grid-cols-2 xl:hidden">
            {rows.map((u) => (
              <li
                key={u.id}
                onClick={() => openUser(u)}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    openUser(u);
                  }
                }}
                tabIndex={0}
                role="link"
                className="min-w-0 cursor-pointer space-y-3 rounded-2xl border border-slate-200 p-4 text-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/50"
              >
                <div className="flex items-center gap-3">
                  <Avatar user={u} />
                  <p className="min-w-0 flex-1 break-words font-semibold">{u.name}</p>
                  <div onClick={(event) => event.stopPropagation()}><Edit user={u} onEdit={onEdit} /></div>
                </div>
                <p className={muted}>{u.department} · {u.role}</p>
                <p>{u.phone || "-"}</p>
                <p><Email value={u.email} /></p>
                <Permissions list={u.permissions} />
              </li>
            ))}
          </ul>

          {rows.length === 0 && <p className={`py-10 text-center ${muted}`}>No users match these filters.</p>}

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)} className={pageBtn}><ChevronLeft className="mx-auto h-4 w-4" /></button>
            <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)} className={pageBtn}><ChevronRight className="mx-auto h-4 w-4" /></button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" onClick={() => setPage(n)} aria-current={n === page ? "page" : undefined} className={n === page ? "h-10 w-10 rounded-xl bg-blue-950 text-sm font-bold text-white dark:bg-blue-600" : pageBtn}>{n}</button>
            ))}
            <p className={`ml-2 text-sm ${muted}`}>
              Showing <b>{rows.length ? `${start + 1}-${start + rows.length}` : 0}</b> of <b>{filtered.length}</b>
            </p>
          </div>
        </section>
      </div>
    </div>

      <section className="mt-8">
        <Footer />
      </section>
    </>
  );
}
