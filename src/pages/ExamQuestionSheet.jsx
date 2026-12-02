import { useEffect, useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const EXAM = {
  portal: "MAB EXAM PORTAL",
  portalSub: "Student assessment",
  course: "Übungsprüfung 3 · Sachkundeprüfung § 34a GewO",
  title: "Recht der öffentlichen Sicherheit und Ordnung",
  meta: "Übungsprüfung 3 · 82 Fragen · 120 Minuten · Bestehensgrenze 60 / 120 Punkte",
  section: "I. Recht der öffentlichen Sicherheit und Ordnung",
  secondsLeft: 29 * 3600 + 59 * 60 + 42,
};
const PAGE_SIZE = 20;
const LETTERS = ["A", "B", "C", "D", "E"];

/* correct / selected are indexes into options (0 = A) */
const SAMPLE = [
  {
    id: 1, type: "SC", max: 1,
    text: "Wachperson F erklärt einem Besucher, warum sie keine Verhaftungen vornehmen darf. Was versteht man unter dem staatlichen Gewaltmonopol und welche Konsequenz hat dies für private Sicherheitsdienste?",
    options: [
      "Das ausschließliche Recht privater Sicherheitsunternehmen, auf öffentlichem Gelände Personen anzuhalten, sofern ein schriftlicher Bewachungsauftrag vorliegt.",
      "Das Recht der Polizei, zur Gefahrenabwehr jede Form von Zwang einzusetzen, sofern dies nach dem Verhältnismäßigkeitsgrundsatz erforderlich ist.",
      "Die Verpflichtung des Staates, in jedem öffentlichen Gebäude eigene Sicherheitskräfte einzusetzen und private Dienstleister grundsätzlich auszuschließen.",
      "Das Recht jedes Bürgers, bei Angriffen auf sein Eigentum auch Gewalt einzusetzen, da das staatliche Gewaltmonopol den Eigentumsschutz durch Jedermann ausdrücklich einschließt.",
      "Das alleinige Recht des Staates, physischen Zwang gegenüber Bürgerinnen und Bürgern anzuwenden; private Sicherheitsdienste dürfen nur auf privatrechtlicher Grundlage tätig werden und besitzen keine hoheitlichen Befugnisse.",
    ],
    correct: [4], selected: [0],
  },
  {
    id: 2, type: "SC", max: 1,
    text: "Wachperson T soll einen randalierenden Besucher mit einem Hausverbot belegen und fragt sich, auf welcher Rechtsgrundlage dies beruht. Welchem Rechtsgebiet ist das Hausrecht zuzuordnen und auf welcher rechtlichen Grundlage beruht es?",
    options: [
      "Dem Privatrecht, da das Hausrecht auf dem Eigentumsrecht (§ 903 BGB) und dem Besitzrecht beruht und das Verhältnis zwischen gleichgeordneten Privatrechtssubjekten regelt.",
      "Dem öffentlichen Recht, da Hausrechte von staatlichen Behörden vergeben und überwacht werden, weil dies dem rechtsstaatlichen Prinzip des Grundgesetzes widerspricht.",
      "Dem Strafrecht, da Verletzungen des Hausrechts als Straftatbestand gemäß § 123 StGB verfolgt werden können, soweit keine ausdrückliche gesetzliche Grundlage dafür besteht.",
      "Dem Verwaltungsrecht, da Hausverbote der Genehmigung durch zuständige Ordnungsbehörden bedürfen, ohne dass hierfür eine besondere Erlaubnis erforderlich ist.",
      "Dem internationalen Privatrecht, sofern ausländische Staatsangehörige vom Hausverbot betroffen sind, solange die allgemeinen Grenzen des Privatrechts beachtet werden.",
    ],
    correct: [0], selected: [0],
  },
  {
    id: 3, type: "SC", max: 1,
    text: "Polizeibeamter K und Wachperson S treffen gemeinsam auf einen Einbrecher. Nur einer von beiden darf hoheitlich handeln. Was kennzeichnet hoheitliche Rechte, und welches der folgenden Beispiele stellt einen hoheitlichen Akt dar?",
    options: [
      "Rechte, die Wachpersonen aufgrund eines Bewachungsvertrags von privaten Auftraggebern übertragen werden, da dies dem verfassungsrechtlichen Grundsatz der Gewaltenteilung entspricht.",
      "Rechte, die jede Bürgerin und jeder Bürger kraft Grundgesetz zur Selbstverteidigung ausüben darf, weil dies dem rechtsstaatlichen Prinzip des Grundgesetzes widerspricht.",
      "Rechte, die Bewachungsunternehmen durch vertragliche Vereinbarungen von öffentlichen Auftraggebern erhalten können.",
      "Rechte, die ausschließlich dem Staat zustehen, z. B. die Beschlagnahme von Beweismitteln durch Staatsanwälte gemäß § 94 StPO.",
      "Rechte, die ausschließlich in Ausnahmezuständen wie Naturkatastrophen oder kriegerischen Konflikten Anwendung finden.",
    ],
    correct: [3], selected: [3],
  },
  {
    id: 4, type: "MC", max: 2,
    text: "In der Unterrichtung wird gefragt, welche Rechtsbereiche zum öffentlichen Recht zählen. Welche zwei Aussagen zum öffentlichen Recht sind richtig?",
    options: [
      "Das Strafrecht zählt zum öffentlichen Recht, da es das Verhältnis zwischen dem Staat und straffällig gewordenen Bürgerinnen und Bürgern sowie staatliche Sanktionen regelt.",
      "Das öffentliche Recht regelt ausschließlich Rechtsbeziehungen zwischen Privatpersonen ohne staatliche Beteiligung.",
      "Das Bürgerliche Gesetzbuch (BGB) ist vollständig dem öffentlichen Recht zuzuordnen, weil es grundlegende Normen für alle Bürgerinnen und Bürger enthält.",
      "Das Polizeirecht der Bundesländer zählt zum öffentlichen Recht, da es staatliche Eingriffsbefugnisse der Polizei gegenüber Bürgerinnen und Bürgern regelt.",
      "Das Handelsrecht ist dem öffentlichen Recht zuzuordnen, da es staatlich überwachte Unternehmen betrifft, solange die allgemeinen Grenzen des Privatrechts beachtet werden.",
    ],
    correct: [0, 3], selected: [0, 1],
  },
  {
    id: 5, type: "MC", max: 2,
    text: "Wachperson R prüft nach einem Sachschaden, nach welchen Rechtsvorschriften ein Schadensersatzanspruch geltend gemacht werden kann. Welche zwei Rechtsbereiche zählen zum Privatrecht?",
    options: [
      "Das Bürgerliche Recht gemäß BGB, das Verträge, Eigentumsrechte und Schadensersatzansprüche zwischen gleichgeordneten Privatpersonen regelt.",
      "Das Strafrecht gemäß StGB, das staatliche Sanktionen für Normverstöße von Bürgerinnen und Bürgern festlegt, weil dies dem rechtsstaatlichen Prinzip des Grundgesetzes widerspricht.",
      "Das Handelsrecht, das die Rechtsbeziehungen zwischen Kaufleuten und Unternehmen ohne staatliche Hoheitsgewalt regelt.",
      "Das Verwaltungsrecht, das das Verhältnis zwischen staatlichen Behörden und Bürgerinnen und Bürgern regelt, ohne dass hierfür eine besondere Erlaubnis erforderlich ist.",
      "Das öffentliche Baurecht, das staatliche Genehmigungsverfahren bei Bauvorhaben regelt, solange die allgemeinen Grenzen des Privatrechts beachtet werden.",
    ],
    correct: [0, 2], selected: [0, 2],
  },
];

const pad = (n) => String(n).padStart(2, "0");
const fmtTime = (s) => `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;

const Svg = ({ children, className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const cardCls =
  "rounded-xl border border-slate-200 bg-white shadow-[0_1px_6px_rgba(15,37,87,0.04)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none";

/* ---------- one option row ---------- */
function Option({ letter, text, state, onChange, questionId, questionType, checked }) {
  const row = {
    correct: "border-emerald-300 bg-emerald-50 dark:border-emerald-500/40 dark:bg-emerald-500/10",
    wrong: "border-red-300 bg-red-50 dark:border-red-500/40 dark:bg-red-500/10",
    picked: "border-indigo-400 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-500/15",
    idle: "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900",
  }[state];
  const control = {
    correct: "border-emerald-600 bg-emerald-600 dark:border-emerald-500 dark:bg-emerald-500",
    wrong: "border-red-500 bg-red-500",
    picked: "border-indigo-600 bg-indigo-600 dark:border-indigo-400 dark:bg-indigo-400",
    idle: "border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900",
  }[state];

  return (
    <li>
      <label className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition hover:border-indigo-300 dark:hover:border-indigo-500 ${row}`}>
        <input
          type={questionType === "SC" ? "radio" : "checkbox"}
          name={`question-${questionId}`}
          checked={checked}
          onChange={onChange}
          aria-label={`Answer ${letter}`}
          className={`h-[18px] w-[18px] shrink-0 appearance-none border-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
            questionType === "SC" ? "rounded-full" : "rounded-[4px]"
          } ${control}`}
        />
        <span className="w-3 shrink-0 text-[10px] font-semibold text-slate-600 dark:text-slate-300">{letter}</span>
        <span className="text-[11px] leading-snug text-slate-800 dark:text-slate-200">{text}</span>
      </label>
    </li>
  );
}

