import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

/*
  Dark mode uses Tailwind's `dark:` variant.
  - Tailwind v3: set  darkMode: "class"  in tailwind.config.js
  - Tailwind v4: add  @custom-variant dark (&:where(.dark, .dark *));  to your CSS
  Add/remove the `dark` class on <html> (or any parent) from your own theme switch.
*/

const STYLE = {
  Open: {
    tile: "bg-red-200 dark:bg-red-400/25",
    pill: "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300",
  },
  "Under Review": {
    tile: "bg-yellow-200 dark:bg-yellow-400/25",
    pill: "bg-yellow-100 text-amber-800 dark:bg-yellow-500/20 dark:text-yellow-300",
  },
  Resolved: {
    tile: "bg-green-200 dark:bg-green-400/25",
    pill: "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300",
  },
};

// Replace with your API data
const SEED = [
  { id: 1, subject: "Broken heating in teachers’ room", date: "8/20/2026", status: "Open", anonymous: false },
  { id: 2, subject: "Unclear shift handover process", date: "8/6/2026", status: "Under Review", anonymous: true },
  { id: 3, subject: "Late payment of travel allowance", date: "7/15/2026", status: "Resolved", anonymous: false },
];

const fieldCls =
  "w-full rounded-xl border-2 border-[#e4e6f7] bg-[#fafaff] px-4 text-[14px] text-slate-900 outline-none transition " +
  "focus:border-indigo-400 " +
  "dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:focus:border-indigo-400";

const Svg = ({ children, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const ChatAlertIcon = () => (
  <Svg className="h-[22px] w-[22px]">
    <path d="M4 5h16v11H11l-4 3.5V16H4z" />
    <path d="M12 8.5v3M12 13.6v.1" />
  </Svg>
);

const fmt = (d) => `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;

export default function ComplaintBox({ onMenuClick }) {
  const [complaints, setComplaints] = useState(SEED);
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = () => {
    const err = {};
    if (!subject.trim()) err.subject = "Enter a subject.";
    if (!details.trim()) err.details = "Describe your complaint.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setComplaints((list) => [
      { id: Date.now(), subject: subject.trim(), details: details.trim(), date: fmt(new Date()), status: "Open", anonymous: false },
      ...list,
    ]);
    setSubject("");
    setDetails("");
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  return (
    <>
    <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
        />
    <div className="min-h-screen bg-[#f3f6fd] px-0 py-0 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        {/* Hero */}
        <header className="rounded-[32px] bg-[#033d7d] px-7 py-7 text-white dark:bg-blue-950 dark:ring-1 dark:ring-blue-900">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/20">
              <Svg className="h-6 w-6"><path d="M12 4l9 16H3z" /><path d="M12 10v4M12 17v.1" /></Svg>
            </span>
            <h1 className="text-[32px] font-bold tracking-tight">Complaint Box</h1>
          </div>
          <p className="mt-4 max-w-[400px] text-[14px] leading-snug text-white/90">
            Your complaint goes directly to the Owner, Shift Coordinator, and Quality Manager.
          </p>
        </header>

        {/* Form */}
        <section className="mt-7 rounded-[30px] bg-white px-7 py-8 shadow-[0_2px_14px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
          <h2 className="mb-5 text-[18px] font-bold text-[#0b1633] dark:text-white">Submit a Complaint</h2>

          <label className="block">
            <span className="mb-2 block text-[13px] font-bold text-slate-900 dark:text-slate-100">Subject *</span>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={`${fieldCls} h-[48px] ${errors.subject ? "!border-red-400" : ""}`}
            />
            {errors.subject && <span className="mt-1 block text-[12px] text-red-500">{errors.subject}</span>}
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-[13px] font-bold text-slate-900 dark:text-slate-100">Details *</span>
            <textarea
              rows={5}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className={`${fieldCls} resize-none py-3 ${errors.details ? "!border-red-400" : ""}`}
            />
            {errors.details && <span className="mt-1 block text-[12px] text-red-500">{errors.details}</span>}
          </label>

          <div className="mt-7 flex items-center gap-4">
            <button
              onClick={submit}
              className="h-[46px] rounded-xl bg-[#0f2557] px-7 text-[14px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]"
            >
              Submit Complaint
            </button>
            {sent && <span role="status" className="text-[13px] text-emerald-600 dark:text-emerald-400">Complaint submitted.</span>}
          </div>
        </section>

        {/* List */}
        <section className="mt-6">
          <h2 className="mb-3 text-[18px] font-bold text-[#0b1633] dark:text-white">My Submitted Complaints</h2>
          <ul className="space-y-3">
            {complaints.map((c) => (
              <li
                key={c.id}
                className="flex items-center gap-5 rounded-[20px] bg-white px-5 py-4 shadow-[0_1px_8px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800"
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[#0f1b3d] dark:text-slate-100 ${STYLE[c.status].tile}`}>
                  <ChatAlertIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold text-[#0b1633] dark:text-white">{c.subject}</p>
                  <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                    {c.date}{c.anonymous && " · Submitted anonymously"}
                  </p>
                </div>
                <span className={`mr-2 whitespace-nowrap rounded-full px-5 py-1 text-[11px] font-semibold ${STYLE[c.status].pill}`}>
                  {c.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
}
