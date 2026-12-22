import { useState } from "react";
import { Home, ChevronRight, ArrowLeft, Lock, Trash2, MapPin, Building2, Pencil, Plus, Search, FileText, Download } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

/* ---------- sample data (replace with your API) ---------- */
const user = {
  name: "Tariq-Syed Ahmad", initials: "TA", gender: "Male", birthDate: "08.02.1990", address: "Zeltinger Straße 90, 13465 Berlin",
  permissions: ["Administrator", "Dozent"], locations: ["Storkower Straße"], department: "Geschäftsführung", role: "Geschäftsführer",
  email: "T.S.Ahmad@sicherheitsausbildung-berlin.de", phone: "015561250072", notes: "",
  documents: [
    { id: 1, name: "Zeugnisse Tariq-Syed Ahmad.pdf", tag: "Sonstiges", note: "Zeugnisse" },
    { id: 2, name: "Lebenslauf Tariq-Syed Ahmad.pdf", tag: "Lebenslauf", note: "" },
  ],
};

const card = "rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const iconBtn = "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800";
const pill = "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold";
const blue = "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300";
const violet = "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300";
const gray = "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
const permTone = { Administrator: blue, Dozent: violet };

const Group = ({ title, children }) => (
  <section className="mt-5 first:mt-0">
    <h3 className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
      {title}<span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
    </h3>
    <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{children}</dl>
  </section>
);
const Item = ({ label, children, wide }) => (
  <div className={`min-w-0 ${wide ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""}`}>
    <dt className={`text-xs ${muted}`}>{label}</dt>
    <dd className="mt-1 break-words text-sm font-medium ['overflow-wrap:anywhere']">{children}</dd>
  </div>
);

export default function UserDetail({ onBack, onLock, onDelete, onEdit, onAddDocument, onDownload, onEditDocument, onMenuClick }) {
  const u = user;
  const [query, setQuery] = useState("");
  const docs = u.documents.filter((d) => `${d.name} ${d.tag} ${d.note}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <>
<Topbar
    title="Welcome, Fatima"
    subtitle="Student! You’re doing great."
    onMenuClick={onMenuClick}
    />

    <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <nav aria-label="Breadcrumb" className={`flex min-w-0 items-center gap-2 text-sm ${muted}`}>
          <Home className="h-4 w-4 shrink-0" /><ChevronRight className="h-4 w-4 shrink-0" />Users<ChevronRight className="h-4 w-4 shrink-0" />
          <span className="truncate font-medium text-blue-600 dark:text-blue-400">{u.name}</span>
        </nav>

        <header className={`${card} flex flex-wrap items-center gap-4`}>
          <button type="button" aria-label="Back" onClick={onBack} className={iconBtn}><ArrowLeft className="h-4 w-4" /></button>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-blue-200 bg-blue-50 text-xl font-bold text-blue-600 sm:h-[4.5rem] sm:w-[4.5rem] dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300">{u.initials}</span>
          <div className="min-w-0 flex-1 basis-56">
            <h1 className="break-words text-2xl font-bold sm:text-3xl">{u.name}</h1>
            <div className="mt-2 flex flex-wrap gap-2">
              {u.permissions.map((p) => <span key={p} className={`${pill} ${permTone[p] ?? gray}`}>{p}</span>)}
              {u.locations.map((l) => <span key={l} className={`${pill} ${gray}`}><MapPin className="h-3.5 w-3.5" />{l}</span>)}
              <span className={`${pill} ${gray}`}><Building2 className="h-3.5 w-3.5" />{u.role}</span>
            </div>
          </div>
          <div className="ml-auto flex gap-3">
            <button type="button" aria-label="Lock user" onClick={onLock} className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500/25"><Lock className="h-4 w-4" /></button>
            <button type="button" aria-label="Delete user" onClick={() => window.confirm(`Delete ${u.name}?`) && onDelete?.(u)} className="grid h-11 w-11 place-items-center rounded-xl bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-500/15 dark:text-red-400 dark:hover:bg-red-500/25"><Trash2 className="h-4 w-4" /></button>
          </div>
        </header>

        <div className="w-fit rounded-2xl bg-white px-7 py-3 text-sm font-semibold text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300" aria-current="page">Information</div>

        <div className="grid items-start gap-5 lg:grid-cols-5">
          <section className={`${card} lg:col-span-2`}>
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Information</h2>
              <button type="button" aria-label="Edit information" onClick={onEdit} className={iconBtn}><Pencil className="h-4 w-4" /></button>
            </div>
            <Group title="Personal">
              <Item label="Name">{u.name}</Item>
              <Item label="Gender">{u.gender}</Item>
              <Item label="Date of Birth">{u.birthDate}</Item>
              <Item label="Address">{u.address}</Item>
            </Group>
            <Group title="Work">
              <Item label="Permissions">
                <span className="flex flex-wrap gap-2">{u.permissions.map((p) => <span key={p} className={`${pill} ${permTone[p] ?? gray}`}>{p}</span>)}</span>
              </Item>
              <Item label="Locations">{u.locations.join(", ")}</Item>
              <Item label="Department">{u.department}</Item>
              <Item label="Function">{u.role}</Item>
            </Group>
            <Group title="Contact Information">
              <Item label="Email" wide><a href={`mailto:${u.email}`} className="text-blue-600 hover:underline dark:text-blue-400">{u.email}</a></Item>
              <Item label="Phone" wide><a href={`tel:${u.phone}`}>{u.phone}</a></Item>
            </Group>
            <Group title="Notes">
              <Item label="" wide>{u.notes || <span className={`font-normal ${muted}`}>No notes added</span>}</Item>
            </Group>
          </section>

          <section className={`${card} lg:col-span-3`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 text-xl font-bold">Documents <span className={`rounded-full px-3 py-0.5 text-sm ${blue}`}>{u.documents.length}</span></h2>
              <button type="button" onClick={onAddDocument} className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25"><Plus className="h-4 w-4" />Document</button>
            </div>
            <label className="mt-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-800">
              <Search className={`h-4 w-4 shrink-0 ${muted}`} />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." aria-label="Search documents" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400" />
            </label>
            <ul className="mt-4 space-y-3">
              {docs.map((d) => (
                <li key={d.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/15 dark:text-red-400"><FileText className="h-5 w-5" /></span>
                  <div className="min-w-0 flex-1 basis-44">
                    <p className="break-words font-bold">{d.name}</p>
                    <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm"><span className={`${pill} ${blue}`}>{d.tag}</span>{d.note && <span className={muted}>{d.note}</span>}</p>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <button type="button" aria-label={`Download ${d.name}`} onClick={() => onDownload?.(d)} className={iconBtn}><Download className="h-4 w-4" /></button>
                    <button type="button" aria-label={`Edit ${d.name}`} onClick={() => onEditDocument?.(d)} className={iconBtn}><Pencil className="h-4 w-4" /></button>
                  </div>
                </li>
              ))}
            </ul>
            {docs.length === 0 && <p className={`py-8 text-center text-sm ${muted}`}>No documents match your search.</p>}
          </section>
        </div>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
