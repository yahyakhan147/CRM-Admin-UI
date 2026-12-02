import { useState } from "react";
import { Link } from "react-router-dom";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

/*
  Dark mode uses Tailwind's `dark:` variant.
  - Tailwind v3: set  darkMode: "class"  in tailwind.config.js
  - Tailwind v4: add  @custom-variant dark (&:where(.dark, .dark *));  to your CSS
  Add/remove the `dark` class on <html> (or any parent) from your own theme switch.
*/

const STATUSES = ["Open", "In Progress", "Resolved"];

const STYLE = {
  Open: {
    tile: "bg-blue-200 dark:bg-blue-400/25",
    pill: "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300",
  },
  "In Progress": {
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
  { id: 1, title: "Request for updated classroom schedule", by: "Anna Fischer", replies: 1, status: "Open", date: "8/14/2026" },
  { id: 2, title: "Projector not working in room 204", by: "Jonas Weber", replies: 5, status: "In Progress", date: "8/2/2026" },
  { id: 3, title: "Please arrange refresher training for security procedures", by: "Max Müller", replies: 3, status: "Resolved", date: "7/29/2026" },
];

const Svg = ({ children, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const TicketIcon = () => (
  <svg viewBox="0 0 32 24" className="h-[26px] w-[26px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
    <path d="M3 4h26v5a3 3 0 000 6v5H3v-5a3 3 0 000-6z" />
  </svg>
);

function StatusSelect({ value, onChange, label }) {
  return (
    <div className={`relative w-[150px] shrink-0 rounded-full ${STYLE[value].pill}`}>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
        <Svg><path d="M6 9l6 6 6-6" /></Svg>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className="h-9 w-full cursor-pointer appearance-none rounded-full bg-transparent pl-11 pr-4 text-[14px] font-semibold outline-none focus:ring-2 focus:ring-indigo-400"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s} className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100">{s}</option>
        ))}
      </select>
    </div>
  );
}

export default function Tickets({ onOpen = () => {}, onMenuClick = () => {} }) {
  const [tickets, setTickets] = useState(SEED);
  const count = (s) => tickets.filter((t) => t.status === s).length;

  const setStatus = (id, status) =>
    setTickets((ts) => ts.map((t) => (t.id === id ? { ...t, status } : t)));

  const stats = [
    [tickets.length, "Tickets"],
    [count("Resolved"), "Resolved"],
    [count("In Progress"), "In Progress"],
    [count("Open"), "Open"],
  ];

  return (
    <>
    <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
        />
    <div className="min-h-screen bg-[#f3f6fd] px-4 py-4 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-[1340px]">
        {/* Hero */}
        <header className="flex flex-wrap items-center justify-between gap-5 rounded-[32px] bg-gradient-to-r from-blue-900 via-violet-500 to-pink-500 px-10 py-8 text-white shadow-lg dark:from-blue-950 dark:via-violet-800 dark:to-pink-700">
          <div>
            <h1 className="text-[40px] font-bold leading-none tracking-tight">Tickets</h1>
            <p className="mt-3 text-[16px] text-white/90">Assigned to Me</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {stats.map(([n, label]) => (
              <div key={label} className="min-w-[156px] rounded-2xl bg-white/20 px-6 py-4 backdrop-blur-sm">
                <p className="text-[26px] font-bold leading-none">{n}</p>
                <p className="mt-2 text-[14px] text-white/85">{label}</p>
              </div>
            ))}
          </div>
        </header>

        {/* List */}
        <ul className="mt-6 space-y-3">
          {tickets.map((t) => (
            <li
              key={t.id}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[22px] bg-white px-6 py-5 shadow-[0_1px_8px_rgba(15,37,87,0.05)] dark:bg-slate-900 dark:shadow-none dark:ring-1 dark:ring-slate-800"
            >
              <Link
                to="/ticket-detail"
                onClick={() => onOpen(t)}
                className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:focus-visible:ring-indigo-300"
              >
                <span className={`grid h-[54px] w-[54px] shrink-0 place-items-center rounded-2xl text-[#0f1b3d] dark:text-slate-100 ${STYLE[t.status].tile}`}>
                  <TicketIcon />
                </span>

                <div className="min-w-0 flex-1 basis-[280px]">
                  <span className="text-[17px] font-bold leading-tight text-[#0b1633] hover:underline dark:text-white">
                    {t.title}
                  </span>
                  <p className="mt-0.5 text-[15px] text-slate-600 dark:text-slate-400">
                    By: {t.by} · {t.replies} replies
                  </p>
                </div>
              </Link>

              <StatusSelect value={t.status} onChange={(s) => setStatus(t.id, s)} label={`Status of ${t.title}`} />
              <Link
                to="/ticket-detail"
                onClick={() => onOpen(t)}
                className="w-[100px] text-right text-[14px] text-slate-600 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:focus-visible:ring-indigo-300"
              >
                {t.date}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <Footer />
    </>
  );
}
