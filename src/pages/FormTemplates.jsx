import { useEffect, useState } from "react";
import { Home, ChevronRight, Plus, FileText, Trash2 } from "lucide-react";
import Footer from "../components/Footer";
import Topbar from "../components/Topbar";
import AddTemplate from "./AddTemplate";

const muted = "text-slate-500 dark:text-slate-400";
const teal = "bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300";
const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900 dark:bg-teal-600 dark:hover:bg-teal-500";

const initialDocuments = [
  { id: 1, name: "Offer Letters", kind: "Form template" },
  { id: 2, name: "Contract Letters", kind: "Form template" },
];

// Placeholder line widths for the preview sheet (full width unless stated)
const lines = ["w-full", "w-full", "w-full", "w-2/3", "w-full", "w-full", "w-full", "w-2/3", "w-full", "w-full", "w-full"];

export default function FormTemplates({ onAdd, onRemove, onMenuClick }) {
  const [documents, setDocuments] = useState(initialDocuments);
  const [selectedId, setSelectedId] = useState(initialDocuments[0].id);
  const [addOpen, setAddOpen] = useState(false);
  const [removeDoc, setRemoveDoc] = useState(null);
  const selected = documents.find((d) => d.id === selectedId) ?? documents[0];

  useEffect(() => {
    if (!removeDoc) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setRemoveDoc(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [removeDoc]);

  const openAddTemplate = () => {
    setAddOpen(true);
    onAdd?.();
  };

  const addDocument = ({ type, name }) => {
    const nextDocument = {
      id: Date.now(),
      name: name || type,
      kind: "Form template",
    };
    setDocuments((current) => [...current, nextDocument]);
    setSelectedId(nextDocument.id);
    setAddOpen(false);
  };

  const confirmRemove = () => {
    if (!removeDoc) return;
    const doc = removeDoc;
    const next = documents.filter((d) => d.id !== doc.id);
    setDocuments(next);
    if (selectedId === doc.id) setSelectedId(next[0]?.id ?? null);
    onRemove?.(doc);
    setRemoveDoc(null);
  };

  return (
    <>
    <Topbar
                title="Welcome, Fatima"
                subtitle="Student! You’re doing great."
                onMenuClick={onMenuClick}
              />
    <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className={`flex items-center gap-2 text-sm ${muted}`}>
              <Home className="h-4 w-4" /><ChevronRight className="h-4 w-4" />Form templates
            </nav>
            <h1 className="text-3xl font-bold sm:text-4xl">Form templates</h1>
            <p className={`mt-1 text-sm ${muted}`}>{documents.length} documents · add or remove document types</p>
          </div>
          <button type="button" onClick={openAddTemplate} className={`w-full sm:w-auto ${primary}`}>
            <Plus className="h-4 w-4" />Add document
          </button>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-5">
          <section className="space-y-4 lg:col-span-3" aria-labelledby="documents-heading">
            <h2 id="documents-heading" className={`text-xs font-bold uppercase tracking-wider ${muted}`}>Documents</h2>

            {documents.map((doc) => {
              const active = doc.id === selected?.id;
              return (
                <div key={doc.id} className={`flex items-center gap-3 rounded-3xl border-2 bg-white p-3 sm:p-5 dark:bg-slate-900 ${
                  active ? "border-teal-700 dark:border-teal-500" : "border-transparent shadow-sm"
                }`}>
                  <button type="button" onClick={() => setSelectedId(doc.id)} aria-pressed={active}
                    className="flex min-w-0 flex-1 items-center gap-4 rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl sm:h-14 sm:w-14 ${teal}`}>
                      <FileText className="h-6 w-6" />
                    </span>
                    <span className="min-w-0">
                      <span className="block break-words text-lg font-bold sm:text-xl">{doc.name}</span>
                      <span className={`block text-sm ${muted}`}>{doc.kind}</span>
                    </span>
                  </button>
                  <button type="button" onClick={() => setRemoveDoc(doc)} aria-label={`Remove ${doc.name}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-red-200 bg-white px-3 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 sm:px-6 dark:border-red-500/30 dark:bg-transparent dark:text-red-400 dark:hover:bg-red-500/10">
                    <Trash2 className="h-4 w-4" /><span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              );
            })}

            <button type="button" onClick={openAddTemplate}
              className="flex w-full items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-slate-300 bg-slate-100/60 p-6 text-left hover:border-teal-500 sm:p-8 dark:border-slate-700 dark:bg-slate-900/50 dark:hover:border-teal-500">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${teal}`}><Plus className="h-5 w-5" /></span>
              <span>
                <span className="block font-bold">Add document</span>
                <span className={`block text-sm ${muted}`}>Add a new document type to this list</span>
              </span>
            </button>
          </section>

          <aside className="rounded-3xl bg-white p-5 shadow-sm sm:p-7 lg:sticky lg:top-6 lg:col-span-2 dark:bg-slate-900" aria-label="Preview">
            <p className={`text-xs font-bold uppercase tracking-wider ${muted}`}>Preview</p>
            {selected ? (
              <>
                <h2 className="mt-2 break-words text-2xl font-bold">{selected.name}</h2>
                <div className="mx-auto mt-6 flex min-h-[28rem] max-w-sm flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/60" aria-hidden="true">
                  <div className="h-3.5 w-2/5 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <div className="mt-6 space-y-3">
                    {lines.map((w, i) => <div key={i} className={`h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 ${w}`} />)}
                  </div>
                  <span className={`mt-auto w-fit rounded-xl px-4 py-2.5 text-xs font-bold ${teal}`}>Signature</span>
                </div>
              </>
            ) : (
              <p className={`py-16 text-center ${muted}`}>No document selected.</p>
            )}
          </aside>
        </div>
      </div>
    </div>
    <Footer />
    {removeDoc && (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-[2px]"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setRemoveDoc(null);
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-document-title"
          aria-describedby="remove-document-description"
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-8"
        >
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400">
            <Trash2 className="h-5 w-5" />
          </div>
          <h2 id="remove-document-title" className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
            Remove {removeDoc.name}?
          </h2>
          <p id="remove-document-description" className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            It will no longer appear in the form templates.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setRemoveDoc(null)}
              className="min-w-32 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirmRemove}
              className="min-w-36 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:bg-red-600 dark:hover:bg-red-500"
            >
              Remove document
            </button>
          </div>
        </div>
      </div>
    )}
    <AddTemplate
      open={addOpen}
      onClose={() => setAddOpen(false)}
      onSubmit={addDocument}
    />
    </>
    
  );
}
