import { useState } from "react";
import { Home, ChevronRight, ChevronDown, Plus, Check } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

// Sample options; pass your own via props
const defaultTypes = ["BAFA, Job center", "Bundeswehr", "Pension Insurance", "Other"];
const defaultContactTypes = ["Phone", "Email", "Fax", "Website"];

const card = "relative rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const box = "flex items-center rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const input = "w-full min-w-0 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:[color-scheme:dark]";

const Field = ({ label, required, error, htmlFor, className = "", children }) => (
  <div className={`min-w-0 ${className}`}>
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold">{label}{required && " *"}</label>
    {children}
    {error && <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
  </div>
);

const TextInput = ({ id, value, onChange, type = "text", invalid }) => (
  <div className={`${box} ${invalid ? "border-red-500 dark:border-red-500" : ""}`}>
    <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={invalid || undefined} className={input} />
  </div>
);

const Select = ({ id, value, onChange, options, placeholder = "", invalid }) => (
  <div className={`${box} ${invalid ? "border-red-500 dark:border-red-500" : ""}`}>
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={invalid || undefined} className={`${input} appearance-none ${value ? "" : "text-slate-400"}`}>
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o} value={o} className="text-slate-900">{o}</option>)}
    </select>
    <ChevronDown className={`pointer-events-none mr-4 h-4 w-4 shrink-0 ${muted}`} />
  </div>
);

// Numbered step: the number sits on the left rail on large screens and inline on small ones
const Step = ({ n, title, action, children }) => (
  <section className={card}>
    <span className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-blue-950 text-sm font-bold text-white lg:absolute lg:-left-14 lg:top-6 lg:mb-0 lg:h-9 lg:w-9 dark:bg-blue-600">{n}</span>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-xl font-bold">{title}</h2>
      {action}
    </div>
    {children}
  </section>
);

let nextId = 1;
const newContact = () => ({ id: nextId++, type: "", value: "" });

