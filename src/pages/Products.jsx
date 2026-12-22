import { useState } from "react";
import { Home, ChevronRight, Plus, Search, ChevronDown, SlidersHorizontal, Calendar, Pencil, Copy, Trash2, ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link, useNavigate } from "react-router-dom";


// Names are as visible in the design; some were cut off there.
const initial = [
  ["Premium Guard", "Module Program", 136],
  ["Sachkunde §34a GewO - Grundkurs", "Module Program", 344],
  ["Sachkunde §34a GewO - Erweiterung", "Module Program", 504],
  ["Sachkunde §34a GewO - Schnellkurs", "Program", 240],
  ["Sachkunde §34a GewO -Online-", "Program", 248],
  ["Sachkunde §34a GewO mit PKW Führerschein", "Module Program", 519],
  ["Sicherheitskraft mit Unterrichtung §34a", "Program", 224],
  ["Waffensachkunde §7 WaffG", "Module Program", 80],
].map(([name, type, lessons], id) => ({
  id, name, type, lessons, fb: 4.0, style: "Fulltime", certifiedUntil: "13.08.2027", status: "Active",
}));

const card = "rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const field = "w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400";
const fieldBox = "flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700";
const typeTone = {
  "Module Program": "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  Program: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
};
const columns = [["Program", "name"], ["Type", "type"], ["Lessons", "lessons"], ["FB", "fb"], ["Teaching Style", "style"], ["Certified Until"]];

