import { useState } from "react";
import { Building2, Monitor, Mail, Phone, Calendar, SquareArrowOutUpRight } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";

// Sample data (the design repeats the same participant); replace with your API data
const participants = Array.from({ length: 6 }, (_, id) => ({
  id,
  name: "Muhammad Khan",
  email: "yahyak977@gmail.com",
  phone: "+322 4727126",
  products: [], // e.g. ["Sachkunde §34a GewO"]
  salesPerson: "Sarah Schmidt",
  totalValue: null, // e.g. "4601.52 €"
  enrolledOn: "15-9-2026",
}));

const muted = "text-slate-500 dark:text-slate-400";
const headings = ["Participants", "Products / Modules", "Sales Person", "Total Value", "Enrollment On"];

const Contact = ({ p }) => (
  <div className="mt-1 space-y-1 text-sm">
    <p className={`flex items-center gap-2 ${muted}`}><Mail className="h-4 w-4 shrink-0" /><span className="break-all">{p.email}</span></p>
    <p className={`flex items-center gap-2 ${muted}`}><Phone className="h-4 w-4 shrink-0" />{p.phone}</p>
  </div>
);
const Products = ({ list }) => (list.length ? list.join(", ") : <span className={muted}>None recorded</span>);
const Value = ({ value }) => (value ?? <span className={muted}>---</span>);
const Enrolled = ({ date }) => (
  <span className={`inline-flex items-center gap-2 whitespace-nowrap ${muted}`}><Calendar className="h-4 w-4" />{date}</span>
);
const View = ({ p, onView }) => (
  <button type="button" onClick={() => onView?.(p)} aria-label={`View ${p.name}`}
    className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">
    <SquareArrowOutUpRight className="h-4 w-4" />View
  </button>
);

export default function ParticipantsAdmin({ onView, onMenuClick }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState("in-person");
  const rows = mode === "in-person" ? participants : [];
  const openParticipant = (participant) => {
    if (onView) onView(participant);
    navigate("/participants-details", { state: { participant } });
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
        <div className="grid w-full grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1 sm:w-80 dark:border-slate-800 dark:bg-slate-900">
          {[["in-person", "In-person", Building2], ["online", "Online", Monitor]].map(([id, label, Icon]) => (
            <button key={id} type="button" onClick={() => setMode(id)} aria-pressed={mode === id}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold ${mode === id ? "bg-blue-950 text-white dark:bg-blue-600" : muted}`}>
              <Icon className="h-4 w-4" />{label}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {/* Table: tablets and up */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr className={muted}>
                  {headings.map((h) => <th key={h} className="whitespace-nowrap px-5 py-5 text-base font-medium">{h}</th>)}
                  <th className="px-5 py-5"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {rows.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => openParticipant(p)}
                    onKeyDown={(event) => {
                      if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        openParticipant(p);
                      }
                    }}
                    tabIndex={0}
                    role="link"
                    className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-5"><p className="font-medium">{p.name}</p><Contact p={p} /></td>
                    <td className="px-5 py-5"><Products list={p.products} /></td>
                    <td className={`px-5 py-5 ${muted}`}>{p.salesPerson}</td>
                    <td className="px-5 py-5 text-center"><Value value={p.totalValue} /></td>
                    <td className="px-5 py-5"><Enrolled date={p.enrolledOn} /></td>
                    <td className="px-5 py-5" onClick={(event) => event.stopPropagation()}><View p={p} onView={openParticipant} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: phones */}
          <ul className="divide-y divide-slate-200 md:hidden dark:divide-slate-800">
            {rows.map((p) => (
              <li
                key={p.id}
                onClick={() => openParticipant(p)}
                onKeyDown={(event) => {
                  if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    openParticipant(p);
                  }
                }}
                tabIndex={0}
                role="link"
                className="cursor-pointer space-y-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0"><p className="font-medium">{p.name}</p><Contact p={p} /></div>
                  <div onClick={(event) => event.stopPropagation()}><View p={p} onView={openParticipant} /></div>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div><dt className={`text-xs ${muted}`}>Products / Modules</dt><dd><Products list={p.products} /></dd></div>
                  <div><dt className={`text-xs ${muted}`}>Sales Person</dt><dd className={muted}>{p.salesPerson}</dd></div>
                  <div><dt className={`text-xs ${muted}`}>Total Value</dt><dd><Value value={p.totalValue} /></dd></div>
                  <div><dt className={`text-xs ${muted}`}>Enrollment On</dt><dd><Enrolled date={p.enrolledOn} /></dd></div>
                </dl>
              </li>
            ))}
          </ul>

          {rows.length === 0 && <p className={`py-16 text-center ${muted}`}>No {mode} participants found.</p>}
        </div>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
