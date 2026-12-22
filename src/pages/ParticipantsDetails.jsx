import { useState } from "react";
import { Mail, Phone, Globe, User, Calendar, FileText, FileDown, SquareArrowOutUpRight, Clock, Check, Plus, Upload, ChevronDown, UserCheck, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

/* ---------- sample data (replace with your API) ---------- */
const participant = {
  name: "Muhammad Khan", email: "yahyak977@gmail.com", phone: "+322 4727126", status: "Enrolled",
  source: "Website", salesPerson: "Sarah Schmidt", added: "15 Sep 2026",
  dob: "08 Mar 1992", gender: "Female", nationality: "Deutsch", address: "Schillerstraße 7, Berlin 1067", appointment: "15 Aug 2026, 11:00 AM",
  stage: 5, // index of the current step; steps before it are done
  history: [{ date: "08 Sep 2026, 20:09", from: "BGS Confirmed", to: "Enrolled" }],
  notes: "BGS Confirmed, Contracts to be signed.",
};
const steps = ["Interested", "Appointment", "Offer", "Agency Submitted", "BGS Confirmed", "Enrolled"];
const moduleOptions = ["Sachkunde §34a GewO - Grundkurs", "Sachkunde §34a GewO - Erweiterungskurs", "Waffensachkunde §7 WaffG"];
const documentTypes = ["BGS Voucher", "Contract", "ID Document"];

/* ---------- styles ---------- */
const card = "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900";
const band = "border-b border-slate-200 bg-slate-100 px-4 py-4 sm:px-6 dark:border-slate-800 dark:bg-slate-800/60";
const muted = "text-slate-500 dark:text-slate-400";
const box = "flex items-center rounded-lg border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const input = "w-full min-w-0 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-slate-400 dark:[color-scheme:dark]";
const primary = "inline-flex items-center justify-center gap-2 rounded-lg bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500";
const outline = "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800";

const Section = ({ title, subtitle, action, children }) => (
  <section className={card}>
    <div className={`${band} flex items-center justify-between gap-3`}>
      <div><h2 className="text-sm font-semibold">{title}</h2>{subtitle && <p className={`text-xs ${muted}`}>{subtitle}</p>}</div>
      {action}
    </div>
    <div className="p-4 sm:p-6">{children}</div>
  </section>
);

const Field = ({ label, htmlFor, children, className = "" }) => (
  <div className={`min-w-0 ${className}`}>
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium">{label}</label>
    {children}
  </div>
);

const Select = ({ id, value, onChange, options, placeholder }) => (
  <div className={box}>
    <select id={id} value={value} onChange={onChange} className={`${input} appearance-none`}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => <option key={o} className="text-slate-900">{o}</option>)}
    </select>
    <ChevronDown className={`pointer-events-none mr-3 h-4 w-4 shrink-0 ${muted}`} />
  </div>
);

