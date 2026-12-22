import { useState } from "react";
import { Home, ChevronRight, ChevronDown, Layers, BookOpen, Info, Shield, Calendar, Euro, Check } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const box = "flex items-center rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const input = "w-full min-w-0 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400 dark:[color-scheme:dark]";
const soft = "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300";

// Fill these from your API
const defaultOptions = {
  modules: [], subjectArea: [], industryBranch: [], degree: [], teachingStyle: ["Fulltime", "Parttime"], classification: [],
};

const initialValues = {
  type: "product", title: "", modules: "", subjectArea: "", attendance: "80", industryBranch: "", degree: "",
  teachingStyle: "", lessons: "", lessonUnit: "45", practicalLessons: "", practicalUnit: "60", weeks: "",
  classSize: "", classification: "", totalCost: "", costPerLesson: "",
};

const Section = ({ icon: Icon, title, children }) => (
  <section className={card}>
    <div className="flex items-center gap-3">
      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${soft}`}><Icon className="h-5 w-5" /></div>
      <h2 className="text-lg font-bold">{title}</h2>
    </div>
    <div className="mt-5 space-y-4">{children}</div>
  </section>
);

const Field = ({ label, required, error, htmlFor, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
      {label}{required && <span className="ml-1 text-red-600 dark:text-red-400">*</span>}
    </label>
    {children}
    {error && <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
  </div>
);

const Select = ({ id, value, onChange, placeholder, options = [], className = "" }) => (
  <div className={`${box} ${className}`}>
    <select id={id} value={value} onChange={onChange} className={`${input} appearance-none ${value ? "" : "text-slate-400"}`}>
      <option value="">{placeholder}</option>
      {options.map((o) => <option key={o} value={o} className="text-slate-900 dark:text-slate-100">{o}</option>)}
    </select>
    <ChevronDown className={`pointer-events-none mr-4 h-4 w-4 shrink-0 ${muted}`} />
  </div>
);

const Suffixed = ({ id, value, onChange, suffix, type = "number" }) => (
  <div className={box}>
    <input id={id} type={type} min="0" step="any" inputMode="decimal" value={value} onChange={onChange} className={input} />
    <span className={`pr-4 text-sm ${muted}`}>{suffix}</span>
  </div>
);

const UnitSelect = ({ id, value, onChange, unit, onUnit }) => (
  <div className={box}>
    <input id={id} type="number" min="0" value={value} onChange={onChange} className={input} />
    <select value={unit} onChange={onUnit} aria-label="Minutes per lesson unit" className="h-full shrink-0 border-l border-slate-300 bg-transparent px-3 py-3 text-sm font-medium outline-none dark:border-slate-700 dark:[color-scheme:dark]">
      <option value="45">45 Min/UE</option>
      <option value="60">60 Min/UE</option>
    </select>
  </div>
);

export default function AddProducts({ options = defaultOptions, onSave, onCancel, onMenuClick }) {
  const [v, setV] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const o = { ...defaultOptions, ...options };
  const set = (key) => (e) => setV((s) => ({ ...s, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!v.title.trim()) next.title = "Title is required.";
    const rate = Number(v.attendance);
    if (v.attendance !== "" && (rate < 0 || rate > 100)) next.attendance = "Enter a value from 0 to 100.";
    setErrors(next);
    if (Object.keys(next).length === 0) onSave?.(v);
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
          <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 text-sm ${muted}`}>
            <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Programs<ChevronRight className="h-4 w-4" />
            <span className="font-medium text-blue-600 dark:text-blue-400">Create Program</span>
          </nav>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Add Products</h1>
        </header>

        <fieldset className={card}>
          <legend className="sr-only">Product type</legend>
          <h2 className="font-bold">Product Type</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[["product", "Product", Layers], ["module", "Module Product", BookOpen]].map(([id, label, Icon]) => {
              const on = v.type === id;
              return (
                <label key={id} className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 focus-within:ring-2 focus-within:ring-blue-500 ${
                  on ? "border-blue-600 bg-blue-50 dark:border-blue-500 dark:bg-blue-500/10" : "border-slate-200 dark:border-slate-700"
                }`}>
                  <input type="radio" name="type" value={id} checked={on} onChange={set("type")} className="h-5 w-5 shrink-0 accent-blue-600" />
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${on ? "bg-white text-blue-600 dark:bg-slate-900" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold">{label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          <Section icon={Info} title="Information">
            <Field label="Title" required htmlFor="title" error={errors.title}>
              <div className={`${box} ${errors.title ? "border-red-500 dark:border-red-500" : ""}`}>
                <input id="title" value={v.title} onChange={set("title")} placeholder="Enter the Title..." aria-invalid={!!errors.title} className={input} />
              </div>
            </Field>
            <Field label="Modules" htmlFor="modules">
              <Select id="modules" value={v.modules} onChange={set("modules")} placeholder="Select Modules..." options={o.modules} />
            </Field>
          </Section>

          <Section icon={Shield} title="Regulatory">
            <Field label="Subject Area" htmlFor="subjectArea">
              <Select id="subjectArea" value={v.subjectArea} onChange={set("subjectArea")} placeholder="Select Subject Area..." options={o.subjectArea} />
            </Field>
            <Field label="Minimum attendance rate" htmlFor="attendance" error={errors.attendance}>
              <Suffixed id="attendance" value={v.attendance} onChange={set("attendance")} suffix="%" />
            </Field>
            <Field label="Industry Branch" htmlFor="industryBranch">
              <Select id="industryBranch" value={v.industryBranch} onChange={set("industryBranch")} placeholder="Select Industry Branch..." options={o.industryBranch} />
            </Field>
            <Field label="Degree" htmlFor="degree">
              <Select id="degree" value={v.degree} onChange={set("degree")} placeholder="Select Degree..." options={o.degree} />
            </Field>
            <Field label="Teaching Style" htmlFor="teachingStyle">
              <Select id="teachingStyle" value={v.teachingStyle} onChange={set("teachingStyle")} placeholder="Select Teaching Style..." options={o.teachingStyle} />
            </Field>
          </Section>

          <Section icon={Calendar} title="Planning">
            <Field label="Lessons" htmlFor="lessons">
              <UnitSelect id="lessons" value={v.lessons} onChange={set("lessons")} unit={v.lessonUnit} onUnit={set("lessonUnit")} />
            </Field>
            <Field label="Practical Lessons" htmlFor="practicalLessons">
              <UnitSelect id="practicalLessons" value={v.practicalLessons} onChange={set("practicalLessons")} unit={v.practicalUnit} onUnit={set("practicalUnit")} />
            </Field>
            <Field label="Duration in Weeks" htmlFor="weeks">
              <Suffixed id="weeks" value={v.weeks} onChange={set("weeks")} suffix="Weeks" />
            </Field>
            <Field label="Expected Class Size" htmlFor="classSize">
              <div className={box}><input id="classSize" type="number" min="0" value={v.classSize} onChange={set("classSize")} className={input} /></div>
            </Field>
          </Section>

          <Section icon={Euro} title="Cost Calculation">
            <Field label="Classification" htmlFor="classification">
              <Select id="classification" value={v.classification} onChange={set("classification")} placeholder="Select Classification..." options={o.classification} />
            </Field>
            <Field label="Total Cost (per participant)" htmlFor="totalCost">
              <Suffixed id="totalCost" value={v.totalCost} onChange={set("totalCost")} suffix="€" />
            </Field>
            <Field label="Cost per Lesson (UE)" htmlFor="costPerLesson">
              <Suffixed id="costPerLesson" value={v.costPerLesson} onChange={set("costPerLesson")} suffix="€" />
            </Field>
          </Section>
        </div>

        <div className={`${card} flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between`}>
          <p className={`text-sm ${muted}`}><span className="text-red-600 dark:text-red-400">*</span> Required field</p>
          <div className="flex gap-3">
            <button type="button" onClick={onCancel} className="flex-1 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold hover:bg-slate-50 sm:flex-none dark:border-slate-700 dark:hover:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900 sm:flex-none dark:bg-blue-600 dark:hover:bg-blue-500">
              <Check className="h-4 w-4" />Save
            </button>
          </div>
        </div>
      </div>
    </form>
    </section>
    <section>
      <Footer />
    </section>
    </>
    
  );
}
