import { useEffect, useRef, useState } from "react";
import { Home, ChevronRight, ChevronDown, User, Briefcase, MapPin, Shield, Phone, FileText, Plus, Check } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

// Sample options; pass your own via props
const defaults = {
  genders: ["Female", "Male", "Diverse"],
  permissionGroups: ["Teachers", "Office", "Management"],
  locations: ["Storkower Straße"],
  contactTypes: ["Phone", "Mobile", "Fax"],
};

const card = "rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const box = "flex items-center rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const input = "w-full min-w-0 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:[color-scheme:dark]";
const iconTone = "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300";

const Card = ({ icon: Icon, title, action, children }) => (
  <section className={card}>
    <div className="flex items-center gap-3">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${iconTone}`}><Icon className="h-5 w-5" /></span>
      <h2 className="mr-auto text-lg font-bold">{title}</h2>
      {action}
    </div>
    <div className="mt-5">{children}</div>
  </section>
);

const Field = ({ label, required, error, htmlFor, className = "", children }) => (
  <div className={`min-w-0 ${className}`}>
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold">
      {label}{required && <span className="ml-1 text-red-600 dark:text-red-400">*</span>}
    </label>
    {children}
    {error && <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
  </div>
);

const Text = ({ id, value, onChange, type = "text", placeholder, invalid }) => (
  <div className={`${box} ${invalid ? "border-red-500 dark:border-red-500" : ""}`}>
    <input id={id} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} aria-invalid={invalid || undefined} className={input} />
  </div>
);

const Select = ({ id, value, onChange, options }) => (
  <div className={box}>
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${input} appearance-none`}>
      <option value="" />
      {options.map((o) => <option key={o} className="text-slate-900">{o}</option>)}
    </select>
    <ChevronDown className={`pointer-events-none mr-4 h-4 w-4 shrink-0 ${muted}`} />
  </div>
);

function MultiSelect({ id, value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);
  const toggle = (o) => onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);

  return (
    <div ref={ref} className="relative">
      <button type="button" id={id} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className={`${box} w-full px-4 py-3 text-left text-sm`}>
        <span className="min-w-0 flex-1 truncate">{value.join(", ")}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 ${muted}`} />
      </button>
      {open && (
        <ul role="listbox" aria-multiselectable="true" className="absolute z-10 mt-2 max-h-56 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          {options.map((o) => (
            <li key={o} role="option" aria-selected={value.includes(o)}>
              <button type="button" onClick={() => toggle(o)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-700">
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded border ${value.includes(o) ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 dark:border-slate-500"}`}>{value.includes(o) && <Check className="h-3.5 w-3.5" />}</span>{o}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

let nextId = 1;

