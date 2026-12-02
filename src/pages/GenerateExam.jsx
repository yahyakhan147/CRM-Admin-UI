import { useMemo, useState } from "react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";

const CHAPTERS = [
  [1, "Recht der öffentlichen Sicherheit und Ordnung", 7, 200],
  [2, "Gewerberecht", 5, 200],
  [3, "Datenschutz", 5, 100],
  [4, "Bürgerliches Recht", 12, 300],
  [5, "Straf- und Verfahrensrecht", 13, 300],
  [6, "Unfallverhütungsvorschriften", 8, 150],
  [7, "Umgang mit Waffen", 5, 100],
  [8, "Umgang mit Menschen", 19, 300],
  [9, "Grundlagen der Sicherheitstechnik", 8, 150],
].map(([no, name, quota, bank]) => ({ no, name, quota, bank })); // quota = Simulation rule, bank = sample size of question bank
const SIM_TOTAL = CHAPTERS.reduce((s, c) => s + c.quota, 0); // 82

const TYPES = [
  ["Random", "Random"],
  ["MC", "Only MC"],
  ["SC", "Only SC"],
  ["Simulation", "Simulation"],
];
const COUNTS = [5, 10, 15, 20, 30, 40];
const DURATIONS = [10, 15, 17, 30, 60, 120];
const LETTERS = ["A", "B", "C", "D", "E", "F"];
const STUDENTS = ["Fatima Al-Hassan", "Yahya Khan", "Mehmet Yilmaz", "Mustansar Aleem", "Rizwan Sheikh", "Onur Kabaca", "Anna Fischer", "Jonas Weber"];

/* Placeholder question bank — replace with your API data */
const BANK = Object.fromEntries(
  CHAPTERS.map((c) => [
    c.no,
    Array.from({ length: c.bank }, (_, i) => {
      const n = i + 1, mc = n % 3 === 0, six = mc && n % 2 === 0, len = six ? 6 : 4;
      return {
        id: `${c.no}-${n}`, ch: c.no, n, type: mc ? "MC" : "SC",
        text: `Beispielfrage ${n} zu „${c.name}“. Welche Aussage ist richtig?`,
        options: Array.from({ length: len }, (_, k) => `Antwortmöglichkeit ${LETTERS[k]} (Platzhaltertext)`),
        correct: mc ? [0, len - 1 - (six ? 0 : 1)] : [n % 4],
      };
    }),
  ])
);
const ALL = Object.values(BANK).flat();
const byId = Object.fromEntries(ALL.map((q) => [q.id, q]));

const SEED_HISTORY = [
  { id: 1, date: "24 Nov 2026", chapter: "All Chapters", questions: 82, type: "Simulation", duration: 120, students: 24 },
  { id: 2, date: "21 Nov 2026", chapter: "Umgang mit Menschen", questions: 15, type: "Random", duration: 30, students: 18 },
];

