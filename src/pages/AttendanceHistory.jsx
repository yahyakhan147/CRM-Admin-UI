import { useState } from "react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

const STUDENT = "Lena Fischer";
const RATE = 95;

// Newest first. Replace with your API data.
const RECORDS = [
  ["05 Nov 2026", "Present"], ["04 Nov 2026", "Present"], ["03 Nov 2026", "Present"],
  ["02 Nov 2026", "Present"], ["01 Nov 2026", "Absent"], ["31 Oct 2026", "Present"],
  ["30 Oct 2026", "Present"], ["29 Oct 2026", "Present"], ["28 Oct 2026", "Present"],
  ["27 Oct 2026", "Absent"], ["26 Oct 2026", "Present"], ["25 Oct 2026", "Present"],
  ["24 Oct 2026", "Present"], ["23 Oct 2026", "Present"], ["22 Oct 2026", "Absent"],
].map(([date, status], id) => ({ id, date, student: STUDENT, status }));

const DOT = { Present: "bg-green-600 dark:bg-green-400", Absent: "bg-red-600 dark:bg-red-400" };

const Svg = ({ children, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

function downloadCsv(rows) {
  const csv = ["Date,Student,Status", ...rows.map((r) => `${r.date},${r.student},${r.status}`)].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "attendance-history.csv" });
  a.click();
  URL.revokeObjectURL(url);
}

export default function AttendanceHistory({ onMenuClick }) {

  return (
    <>
      <Topbar
        title="Welcome, Fatima"
        subtitle="Teacher! You’re doing great."
        onMenuClick={onMenuClick}
      />
    <div className="min-h-screen bg-[#f3f6fd] px-3 py-3 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        <h1 className="mb-3 text-[28px] font-bold tracking-tight text-[#0b1633] dark:text-white">Attendance History</h1>

        {/* Rate banner */}
        <section className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-green-300 bg-[#edfcf2] px-5 py-4 dark:border-green-500/40 dark:bg-green-500/10">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#0f2557] shadow-sm dark:bg-slate-800 dark:text-amber-300">
              <Svg className="h-[22px] w-[22px]">
                <path d="M12 20h8" /><path d="M16.5 3.5a2.1 2.1 0 013 3L8 18l-4 1 1-4z" />
                <path d="M4 7V5a1 1 0 011-1h5" />
              </Svg>
            </span>
            <h2 className="text-[22px] font-bold text-[#0b1633] dark:text-white">Attendance Rate</h2>
          </div>

          <div className="flex min-w-[260px] flex-1 items-center gap-3 sm:justify-center">
            <span className="text-[24px] font-bold text-[#0b1633] dark:text-white">{RATE}</span>
            <div
              className="h-3 flex-1 overflow-hidden rounded-full bg-[#e9edf3] sm:max-w-[411px] dark:bg-slate-700"
              role="progressbar" aria-valuenow={RATE} aria-valuemin={0} aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-green-600 dark:bg-green-400" style={{ width: `${RATE}%` }} />
            </div>
          </div>

          <button
            onClick={() => downloadCsv(RECORDS)}
            className="flex h-[50px] items-center gap-2.5 rounded-xl bg-[#0f2557] px-6 text-[14px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]"
          >
            <Svg className="h-5 w-5">
              <rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 9h16M12 11.5v5M9.5 14.5l2.5 2.5 2.5-2.5" />
            </Svg>
            Download
          </button>
        </section>

        {/* Table */}
        <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="overflow-x-auto">
            <div className="min-w-[560px]">
              <div className="grid grid-cols-[200px_1fr_190px] items-center border-b border-slate-200 bg-[#f8f9fc] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400">
                <span>Date</span>
                <span>Student</span>
                <span className="text-center">Status</span>
              </div>

              <ul>
                {RECORDS.map((r) => (
                  <li
                    key={r.id}
                    className="grid grid-cols-[200px_1fr_190px] items-center border-b border-slate-200 px-5 py-3 last:border-b-0 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-800/40"
                  >
                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{r.date}</span>
                    <span className="text-[14px] font-semibold text-slate-900 dark:text-slate-100">{r.student}</span>
                    <span className="flex h-9 items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3.5 text-[12px] font-semibold text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                      <span className={`h-2 w-2 rounded-full ${DOT[r.status]}`} />
                      {r.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
}