export default function CreateFundingAgency({ types = defaultTypes, contactTypes = defaultContactTypes, onSave, onCancel, onMenuClick }) {
  const navigate = useNavigate();
  const [f, setF] = useState({ name: "", email: "", type: "", street: "", house: "", zip: "", city: "", extra: "" });
  const [contacts, setContacts] = useState(() => [newContact()]);
  const [errors, setErrors] = useState({});
  const set = (key) => (value) => setF((s) => ({ ...s, [key]: value }));
  const setContact = (id, key, value) => setContacts((list) => list.map((c) => (c.id === id ? { ...c, [key]: value } : c)));

  const filled = contacts.filter((c) => c.type && c.value.trim());
  const address = [[f.street, f.house].filter(Boolean).join(" "), [f.zip, f.city].filter(Boolean).join(" "), f.extra].filter(Boolean).join(", ");
  const checklist = [
    ["Name", "Required", !!f.name.trim()],
    ["Contact type and value", "Required", filled.length > 0],
    ["Address", "Optional", !!address],
  ];

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.name.trim()) next.name = "Name is required.";
    contacts.forEach((c) => {
      if (!!c.type !== !!c.value.trim()) next[c.id] = c.type ? "Enter a value." : "Select a type.";
    });
    setErrors(next);
    if (Object.keys(next).length === 0) {
      const agency = { ...f, name: f.name.trim(), contacts: filled };
      if (onSave) onSave(agency);
      navigate("/funding-agencies");
    }
  };

  return (
    <>
    <Topbar
      title="Welcome, Fatima"
      subtitle="Student! You’re doing great."
      onMenuClick={onMenuClick}
    />
    <form onSubmit={submit} noValidate className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-6">
        <header>
          <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 text-sm ${muted}`}>
            <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Funding agencies
            <ChevronRight className="h-4 w-4" /><span className="font-medium text-blue-600 dark:text-blue-400">Create Funding Agency</span>
          </nav>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Create Funding agency</h1>
          <p className={`mt-1 text-sm ${muted}`}>Fill in three short steps. The preview updates as you type.</p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
          <div className="relative space-y-5 lg:pl-14">
            <span aria-hidden="true" className="absolute bottom-24 left-[17px] top-8 hidden border-l-2 border-dashed border-slate-300 lg:block dark:border-slate-700" />

            <Step n={1} title="Basic information">
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Name" required htmlFor="name" error={errors.name} className="sm:col-span-2">
                  <TextInput id="name" value={f.name} onChange={set("name")} invalid={!!errors.name} />
                </Field>
                <Field label="Email" htmlFor="email"><TextInput id="email" type="email" value={f.email} onChange={set("email")} /></Field>
                <Field label="Type" htmlFor="type"><Select id="type" value={f.type} onChange={set("type")} options={types} placeholder="Select type" /></Field>
              </div>
            </Step>

            <Step n={2} title="Contact information"
              action={<button type="button" onClick={() => setContacts((l) => [...l, newContact()])} className="inline-flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-100 dark:bg-teal-500/15 dark:text-teal-300 dark:hover:bg-teal-500/25"><Plus className="h-4 w-4" />Add contact information</button>}>
              <div className="mt-5 space-y-3">
                {contacts.map((c, i) => (
                  <div key={c.id} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end dark:border-slate-700 dark:bg-slate-800/50">
                    <Field label="Type" required htmlFor={`ct-${c.id}`}><Select id={`ct-${c.id}`} value={c.type} onChange={(v) => setContact(c.id, "type", v)} options={contactTypes} invalid={!!errors[c.id] && !c.type} /></Field>
                    <Field label="Value" required htmlFor={`cv-${c.id}`} error={errors[c.id]}><TextInput id={`cv-${c.id}`} value={c.value} onChange={(v) => setContact(c.id, "value", v)} invalid={!!errors[c.id] && !!c.type} /></Field>
                    <button type="button" aria-label={`Remove contact ${i + 1}`} onClick={() => setContacts((l) => l.filter((x) => x.id !== c.id))}
                      className="rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-500/30 dark:bg-transparent dark:text-red-400 dark:hover:bg-red-500/10">Remove</button>
                  </div>
                ))}
                {contacts.length === 0 && <p className={`text-sm ${muted}`}>No contact entries yet.</p>}
              </div>
            </Step>

            <Step n={3} title="Address">
              <div className="mt-5 grid gap-4 sm:grid-cols-6">
                <Field label="Street" htmlFor="street" className="sm:col-span-4"><TextInput id="street" value={f.street} onChange={set("street")} /></Field>
                <Field label="House number" htmlFor="house" className="sm:col-span-2"><TextInput id="house" value={f.house} onChange={set("house")} /></Field>
                <Field label="Zip code" htmlFor="zip" className="sm:col-span-2"><TextInput id="zip" value={f.zip} onChange={set("zip")} /></Field>
                <Field label="City" htmlFor="city" className="sm:col-span-4"><TextInput id="city" value={f.city} onChange={set("city")} /></Field>
                <Field label="Additional" htmlFor="extra" className="sm:col-span-6"><TextInput id="extra" value={f.extra} onChange={set("extra")} /></Field>
              </div>
            </Step>
          </div>

          <aside className={`${card} lg:sticky lg:top-6`}>
            <h2 className="text-xl font-bold">Live preview</h2>
            <div className="mt-5 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm dark:border-slate-700 dark:bg-slate-800/50">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${f.type ? "bg-sky-100 text-teal-800 dark:bg-sky-500/20 dark:text-sky-300" : "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300"}`}>{f.type || "No type"}</span>
              <p className={`break-words text-lg font-bold ${f.name.trim() ? "" : muted}`}>{f.name.trim() || "Agency name"}</p>
              <p className={`break-all ${f.email ? "" : muted}`}>{f.email || "No email"}</p>
              {filled.length ? filled.map((c) => <p key={c.id} className="break-words"><span className={muted}>{c.type}:</span> {c.value}</p>) : <p className={muted}>No contact entries</p>}
              <p className={`break-words ${address ? "" : muted}`}>{address || "No address"}</p>
            </div>

            <h3 className={`mt-6 text-[11px] font-bold uppercase tracking-wider ${muted}`}>Checklist</h3>
            <ul className="mt-3 space-y-3 text-sm">
              {checklist.map(([label, tag, done]) => (
                <li key={label} className="flex items-center gap-3">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${done ? "border-green-600 bg-green-600 text-white" : "border-slate-300 dark:border-slate-600"}`}>{done && <Check className="h-3.5 w-3.5" />}</span>
                  <span className="flex-1">{label}</span><span className={`text-xs ${muted}`}>{tag}</span>
                </li>
              ))}
            </ul>

            <button type="submit" className="mt-6 w-full rounded-xl bg-blue-950 py-3.5 text-sm font-semibold text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500">Save funding agency</button>
            <button
              type="button"
              onClick={() => {
                onCancel?.();
                navigate("/funding-agencies");
              }}
              className="mt-3 w-full rounded-xl border border-slate-300 py-3 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
          </aside>
        </div>
      </div>
    </form>
    <Footer />
    </>
    
  );
}
