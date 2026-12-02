import { useMemo, useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
/*
  Dark mode uses Tailwind's `dark:` variant.
  - Tailwind v3: set  darkMode: "class"  in tailwind.config.js
  - Tailwind v4: add  @custom-variant dark (&:where(.dark, .dark *));  to your CSS
  Add/remove the `dark` class on <html> (or any parent) from your own theme switch.
*/

const CHAPTERS = [
  [1, "Recht der öffentlichen Sicherheit und Ordnung", 7],
  [2, "Gewerberecht", 5],
  [3, "Datenschutz", 5],
  [4, "Bürgerliches Recht", 12],
  [5, "Straf- und Verfahrensrecht", 13],
  [6, "Unfallverhütungsvorschriften", 8],
  [7, "Umgang mit Waffen", 5],
  [8, "Umgang mit Menschen", 19],
  [9, "Grundlagen der Sicherheitstechnik", 8],
].map(([no, name, count]) => ({ no, name, count }));

const LETTERS = ["A", "B", "C", "D", "E", "F"];

/* Sample data: replace with your API. Every question is a placeholder except the structure. */
let uid = 0;
const makeSeed = () =>
  CHAPTERS.flatMap((c) =>
    Array.from({ length: c.count }, (_, i) => {
      const six = (i + c.no) % 4 === 0; // some questions have 6 options (answer "A and F")
      const n = six ? 6 : 4;
      return {
        id: ++uid,
        chapter: c.no,
        type: six ? "MC" : "SC",
        text: `Beispielfrage ${i + 1} zu „${c.name}“. Welche Aussage ist richtig?`,
        options: Array.from({ length: n }, (_, k) => `Antwortmöglichkeit ${LETTERS[k]} (Platzhaltertext)`),
        correct: six ? [0, 5] : [(i + c.no) % n],
        starred: (i * 3 + c.no) % 7 === 0,
      };
    })
  );

const answerText = (q) => q.correct.map((i) => LETTERS[i]).join(" and ");

const Svg = ({ d, className = "h-4 w-4", fill }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill ?? "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const STAR = "M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z";

const btnPrimary = "rounded-xl bg-[#0f2557] px-4 py-2.5 text-[13px] font-bold text-[#e8b324] hover:opacity-90 dark:bg-amber-400 dark:text-[#0f2557]";
const card = "rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";

/* ---------- add question modal ---------- */
function AddModal({ defaultChapter, onSave, onClose }) {
  const [chapter, setChapter] = useState(defaultChapter);
  const [type, setType] = useState("SC");
  const [text, setText] = useState("");
  const [opts, setOpts] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState([]);
  const [starred, setStarred] = useState(false);
  const [err, setErr] = useState("");

  const toggleCorrect = (i) =>
    setCorrect((c) => (type === "SC" ? [i] : c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  const save = () => {
    const filled = opts.map((o, i) => ({ o: o.trim(), i })).filter((x) => x.o);
    const remap = Object.fromEntries(filled.map((x, n) => [x.i, n]));
    const fixedCorrect = correct.filter((i) => remap[i] !== undefined).map((i) => remap[i]);
    if (!text.trim()) return setErr("Enter the question text.");
    if (filled.length < 2) return setErr("Add at least two options.");
    if (!fixedCorrect.length) return setErr("Mark at least one correct answer.");
    onSave({ chapter: +chapter, type, text: text.trim(), options: filled.map((x) => x.o), correct: fixedCorrect, starred });
  };

  const input = "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-[13px] text-slate-900 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100";
  return (
    <div className="fixed inset-0 z-30 grid place-items-center overflow-auto bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Add question">
      <div className="w-full max-w-[620px] rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
        <h2 className="text-[20px] font-bold text-[#0b1633] dark:text-white">Add question</h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-[12px] font-semibold text-slate-700 dark:text-slate-300">Chapter
            <select value={chapter} onChange={(e) => setChapter(e.target.value)} className={`${input} mt-1`}>
              {CHAPTERS.map((c) => <option key={c.no} value={c.no}>{c.no}. {c.name}</option>)}
            </select>
          </label>
          <div className="text-[12px] font-semibold text-slate-700 dark:text-slate-300">Type
            <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {[["SC", "Single choice"], ["MC", "Multiple choice"]].map(([k, l]) => (
                <button key={k} type="button" onClick={() => { setType(k); if (k === "SC") setCorrect((c) => c.slice(0, 1)); }}
                  className={`rounded-lg py-2 text-[12px] ${type === k ? "bg-white font-bold text-[#0f2557] shadow dark:bg-slate-700 dark:text-amber-300" : "text-slate-600 dark:text-slate-400"}`}>{l}</button>
              ))}
            </div>
          </div>
        </div>

        <label className="mt-3 block text-[12px] font-semibold text-slate-700 dark:text-slate-300">Question
          <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} className={`${input} mt-1 resize-none`} />
        </label>

        <p className="mt-3 text-[12px] font-semibold text-slate-700 dark:text-slate-300">Options <span className="font-normal text-slate-500">(tick the correct answer{type === "MC" ? "s" : ""})</span></p>
        <ul className="mt-1 space-y-2">
          {opts.map((o, i) => (
            <li key={i} className="flex items-center gap-2">
              <input type={type === "SC" ? "radio" : "checkbox"} name="correct" checked={correct.includes(i)} onChange={() => toggleCorrect(i)} aria-label={`Option ${LETTERS[i]} is correct`} className="h-4 w-4 accent-emerald-600" />
              <span className="w-4 text-[12px] font-bold text-slate-500 dark:text-slate-400">{LETTERS[i]}</span>
              <input value={o} onChange={(e) => setOpts((a) => a.map((x, k) => (k === i ? e.target.value : x)))} className={input} placeholder={`Option ${LETTERS[i]}`} />
              {opts.length > 2 && (
                <button type="button" aria-label={`Remove option ${LETTERS[i]}`} onClick={() => { setOpts((a) => a.filter((_, k) => k !== i)); setCorrect((c) => c.filter((x) => x !== i).map((x) => (x > i ? x - 1 : x))); }}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800"><Svg d="M6 6l12 12M18 6L6 18" /></button>
              )}
            </li>
          ))}
        </ul>
        {opts.length < 6 && (
          <button type="button" onClick={() => setOpts((a) => [...a, ""])} className="mt-2 text-[12px] font-bold text-indigo-700 hover:underline dark:text-indigo-300">+ Add option</button>
        )}

        <label className="mt-4 flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-slate-800 dark:text-slate-200">
          <input type="checkbox" checked={starred} onChange={(e) => setStarred(e.target.checked)} className="h-4 w-4 accent-amber-500" />
          Mark as important ⭐
        </label>

        {err && <p role="alert" className="mt-3 text-[12px] text-red-500">{err}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Cancel</button>
          <button onClick={save} className={btnPrimary}>Save question</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function Questions({ onMenuClick }) {
  const [qs, setQs] = useState(makeSeed);
  const [chapter, setChapter] = useState(null); // null = chapter picker, "all" or 1..9
  const [selId, setSelId] = useState(null);
  const [onlyStarred, setOnlyStarred] = useState(false);
  const [adding, setAdding] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);

  const byChapter = useMemo(() => Object.fromEntries(CHAPTERS.map((c) => [c.no, qs.filter((q) => q.chapter === c.no)])), [qs]);
  const numberOf = (q) => byChapter[q.chapter].indexOf(q) + 1;
  const sel = qs.find((q) => q.id === selId) || null;
  const chapterName = (no) => CHAPTERS.find((c) => c.no === no).name;

  const shown = chapter === "all" ? CHAPTERS : CHAPTERS.filter((c) => c.no === chapter);

  const toggleStar = (id) => setQs((a) => a.map((q) => (q.id === id ? { ...q, starred: !q.starred } : q)));
  const remove = () => { setQs((a) => a.filter((q) => q.id !== selId)); setSelId(null); setConfirmDel(false); };
  const add = (q) => {
    const created = { ...q, id: ++uid };
    setQs((a) => [...a, created]);
    setAdding(false);
    setChapter((cur) => (cur === "all" ? cur : q.chapter));
    setSelId(created.id);
  };
  const open = (c) => { setChapter(c); setSelId(null); setOnlyStarred(false); };

  return (
    <>
    <Topbar
                  title="Welcome, Fatima"
                  subtitle="Teacher! You’re doing great."
                  onMenuClick={onMenuClick}
                />
    <div className="flex min-h-screen bg-[#f3f6fd] font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main className="min-w-0 flex-1 p-0 md:p-0">
        {chapter === null ? (
          /* ----- chapter picker ----- */
          <>
            <h1 className="text-[30px] font-bold tracking-tight text-[#0b1633] dark:text-white">Questions</h1>
            <p className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">Select a chapter to browse, add or remove questions.</p>

            <button onClick={() => open("all")} className="mt-6 flex w-full items-center justify-between rounded-2xl bg-[#0f2557] p-5 text-left text-white hover:opacity-95 dark:bg-slate-900 dark:ring-1 dark:ring-slate-700">
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#e8b324]">All chapters</span>
                <span className="mt-1 block text-[20px] font-bold">All Chapters</span>
              </span>
            </button>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {CHAPTERS.map((c) => {
                const list = byChapter[c.no];
                const stars = list.filter((q) => q.starred).length;
                return (
                  <li key={c.no}>
                    <button onClick={() => open(c.no)} className={`${card} flex h-full w-full flex-col p-4 text-left transition hover:border-indigo-300 hover:shadow-md dark:hover:border-indigo-500`}>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">Chapter {c.no}</span>
                      <span className="mt-1 text-[16px] font-bold leading-snug text-[#0b1633] dark:text-white">{c.name}</span>
                      <span className="mt-auto flex items-center justify-between pt-4 text-[12px] text-slate-500 dark:text-slate-400">
                        <span><b className="text-[14px] text-slate-900 dark:text-slate-100">{list.length}</b> questions</span>
                        <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400"><Svg d={STAR} fill="currentColor" className="h-3.5 w-3.5" />{stars}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          /* ----- chapter grid + preview ----- */
          <>
            <button onClick={() => setChapter(null)} className="flex items-center gap-1 text-[13px] font-semibold text-slate-700 hover:underline dark:text-slate-300">
              <Svg d="M19 12H5M11 6l-6 6 6 6" /> All chapters
            </button>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-[26px] font-bold tracking-tight text-[#0b1633] dark:text-white">
                {chapter === "all" ? "All Chapters" : `${chapter}. ${chapterName(chapter)}`}
              </h1>
              <div className="flex items-center gap-2">
                <div className="flex rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800">
                  {[[false, "All"], [true, "⭐ Starred"]].map(([v, l]) => (
                    <button key={l} onClick={() => setOnlyStarred(v)} aria-pressed={onlyStarred === v}
                      className={`rounded-lg px-3 py-1.5 text-[12px] ${onlyStarred === v ? "bg-white font-bold text-[#0f2557] shadow dark:bg-slate-700 dark:text-amber-300" : "text-slate-600 dark:text-slate-400"}`}>{l}</button>
                  ))}
                </div>
                <button onClick={() => setAdding(true)} className={`${btnPrimary} flex items-center gap-1.5`}><Svg d="M12 5v14M5 12h14" /> Add question</button>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_420px]">
              {/* number boxes */}
              <section className={`${card} space-y-5 p-5`} aria-label="Question numbers">
                {shown.map((c) => {
                  const list = byChapter[c.no].map((q) => ({ q, n: byChapter[c.no].indexOf(q) + 1 })).filter((x) => !onlyStarred || x.q.starred);
                  return (
                    <div key={c.no}>
                      {chapter === "all" && (
                        <h2 className="mb-2 text-[12px] font-bold text-slate-700 dark:text-slate-300">{c.no}. {c.name} <span className="font-normal text-slate-400">· {byChapter[c.no].length}</span></h2>
                      )}
                      {list.length ? (
                        <ul className="flex flex-wrap gap-2">
                          {list.map(({ q, n }) => (
                            <li key={q.id}>
                              <button onClick={() => setSelId(q.id)} aria-label={`Question ${n}${q.starred ? ", important" : ""}`} aria-pressed={q.id === selId}
                                className={`relative h-11 w-11 rounded-lg border text-[13px] font-semibold transition ${
                                  q.id === selId
                                    ? "border-[#0f2557] bg-[#0f2557] text-white dark:border-amber-400 dark:bg-amber-400 dark:text-[#0f2557]"
                                    : q.starred
                                    ? "border-amber-400 bg-amber-50 text-slate-900 hover:bg-amber-100 dark:border-amber-500/60 dark:bg-amber-500/10 dark:text-slate-100"
                                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200"
                                }`}>
                                {n}
                                {q.starred && <Svg d={STAR} fill="currentColor" className="absolute -right-1 -top-1 h-3.5 w-3.5 text-amber-500" />}
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[12px] text-slate-500 dark:text-slate-400">No starred questions in this chapter.</p>
                      )}
                    </div>
                  );
                })}
              </section>

              {/* preview */}
              <section className={`${card} self-start p-5`} aria-label="Question preview" aria-live="polite">
                {!sel ? (
                  <p className="py-16 text-center text-[13px] text-slate-500 dark:text-slate-400">Select a question number to preview it.</p>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">Question {numberOf(sel)}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">Ch. {sel.chapter} · {chapterName(sel.chapter)}</p>
                        <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${sel.type === "SC" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300" : "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"}`}>
                          {sel.type === "SC" ? "SC · Choose 1" : `MC · Choose ${sel.correct.length}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-[12px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">Answer: {answerText(sel)}</span>
                        <button onClick={() => toggleStar(sel.id)} aria-pressed={sel.starred} aria-label={sel.starred ? "Remove important mark" : "Mark as important"}
                          className={`grid h-9 w-9 place-items-center rounded-full border ${sel.starred ? "border-amber-400 bg-amber-50 text-amber-500 dark:bg-amber-500/10" : "border-slate-200 text-slate-400 hover:text-amber-500 dark:border-slate-700"}`}>
                          <Svg d={STAR} fill={sel.starred ? "currentColor" : "none"} className="h-[18px] w-[18px]" />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-4 text-[14px] font-bold leading-snug text-[#0b1633] dark:text-white">{sel.text}</h3>
                    <ul className="mt-3 space-y-2">
                      {sel.options.map((o, i) => {
                        const ok = sel.correct.includes(i);
                        return (
                          <li key={i} className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-[12px] ${ok ? "border-emerald-300 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10" : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"}`}>
                            <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${ok ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>{LETTERS[i]}</span>
                            <span className="leading-snug text-slate-800 dark:text-slate-200">{o}</span>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-4 flex items-center justify-between">
                      <button onClick={() => setConfirmDel(true)} className="flex items-center gap-1.5 rounded-xl border border-red-300 px-3 py-2 text-[12px] font-semibold text-red-600 hover:bg-red-50 dark:border-red-500/40 dark:text-red-300 dark:hover:bg-red-500/10">
                        <Svg d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /> Delete
                      </button>
                      <div className="flex gap-1.5">
                        {[-1, 1].map((d) => {
                          const list = byChapter[sel.chapter];
                          const target = list[list.indexOf(sel) + d];
                          return (
                            <button key={d} disabled={!target} onClick={() => setSelId(target.id)} aria-label={d < 0 ? "Previous question" : "Next question"}
                              className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-700 disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200">
                              <Svg d={d < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </section>
            </div>
          </>
        )}
      </main>

      {adding && <AddModal defaultChapter={chapter === null || chapter === "all" ? 1 : chapter} onSave={add} onClose={() => setAdding(false)} />}

      {confirmDel && sel && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/50 p-4" role="alertdialog" aria-modal="true" aria-label="Delete question">
          <div className="w-full max-w-[420px] rounded-3xl bg-white p-6 shadow-xl dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
            <h2 className="text-[18px] font-bold text-[#0b1633] dark:text-white">Delete question {numberOf(sel)}?</h2>
            <p className="mt-2 text-[13px] leading-snug text-slate-600 dark:text-slate-400">
              This removes it from Chapter {sel.chapter}. Later questions in this chapter move up by one number.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setConfirmDel(false)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Cancel</button>
              <button onClick={remove} className="rounded-xl bg-red-600 px-4 py-2.5 text-[13px] font-bold text-white hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
    <Footer />
    </>
  );
}
