import { useEffect, useRef, useState } from "react";
import { Home, ChevronRight, ChevronDown, BookOpen, Users, Check, X } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useLocation, useNavigate } from "react-router-dom";

const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const box = "rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const input = "w-full min-w-0 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400";

// Sample data; pass your own `lecturers` prop: [{ id, name }]
const sampleLecturers = [
  { id: 1, name: "Said Abdel-Fattah" },
  { id: 2, name: "Tariq-Syed Ahmad" },
  { id: 3, name: "Frank Behr" },
  { id: 4, name: "Eric Golembiewski" },
];

function LecturerSelect({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [open]);

  const toggle = (id) => onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  const selected = options.filter((o) => value.includes(o.id));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        id="lecturers"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`${box} flex w-full items-center gap-3 px-4 py-3 text-left text-sm`}
      >
        <Users className={`h-4 w-4 shrink-0 ${muted}`} />
        {selected.length === 0 ? (
          <span className="flex-1 text-slate-400">Select one or more lecturers</span>
        ) : (
          <span className="flex flex-1 flex-wrap gap-2">
            {selected.map((s) => (
              <span key={s.id} className="inline-flex items-center gap-1 rounded-full bg-blue-50 py-0.5 pl-3 pr-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                {s.name}
                <span
                  role="button"
                  tabIndex={0}
                  aria-label={`Remove ${s.name}`}
                  onClick={(e) => { e.stopPropagation(); toggle(s.id); }}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); e.preventDefault(); toggle(s.id); } }}
                  className="grid h-5 w-5 place-items-center rounded-full hover:bg-blue-100 dark:hover:bg-blue-500/30"
                >
                  <X className="h-3 w-3" />
                </span>
              </span>
            ))}
          </span>
        )}
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${muted} ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <ul role="listbox" aria-multiselectable="true" className="absolute z-10 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {options.length === 0 && <li className={`px-4 py-3 text-sm ${muted}`}>No lecturers available.</li>}
          {options.map((o) => {
            const on = value.includes(o.id);
            return (
              <li key={o.id} role="option" aria-selected={on}>
                <button type="button" onClick={() => toggle(o.id)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800">
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded border ${on ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 dark:border-slate-600"}`}>
                    {on && <Check className="h-3.5 w-3.5" />}
                  </span>
                  {o.name}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function AddTopic({ lecturers = sampleLecturers, programTitle = "Sachkunde §34a GewO - Erweiterungskurs", onSave, onCancel, onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lecturerIds, setLecturerIds] = useState([]);
  const [error, setError] = useState("");
  const selectedProductName = location.state?.product?.name || programTitle;

  const handleCancel = () => {
    if (onCancel) onCancel();
    else {
      navigate("/product-curriculum", {
        state: { product: location.state?.product },
      });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) { setError("Title is required."); return; }
    setError("");
    const topic = { title: title.trim(), description: description.trim(), lecturerIds };
    if (onSave) onSave(topic);
    else {
      navigate("/product-curriculum", {
        state: { product: location.state?.product },
      });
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
    <form onSubmit={submit} noValidate className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <header>
          <nav aria-label="Breadcrumb" className={`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm ${muted}`}>
            <Home className="h-4 w-4 shrink-0" /><ChevronRight className="h-4 w-4 shrink-0" />Programs
            <ChevronRight className="h-4 w-4 shrink-0" /><span className="max-w-[10rem] truncate">{selectedProductName}</span>
            <ChevronRight className="h-4 w-4 shrink-0" />Curriculum
            <ChevronRight className="h-4 w-4 shrink-0" /><span className="font-medium text-blue-600 dark:text-blue-400">Create Topic</span>
          </nav>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Create Topic</h1>
          <p className={`mt-1 text-sm ${muted}`}>Add a new topic to this curriculum.</p>
        </header>

        <div className={card}>
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold">Topic details</h2>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <label htmlFor="title" className="mb-1.5 block text-sm font-semibold">
                Title <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <div className={`${box} ${error ? "border-red-500 dark:border-red-500" : ""}`}>
                <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} aria-invalid={!!error} aria-describedby={error ? "title-error" : undefined} className={input} />
              </div>
              {error && <p id="title-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
            </div>

            <div>
              <label htmlFor="description" className="mb-1.5 block text-sm font-semibold">Description</label>
              <div className={box}>
                <textarea id="description" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} className={`${input} resize-y`} />
              </div>
            </div>

            <div>
              <label htmlFor="lecturers" className="mb-1.5 block text-sm font-semibold">Lecturers</label>
              <LecturerSelect options={lecturers} value={lecturerIds} onChange={setLecturerIds} />
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <p className={`text-sm ${muted}`}><span className="text-red-600 dark:text-red-400">*</span> Required field</p>
            <div className="flex gap-3">
              <button type="button" onClick={handleCancel} className="flex-1 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold hover:bg-slate-50 sm:flex-none dark:border-slate-700 dark:hover:bg-slate-800">
                Cancel
              </button>
              <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900 sm:flex-none dark:bg-blue-600 dark:hover:bg-blue-500">
                <Check className="h-4 w-4" />Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
    </section>
    <Footer />
    </>
    
  );
}
