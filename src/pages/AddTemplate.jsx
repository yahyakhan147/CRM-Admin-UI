import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const muted = "text-slate-500 dark:text-slate-400";
const box = "flex items-center rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-900";
const input = "w-full min-w-0 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-400";

// Sample options; pass your own `documentTypes` prop (array of strings)
const sampleTypes = ["Offer Letters", "Contract Letters", "Certificates", "Invoices"];

function ModalBody({ documentTypes, onClose, onSubmit }) {
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const dialogRef = useRef(null);
  const selectRef = useRef(null);

  // Focus the first field, lock page scroll, close on Escape, keep Tab inside the dialog
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    selectRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab") return;
      const items = dialogRef.current?.querySelectorAll("button, select, input, [href]");
      if (!items?.length) return;
      const [first, last] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    if (!type) { setError("Please select a document type."); return; }
    onSubmit?.({ type, name: name.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-slate-900/50 p-3 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-lg rounded-[2rem] bg-sky-100/80 p-3 sm:p-5 dark:bg-slate-700/40">
        <form ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="add-doc-title" onSubmit={submit} noValidate
          className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl sm:p-8 dark:bg-slate-900 dark:text-slate-100">
          <h2 id="add-doc-title" className="text-xl font-bold">Add document</h2>
          <p className={`mt-1 text-sm ${muted}`}>Choose the document type to add to Form templates.</p>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="doc-type" className="mb-1.5 block text-sm font-semibold">
                Document type <span className="text-red-600 dark:text-red-400">*</span>
              </label>
              <div className={`${box} ${error ? "border-red-500 dark:border-red-500" : ""}`}>
                <select ref={selectRef} id="doc-type" value={type} onChange={(e) => { setType(e.target.value); setError(""); }}
                  aria-invalid={!!error} aria-describedby={error ? "doc-type-error" : undefined}
                  className={`${input} appearance-none ${type ? "" : "text-slate-400"} dark:[color-scheme:dark]`}>
                  <option value="">Select document type</option>
                  {documentTypes.map((t) => <option key={t} value={t} className="text-slate-900 dark:text-slate-100">{t}</option>)}
                </select>
                <ChevronDown className={`pointer-events-none mr-4 h-4 w-4 shrink-0 ${muted}`} />
              </div>
              {error && <p id="doc-type-error" role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
            </div>

            <div>
              <label htmlFor="doc-name" className="mb-1.5 block text-sm font-semibold">Name (optional)</label>
              <div className={box}>
                <input id="doc-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Offer Letters" className={input} />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-blue-950 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500">
              Add document
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddDocumentModal({ open, onClose, onSubmit, documentTypes = sampleTypes }) {
  // Mounted only while open, so the fields reset every time
  return open ? <ModalBody documentTypes={documentTypes} onClose={onClose} onSubmit={onSubmit} /> : null;
}
