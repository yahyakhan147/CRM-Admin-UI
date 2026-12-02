import { useState } from "react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const STUDENT = {
  name: "Rizwan Sheikh",
  meta: "Grade 8 · Mathematics · Student ID #ST-2048",
  date: "20 Nov 2026",
  status: "Completed",
  timeTaken: "32:18",
  timeLimit: 45,
};

// [question, student's answer, correct answer] — replace with your API data
const QUESTIONS = [
  ["Which planet is known as the Red Planet?", "Venus", "Mars"],
  ["What is 12 × 8?", "96", "96"],
  ["Which gas do plants absorb?", "Carbon dioxide", "Carbon dioxide"],
  ["What is the capital of France?", "Paris", "Paris"],
  ["How many sides does a hexagon have?", "5", "6"],
  ["What is the boiling point of water?", "100°C", "100°C"],
  ["Which organ pumps blood around the body?", "Heart", "Heart"],
  ["What is the largest ocean on Earth?", "Atlantic Ocean", "Pacific Ocean"],
  ["How many minutes are in one hour?", "60", "60"],
  ["Which force pulls objects toward Earth?", "Gravity", "Gravity"],
  ["What is the square root of 81?", "9", "9"],
  ["Which part of a plant makes food?", "Roots", "Leaves"],
  ["What is the chemical symbol for gold?", "Au", "Au"],
  ["How many continents are there?", "7", "7"],
  ["Which is the fastest land animal?", "Cheetah", "Cheetah"],
  ["What is 144 ÷ 12?", "12", "12"],
  ["Which language is primarily spoken in Brazil?", "Spanish", "Portuguese"],
  ["What is the nearest star to Earth?", "The Sun", "The Sun"],
  ["At what temperature does water freeze?", "0°C", "0°C"],
  ["Which shape has three sides?", "Triangle", "Triangle"],
].map(([question, answer, correct], i) => ({
  id: i + 1, question, answer, correct, isCorrect: answer === correct,
}));

const pad = (n) => String(n).padStart(2, "0");
const initials = (n) => n.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

const Label = ({ children }) => (
  <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{children}</p>
);

function StatCard({ label, value, hint, valueCls }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-[0_1px_6px_rgba(15,37,87,0.04)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
      <Label>{label}</Label>
      <p className={`mt-2 text-[24px] font-bold leading-none ${valueCls}`}>{value}</p>
      <p className="mt-2 text-[10px] text-slate-500 dark:text-slate-400">{hint}</p>
    </div>
  );
}

function QuestionCard({ q }) {
  const ok = q.isCorrect;
  return (
    <article
      className={`rounded-xl border px-3.5 py-3 ${
        ok
          ? "border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/10"
          : "border-red-200 bg-[#f6dede] dark:border-red-500/30 dark:bg-red-500/15"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="pt-1 text-[10px] text-slate-500 dark:text-slate-400">Q{pad(q.id)} · Question {q.id}</p>
        <span
          className={`rounded-full px-4 py-1.5 text-[13px] font-semibold text-white ${
            ok ? "bg-emerald-700 dark:bg-emerald-600" : "bg-red-600 dark:bg-red-500"
          }`}
        >
          {ok ? "Correct" : "Incorrect"}
        </span>
      </div>

      <h3 className="mt-1 text-[12px] font-semibold text-slate-900 dark:text-slate-100">{q.question}</h3>

      <dl className="mt-2.5 grid grid-cols-2 gap-3">
        <div>
          <dt><Label>Your answer</Label></dt>
          <dd className={`mt-1 text-[10px] ${ok ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-300"}`}>
            {q.answer}
          </dd>
        </div>
        <div>
          <dt><Label>Correct answer</Label></dt>
          <dd className={`mt-1 text-[10px] ${ok ? "text-slate-900 dark:text-slate-100" : "text-emerald-700 dark:text-emerald-300"}`}>
            {q.correct}
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function HomeWorkQuestions({ onMenuClick }) {
  const [filter, setFilter] = useState("all"); // all | correct | incorrect

  const total = QUESTIONS.length;
  const right = QUESTIONS.filter((q) => q.isCorrect).length;
  const wrong = total - right;
  const pct = Math.round((right / total) * 100);

  const list = QUESTIONS.filter((q) => (filter === "all" ? true : filter === "correct" ? q.isCorrect : !q.isCorrect));
  const toggle = (f) => setFilter((cur) => (cur === f ? "all" : f));

  return (
    <>
    <Topbar
              title="Welcome, Fatima"
              subtitle="Teacher! You’re doing great."
              onMenuClick={onMenuClick}
            />
    <div className="min-h-screen bg-[#f3f6fd] px-0 py-0 font-sans text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto">
        <h1 className="mb-4 text-[32px] font-bold tracking-tight text-[#0b1633] dark:text-white">All Question Result</h1>

        {/* Student */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_1px_6px_rgba(15,37,87,0.04)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-100 text-[13px] font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              {initials(STUDENT.name)}
            </span>
            <div>
              <p className="text-[13px] font-bold text-slate-900 dark:text-white">{STUDENT.name}</p>
              <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">{STUDENT.meta}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              {STUDENT.status}
            </span>
            <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">{STUDENT.date}</span>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label="Final score" value={`${right} / ${total}`} hint="Questions correct" valueCls="text-indigo-600 dark:text-indigo-300" />
          <StatCard label="Percentage" value={`${pct}%`} hint="Good performance" valueCls="text-emerald-600 dark:text-emerald-400" />
          <StatCard label="Incorrect" value={pad(wrong)} hint="Need review" valueCls="text-red-600 dark:text-red-400" />
          <StatCard label="Time taken" value={STUDENT.timeTaken} hint={`Of ${STUDENT.timeLimit} minutes`} valueCls="text-amber-700 dark:text-amber-400" />
        </section>

        {/* Review */}
        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-[0_1px_6px_rgba(15,37,87,0.04)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-[#0b1633] dark:text-white">Question-by-question review</h2>
              <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                All {total} questions with submitted and correct answers.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => toggle("correct")}
                aria-pressed={filter === "correct"}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold text-emerald-700 ring-2 ring-inset dark:text-emerald-300 ${
                  filter === "correct" ? "bg-emerald-200 ring-emerald-500 dark:bg-emerald-500/30" : "bg-emerald-100 ring-transparent dark:bg-emerald-500/20"
                }`}
              >
                {right} Correct
              </button>
              <button
                onClick={() => toggle("incorrect")}
                aria-pressed={filter === "incorrect"}
                className={`rounded-full px-4 py-1.5 text-[12px] font-semibold text-red-600 ring-2 ring-inset dark:text-red-300 ${
                  filter === "incorrect" ? "bg-red-200 ring-red-500 dark:bg-red-500/30" : "bg-red-100 ring-transparent dark:bg-red-500/20"
                }`}
              >
                {wrong} Incorrect
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {list.map((q) => <QuestionCard key={q.id} q={q} />)}
          </div>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
}
