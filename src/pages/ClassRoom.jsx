import { useEffect, useState } from "react";
import {
  Building2, Monitor, Plus, Minus, Users, Armchair, Heart, CircleCheck, Repeat, UserPlus, Star, Check, Info, ChevronDown,
} from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

/* ---------- sample data (replace with your API) ---------- */
const room = (id, name, prefix, cap, names, { sick = [], absent = [], blocked = [], base = "present", teacher = null, badge } = {}) => {
  const seats = Array.from({ length: cap }, (_, i) => {
    if (blocked.includes(i)) return { s: "blocked" };
    if (i >= names.length) return { s: "free" };
    return { s: sick.includes(i) ? "sick" : absent.includes(i) ? "absent" : base, name: names[i] };
  });
  return { id, name, prefix, seats, teacher, badge };
};
const split = (s) => s.split(",").map((n) => n.trim());

const initialRooms = [
  room("A", "Room A", "A", 24, split("Aarav S.,Emma W.,Liam C.,Olivia B.,Noah P.,Ava G.,Ethan L.,Sophia D.,Mia J.,Mason C.,Isabella A.,Leo M.,Amelia S.,Oliver S.,Harper L.,Jack T.,Lily H.,Lucas K."),
    { sick: [3, 10], absent: [8], teacher: { name: "Mr. Ramdan", initials: "MR", note: "Replacement for Mr. Ahmad (sick)", replacement: true } }),
  room("B", "Room B", "B", 18, split("Zara K.,Omar H.,Lina F.,Yusuf A.,Mariam S.,Hamza R.,Noor J.,Ibrahim T.,Ayesha M."),
    { sick: [3], teacher: { name: "Ms. Sara Khan", initials: "SK", note: "Assigned teacher" } }),
  room("C", "Room C", "C", 24, split("Daniel R.,Chloe B.,James W.,Grace T.,Henry P.,Lily N.,Jack O.,Ruby E.,Leo H.,Ella F.,Finn G.,Zoe M.,Adam K.,Nora L.,Samir D.,Tara V.,Victor Z.,Hana Y.,Ivan C.,Jade Q."),
    { blocked: [20, 21], teacher: { name: "Mr. Hassan Raza", initials: "HR", note: "Assigned teacher" } }),
  room("D", "Room D", "D", 18, split("Karim N.,Selin A.,Tomas B.,Elif D.,Marco P.,Lea S.,Jonas W.,Aylin C.,Paul H.,Nina F.,Emre T.,Sofia R.,David K.,Maya L."), { base: "none" }),
];

const changeLog = [
  { title: "Room A · Mr. Ahmad → Mr. Ramdan", meta: "Sick leave · Today, 08:15 · by Admin", tag: "Today" },
  { title: "Room C · Ms. Khan → Mr. Raza", meta: "Training · 3 Dec 2026 · by Bereichsleiter", tag: "Past" },
];

/* ---------- styles ---------- */
const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const seatTone = {
  present: "bg-green-500 text-white",
  absent: "bg-red-500 text-white",
  sick: "bg-orange-500 text-white",
  late: "bg-blue-500 text-white",
  none: "border border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200",
  blocked: "bg-slate-500 text-white",
  free: "border border-dashed border-slate-300 text-slate-400 dark:border-slate-600 dark:text-slate-500",
};
const statuses = [["present", "Present", "bg-green-500"], ["absent", "Absent", "bg-red-500"], ["sick", "Sick (K)", "bg-orange-500"], ["late", "Late", "bg-blue-500"]];
const label = (r, i) => `${r.prefix}${String(i + 1).padStart(2, "0")}`;
const stats = (r) => {
  const taken = r.seats.filter((s) => !["free", "blocked"].includes(s.s)).length;
  const blocked = r.seats.filter((s) => s.s === "blocked").length;
  const cap = r.seats.length;
  return { cap, taken, blocked, free: cap - taken - blocked, sick: r.seats.filter((s) => s.s === "sick").length, pct: Math.round((taken / cap) * 100) };
};