export default function CreateUser({ options = {}, onSave, onCancel, onMenuClick }) {
  const navigate = useNavigate();
  const o = { ...defaults, ...options };
  const [f, setF] = useState({
    salutation: "", gender: "", firstName: "", lastName: "", birthDate: "", email: "", department: "", function: "",
    street: "", house: "", zip: "", city: "", additional: "", notes: "", admin: false, groups: [], locations: [],
  });
  const [contacts, setContacts] = useState([]);
  const [errors, setErrors] = useState({});
  const set = (key) => (value) => setF((s) => ({ ...s, [key]: value }));
  const setContact = (id, key, value) => setContacts((l) => l.map((c) => (c.id === id ? { ...c, [key]: value } : c)));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!f.firstName.trim()) next.firstName = "First name is required.";
    if (!f.lastName.trim()) next.lastName = "Last name is required.";
    if (!f.email.trim()) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      const user = { ...f, contacts: contacts.filter((c) => c.type && c.value.trim()) };
      if (onSave) onSave(user);
      navigate("/users");
    }
  };

  return (
    <>
    <Topbar
                title="Welcome, Fatima"
                subtitle="Student! You’re doing great."
                onMenuClick={onMenuClick}
              />
    <section>
    <form onSubmit={submit} noValidate className="min-h-screen p-0 pb-6 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <header>
          <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-sm ${muted}`}>
            <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Users<ChevronRight className="h-4 w-4" />
            <span className="font-medium text-blue-600 dark:text-blue-400">Create User</span>
          </nav>
          <h1 className="text-3xl font-bold sm:text-4xl">Create User</h1>
          <p className={`mt-1 text-sm ${muted}`}>Fill in the details below to add a new user.</p>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-2">
          <div className="space-y-5">
            <Card icon={User} title="Basic Information">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Salutation" htmlFor="salutation"><Text id="salutation" value={f.salutation} onChange={set("salutation")} placeholder="Dr., Prof., etc." /></Field>
                <Field label="Gender" htmlFor="gender"><Select id="gender" value={f.gender} onChange={set("gender")} options={o.genders} /></Field>
                <Field label="First Name" required htmlFor="firstName" error={errors.firstName}><Text id="firstName" value={f.firstName} onChange={set("firstName")} invalid={!!errors.firstName} /></Field>
                <Field label="Last Name" required htmlFor="lastName" error={errors.lastName}><Text id="lastName" value={f.lastName} onChange={set("lastName")} invalid={!!errors.lastName} /></Field>
                <Field label="Date of Birth" htmlFor="birthDate"><Text id="birthDate" type="date" value={f.birthDate} onChange={set("birthDate")} /></Field>
                <Field label="Email" required htmlFor="email" error={errors.email}><Text id="email" type="email" value={f.email} onChange={set("email")} invalid={!!errors.email} /></Field>
              </div>
            </Card>

            <Card icon={Briefcase} title="Employment Information">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Department" htmlFor="department"><Text id="department" value={f.department} onChange={set("department")} /></Field>
                <Field label="Function" htmlFor="function"><Text id="function" value={f.function} onChange={set("function")} /></Field>
              </div>
            </Card>

            <Card icon={MapPin} title="Address">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Street" htmlFor="street"><Text id="street" value={f.street} onChange={set("street")} /></Field>
                <Field label="House Number" htmlFor="house"><Text id="house" value={f.house} onChange={set("house")} /></Field>
                <Field label="Zip Code" htmlFor="zip"><Text id="zip" value={f.zip} onChange={set("zip")} /></Field>
                <Field label="City" htmlFor="city"><Text id="city" value={f.city} onChange={set("city")} /></Field>
                <Field label="Additional" htmlFor="additional" className="sm:col-span-2"><Text id="additional" value={f.additional} onChange={set("additional")} /></Field>
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card icon={Shield} title="Permissions">
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 dark:border-slate-700 dark:bg-slate-800/50">
                  <span id="admin-label" className="text-sm font-semibold">Admin</span>
                  <button type="button" role="switch" aria-checked={f.admin} aria-labelledby="admin-label" onClick={() => set("admin")(!f.admin)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${f.admin ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600"}`}>
                    <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${f.admin ? "translate-x-5" : ""}`} />
                  </button>
                </div>
                <Field label="Permission Groups" htmlFor="groups"><MultiSelect id="groups" value={f.groups} onChange={set("groups")} options={o.permissionGroups} /></Field>
                <Field label="Locations" htmlFor="locations"><MultiSelect id="locations" value={f.locations} onChange={set("locations")} options={o.locations} /></Field>
              </div>
            </Card>

            <Card icon={Phone} title="Contact Information"
              action={<button type="button" onClick={() => setContacts((l) => [...l, { id: nextId++, type: "", value: "" }])} className="inline-flex items-center gap-1.5 rounded-xl bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100 dark:bg-green-500/15 dark:text-green-300 dark:hover:bg-green-500/25"><Plus className="h-3.5 w-3.5" />Add Contact</button>}>
              {contacts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center dark:border-slate-600 dark:bg-slate-800/40">
                  <Phone className={`mx-auto h-5 w-5 ${muted}`} /><p className={`mt-2 text-sm ${muted}`}>No contact information added yet</p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {contacts.map((c, i) => (
                    <li key={c.id} className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-[9rem_1fr_auto] sm:items-center dark:border-slate-700 dark:bg-slate-800/50">
                      <Select id={`ct-${c.id}`} value={c.type} onChange={(v) => setContact(c.id, "type", v)} options={o.contactTypes} />
                      <Text id={`cv-${c.id}`} value={c.value} onChange={(v) => setContact(c.id, "value", v)} placeholder="Value" />
                      <button type="button" aria-label={`Remove contact ${i + 1}`} onClick={() => setContacts((l) => l.filter((x) => x.id !== c.id))} className="rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10">Remove</button>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card icon={FileText} title="Notes">
              <Field label="Notes" htmlFor="notes">
                <div className={box}><textarea id="notes" rows={5} value={f.notes} onChange={(e) => set("notes")(e.target.value)} className={`${input} resize-y`} /></div>
              </Field>
            </Card>
          </div>
        </div>

        <div className={`${card} flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between`}>
          <p className={`text-sm ${muted}`}><span className="text-red-600 dark:text-red-400">*</span> Required fields</p>
          <div className="flex gap-3">
            <button type="button" onClick={() => {
              onCancel?.();
              navigate("/users");
            }} className="flex-1 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold hover:bg-slate-50 sm:flex-none dark:border-slate-700 dark:hover:bg-slate-800">Cancel</button>
            <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900 sm:flex-none dark:bg-blue-600 dark:hover:bg-blue-500"><Check className="h-4 w-4" />Save</button>
          </div>
        </div>
      </div>
    </form>
    </section>
    <Footer />
    </>
    
  );
}