export default function ParticipantsDetails({ onOpenForm, onDownloadPdf, onEdit, onSaveAppointment, onAddModule, onUpload, onMenuClick }) {
  const p = participant;
  const [agencyDate, setAgencyDate] = useState("");
  const [offer, setOffer] = useState({ module: "", price: "", notes: "" });
  const [offers, setOffers] = useState([]);
  const [docType, setDocType] = useState(documentTypes[0]);
  const [file, setFile] = useState(null);

  const addModule = () => {
    if (!offer.module) return;
    setOffers((list) => [...list, offer]);
    onAddModule?.(offer);
    setOffer({ module: "", price: "", notes: "" });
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
        {/* Header */}
        <section className={card}>
          <div className="flex flex-wrap items-start justify-between gap-3 p-4 sm:p-6">
            <div className="min-w-0">
              <h1 className="break-words text-2xl font-semibold">{p.name}</h1>
              <p className={`mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm ${muted}`}>
                <span className="inline-flex items-center gap-1.5"><Mail className="h-4 w-4" /><span className="break-all">{p.email}</span></span>
                <span className="inline-flex items-center gap-1.5"><Phone className="h-4 w-4" />{p.phone}</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:border-green-500/40 dark:bg-green-500/15 dark:text-green-300">
              <UserCheck className="h-3.5 w-3.5" />{p.status}
            </span>
          </div>
          <p className={`flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200 px-4 py-3 text-sm sm:px-6 dark:border-slate-800 ${muted}`}>
            <span className="inline-flex items-center gap-2"><Globe className="h-4 w-4" />{p.source}</span>
            <span className="inline-flex items-center gap-2"><User className="h-4 w-4" />{p.salesPerson}</span>
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" />Added {p.added}</span>
          </p>
          <div className="flex flex-wrap gap-3 border-t border-slate-200 p-4 sm:px-6 dark:border-slate-800">
            <button type="button" onClick={onOpenForm} className={`${primary} flex-1 sm:flex-none`}><FileText className="h-4 w-4" />Open Formular</button>
            <button type="button" onClick={onDownloadPdf} className={`${outline} flex-1 sm:flex-none`}><FileDown className="h-4 w-4" />Erstkontaktbogen (PDF)</button>
          </div>
        </section>

        {/* Personal data */}
        <Section title="Personal Data" action={<button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 text-xs font-medium"><SquareArrowOutUpRight className="h-4 w-4" />Edit</button>}>
          <dl className="grid gap-5 sm:grid-cols-2">
            {[["Date of Birth", p.dob], ["Gender", p.gender], ["Nationality", p.nationality], ["Address", p.address], ["Appointment", p.appointment]].map(([k, v]) => (
              <div key={k}><dt className={`text-sm ${muted}`}>{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className={`flex items-center gap-2 text-[11px] font-medium uppercase ${muted}`}><Clock className="h-3.5 w-3.5 shrink-0" />Agency appointment (Jobcenter / Agentur für Arbeit / Rentenversicherung)</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <div className={`${box} w-full sm:w-64`}>
                <input type="date" value={agencyDate} onChange={(e) => setAgencyDate(e.target.value)} aria-label="Agency appointment date" className={input} />
              </div>
              <button type="button" disabled={!agencyDate} onClick={() => onSaveAppointment?.(agencyDate)} className={`${primary} w-full sm:w-auto`}>Save</button>
            </div>
          </div>
        </Section>

        {/* Pipeline */}
        <section className={`${card} p-4 sm:p-6`}>
          <h2 className="text-sm font-semibold">Pipeline Progress</h2>
          <ol className="mt-6 flex flex-col sm:flex-row">
            {steps.map((s, i) => {
              const done = i < p.stage;
              return (
                <li key={s} className="relative flex items-center gap-4 pb-6 last:pb-0 sm:flex-1 sm:flex-col sm:gap-2 sm:pb-0">
                  {i > 0 && <span aria-hidden="true" className={`absolute left-5 top-[-1.5rem] h-6 w-0.5 -translate-x-1/2 sm:left-[-50%] sm:top-5 sm:h-0.5 sm:w-full sm:translate-x-0 ${i <= p.stage ? "bg-blue-500" : "bg-slate-200 dark:bg-slate-700"}`} />}
                  <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 text-sm font-medium ${done ? "border-blue-950 bg-blue-950 text-white dark:border-blue-500 dark:bg-blue-500" : "border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900"}`}>
                    {done ? <Check className="h-5 w-5" /> : i + 1}
                  </span>
                  <span className={`text-sm sm:text-center sm:text-xs ${done ? "" : muted}`}>{s}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <Section title="Products & Contracts"><p className={`text-sm ${muted}`}>No Course or contracts Yet.</p></Section>

        {/* Offer */}
        <Section title="Products / Offer" subtitle="Modules being offered to this participant">
          <h3 className={`text-sm font-medium ${muted}`}>Add Module</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_9rem_1.5fr_auto] lg:items-end">
            <Field label="Module / Product" htmlFor="module"><Select id="module" value={offer.module} onChange={(e) => setOffer({ ...offer, module: e.target.value })} options={moduleOptions} placeholder="--Select--" /></Field>
            <Field label="Price (€)" htmlFor="price"><div className={box}><input id="price" type="number" min="0" step="0.01" value={offer.price} onChange={(e) => setOffer({ ...offer, price: e.target.value })} className={input} /></div></Field>
            <Field label="Notes Optional" htmlFor="notes" className="sm:col-span-2 lg:col-span-1"><div className={box}><input id="notes" value={offer.notes} onChange={(e) => setOffer({ ...offer, notes: e.target.value })} className={input} /></div></Field>
            <button type="button" disabled={!offer.module} onClick={addModule} className={`${primary} sm:col-span-2 lg:col-span-1`}><Plus className="h-4 w-4" />Add</button>
          </div>
          {offers.length > 0 && (
            <ul className="mt-5 divide-y divide-slate-200 text-sm dark:divide-slate-800">
              {offers.map((o, i) => (
                <li key={i} className="flex flex-wrap justify-between gap-2 py-2.5">
                  <span className="min-w-0 break-words font-medium">{o.module}{o.notes && <span className={`ml-2 font-normal ${muted}`}>{o.notes}</span>}</span>
                  <span className={muted}>{o.price ? `${o.price} €` : "---"}</span>
                </li>
              ))}
            </ul>
          )}
        </Section>

        {/* Documents */}
        <Section title="Documents">
          <div className="flex flex-wrap items-end gap-3">
            <Field label="Document Type" htmlFor="docType" className="w-full sm:w-60"><Select id="docType" value={docType} onChange={(e) => setDocType(e.target.value)} options={documentTypes} /></Field>
            <Field label="File" htmlFor="file" className="w-full sm:w-auto">
              <div className="flex items-center gap-3">
                <label className="cursor-pointer rounded-lg bg-slate-100 px-4 py-2.5 text-sm hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700">
                  Choose File
                  <input id="file" type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="sr-only" />
                </label>
                <span className="min-w-0 max-w-[12rem] truncate text-sm">{file ? file.name : "No File Chosen"}</span>
              </div>
            </Field>
            <button type="button" disabled={!file} onClick={() => { onUpload?.({ type: docType, file }); setFile(null); }} className={`${primary} w-full sm:w-auto`}><Upload className="h-4 w-4" />Upload</button>
          </div>
        </Section>

        <Section title="Stage History">
          <ul className="space-y-4">
            {p.history.map((h) => (
              <li key={h.date} className="border-l-2 border-slate-300 pl-3 text-sm dark:border-slate-600">
                <p className={`text-xs ${muted}`}>{h.date}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-green-700 dark:text-green-400">{h.from}<ArrowRight className="h-4 w-4" />{h.to}</p>
              </li>
            ))}
          </ul>
        </Section>

        <section className={`${card} p-4 sm:p-6`}>
          <h2 className="text-sm font-semibold">Notes</h2>
          <p className={`mt-2 text-sm ${muted}`}>{p.notes}</p>
        </section>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