function Seat({ r, i, seat, selected, source, open, isRoomA, onOpen, onStatus, onSelect }) {
  const occupied = seat.s !== "blocked";
  const tone = selected ? "bg-blue-600 text-white ring-2 ring-white" : seat.s === "free" && source ? "bg-white text-slate-500" : seatTone[seat.s];
  return (
    <div className="relative min-w-0">
      <button type="button" disabled={!occupied} onClick={onOpen} aria-label={`${label(r, i)} ${seat.name ?? seat.s}`}
        className={`relative flex w-full min-w-0 flex-col items-center justify-center rounded-xl px-0.5 text-center leading-tight ${isRoomA ? "h-16 sm:h-20" : "h-12 sm:h-14"} ${tone} ${occupied ? "cursor-pointer hover:brightness-110" : "cursor-default"}`}>
        <span className="text-[10px] font-bold sm:text-xs">{label(r, i)}</span>
        <span className="w-full truncate text-[9px] opacity-90 sm:text-[11px]">{seat.s === "free" ? "Free" : seat.s === "blocked" ? "Blocked" : seat.name}</span>
        {selected && <Check className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white p-0.5 text-blue-600" />}
        {seat.s === "sick" && !selected && <span className="absolute right-0.5 top-0.5 bg-orange-300/90 p-1 h-5 w-5 rounded-full text-[10px] font-bold text-white">K</span>}
      </button>
      {open && (
        <div role="menu" className="fixed inset-x-4 bottom-4 z-40 rounded-xl border border-slate-200 bg-white p-2 text-sm text-slate-900 shadow-xl sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-full sm:mt-2 sm:w-56 sm:-translate-x-1/2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <p className={`px-3 py-1.5 text-[11px] ${muted}`}>{seat.name || "Free seat"} · {label(r, i)} — attendance</p>
          {statuses.map(([key, text, dot]) => (
            <button key={key} role="menuitem" type="button" onClick={() => onStatus(key)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-700">
              <span className={`h-2 w-2 rounded-full ${dot}`} />{text}
              {seat.s === key && <Check className="ml-auto h-4 w-4 text-green-600" />}
            </button>
          ))}
          {seat.s !== "free" && (
            <button role="menuitem" type="button" onClick={onSelect} className="mt-1 flex w-full items-center gap-3 rounded-lg border-t border-slate-200 px-3 py-2 text-left font-medium text-indigo-600 hover:bg-slate-100 dark:border-slate-700 dark:text-indigo-300 dark:hover:bg-slate-700">
              <Repeat className="h-4 w-4" />{selected ? "Unselect" : "Move to another room"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ClassRoom({ onAddRoom, onChangeTeacher, onViewAllLog, onMenuClick }) {
  const [mode, setMode] = useState("in-person");
  const [rooms, setRooms] = useState(initialRooms);
  const [activeRoomId, setActiveRoomId] = useState("A");
  const [sel, setSel] = useState({ roomId: null, idx: [] });
  const [menu, setMenu] = useState(null); // { roomId, i }
  const [target, setTarget] = useState("");

  useEffect(() => {
    if (!menu) return;
    const close = (e) => { if (!e.target.closest?.("[role=menu]") && !e.target.closest?.("button[aria-label]")) setMenu(null); };
    const esc = (e) => e.key === "Escape" && setMenu(null);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, [menu]);

  const all = rooms.map(stats);
  const total = all.reduce((a, s) => ({ cap: a.cap + s.cap, taken: a.taken + s.taken, free: a.free + s.free, sick: a.sick + s.sick }), { cap: 0, taken: 0, free: 0, sick: 0 });
  const maxFree = Math.max(...all.map((s) => s.free));
  const richest = rooms.filter((_, i) => all[i].free === maxFree);

  const source = rooms.find((r) => r.id === sel.roomId);
  const targets = rooms.filter((r) => r.id !== sel.roomId);
  const targetRoom = targets.find((r) => r.id === target) ?? [...targets].sort((a, b) => stats(b).free - stats(a).free)[0];
  const canMove = source && targetRoom && stats(targetRoom).free >= sel.idx.length;

  const patchSeat = (roomId, i, patch) =>
    setRooms((rs) => rs.map((r) => (r.id === roomId ? { ...r, seats: r.seats.map((s, k) => (k === i ? { ...s, ...patch } : s)) } : r)));
  const select = (roomId, i) =>
    setSel((s) => {
      const base = s.roomId === roomId ? s.idx : [];
      const idx = base.includes(i) ? base.filter((k) => k !== i) : [...base, i];
      return { roomId: idx.length ? roomId : null, idx };
    });
  const resize = (roomId, delta) =>
    setRooms((rs) => rs.map((r) => {
      if (r.id !== roomId) return r;
      if (delta > 0) return { ...r, seats: [...r.seats, { s: "free" }] };
      const last = r.seats[r.seats.length - 1];
      return last.s === "free" ? { ...r, seats: r.seats.slice(0, -1) } : r; // only remove an empty last seat
    }));
  const moveStudents = () => {
    if (!canMove) return;
    setRooms((rs) => {
      const picked = sel.idx.map((i) => rs.find((r) => r.id === source.id).seats[i]);
      let k = 0;
      return rs.map((r) => {
        if (r.id === source.id) return { ...r, seats: r.seats.map((s, i) => (sel.idx.includes(i) ? { s: "free" } : s)) };
        if (r.id === targetRoom.id) return { ...r, seats: r.seats.map((s) => (s.s === "free" && k < picked.length ? picked[k++] : s)) };
        return r;
      });
    });
    setSel({ roomId: null, idx: [] });
  };
  const markSick = () => {
    sel.idx.forEach((i) => patchSeat(source.id, i, { s: "sick" }));
    setSel({ roomId: null, idx: [] });
  };

  const today = new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  return (
    <>
    <Topbar
          title="Welcome, Fatima"
          subtitle="Student! You’re doing great."
          onMenuClick={onMenuClick}
          />
    
    <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-5">
        <header className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1 rounded-2xl bg-white p-1 shadow-sm dark:bg-slate-900">
            {[["in-person", "In-person", Building2], ["online", "Online", Monitor]].map(([id, text, Icon]) => (
              <button key={id} type="button" onClick={() => setMode(id)} aria-pressed={mode === id}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${mode === id ? "bg-blue-950 text-white dark:bg-blue-600" : muted}`}>
                <Icon className="h-4 w-4" />{text}
              </button>
            ))}
          </div>
          <span className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium dark:border-slate-800 dark:bg-slate-900">{today}</span>
          <button type="button" onClick={onAddRoom} className="ml-auto inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-2.5 text-sm font-semibold text-white dark:bg-blue-600">
            <Plus className="h-4 w-4" />Add Room
          </button>
        </header>

        {mode === "online" ? (
          <div className={`${card} py-16 text-center ${muted}`}>No online rooms connected yet.</div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {[
                ["Rooms", rooms.length, `${rooms.filter((r) => r.teacher).length} with a teacher`, Building2, "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"],
                ["Occupied seats", `${total.taken} / ${total.cap}`, `${Math.round((total.taken / total.cap) * 100)}% of total capacity`, Users, "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300"],
                ["Free seats", total.free, `${richest.map((r) => r.name).join(" and ")} ${richest.length > 1 ? "have" : "has"} the most (${maxFree})`, Armchair, "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300"],
                ["Sick today (K)", total.sick, rooms.filter((r) => stats(r).sick).map((r) => r.id).join(" and ") || "None", Heart, "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300"],
              ].map(([title, value, note, Icon, tone]) => (
                <div key={title} className={`${card} flex items-start gap-3`}>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
                  <div className="min-w-0">
                    <p className={`text-xs ${muted}`}>{title}</p>
                    <p className="text-2xl font-bold">{value}</p>
                    <p className={`text-xs ${muted}`}>{note}</p>
                  </div>
                </div>
              ))}
            </div>

            {source && (
              <div className="sticky top-2 z-30 flex flex-wrap items-center gap-3 rounded-2xl bg-blue-900 p-4 text-white shadow-lg dark:bg-blue-950 dark:ring-1 dark:ring-blue-800">
                <CircleCheck className="h-6 w-6 shrink-0 fill-yellow-500 text-blue-900" />
                <p className="min-w-0 flex-1 basis-48 text-sm font-semibold">
                  {sel.idx.length} students selected in {source.name}
                  <span className="ml-2 text-xs font-normal text-blue-200">{sel.idx.map((i) => source.seats[i].name).join(", ")}</span>
                </p>
                <label className="relative inline-flex items-center rounded-lg bg-blue-600 text-sm">
                  <span className="pl-3 text-blue-100">Move to:</span>
                  <select value={targetRoom?.id} onChange={(e) => setTarget(e.target.value)} aria-label="Target room"
                    className="appearance-none bg-transparent py-2 pl-2 pr-8 font-semibold outline-none">
                    {targets.map((r) => <option key={r.id} value={r.id} className="text-slate-900">{r.name} ({stats(r).free} free)</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2 h-4 w-4" />
                </label>
                <button type="button" disabled={!canMove} onClick={moveStudents} className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-50">
                  <Repeat className="h-4 w-4" />Move students
                </button>
                <button type="button" onClick={markSick} className="rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-white">Mark sick</button>
                <button type="button" onClick={() => setSel({ roomId: null, idx: [] })} className="px-2 text-sm font-semibold">Clear</button>
              </div>
            )}

            <div className="grid items-start gap-5 lg:grid-cols-2">
              {rooms.map((r, ri) => {
                const st = all[ri];
                const isSource = r.id === sel.roomId;
                const isTarget = source && r.id === targetRoom?.id;
                const isActiveRoom = r.id === activeRoomId;
                const isRoomA = isActiveRoom;
                return (
                  <section
                    key={r.id}
                    onClick={() => setActiveRoomId(r.id)}
                    className={`cursor-pointer ${isActiveRoom ? "rounded-[28px] bg-[#1d5a91] p-4 text-white shadow-xl sm:p-5 dark:bg-[#123b67]" : `rounded-3xl border p-4 sm:p-5 ${isSource ? "border-blue-900 bg-blue-900 text-white dark:border-blue-800 dark:bg-blue-950" : `bg-white dark:bg-slate-900 ${isTarget ? "border-blue-500 ring-2 ring-blue-500" : "border-slate-200 shadow-sm dark:border-slate-800"}`}`}`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className={`${isRoomA ? "text-2xl font-bold" : "text-lg font-bold"}`}>{r.name}</h2>
                      {isTarget && st.free === maxFree && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                          <Star className="h-3 w-3" />Most potential · {st.free} free
                        </span>
                      )}
                      <div className={`ml-auto inline-flex items-center gap-1 rounded-xl p-1 text-sm font-semibold ${isRoomA ? "bg-white text-slate-900" : isSource ? "bg-white text-slate-900" : "border border-slate-200 dark:border-slate-700"}`}>
                        <button type="button" aria-label={`Remove a seat from ${r.name}`} onClick={() => resize(r.id, -1)} className="grid h-7 w-7 place-items-center"><Minus className="h-4 w-4" /></button>
                        <span className="px-1">{st.cap} seats</span>
                        <button type="button" aria-label={`Add a seat to ${r.name}`} onClick={() => resize(r.id, 1)} className={`grid h-7 w-7 place-items-center rounded-lg ${isRoomA ? "bg-[#1d5a91] text-white" : "bg-blue-950 text-white"}`}><Plus className="h-4 w-4" /></button>
                      </div>
                    </div>

                    <div className={`mt-4 flex flex-wrap items-center gap-3 rounded-2xl p-4 ${isRoomA ? "bg-white text-slate-900" : isSource ? "bg-white text-slate-900" : r.teacher ? "bg-slate-50 dark:bg-slate-800/60" : "border border-dashed border-slate-300 dark:border-slate-600"}`}>
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold ${isRoomA ? "bg-[#ffd9b8] text-[#c55d18]" : "bg-orange-100 text-orange-700 dark:bg-indigo-500/20 dark:text-indigo-300"}`}>{r.teacher ? r.teacher.initials : <UserPlus className="h-5 w-5" />}</span>
                      <div className="min-w-0 flex-1 basis-36">
                        <p className="font-semibold">{r.teacher?.name ?? "No teacher assigned today"}
                          {r.teacher?.replacement && <span className="ml-2 rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-orange-600">Replacement</span>}
                        </p>
                        <p className={`text-xs ${isSource ? "text-slate-500" : muted}`}>{r.teacher?.note ?? "One teacher per room per day"}</p>
                      </div>
                      <button type="button" onClick={() => onChangeTeacher?.(r)}
                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${r.teacher ? "border border-slate-300 bg-white text-slate-900 dark:border-slate-600" : "bg-blue-950 text-white dark:bg-blue-600"}`}>
                        {r.teacher ? <Repeat className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}{r.teacher ? "Change teacher" : "Assign teacher"}
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span><b>{st.taken}</b> taken</span>
                      <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500" /><b>{st.free}</b> free</span>
                      {st.sick > 0 && <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-600">{st.sick} sick (K)</span>}
                      <span className="ml-auto font-semibold">{st.pct}% full</span>
                    </div>
                    <div className={`mt-2 flex h-3 overflow-hidden rounded-full ${isRoomA ? "bg-white" : isSource ? "bg-white/20" : "bg-slate-200 dark:bg-slate-700"}`}
                      role="img" aria-label={`${st.pct}% full`}>
                      <span className={isRoomA ? "bg-green-500" : r.teacher ? (isSource ? "bg-green-500" : "bg-blue-900 dark:bg-blue-500") : "bg-orange-500"} style={{ width: `${(st.taken / st.cap) * 100}%` }} />
                      {!isRoomA && <span className="bg-slate-400" style={{ width: `${(st.blocked / st.cap) * 100}%` }} />}
                    </div>

                    <p className={`mt-3 rounded-lg py-2 text-center text-[10px] font-semibold uppercase tracking-wider ${isRoomA ? "bg-white text-slate-500" : isSource ? "bg-white/15 text-blue-100" : "bg-slate-100 dark:bg-slate-800 " + muted}`}>Whiteboard · Teacher desk</p>
                    <div className={`mt-3 grid grid-cols-6 gap-1.5 sm:gap-2 ${isRoomA ? "gap-y-2" : ""}`}>
                      {r.seats.map((seat, i) => (
                        <Seat key={i} r={r} i={i} seat={seat} source={isSource} isRoomA={isRoomA}
                          selected={isSource && sel.idx.includes(i)}
                          open={menu?.roomId === r.id && menu.i === i}
                          onOpen={() => setMenu(menu?.roomId === r.id && menu.i === i ? null : { roomId: r.id, i })}
                          onStatus={(s) => {
                            patchSeat(r.id, i, seat.s === "free" ? { s, name: "Student" } : { s });
                            setMenu(null);
                          }}
                          onSelect={() => { select(r.id, i); setMenu(null); }} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-2">
              <section className={card}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><h2 className="font-bold">Seat utilization by room</h2><p className={`text-xs ${muted}`}>Total seats, taken and free per room</p></div>
                  <div className={`flex items-center gap-3 text-xs ${muted}`}>
                    {[["Taken", "bg-blue-950 dark:bg-blue-500"], ["Blocked", "bg-slate-300 dark:bg-slate-500"], ["Free", "bg-blue-100 dark:bg-slate-700"]].map(([t, c]) => <span key={t} className="inline-flex items-center gap-1"><span className={`h-2 w-2 rounded-full ${c}`} />{t}</span>)}
                  </div>
                </div>
                <ul className="mt-5 space-y-4">
                  {rooms.map((r, i) => (
                    <li key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="w-14 font-semibold">{r.name}</span>
                      <span className="flex h-3 min-w-[8rem] flex-1 overflow-hidden rounded-full bg-blue-100 dark:bg-slate-700">
                        <span className="bg-blue-950 dark:bg-blue-500" style={{ width: `${(all[i].taken / all[i].cap) * 100}%` }} />
                        <span className="bg-slate-300 dark:bg-slate-500" style={{ width: `${(all[i].blocked / all[i].cap) * 100}%` }} />
                      </span>
                      <span className={muted}>{all[i].taken} / {all[i].cap} · {all[i].free} free</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className={card}>
                <div className="flex items-start justify-between gap-3">
                  <div><h2 className="font-bold">Teacher change log</h2><p className={`text-xs ${muted}`}>Every substitution is documented automatically</p></div>
                  <button type="button" onClick={onViewAllLog} className="text-sm font-semibold">View all</button>
                </div>
                <ul className="mt-4 space-y-3">
                  {changeLog.map((c) => (
                    <li key={c.title} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-indigo-600 dark:border-slate-700 dark:bg-slate-900 dark:text-indigo-300"><Repeat className="h-4 w-4" /></span>
                      <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold">{c.title}</p><p className={`text-xs ${muted}`}>{c.meta}</p></div>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${c.tag === "Today" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`}>{c.tag}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex gap-2 rounded-xl bg-blue-50 p-3 text-xs text-blue-800 dark:bg-blue-500/10 dark:text-blue-300">
                  <Info className="h-4 w-4 shrink-0" />One room can only have one teacher per day. Replacements are shown on the room and in this log.
                </p>
              </section>
            </div>

            <ul className={`flex flex-wrap gap-x-5 gap-y-2 text-xs ${muted}`} aria-label="Legend">
              {[["Present", "bg-emerald-500"], ["Absent", "bg-red-500"], ["Sick (K)", "bg-orange-500"], ["Selected", "bg-indigo-500"], ["Free", "bg-slate-300"], ["Blocked", "bg-slate-500"]].map(([t, c]) => (
                <li key={t} className="inline-flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${c}`} />{t}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
    <Footer />
    </>
    
  );
}
