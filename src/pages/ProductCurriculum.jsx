import { useState } from "react";
import { Home, ChevronRight, Plus, Pencil, GripVertical } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import { useLocation, useNavigate } from "react-router-dom";

const lecturers = ["TA", "EG", "SA", "RS", "TA"];
const topic = (id, title, units = []) => ({ id, title, ue: 40, lecturers, extra: 2, units });
const unit = (code, title, text) => ({ code, title, ue: 8, text });

const initialTopics = [
  topic(1, "Woche 1 Eröffnungsphase", [
    unit("1.1", "Woche -1 Tag 1", "Kurseröffnung\nKennenlernen der Tätigkeitsfelder in der Sicherheitsbranche\nGruppengespräch\nBestimmung des Sprachniveaus"),
    unit("1.2", "Woche 1 - Tag 2", "Auswertung des Sprachniveaus\nKennenlernen von Begrifflichkeiten in der Sicherheitsbranche\nGruppenarbeit"),
    unit("1.3", "Woche 1- Tag 3", "Kennenlernen von Prüfungstexten und dessen sprachlichen Gebrauch\nBegrifflichkeiten in den einzelnen Lernfeldern"),
    unit("1.4", "Woche 1 - Tag 4", "Grundzüge von Bewerbungen in der Sicherheitsbranche\nAufbau einer Bewerbung\nZusammenstellung einer Bewerbungsmappe\nAnmeldung bei der IHK"),
    unit("1.5", "Woche 1 - Tag 5", "Erste Hilfe"),
  ]),
  topic(2, "Woche 2 Recht der öffentlichen Sicherheit und Ordnung BGB", [
    unit("2.1", "Woche 2-Tag 1", "Recht der öffentlichen Sicherheit und Ordnung: Rechtssystem in der BRD, Grundrechte und Rechtsgüter, Inhalt und Bedeutung der Grundrechte, Rechte/ Befugnisse von Bewachungsunternehmen, Gruppenarbeit"),
    unit("2.2", "Woche 2 - Tag 2", "Recht der öffentlichen Sicherheit und Ordnung: Abgrenzung hoheitliche Aufgaben, Public-Private-Partnership-Kooperationen, Abgrenzung zum Strafrecht, Zweiteilung des Rechts, Gruppenarbeit"),
    unit("2.3", "Woche 2 - Tag 3", "Bürgerliches Gesetzbuch (BGB): Voraussetzungen und Grenzen von zivilrechtlichen Rechtfertigungsgründen"),
    unit("2.4", "Woche 2 - Tag 4", "Notwehr. Verteidigender Notstand, Angreifender Notstand, Selbsthilfe, Grundsatz der Verhältnismäßigkeit"),
    unit("2.5", "Woche 2 - Tag 5", "Bürgerliches Gesetzbuch (BGB): Eigentum/ Besitz, Besitzdiener, Selbsthilfe des Besitzdieners, Schikaneverbot, verbotene Eigenmacht, Begriff der Sache, Fundsachen, Wiederholung, Wissensüberprüfung"),
  ]),
  topic(3, "Woche 3 BGB StGB", [
    unit("3.1", "Woche 3 - Tag 1", "Strafrecht: Aufbau StGB, Allgemeiner Teil, Antrags-, Offizial- und Privatklagedelikt"),
    unit("3.2", "Woche 3 - Tag 2", "Nothilfe/ Notwehr, Notstand, Festnahme, Garantenstellung u.a."),
    unit("3.3", "Woche 3 - Tag 3", "Strafrecht: Besonderer Teil des StGB, Strafverfahrensrecht (Tatbestand, Rechtswidrigkeit, Schuld, Hausrecht)"),
    unit("3.4", "Woche 3 - Tag 4", "Sicherheitsmitarbeiter als Zeuge vor Gericht, Betäubungsmittel, Vorläufige Festnahme nach § 127 StPO u.a"),
    unit("3.5", "Woche 3 - Tag 5", "Zusammenfassung Recht der öffentlichen Sicherheit, BGB und StGB\nGruppenarbeit, Übungsfragen\nAuswertung"),
  ]),
  topic(4, "Woche 4 Umgang mit Menschen"),
  topic(5, "Woche 5 Sicherheitstechnik"),
  topic(6, "Woche 6 Gewerberecht, UVV"),
];

const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const iconBtn = "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700";
const blueSoft = "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300";
const avatarTones = [
  "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300",
  "bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300",
  "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-300",
  "bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300",
  "bg-pink-100 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300",
];

const fmt = (n) => n.toFixed(2);

