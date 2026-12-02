import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import { ArrowUpRight, Ban, Check, Home, X } from "lucide-react";

/* ---------- Data ---------- */

const NAMES = [
  "Aarav Shah", "Emma Wilson", "Liam Chen", "Olivia Brown", "Noah Patel", "Ava Garcia",
  "Ethan Lee", "Sophia Davis", "Lucas Kim", "Mia Johnson", "Mason Clark", "Isabella Ali",
  "Leo Martin", "Amelia Scott", "Oliver Singh", "Harper Lewis", "Elijah Moore", "Evelyn Hall",
];

// Seats not listed here are "present". Change these to match your attendance data.
const STATUS_OVERRIDES = {
  1: "late",
  9: "absent",
  13: "reserved",
  14: "reserved",
  18: "online",
};

const SEATS = Array.from({ length: 42 }, (_, i) => {
  const n = i + 1;
  const id = `B${String(n).padStart(2, "0")}`;
  if (n > NAMES.length) return { id, name: null, status: "blocked" };
  return { id, name: NAMES[i], status: STATUS_OVERRIDES[n] || "present" };
});

const STATUS = {
  present: { label: "Present", seat: "bg-[#35cf63] text-white", dot: "bg-[#35cf63]" },
  late: { label: "Late", seat: "bg-[#ff8a24] text-white", dot: "bg-[#ff8a24]" },
  absent: { label: "Absent", seat: "bg-[#ef4a4a] text-white", dot: "bg-[#ef4a4a]" },
  excuse: { label: "Excuse", seat: "bg-[#2f78b8] text-white", dot: "bg-[#2f78b8]" },
  reserved: { label: "Reserved", seat: "bg-white text-[#263a55]", dot: "bg-white ring-1 ring-slate-300" },
  online: { label: "Online", seat: "bg-[#2f78b8] text-white", dot: "bg-[#2f78b8]" },
  blocked: { label: "Blocked", seat: "bg-[#64748b] text-[#263a55]", dot: "bg-slate-400" },
};

const ATTENDANCE_OPTIONS = [
  { key: "present", label: "Present", className: "bg-green-300 text-green-900 hover:bg-green-400" },
  { key: "absent", label: "Absent", className: "bg-red-300 text-red-800 hover:bg-red-400" },
  { key: "late", label: "Late", className: "bg-orange-300 text-orange-900 hover:bg-orange-400" },
  { key: "excuse", label: "Excuse", className: "bg-blue-600 text-white hover:bg-blue-700" },
  { key: "reserved", label: "Reserved", className: "bg-slate-100 text-slate-700 ring-1 ring-slate-300 hover:bg-slate-200" },
];

/* ---------- Component ---------- */