const Pill = ({ children, className = "" }) => (
  <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${className}`}>{children}</span>
);
const DateChip = ({ value }) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium dark:bg-slate-800">
    <Calendar className={`h-4 w-4 ${muted}`} />{value}
  </span>
);

function Actions({ product, onEdit, onDuplicate, onDelete }) {
  const btn = "grid h-10 w-10 shrink-0 place-items-center rounded-xl";
  return (
    <div className="flex gap-2">
      <button type="button" aria-label={`Edit ${product.name}`} onClick={() => onEdit?.(product)} className={`${btn} bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300`}>
        <Pencil className="h-4 w-4" />
      </button>
      <button type="button" aria-label={`Duplicate ${product.name}`} onClick={() => onDuplicate?.(product)} className={`${btn} bg-slate-100 dark:bg-slate-800`}>
        <Copy className="h-4 w-4" />
      </button>
      <button type="button" aria-label={`Delete ${product.name}`} onClick={() => onDelete(product)} className={`${btn} bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400`}>
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function Products({ onAdd, onEdit, onDuplicate, onDelete, onMenuClick }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState(initial);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState({ key: "name", asc: true });

  const openProduct = (product) =>
    navigate("/product-details", { state: { product } });

  const remove = (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setProducts((list) => list.filter((p) => p.id !== product.id));
    onDelete?.(product);
  };

  const rows = products
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()) && (!status || p.status === status))
    .sort((a, b) => {
      const [x, y] = [a[sort.key], b[sort.key]];
      const result = typeof x === "number" ? x - y : x.localeCompare(y, "de");
      return sort.asc ? result : -result;
    });

  const sortBy = (key) => setSort((s) => ({ key, asc: s.key === key ? !s.asc : true }));
  const actions = (p) => <Actions product={p} onEdit={onEdit} onDuplicate={onDuplicate} onDelete={remove} />;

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
              <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Programs
            </nav>
            <h1 className="text-3xl font-bold sm:text-4xl">Products</h1>
          </div>
          <Link to="/add-products" onClick={onAdd} className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500">
            <Plus className="h-4 w-4" />Product
          </Link>
        </header>

        <section className={`${card} p-4 sm:p-5`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <h2 className="font-bold">Filter</h2>
            <label className={`${fieldBox} sm:flex-1`}>
              <Search className={`h-5 w-5 shrink-0 ${muted}`} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Program" aria-label="Filter by program" className={field} />
            </label>
            <label className={`${fieldBox} sm:w-72`}>
              <Search className={`h-5 w-5 shrink-0 ${muted}`} />
              <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className={`${field} appearance-none dark:[color-scheme:dark]`}>
                <option value="">Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
              <ChevronDown className={`h-4 w-4 shrink-0 ${muted}`} />
            </label>
          </div>
        </section>

        <section className={`${card} p-4 sm:p-8`}>
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-3 text-xl font-bold">
              All products
              <span className="rounded-full bg-blue-50 px-3 py-0.5 text-sm text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">{rows.length}</span>
            </h2>
            <button type="button" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold dark:border-slate-700">
              <SlidersHorizontal className="h-4 w-4" />Display
            </button>
          </div>

          {/* Table: large screens */}
          <div className="mt-6 hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead className={`bg-slate-50 dark:bg-slate-800 ${muted}`}>
                <tr>
                  {columns.map(([label, key]) => {
                    const Icon = sort.key !== key ? ChevronsUpDown : sort.asc ? ArrowDown : ArrowUp;
                    return (
                      <th key={label} className="whitespace-nowrap p-4" aria-sort={key && sort.key === key ? (sort.asc ? "ascending" : "descending") : undefined}>
                        {key ? (
                          <button type="button" onClick={() => sortBy(key)} className="inline-flex items-center gap-2 font-semibold">
                            {label}<Icon className="h-4 w-4" />
                          </button>
                        ) : label}
                      </th>
                    );
                  })}
                  <th className="p-4"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {rows.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => openProduct(p)}
                    onKeyDown={(event) => {
                      if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        openProduct(p);
                      }
                    }}
                    tabIndex={0}
                    role="link"
                    aria-label={`Open ${p.name} details`}
                    className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="max-w-xs p-4 font-semibold">{p.name}</td>
                    <td className="p-4"><Pill className={typeTone[p.type]}>{p.type}</Pill></td>
                    <td className="p-4">{p.lessons}</td>
                    <td className="p-4">{p.fb.toFixed(1)}</td>
                    <td className="p-4"><Pill className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{p.style}</Pill></td>
                    <td className="p-4"><DateChip value={p.certifiedUntil} /></td>
                    <td className="p-4" onClick={(event) => event.stopPropagation()}>{actions(p)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: smaller screens */}
          <ul className="mt-6 grid gap-3 md:grid-cols-2 lg:hidden">
            {rows.map((p) => (
              <li
                key={p.id}
                onClick={() => openProduct(p)}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    openProduct(p);
                  }
                }}
                tabIndex={0}
                role="link"
                aria-label={`Open ${p.name} details`}
                className="min-w-0 cursor-pointer space-y-3 rounded-2xl border border-slate-200 p-4 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/50"
              >
                <p className="break-words font-semibold">{p.name}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Pill className={typeTone[p.type]}>{p.type}</Pill>
                  <Pill className="bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{p.style}</Pill>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div><dt className={muted}>Lessons</dt><dd className="font-semibold">{p.lessons}</dd></div>
                  <div><dt className={muted}>FB</dt><dd className="font-semibold">{p.fb.toFixed(1)}</dd></div>
                </dl>
                <div className="flex flex-wrap items-center justify-between gap-3" onClick={(event) => event.stopPropagation()}>
                  <DateChip value={p.certifiedUntil} />
                  {actions(p)}
                </div>
              </li>
            ))}
          </ul>

          {rows.length === 0 && <p className={`py-10 text-center ${muted}`}>No programs match your filter.</p>}

          <p className={`mt-6 text-sm ${muted}`}>
            Showing <b className="text-slate-900 dark:text-white">{rows.length ? `1-${rows.length}` : 0}</b> of{" "}
            <b className="text-slate-900 dark:text-white">{products.length}</b>
          </p>
        </section>
      </div>
    </div>
    <section>
            <Footer />
      </section>
    </>
    
  );
}