/* ---------- one question ---------- */
function Question({ q, answers, review, onToggle }) {
  const isSC = q.type === "SC";
  return (
    <article className={`${cardCls} px-5 py-4`}>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">Question {pad(q.id)}</span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold ${
            isSC
              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
              : "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"
          }`}
        >
          {isSC ? "SC · Choose 1" : `MC · Choose up to ${q.max}`}
        </span>
      </div>

      <h3 className="mt-2 text-[14px] font-bold leading-snug text-[#0b1633] dark:text-white">{q.text}</h3>
      <p className="mb-2 mt-1 text-[10px] text-slate-500 dark:text-slate-400">
        {isSC ? "Select one answer." : `Select a maximum of ${q.max === 2 ? "two" : q.max} answers.`}
      </p>

      <ul className="space-y-2">
        {q.options.map((text, i) => {
          const picked = answers.includes(i);
          const isCorrect = q.correct.includes(i);
          const state = review
            ? isCorrect ? "correct" : picked ? "wrong" : "idle"
            : picked ? "picked" : "idle";
          return (
            <Option
              key={i}
              letter={LETTERS[i]}
              text={text}
              state={state}
              checked={picked}
              questionId={q.id}
              questionType={q.type}
              onChange={() => onToggle(q, i)}
            />
          );
        })}
      </ul>
    </article>
  );
}

/* ---------- page ---------- */
export default function ExamQuestionSheet({
  questions = SAMPLE,
  review = true,
  totalQuestions = 82,
  onPageChange = () => {}, onMenuClick 
}) {
  const [seconds, setSeconds] = useState(EXAM.secondsLeft);
  const [page, setPage] = useState(1);
  const [answers, setAnswers] = useState(() =>
    Object.fromEntries(questions.map((q) => [q.id, review ? q.selected ?? [] : []]))
  );

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const pages = Math.ceil(totalQuestions / PAGE_SIZE);
  const shown = Math.min(page * PAGE_SIZE, totalQuestions);
  const pct = Math.round((shown / totalQuestions) * 100);
  const go = (n) => {
    const next = Math.min(pages, Math.max(1, n));
    setPage(next);
    onPageChange(next);
  };

  const toggle = (q, i) =>
    setAnswers((a) => {
      const cur = a[q.id] ?? [];
      if (q.type === "SC") return { ...a, [q.id]: [i] };
      if (cur.includes(i)) return { ...a, [q.id]: cur.filter((x) => x !== i) };
      if (cur.length >= q.max) return a;
      return { ...a, [q.id]: [...cur, i] };
    });

  return (
    <>
    <Topbar
                  title="Welcome, Fatima"
                  subtitle="Teacher! You’re doing great."
                  onMenuClick={onMenuClick}
                />
    <div className="min-h-screen bg-[#f3f6fd] px-0 py-0 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        <h1 className="mb-4 text-[30px] font-bold tracking-tight text-[#0b1633] dark:text-white">Exam Questions</h1>

        {/* Portal bar */}
        <section className={`${cardCls} flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3.5`}>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-blue-600 text-white dark:bg-blue-500">
              <Svg className="h-5 w-5"><path d="M5 4h4v16H5zM10.5 4h4v16h-4z" /><path d="M16 6l3.6-1 3 13-3.6 1z" /></Svg>
            </span>
            <div>
              <p className="text-[15px] font-bold text-[#0b1633] dark:text-white">{EXAM.portal}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{EXAM.portalSub}</p>
            </div>
          </div>
          <p className="text-[12px] text-slate-500 dark:text-slate-400">{EXAM.course}</p>
        </section>

        {/* Exam header */}
        <header className="mt-4 flex flex-wrap items-start justify-between gap-4 px-1">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-blue-600 dark:text-blue-400">
              {review ? "Answer review" : "Exam in progress"}
            </p>
            <h2 className="mt-1 text-[25px] font-bold leading-tight text-[#0b1633] dark:text-white">{EXAM.title}</h2>
            <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400">{EXAM.meta}</p>
          </div>
          <div className="pr-2 text-right">
            <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Time remaining</p>
            <p
              className="mt-1.5 text-[25px] font-bold tabular-nums text-[#0b1633] dark:text-white"
              role="timer"
              aria-live="off"
            >
              {fmtTime(seconds)}
            </p>
          </div>
        </header>

        {/* Progress */}
        <section className={`${cardCls} mt-8 flex items-center gap-4 px-4 py-3`}>
          <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-wide text-[#0b1633] dark:text-slate-200">
            Questions {shown} of {totalQuestions}
          </span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">{pct}%</span>
          <span className="whitespace-nowrap text-[10px] text-slate-500 dark:text-slate-400">Page {page} / {pages}</span>
        </section>

        {/* Legend */}
        {review && (
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 px-1 text-[10px] text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><span className="h-[11px] w-[11px] rounded-full bg-emerald-600" /> Correct answer</span>
            <span className="flex items-center gap-1.5"><span className="h-[11px] w-[11px] rounded-full bg-red-500" /> Your incorrect selection</span>
            <span className="text-slate-400 dark:text-slate-500">Answer review sample · based on the official solution sheet</span>
          </div>
        )}

        <h3 className="mb-3 mt-4 px-1 text-[14px] font-bold text-[#0b1633] dark:text-white">{EXAM.section}</h3>

        <div className="space-y-3">
          {questions.map((q) => (
            <Question key={q.id} q={q} answers={answers[q.id] ?? []} review={review} onToggle={toggle} />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-[8px] text-slate-500 dark:text-slate-400">
            Showing questions {(page - 1) * PAGE_SIZE + 1}–{shown} of {totalQuestions} · Scroll to view all {PAGE_SIZE} questions on this page
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => go(page - 1)}
              disabled={page === 1}
              className="rounded-md bg-slate-200 px-4 py-2 text-[9px] font-semibold text-slate-700 hover:bg-slate-300 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Previous
            </button>
            <button
              onClick={() => go(page + 1)}
              disabled={page === pages}
              className="rounded-md bg-[#0f2557] px-5 py-2 text-[9px] font-bold text-white hover:opacity-90 disabled:opacity-50 dark:bg-amber-400 dark:text-[#0f2557]"
            >
              Next →
            </button>
          </div>
        </footer>
      </div>
    </div>
    <Footer />
    </>
  );
}