export default function Class({
  roomName = "Room B",
  defaultDark = false,
  onMenuClick = () => {},
}) {
  // Light mode is the default. Dark mode adds the `dark` class on the outer wrapper.
  const [isDark, setIsDark] = useState(defaultDark);
  const [selectedId, setSelectedId] = useState(null);
  const [seatStatuses, setSeatStatuses] = useState(() =>
    Object.fromEntries(SEATS.map((seat) => [seat.id, seat.status]))
  );

  const blocked = SEATS.filter((s) => s.status === "blocked").length;
  const capacity = SEATS.length - blocked;
  const occupied = SEATS.filter((s) => s.name).length;
  const selected = SEATS.find((s) => s.id === selectedId);

  useEffect(() => {
    if (!selected) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  const stats = [
    {
      label: "Occupied today",
      value: `${occupied} / ${capacity}`,
      icon: ArrowUpRight,
      iconStyle: "bg-indigo-50 text-indigo-500 dark:bg-indigo-400/15 dark:text-indigo-300",
    },
    {
      label: "Available seats",
      value: capacity,
      icon: Check,
      iconStyle: "bg-emerald-50 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
    },
    {
      label: "Blocked seats",
      value: blocked,
      sub: "Temporarily unavailable",
      icon: Ban,
      iconStyle: "bg-slate-100 text-slate-500 dark:bg-slate-700/60 dark:text-slate-300",
    },
    {
      label: "Room capacity",
      value: `${capacity} seats`,
      sub: "Maximum occupancy",
      icon: Home,
      iconStyle: "bg-[#FFF6E8] text-[#B66A12] dark:bg-[#202020] dark:text-seconary",
    },
  ];

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="flex min-h-screen flex-col bg-indigo-50/60 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Topbar
          title="Welcome, Fatima"
          subtitle="Teacher! You’re doing great."
          onMenuClick={onMenuClick}
        />

        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:py-0 lg:px-0">
          <div className="mx-auto">
          {/* Title + theme toggle */}
          <header className="flex items-center justify-between gap-3">
            <h1 className="text-2xl font-bold sm:text-3xl">Class</h1>
          </header>

          {/* Stats */}
          <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {stats.map(({ label, value, sub, icon: Icon, iconStyle }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10 sm:p-5 cursor-pointer transition duration-200 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/40 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:transform-none focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white">{value}</p>
                  {sub && <p className="text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
                </div>
              </div>
            ))}
          </section>

          {/* Layout */}
          <section className="mt-8">
            <div className="flex items-center justify-between gap-3 px-1">
              <h2 className="text-[14px] font-bold text-slate-900 dark:text-white">Classroom layout</h2>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-[8px] font-semibold text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                {roomName}
              </span>
            </div>

            <div className="mt-3 rounded-2xl bg-[#1d5a91] p-3 shadow-lg ring-1 ring-black/5 dark:bg-[#0b2a52] dark:ring-white/10">
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-2 md:grid-cols-6">
                {SEATS.map((seat) => {
                  const isSelected = seat.id === selectedId;
                  const status = seatStatuses[seat.id];
                  return (
                    <li key={seat.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(seat.id)}
                        aria-haspopup="dialog"
                        aria-label={`Set attendance for ${seat.name || seat.id}`}
                        className={`flex h-[65px] w-full flex-col items-center justify-center rounded-[7px] px-1 text-center leading-tight focus:outline-none focus-visible:ring-4 focus-visible:ring-white ${STATUS[status].seat} ${
                          isSelected ? "ring-4 ring-white" : ""
                        }`}
                      >
                        <span className="text-[14px] font-bold sm:text-[14px]">{seat.id}</span>
                        <span className="mt-0.5 w-full text-[11px] font-semibold leading-[1.15] sm:text-[12px]">
                          {seat.name || (status === "blocked" ? "Not available" : "Student")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* Legend + selection details */}
          <footer className="my-6 mb-12 flex flex-col gap-3 px-1 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {Object.entries(STATUS).map(([key, s]) => (
                <li key={key} className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} aria-hidden="true" />
                  {s.label}
                </li>
              ))}
            </ul>
            <p
              aria-live="polite"
              className={selected ? "font-medium text-slate-900 dark:text-white" : ""}
            >
              {selected
                ? `${selected.id} · ${selected.name || (seatStatuses[selected.id] === "blocked" ? "Not available" : "Student")} · ${STATUS[seatStatuses[selected.id]].label}`
                : "Select a seat to view its details"}
            </p>
          </footer>
          </div>
        </main>

        <Footer />
      </div>
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedId(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`Set attendance for ${selected.name || selected.id}`}
            className="w-full max-w-[132px] rounded-xl bg-white p-3 shadow-2xl"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close attendance options"
                className="rounded p-0.5 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-1 grid gap-2">
              {ATTENDANCE_OPTIONS.map(({ key, label, className }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSeatStatuses((current) => ({ ...current, [selected.id]: key }));
                    setSelectedId(null);
                  }}
                  className={`w-full rounded-full px-3 py-1 text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${className}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}