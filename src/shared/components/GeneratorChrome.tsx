import React from "react";
import { Home, Download, Shuffle, SlidersHorizontal, ChevronDown } from "lucide-react";
import { useLayoutMode } from "../layoutMode";
import { PAGE_BG } from "../colors";

/**
 * Page chrome for the standalone PDF generators (Times Tables, Negative Operations,
 * Multiplication Methods, Functional Skills). These pages are not ToolShell tools, so
 * they share this small kit instead: the quiet page look of the ToolShell restyle
 * (soft page background, round Home button, bordered cards, indigo selected state).
 * Chrome only: a generator's questions and PDF output do not live here.
 */

export function GeneratorPage({ title, subtitle, width = "max-w-3xl", menu, children }: {
  title: string;
  subtitle?: React.ReactNode;
  /** Tailwind max-width class for the content column. */
  width?: string;
  /** Optional control placed at the right of the title row (for example a How-it-works menu). */
  menu?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-8 sm:py-8" style={{ backgroundColor: PAGE_BG }}>
      <div className={`mx-auto ${width}`}>
        <div className="mb-6 flex items-center gap-3">
          <button
            onClick={() => { window.location.href = "/"; }}
            aria-label="Home"
            title="Home"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <Home size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
            {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
          </div>
          {menu && <div className="shrink-0">{menu}</div>}
        </div>
        {children}
      </div>
    </div>
  );
}

export function GeneratorCard({ title, className = "", children }: {
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`rounded-2xl border border-slate-300 bg-white p-6 shadow-card ${className}`}>
      {title && <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-900">{title}</h2>}
      {children}
    </section>
  );
}

export function GeneratorLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">{children}</p>;
}

/** A pill the teacher switches on or off (or picks one of a few). */
export function GeneratorChip({ active, onClick, children, disabled }: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
        active
          ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
          : "border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"
      }`}
    >
      {children}
    </button>
  );
}

/** A tick box or radio with its label, in the page's accent colour. */
export function GeneratorCheck({ type = "checkbox", checked, onChange, name, children, hint }: {
  type?: "checkbox" | "radio";
  checked: boolean;
  onChange: () => void;
  name?: string;
  children: React.ReactNode;
  hint?: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-slate-800">
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        className="mt-1 h-4 w-4 cursor-pointer accent-indigo-600"
      />
      <span>
        <span className="font-semibold">{children}</span>
        {hint && <span className="block text-sm text-slate-500">{hint}</span>}
      </span>
    </label>
  );
}

export function GeneratorButton({ variant = "primary", icon, disabled, onClick, children }: {
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const look = disabled
    ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
    : variant === "primary"
      ? "border-indigo-600 bg-indigo-600 text-white shadow-card hover:bg-indigo-700"
      : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2.5 text-base sm:px-6 font-semibold transition-colors ${look}`}
    >
      {icon}
      {children}
    </button>
  );
}

export function GeneratorError({ children }: { children: React.ReactNode }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
      {children}
    </div>
  );
}

/**
 * The working layout for a PDF generator: the worksheet is the page, the options sit beside it.
 * Laptop: a sticky options panel on the left, the live worksheet on the right with Shuffle and
 * Download in its toolbar. Phone: options fold into one card above the worksheet and Shuffle /
 * Download live in a fixed bottom bar. The caller keeps the preview current as options change.
 */
export function GeneratorWorkspace({ title, subtitle, menu, controls, summary, previewLabel, canAct, error, onShuffle, onDownload, children }: {
  title: string;
  subtitle?: React.ReactNode;
  menu?: React.ReactNode;
  controls: React.ReactNode;
  /** One line shown on the folded options card on a phone, for example "2-digit × 2-digit · Blank · 12 questions". */
  summary: string;
  previewLabel: string;
  canAct: boolean;
  error?: string;
  onShuffle: () => void;
  onDownload: () => void;
  children: React.ReactNode;
}) {
  const { phone } = useLayoutMode();
  const [open, setOpen] = React.useState(false);
  const actions = (
    <>
      <GeneratorButton variant="secondary" disabled={!canAct} onClick={onShuffle} icon={<Shuffle size={18} />}>Shuffle</GeneratorButton>
      <GeneratorButton disabled={!canAct} onClick={onDownload} icon={<Download size={18} />}>Download PDF</GeneratorButton>
    </>
  );
  const errorNote = error ? <div className="mb-3"><GeneratorError>{error}</GeneratorError></div> : null;

  if (phone) {
    return (
      <div className="min-h-screen px-4 pb-28 pt-5" style={{ backgroundColor: PAGE_BG }}>
        <div className="mb-4 flex items-center gap-3">
          <button onClick={() => { window.location.href = "/"; }} aria-label="Home" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200/70">
            <Home size={18} />
          </button>
          <h1 className="min-w-0 flex-1 text-2xl font-semibold leading-tight tracking-tight text-slate-900">{title}</h1>
          {menu}
        </div>
        <section className="mb-4 rounded-2xl border border-slate-300 bg-white shadow-card">
          <button onClick={() => setOpen(o => !o)} aria-expanded={open} className="flex w-full items-center gap-3 px-4 py-3 text-left">
            <SlidersHorizontal size={18} className="shrink-0 text-slate-500" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-900">Options</span>
              {!open && <span className="block truncate text-xs text-slate-500">{summary}</span>}
            </span>
            <ChevronDown size={18} className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          {open && <div className="border-t border-slate-200 px-4 py-4">{controls}</div>}
        </section>
        {errorNote}
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{previewLabel}</div>
        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white p-3 shadow-card">{children}</div>
        <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur [&>button]:flex-1">{actions}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-8 py-8" style={{ backgroundColor: PAGE_BG }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center gap-3">
          <button onClick={() => { window.location.href = "/"; }} aria-label="Home" title="Home" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900">
            <Home size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
            {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
          </div>
          {menu}
        </div>
        <div className="grid grid-cols-[19rem_minmax(0,1fr)] items-start gap-6">
          <aside className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto rounded-2xl border border-slate-300 bg-white p-5 shadow-card">{controls}</aside>
          <main>
            <div className="mb-3 flex items-center gap-3">
              <span className="mr-auto text-xs font-semibold uppercase tracking-wider text-slate-400">{previewLabel}</span>
              {actions}
            </div>
            {errorNote}
            <div className="rounded-2xl border border-slate-300 bg-white p-5 shadow-card">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

/** One titled group inside the options panel. */
export function GeneratorSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-slate-200 pb-4 last:border-b-0 last:pb-0 [&:not(:first-child)]:pt-4">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      {children}
    </div>
  );
}