const typeLabel = (t) => TYPES.find((x) => x[0] === t)[1];
const Svg = ({ d, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const card = "rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";
const primary = "rounded-xl bg-[#0f2557] px-5 py-2.5 text-[13px] font-bold text-[#e8b324] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-amber-400 dark:text-[#fccf3a]";
const field = "h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-[13px] font-semibold text-slate-900 outline-none focus:border-indigo-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:[color-scheme:dark]";

/* ---------- step 1: create exam form + history ---------- */
function CreateForm({ history, onCreate }) {
  const [f, setF] = useState({ chapter: 2, count: 20, type: "Random", duration: 30, date: "2026-12-02" });
  const sim = f.type === "Simulation";
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  // Scenario 2: Simulation locks chapter / questions / duration automatically
  const eff = sim ? { ...f, count: SIM_TOTAL, duration: 120 } : { ...f, chapter: +f.chapter, count: +f.count, duration: +f.duration };
  const avail = sim ? SIM_TOTAL : BANK[eff.chapter].filter((q) => f.type === "Random" || q.type === f.type).length;
  const tooFew = !sim && avail < eff.count;

  return (
    <>
      <section className={`${card} p-6`}>
        <h2 className="mb-4 text-[20px] font-bold text-[#0b1633] dark:text-white">Prepare Exam</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Chapter *
            <select disabled={sim} value={sim ? "all" : f.chapter} onChange={set("chapter")} className={`${field} mt-1`}>
              {sim && <option value="all">All Chapters</option>}
              {CHAPTERS.map((c) => <option key={c.no} value={c.no}>{c.no}. {c.name}</option>)}
            </select>
          </label>
          <label className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Questions *
            <select disabled={sim} value={eff.count} onChange={set("count")} className={`${field} mt-1`}>
              {sim ? <option>{SIM_TOTAL}</option> : COUNTS.map((n) => <option key={n}>{n}</option>)}
            </select>
          </label>
          <label className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Date *
            <input type="date" value={f.date} onChange={set("date")} className={`${field} mt-1`} />
          </label>
          <label className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Duration *
            <select disabled={sim} value={eff.duration} onChange={set("duration")} className={`${field} mt-1`}>
              {DURATIONS.map((d) => <option key={d} value={d}>{d} {sim ? "Minutes" : "min"}</option>)}
            </select>
          </label>
          <div className="sm:col-span-2">
            <span className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Type *</span>
            <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 sm:grid-cols-4 dark:bg-slate-800" role="radiogroup">
              {TYPES.map(([k, l]) => (
                <button key={k} type="button" role="radio" aria-checked={f.type === k} onClick={() => setF((s) => ({ ...s, type: k }))}
                  className={`rounded-lg py-2.5 text-[13px] ${f.type === k ? "bg-white font-bold text-[#0f2557] shadow dark:bg-slate-700 dark:text-amber-300" : "text-slate-600 dark:text-slate-400"}`}>{l}</button>
              ))}
            </div>
            {sim && <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400">Simulation follows the official exam: All Chapters, {SIM_TOTAL} questions, 120 Minutes. Each chapter has a fixed number of questions.</p>}
            {tooFew && <p role="alert" className="mt-2 text-[12px] text-red-500">Only {avail} {typeLabel(f.type)} questions are available in this chapter.</p>}
          </div>
        </div>
        <button disabled={tooFew} onClick={() => onCreate(eff, f.type)} className={`${primary} mt-6 h-12 w-full`}>Create Exam</button>
      </section>

      <section className={`${card} p-6`}>
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-bold text-[#0b1633] dark:text-white">Sent Exam History</h2>
          <span className="rounded-full bg-[#e6ecf8] px-3 py-1 text-[11px] font-semibold text-[#0f2557] dark:bg-slate-800 dark:text-amber-300">{history.length} exams sent</span>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[12px]">
            <thead><tr className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {["Date", "Chapter", "Questions", "Type", "Duration", "Sent to", "Status"].map((h) => <th key={h} className="py-2 pr-3">{h}</th>)}
            </tr></thead>
            <tbody>{history.map((h) => (
              <tr key={h.id} className="border-t border-slate-100 text-slate-800 dark:border-slate-800 dark:text-slate-200">
                <td className="py-3 pr-3">{h.date}</td><td className="pr-3">{h.chapter}</td><td className="pr-3">{h.questions}</td>
                <td className="pr-3">{typeLabel(h.type)}</td><td className="pr-3">{h.duration} min</td><td className="pr-3">{h.students} students</td>
                <td><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">Sent</span></td>
              </tr>))}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

/* ---------- step 2: pick questions (normal + simulation) ---------- */
function Builder({ exam, type, onBack, onGenerate }) {
  const sim = type === "Simulation";
  const [tab, setTab] = useState(1);
  const [picked, setPicked] = useState([]);
  const [previewId, setPreviewId] = useState(null);

  const chapterNo = sim ? tab : exam.chapter;
  const ch = CHAPTERS.find((c) => c.no === chapterNo);
  const list = BANK[chapterNo].filter((q) => sim || type === "Random" || q.type === type);
  const countIn = (no) => picked.filter((id) => byId[id].ch === no).length;
  const limit = sim ? ch.quota : exam.count;
  const used = sim ? countIn(chapterNo) : picked.length;
  const complete = sim ? CHAPTERS.every((c) => countIn(c.no) === c.quota) : picked.length === exam.count;
  const totalNeeded = sim ? SIM_TOTAL : exam.count;
  const full = used >= limit;
  const prev = previewId ? byId[previewId] : null;
  const isPicked = (id) => picked.includes(id);

  const click = (q) => {
    if (previewId !== q.id) {
      setPreviewId(q.id);
      return;
    }

    if (isPicked(q.id)) {
      remove(q.id);
    } else if (!full) {
      setPicked((p) => [...p, q.id]);
    }
  };
  const remove = (id) => setPicked((p) => p.filter((x) => x !== id));

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button onClick={onBack} className="flex items-center gap-1 text-[13px] font-semibold text-slate-700 hover:underline dark:text-slate-300"><Svg d="M19 12H5M11 6l-6 6 6 6" /> Back</button>
          <h2 className="mt-1 text-[22px] font-bold text-[#0b1633] dark:text-white">
            {sim ? `Simulation · ${SIM_TOTAL} questions` : `${ch.no}. ${ch.name}`}
          </h2>
          <p className="text-[12px] text-slate-500 dark:text-slate-400">{typeLabel(type)} · {exam.duration} {sim ? "Minutes" : "min"}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="min-w-[150px]">
            <p className="text-[12px] font-bold text-slate-800 dark:text-slate-100">{picked.length} / {totalNeeded} selected</p>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={picked.length} aria-valuemax={totalNeeded}>
              <div className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400" style={{ width: `${(picked.length / totalNeeded) * 100}%` }} />
            </div>
          </div>
          <button disabled={!complete} onClick={() => onGenerate(picked)} className={primary}>Generate Exam</button>
        </div>
      </div>

      {sim && (
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Chapters">
          {CHAPTERS.map((c) => {
            const n = countIn(c.no), done = n === c.quota;
            return (
              <button key={c.no} role="tab" aria-selected={tab === c.no} onClick={() => { setTab(c.no); setPreviewId(null); }}
                className={`shrink-0 rounded-xl border px-3 py-2 text-left text-[12px] ${tab === c.no ? "border-[#0f2557] bg-[#0f2557] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-[#0f2557]" : "border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"}`}>
                <span className="block font-bold">Chapter {c.no} {done && "✓"}</span>
                <span className={`block text-[11px] ${tab === c.no ? "opacity-80" : done ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`}>{n} / {c.quota} selected</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <section className={`${card} p-5`} aria-label="Question boxes">
          <p className="mb-3 text-[12px] text-slate-600 dark:text-slate-400">
            {sim && <b className="mr-1 text-slate-800 dark:text-slate-100">{ch.name}:</b>}
            {full ? "Limit reached. You can still preview the other questions." : `Click a question once to preview it, then click it again to select it. Select ${limit - used} more question${limit - used === 1 ? "" : "s"}${sim ? ` from this chapter (${ch.quota} required)` : ""}.`}
          </p>
          <ul className="flex flex-wrap gap-2">
            {list.map((q) => {
              const on = isPicked(q.id), dim = !on && full, viewing = q.id === previewId;
              return (
                <li key={q.id}>
                  <button onClick={() => click(q)} aria-pressed={on} aria-label={`Question ${q.n}${on ? ", selected" : dim ? ", cannot select more" : ""}`}
                    className={`h-11 w-11 rounded-lg border text-[13px] font-semibold transition ${
                      on ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
                        : dim ? "border-slate-200 bg-white text-slate-700 opacity-35 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                      : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                    } ${viewing ? "ring-2  ring-indigo-500 ring-offset-1 dark:ring-offset-slate-900" : ""}`}>{q.n}</button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={`${card} self-start p-5`} aria-label="Question preview" aria-live="polite">
          {!prev ? (
            <p className="py-14 text-center text-[13px] text-slate-500 dark:text-slate-400">Click a question number to preview it. Click it again to add it to the exam.</p>
          ) : (
            <>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">Question {prev.n} · Ch. {prev.ch}</p>
                  <span className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${prev.type === "SC" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300" : "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"}`}>{prev.type === "SC" ? "SC · Choose 1" : `MC · Choose ${prev.correct.length}`}</span>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[12px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">Answer: {prev.correct.map((i) => LETTERS[i]).join(" and ")}</span>
              </div>
              <h3 className="mt-3 text-[14px] font-bold leading-snug text-[#0b1633] dark:text-white">{prev.text}</h3>
              <ul className="mt-3 space-y-2">
                {prev.options.map((o, i) => {
                  const ok = prev.correct.includes(i);
                  return (
                    <li key={i} className={`flex items-start gap-3 rounded-lg border px-3 py-2 text-[12px] ${ok ? "border-emerald-300 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10" : "border-slate-200 dark:border-slate-700"}`}>
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${ok ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>{LETTERS[i]}</span>
                      <span className="text-slate-800 dark:text-slate-200">{o}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4">
                {isPicked(prev.id) ? (
                  <button onClick={() => remove(prev.id)} className="w-full rounded-xl border border-red-300 py-2.5 text-[12px] font-semibold text-red-600 hover:bg-red-50 dark:border-red-500/40 dark:text-red-300 dark:hover:bg-red-500/10">Remove from exam</button>
                ) : full ? (
                  <p className="rounded-xl bg-slate-100 py-2.5 text-center text-[12px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Limit reached – preview only</p>
                ) : (
                  <button onClick={() => setPicked((p) => [...p, prev.id])} className={`${primary} w-full`}>Add to exam</button>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </>
  );
}

/* ---------- step 3: choose students and send ---------- */
function SendModal({ onClose, onSend }) {
  const [sel, setSel] = useState([]);
  const [sent, setSent] = useState(false);
  const all = sel.length === STUDENTS.length;
  const toggle = (s) => setSel((a) => (a.includes(s) ? a.filter((x) => x !== s) : [...a, s]));

  return (
    <div className="fixed inset-0 z-30 grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Send exam">
      <div className="w-full max-w-[460px] rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
        {sent ? (
          <div className="py-6 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300"><Svg d="M5 12l5 5 9-10" className="h-7 w-7" /></span>
            <p role="status" className="mt-4 text-[17px] font-bold text-[#0b1633] dark:text-white">Exam has been successfully sent</p>
            <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">{sel.length} student{sel.length === 1 ? "" : "s"} can see it in the student portal. It is saved in history.</p>
            <button onClick={onClose} className={`${primary} mt-5`}>Done</button>
          </div>
        ) : (
          <>
            <h2 className="text-[19px] font-bold text-[#0b1633] dark:text-white">Send exam to students</h2>
            <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl bg-slate-100 px-3 py-2.5 text-[13px] font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
              <input type="checkbox" checked={all} onChange={() => setSel(all ? [] : [...STUDENTS])} className="h-4 w-4 accent-indigo-600" /> Select all
            </label>
            <ul className="mt-2 max-h-[280px] space-y-1 overflow-auto">
              {STUDENTS.map((s) => (
                <li key={s}><label className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[13px] text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800">
                  <input type="checkbox" checked={sel.includes(s)} onChange={() => toggle(s)} className="h-4 w-4 accent-indigo-600" /> {s}
                </label></li>
              ))}
            </ul>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Cancel</button>
              <button disabled={!sel.length} onClick={() => { onSend(sel); setSent(true); }} className={primary}>Send Exam</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function ExamBuilder({ onSend = () => {}, onMenuClick = () => {} }) {
  const [step, setStep] = useState("form"); // form | build
  const [exam, setExam] = useState(null);
  const [type, setType] = useState("Random");
  const [picked, setPicked] = useState(null); // set when Generate Exam is pressed
  const [history, setHistory] = useState(SEED_HISTORY);

  const create = (eff, t) => { setExam(eff); setType(t); setStep("build"); };
  const finish = () => { setPicked(null); setStep("form"); };
  const send = (studentIds) => {
    const sim = type === "Simulation";
    const entry = {
      id: Date.now(), date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      chapter: sim ? "All Chapters" : CHAPTERS.find((c) => c.no === exam.chapter).name,
      questions: picked.length, type, duration: exam.duration, students: studentIds.length,
    };
    setHistory((h) => [entry, ...h]);
    onSend({ exam: { ...entry, questionIds: picked }, studentIds });
  };

  return (
    <>
    <Topbar
                  title="Welcome, Fatima"
                  subtitle="Teacher! You’re doing great."
                  onMenuClick={onMenuClick}
                />
    <div className="min-h-screen bg-[#f3f6fd] px-0 py-0 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-6">
        <h1 className="text-[32px] font-bold tracking-tight text-[#0b1633] dark:text-white">Generate Exams</h1>
        {step === "form"
          ? <CreateForm history={history} onCreate={create} />
          : <Builder key={`${type}-${exam.chapter}`} exam={exam} type={type} onBack={() => setStep("form")} onGenerate={setPicked} />}
      </div>
      {picked && <SendModal onClose={finish} onSend={send} />}
    </div>
    <Footer />
    </>
  );
}
