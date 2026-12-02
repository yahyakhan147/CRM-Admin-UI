import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";


const STATUSES = ["Open", "In Progress", "Resolved"];
const CURRENT_USER = { name: "Klaus Weber", role: "TEACHER" };

// Replace with your API data
const TICKET = {
  title: "Please arrange refresher training for security procedures",
  by: "Max Müller",
  priority: "HIGH",
  created: "7/29/2026",
  status: "Resolved",
  description:
    "Our team needs an updated training session on the §34a GewO refresher procedures. Can you schedule this for next month? Please confirm availability and send the proposed dates.",
};

const THREAD = [
  {
    id: 1, author: "Klaus Weber", role: "TEACHER", at: "7/29/2026, 8:45:27 AM", statusChange: "In Progress",
    text: "Understood. I have reviewed the schedule and can offer the following dates: 15th August (morning), 18th August (afternoon), or 22nd August (full day). Please let me know which works best.",
  },
  {
    id: 2, author: "Max Müller", role: "OWNER", at: "7/29/2026, 8:47:06 AM", statusChange: null,
    text: "Thank you for the dates. Let's go with 18th August afternoon. Please confirm the room booking and send a reminder to all participants.",
  },
  {
    id: 3, author: "Klaus Weber", role: "TEACHER", at: "7/29/2026, 8:48:03 AM", statusChange: "Resolved",
    text: "Confirmed — 18th August afternoon is booked. Room 3 is reserved. I will send reminders to all participants by 10th August.",
  },
];

const PILL = {
  Open: "bg-blue-100 text-blue-700 dark:bg-blue-500/25 dark:text-blue-200",
  "In Progress": "bg-yellow-100 text-amber-800 dark:bg-yellow-500/25 dark:text-yellow-200",
  Resolved: "bg-green-100 text-green-700 dark:bg-green-500/25 dark:text-green-200",
};

const Svg = ({ children, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const SectionLabel = ({ children }) => (
  <h2 className="px-1 text-[13px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{children}</h2>
);

export default function TicketDetail({ onBack = () => {}, onReply = () => {}, hideFormWhenResolved = false }, { onMenuClick }) {
  const [status, setStatus] = useState(TICKET.status);
  const [thread, setThread] = useState(THREAD);
  const [text, setText] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    const changed = newStatus && newStatus !== status ? newStatus : null;
    if (!text.trim() && !changed) {
      setError("Write a reply or choose a new status.");
      return;
    }
    setError("");
    setThread((t) => [
      ...t,
      {
        id: Date.now(), author: CURRENT_USER.name, role: CURRENT_USER.role,
        at: new Date().toLocaleString("en-US"), statusChange: changed, text: text.trim(),
      },
    ]);
    if (changed) setStatus(changed);
    onReply({ text: text.trim(), status: changed });
    setText("");
    setNewStatus("");
  };

  const showForm = !(hideFormWhenResolved && status === "Resolved");

  return (
    <>
    <Topbar
          title="Welcome, Fatima"
          subtitle="Teacher! You’re doing great."
          onMenuClick={onMenuClick}
          />
    <div className="min-h-screen bg-[#f3f6fd] px-0 py-0 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        {/* Header */}
        <header className="rounded-[36px] bg-gradient-to-r from-[#00265e] to-[#0052b8] px-10 py-9 text-white shadow-lg dark:from-slate-900 dark:to-blue-900 dark:ring-1 dark:ring-slate-800">
          <Link to="/tickets" onClick={onBack} className="flex items-center gap-1.5 text-[13px] font-semibold hover:underline">
            <Svg className="h-3.5 w-3.5"><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>
            Back to Tickets
          </Link>

          <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-[24px] font-bold leading-tight tracking-tight">{TICKET.title}</h1>
              <p className="mt-3 text-[13px] text-white/90">
                By: {TICKET.by} · Priority: {TICKET.priority} · Created: {TICKET.created}
              </p>
            </div>
            <span className={`rounded-full px-7 py-2 text-[13px] font-bold ${PILL[status]}`}>{status}</span>
          </div>

          <hr className="my-5 border-white/20" />
          <p className="max-w-[560px] text-[13px] leading-[1.8] text-white/95">{TICKET.description}</p>
        </header>

        {/* Thread */}
        <div className="mt-14">
          <SectionLabel>Thread</SectionLabel>
          <ul className="mt-4 space-y-4">
            {thread.map((m) => (
              <li
                key={m.id}
                className="rounded-[34px] bg-white px-11 py-8 shadow-[0_1px_8px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="flex items-baseline gap-8">
                    <span className="text-[17px] font-bold text-[#0b1633] dark:text-white">{m.author}</span>
                    <span className="text-[13px] uppercase text-slate-500 dark:text-slate-400">({m.role})</span>
                  </p>
                  <time className="text-[13px] text-slate-500 dark:text-slate-400">{m.at}</time>
                </div>

                {m.statusChange && (
                  <p className="mt-3 text-[13px] font-bold text-[#0f2557] dark:text-indigo-300">
                    changed status to {m.statusChange}
                  </p>
                )}
                {m.text && (
                  <p className={`max-w-[580px] text-[13px] leading-[1.8] text-slate-800 dark:text-slate-200 ${m.statusChange ? "mt-2" : "mt-3"}`}>
                    {m.text}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Reply form */}
        {showForm ? (
          <section className="mt-12" aria-label="Reply form">
            <div className="rounded-[34px] bg-white px-11 pb-6 pt-8 shadow-[0_1px_8px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800">
              <textarea
                rows={5}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a reply…"
                className="w-full resize-none rounded-[22px] border-2 border-[#dfe2fa] bg-[#f9faff] px-6 py-5 text-[17px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400"
              />

              <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
                <label className="block w-full sm:w-[468px]">
                  <span className="mb-2 block text-[15px] font-bold text-[#0b1633] dark:text-slate-100">Change status</span>
                  <span className="relative block">
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="h-[62px] w-full appearance-none rounded-[20px] border-2 border-[#dfe2fa] bg-[#f9faff] px-5 pr-12 text-[16px] text-slate-800 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:[color-scheme:dark]"
                    >
                      <option value=""></option>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-300">
                      <Svg className="h-5 w-5"><path d="M6 9l6 6 6-6" /></Svg>
                    </span>
                  </span>
                </label>

                <div className="flex items-center gap-4">
                  {error && <span role="alert" className="text-[13px] text-red-500">{error}</span>}
                  <button
                    onClick={submit}
                    className="h-[60px] w-[222px] rounded-[20px] bg-[#00265e] text-[17px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]"
                  >
                    Submit Reply
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <p className="mt-10 rounded-2xl bg-white px-6 py-5 text-center text-[13px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            This ticket is resolved, so replies are closed.
          </p>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
}
