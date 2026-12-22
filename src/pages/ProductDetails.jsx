import { useState } from "react";
import {
  Home, ChevronRight, ArrowLeft, Archive, Trash2, BookOpen, Clock, Users, Euro, Pencil, Check, Award,
  Plus, ListOrdered, FileText, Download, Search, Calendar, CircleCheck,
} from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useLocation, useNavigate } from "react-router-dom";

const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm items-center sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const inner = "rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50";
const muted = "text-slate-500 dark:text-slate-400";
const iconBtn = "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700";
const addBtn = "inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25";
const tones = {
  blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
  violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  green: "bg-green-50 text-green-700 dark:bg-green-500/15 dark:text-green-300",
  amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300",
  red: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400",
  gray: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

const program = {
  title: "Sachkunde §34a GewO - Erweiterungskurs",
  tags: [["Module Program", "violet"], ["Full Time", "gray"], ["Federal", "gray"]],
  stats: [
    ["Lessons", "504 à 45 Min", BookOpen, "blue"],
    ["Duration", "12 weeks", Clock, "violet"],
    ["Participants", "12", Users, "green"],
    ["Total cost per participant", "4601.52 €", Euro, "amber"],
  ],
  info: [
    ["Program Type", "Module Program"], ["Modules", "-"],
    ["Industry Branch", "psD (personal services)"], ["Classification", "53112"],
    ["Degree", "Federal"], ["Estimated Duration (weeks)", "12"],
    ["Lessons", "504 à 45 Min"], ["Practical Lessons", "12 à 60 Min"],
    ["Subject Area", "4.0: Continuing Education"], ["Teaching Style", "Full Time"],
    ["Total Cost per Participant", "4601.52€"], ["Cost per Lesson", "9.13€"],
    ["Participant Count", "12"], ["Minimum attendance rate", "80%"],
  ],
  criteria: ["mindestens 18 Jahre", "Zuverlässigkeitprüfung bestanden", "sprachliche Kenntnisse mindestens B1"],
  certificates: [{ id: "MN5153", range: "14.08.2024 - 13.08.2027", issuer: "Certuria Certification Germany GmbH" }],
  numbers: [{ id: "955/384/2024", valid: "26.08.2024 until 12.12.2027", locations: ["Storkower Straße"], funding: "Valid for all Funding Agencies" }],
  documents: [
    { name: "Zertifikat_Erweiterungskurs.pdf", category: "Certuria Zertifikat", tone: "red" },
    { name: "INFO Blatt Sachkunde 34a Erweiterungskurs_1.docx", category: "MAB Flyer", tone: "blue" },
  ],
};

const Heading = ({ icon: Icon, title, action }) => (
  <div className="flex items-center gap-3">
    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tones.blue}`}><Icon className="h-5 w-5" /></div>
    <h2 className="mr-auto min-w-0 text-lg font-bold sm:text-xl">{title}</h2>
    {action}
  </div>
);

const Pill = ({ tone, children }) => (
  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>
);

const DateChip = ({ children }) => (
  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-900">
    <Calendar className={`h-3.5 w-3.5 ${muted}`} />{children}
  </span>
);

const Edit = ({ label, onClick }) => (
  <button type="button" aria-label={label} onClick={onClick} className={iconBtn}><Pencil className="h-4 w-4" /></button>
);

export default function ProductDetail({ onBack, onArchive, onDelete, onEdit, onAdd, onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [tab, setTab] = useState("Information");
  const [query, setQuery] = useState("");
  const p = {
    ...program,
    title: location.state?.product?.name || program.title,
  };
  const docs = p.documents.filter((d) => `${d.name} ${d.category}`.toLowerCase().includes(query.trim().toLowerCase()));

  const handleBack = () => {
    if (onBack) onBack();
    else navigate("/products");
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
        <nav aria-label="Breadcrumb" className={`flex min-w-0 items-center gap-2 text-sm ${muted}`}>
          <Home className="h-4 w-4 shrink-0" /><ChevronRight className="h-4 w-4 shrink-0" />Products<ChevronRight className="h-4 w-4 shrink-0" />
          <span className="truncate font-medium text-blue-600 dark:text-blue-400">{p.title}</span>
        </nav>

        <header className={`${card} flex flex-wrap items-start gap-4`}>
          <button type="button" aria-label="Back" onClick={handleBack} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 dark:border-slate-700">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1 basis-56">
            <h1 className="break-words text-2xl font-bold sm:text-2xl">{p.title}</h1>
            <div className="mt-2 flex flex-wrap gap-2">{p.tags.map(([t, tone]) => <Pill key={t} tone={tone}>{t}</Pill>)}</div>
          </div>
          <div className="ml-auto flex gap-3">
            <button type="button" aria-label="Archive" onClick={onArchive} className={`grid h-11 w-11 place-items-center rounded-xl ${tones.red}`}><Archive className="h-5 w-5" /></button>
            <button type="button" onClick={onDelete} className={`inline-flex items-center gap-2 rounded-xl px-4 text-sm font-semibold ${tones.red}`}>
              <Trash2 className="h-4 w-4" />Delete
            </button>
          </div>
        </header>

        <div className="flex w-full gap-1 rounded-2xl bg-white p-1 shadow-sm sm:w-fit dark:bg-slate-900">
          {["Information", "Curriculum"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                if (t === "Curriculum") {
                  navigate("/product-curriculum", {
                    state: { product: location.state?.product },
                  });
                } else {
                  setTab(t);
                }
              }}
              aria-pressed={tab === t}
              className={`flex-1 rounded-xl px-6 py-2.5 text-sm font-semibold sm:flex-none ${tab === t ? "bg-blue-950 text-white dark:bg-blue-600" : muted}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "Curriculum" ? (
          <div className={`${card} py-16 text-center ${muted}`}>Curriculum content goes here.</div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.stats.map(([label, value, Icon, tone]) => (
                <div key={label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${tones[tone]}`}><Icon className="h-6 w-6" /></div>
                  <div className="min-w-0">
                    <p className={`text-xs ${muted}`}>{label}</p>
                    <p className="text-lg font-bold">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-2">
              <div className="space-y-5">
                <section className={card}>
                  <Heading icon={BookOpen} title="Information" action={<Edit label="Edit information" onClick={onEdit} />} />
                  <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 text-sm">
                    {p.info.map(([label, value]) => (
                      <div key={label} className="min-w-0">
                        <dt className={`text-xs ${muted}`}>{label}</dt>
                        <dd className="mt-0.5 break-words font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section className={card}>
                  <Heading icon={ListOrdered} title="Program Numbers" action={<button type="button" onClick={() => onAdd?.("number")} className={addBtn}><Plus className="h-4 w-4" />Number</button>} />
                  {p.numbers.map((n) => (
                    <div key={n.id} className={`mt-5 space-y-3 ${inner}`}>
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-bold">{n.id}</p>
                        <Edit label={`Edit ${n.id}`} />
                      </div>
                      <button type="button" className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold ${tones.blue}`}>
                        <Download className="h-4 w-4" />Product Handbook
                      </button>
                      <p className={`flex items-center gap-2 text-sm ${muted}`}><Calendar className="h-4 w-4 shrink-0" />Valid from {n.valid}</p>
                      <div className="flex flex-wrap gap-2">
                        {n.locations.map((l) => <Pill key={l} tone="blue">{l}</Pill>)}
                        <Pill tone="green">{n.funding}</Pill>
                      </div>
                    </div>
                  ))}
                </section>
              </div>

              <div className="space-y-5">
                <section className={card}>
                  <Heading icon={Check} title="Admission Criteria" action={<button type="button" className={addBtn}>Manage</button>} />
                  <ul className="mt-5 space-y-3">
                    {p.criteria.map((c) => (
                      <li key={c} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm font-medium dark:bg-slate-800/50">
                        <CircleCheck className="h-6 w-6 shrink-0 fill-green-500 text-white" />{c}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className={card}>
                  <Heading icon={Award} title="Program Certificates" action={<button type="button" onClick={() => onAdd?.("certificate")} className={addBtn}><Plus className="h-4 w-4" />Certificate</button>} />
                  {p.certificates.map((c) => (
                    <div key={c.id} className={`mt-5 flex items-start gap-3 ${inner}`}>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <p className="font-bold">{c.id}</p><DateChip>{c.range}</DateChip>
                        </div>
                        <p className={`mt-2 text-sm ${muted}`}>{c.issuer}</p>
                      </div>
                      <Edit label={`Edit ${c.id}`} />
                    </div>
                  ))}
                </section>

                <section className={card}>
                  <Heading icon={FileText} title="Documents" action={<button type="button" onClick={() => onAdd?.("document")} className={addBtn}><Plus className="h-4 w-4" />Document</button>} />
                  <label className="mt-5 flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700">
                    <Search className={`h-5 w-5 shrink-0 ${muted}`} />
                    <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." aria-label="Search documents"
                      className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400" />
                  </label>
                  <ul className="mt-4 space-y-3">
                    {docs.map((d) => (
                      <li key={d.name} className={`flex flex-wrap items-center gap-3 ${inner}`}>
                        <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tones[d.tone]}`}><FileText className="h-5 w-5" /></div>
                        <div className="min-w-0 flex-1 basis-40">
                          <p className="break-words text-sm font-bold">{d.name}</p>
                          <p className={`mt-1 text-sm ${muted}`}>– {d.category}</p>
                        </div>
                        <div className="ml-auto flex gap-2">
                          <button type="button" aria-label={`Download ${d.name}`} className={iconBtn}><Download className="h-4 w-4" /></button>
                          <Edit label={`Edit ${d.name}`} />
                        </div>
                      </li>
                    ))}
                  </ul>
                  {docs.length === 0 && <p className={`mt-4 text-center text-sm ${muted}`}>No documents match your search.</p>}
                </section>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
    <Footer />
    </>
    
  );
}
