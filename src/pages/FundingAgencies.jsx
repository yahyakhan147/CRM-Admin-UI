import { useState } from "react";
import { Home, ChevronRight, ChevronLeft, Pencil, Trash2 } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

/* ---------- sample data (replace with your API) ---------- */
const initialAgencies = [
  ["Agentur für Arbeit Berlin Mitte", "10956 Berlin", "", "Berlin-Mitte.Traeger@arbeitsagentur.de"],
  ["Agentur für Arbeit Berlin Mitte", "Charlottenstraße 87-90, 10969 Berlin", "", "Berlin-Mitte.523-Vermittlung@arbeitsagentur.de"],
  ["Agentur für Arbeit Berlin Nord", "14045 Berlin", "0800 4555500", "Berlin-Nord.223-Vermittlung@arbeitsagentur.de"],
  ["Agentur für Arbeit Berlin Nord", "König-Elisabeth-Str 49, 14059 Berlin", "", "Berlin-Nord-122-Vermittlung@arbeitsagentur.de"],
  ["Agentur für Arbeit Berlin Süd", "Sonnenallee 282, Berlin 12057", "", "Berlin-Sued.Traeger@arbeitsagentur.de"],
  ["Agentur für Arbeit Bernau", "Heinersdorfer Str. 45, 16321 Bernau", "", ""],
  ["Agentur für Arbeit Beuthstraße", "Beuthstr 7, 10117 Berlin", "", "Berlin-Mitte.525-Vermittlung@arbeitsagentur.de"],
  ["Agentur für Arbeit Eberswalde", "Bergerstr. 30, 16225 Eberswalde", "", ""],
  ["Agentur für Arbeit Frankfurt HBS", "Heinrich-von-Stephan-Str. 2, 15230 Frankfurt", "", "frankfurt-oder.traeger@arbeitsagentur.de", ""],
  ["Agentur für Arbeit Fürstenwalde", "Eisenbahnstr. 171, 15517 Fürstenwalde", "", ""],
].map(([name, address, phone, email, type = "BAFA"], id) => ({ id, name, address, phone, email, type: type || null }));

const PAGE_SIZE = 10;
const typeFilters = [["all", "All types"], ["BAFA", "BAFA"], ["none", "No type"]];

const muted = "text-slate-500 dark:text-slate-400";
const chip = "rounded-full border px-5 py-2.5 text-sm font-medium";

const Info = ({ label, value, empty }) => (
  <div className="min-w-0">
    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{label}</dt>
    <dd className={`mt-0.5 break-words text-sm ['overflow-wrap:anywhere'] ${value ? "" : muted}`}>{value || empty}</dd>
  </div>
);

export default function FundingAgencies({ onCreate, onEdit, onDelete, onMenuClick }) {
  const navigate = useNavigate();
  const [agencies, setAgencies] = useState(initialAgencies);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [asc, setAsc] = useState(true);
  const [page, setPage] = useState(1);

  const filtered = agencies
    .filter((a) => a.name.toLowerCase().includes(query.trim().toLowerCase()) && (type === "all" || (type === "none" ? !a.type : a.type === type)))
    .sort((a, b) => a.name.localeCompare(b.name, "de") * (asc ? 1 : -1));
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  const refilter = (fn) => (v) => { fn(v); setPage(1); };
  const remove = (a) => {
    if (!window.confirm(`Delete "${a.name}"?`)) return;
    setAgencies((list) => list.filter((x) => x.id !== a.id));
    onDelete?.(a);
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
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
              <Home className={`h-4 w-4 ${muted}`} /><ChevronRight className={`h-4 w-4 ${muted}`} />
              <span className="font-medium text-blue-600 dark:text-blue-400">Funding agencies</span>
            </nav>
            <h1 className="text-3xl font-bold sm:text-4xl">Funding agencies</h1>
            <p className={`mt-1 text-sm sm:text-base ${muted}`}>{filtered.length} agencies - sorted by name</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onCreate?.();
              navigate("/create-agencies");
            }}
            className="w-full rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900 sm:w-auto dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Create Agencies
          </button>
        </header>

        <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-slate-900" aria-label="Filters">
          <label htmlFor="agency-search" className="text-xs font-bold uppercase tracking-wide text-slate-600 lg:mr-2 dark:text-slate-300">Name</label>
          <input id="agency-search" type="search" value={query} onChange={(e) => refilter(setQuery)(e.target.value)} placeholder="Search by name"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 lg:max-w-sm lg:flex-1 dark:border-slate-700 dark:bg-slate-900" />
          <div className="flex flex-wrap gap-3">
            {typeFilters.map(([id, text]) => (
              <button key={id} type="button" aria-pressed={type === id} onClick={() => refilter(setType)(id)}
                className={`${chip} ${type === id ? "border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300" : "border-slate-300 dark:border-slate-700"}`}>
                {text}
              </button>
            ))}
            <button type="button" onClick={() => setAsc(!asc)} className={`${chip} border-slate-300 dark:border-slate-700`}>
              Sort: Name {asc ? "A–Z" : "Z–A"}
            </button>
          </div>
        </section>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rows.map((a) => (
            <li key={a.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${a.type ? "bg-sky-100 text-teal-800 dark:bg-sky-500/20 dark:text-sky-300" : "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300"}`}>
                  {a.type ?? "No type"}
                </span>
                <div className="flex gap-2">
                  <button type="button" aria-label={`Edit ${a.name}`} onClick={() => onEdit?.(a)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"><Pencil className="h-4 w-4" /></button>
                  <button type="button" aria-label={`Delete ${a.name}`} onClick={() => remove(a)} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-red-700 hover:bg-red-50 dark:border-slate-700 dark:text-red-400 dark:hover:bg-red-500/10"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              <h2 className="break-words font-bold">{a.name}</h2>
              <dl className="space-y-3">
                <Info label="Address" value={a.address} empty="No address" />
                <Info label="Phone" value={a.phone} empty="No phone" />
                <Info label="Email" value={a.email} empty="No email" />
              </dl>
            </li>
          ))}
        </ul>

        {rows.length === 0 && <p className={`py-16 text-center ${muted}`}>No agencies match your filters.</p>}

        <nav aria-label="Pagination" className="flex flex-wrap items-center gap-2">
          {[["Previous page", ChevronLeft, current === 1, -1], ["Next page", ChevronRight, current === pages, 1]].map(([label, Icon, disabled, step]) => (
            <button key={label} type="button" aria-label={label} disabled={disabled} onClick={() => setPage(current + step)} className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 disabled:opacity-40 dark:bg-slate-800">
              <Icon className="h-4 w-4" />
            </button>
          ))}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" aria-current={n === current ? "page" : undefined} onClick={() => setPage(n)}
              className={`h-9 w-9 rounded-lg text-sm font-bold ${n === current ? "bg-blue-950 text-white dark:bg-blue-600" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}>{n}</button>
          ))}
          <p className={`ml-2 text-sm ${muted}`}>Showing <b className="text-slate-900 dark:text-white">{rows.length ? `${start + 1}-${start + rows.length}` : 0}</b> of <b className="text-slate-900 dark:text-white">{filtered.length}</b></p>
        </nav>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