function TopicCard({ t, index, dragProps, onEditTopic, onEditUnit, onAddUnit }) {
  return (
    <section className={card} {...dragProps}>
      <div className="flex items-start gap-3">
        <GripVertical className="mt-2 h-5 w-5 shrink-0 cursor-grab text-slate-400" aria-hidden="true" />
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-900 text-sm font-bold text-white dark:bg-blue-600">{index + 1}</span>
        <h2 className="min-w-0 flex-1 break-words pt-1 font-bold leading-snug">{t.title}</h2>
        <button type="button" aria-label={`Edit ${t.title}`} onClick={() => onEditTopic?.(t)} className={iconBtn}><Pencil className="h-4 w-4" /></button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <span className={`rounded-full px-3 py-1 font-semibold ${blueSoft}`}>{fmt(t.ue)} UE</span>
        <div className="flex items-center -space-x-1.5" aria-hidden="true">
          {t.lecturers.map((l, i) => (
            <span key={i} className={`grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold ring-2 ring-white dark:ring-slate-900 ${avatarTones[i % 5]}`}>{l}</span>
          ))}
          <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 ring-2 ring-white dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-900">+{t.extra}</span>
        </div>
        <span className={muted}>{t.lecturers.length + t.extra} lecturers</span>
      </div>

      {t.units.length > 0 && (
        <>
          <div className="mt-5 flex items-center gap-3">
            <h3 className="text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400">UNITS</h3>
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>
          <ul className="mt-4 space-y-3">
            {t.units.map((u) => (
              <li key={u.code} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                <div className="flex items-start gap-2">
                  <h4 className="min-w-0 flex-1 break-words text-sm font-bold">{u.code}: {u.title}</h4>
                  <span className="shrink-0 rounded-full bg-slate-200/70 px-3 py-1 text-xs font-medium dark:bg-slate-700">{fmt(u.ue)} UE</span>
                  <button type="button" aria-label={`Edit unit ${u.code}`} onClick={() => onEditUnit?.(t, u)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
                    <Pencil className="h-4 w-4" />
                  </button>
                </div>
                <p className={`mt-3 whitespace-pre-line break-words text-xs leading-relaxed sm:text-sm ${muted}`}>{u.text}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      <button type="button" onClick={() => onAddUnit?.(t)} className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold hover:bg-blue-100 dark:hover:bg-blue-500/25 ${blueSoft}`}>
        <Plus className="h-4 w-4" />Unit
      </button>
    </section>
  );
}

export default function ProductCurriculum({ onTabChange, onAddTopic, onEditTopic, onEditUnit, onAddUnit, onReorder, onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [topics, setTopics] = useState(initialTopics);
  const [dragId, setDragId] = useState(null);
  const total = topics.reduce((sum, t) => sum + t.ue, 0);
  const productName =
    location.state?.product?.name ||
    "Sachkunde §34a GewO - Erweiterungskurs";

  // Drag a topic card onto another to move it before that card
  const drop = (targetId) => {
    if (dragId === null || dragId === targetId) return;
    const next = [...topics];
    const [moved] = next.splice(next.findIndex((t) => t.id === dragId), 1);
    next.splice(next.findIndex((t) => t.id === targetId), 0, moved);
    setTopics(next);
    onReorder?.(next.map((t) => t.id));
    setDragId(null);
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
        <nav aria-label="Breadcrumb" className={`flex min-w-0 items-center gap-2 text-sm ${muted}`}>
          <Home className="h-4 w-4 shrink-0" /><ChevronRight className="h-4 w-4 shrink-0" />Programs
          <ChevronRight className="h-4 w-4 shrink-0" /><span className="max-w-[8rem] truncate">{productName}</span>
          <ChevronRight className="h-4 w-4 shrink-0" /><span className="font-medium text-blue-600 dark:text-blue-400">Curriculum</span>
        </nav>

        <header className={`${card} flex flex-wrap items-center justify-between gap-4 sm:p-6`}>
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-bold sm:text-3xl">{productName}</h1>
            <p className={`mt-1 text-sm ${muted}`}>Curriculum · {topics.length} topics · {fmt(total)} UE</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onAddTopic?.();
              navigate("/add-topic", {
                state: { product: location.state?.product },
              });
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Plus className="h-4 w-4" />Topic
          </button>
        </header>

        <div className="flex w-full gap-1 rounded-2xl bg-white p-1 shadow-sm sm:w-fit dark:bg-slate-900">
          {["Information", "Curriculum"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                if (tab === "Information") {
                  navigate("/product-details", {
                    state: { product: location.state?.product },
                  });
                }
                onTabChange?.(tab);
              }}
              aria-current={tab === "Curriculum" ? "page" : undefined}
              className={`flex-1 rounded-xl px-6 py-2.5 text-sm font-semibold sm:flex-none ${tab === "Curriculum" ? "bg-blue-950 text-white dark:bg-blue-600" : muted}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
          {topics.map((t, i) => (
            <TopicCard
              key={t.id}
              t={t}
              index={i}
              onEditTopic={onEditTopic}
              onEditUnit={onEditUnit}
              onAddUnit={onAddUnit}
              dragProps={{
                draggable: true,
                onDragStart: () => setDragId(t.id),
                onDragEnd: () => setDragId(null),
                onDragOver: (e) => e.preventDefault(),
                onDrop: () => drop(t.id),
              }}
            />
          ))}
        </div>
      </div>
    </div>
    <Footer />
    </>
    
  );
}
