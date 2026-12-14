import { useEffect, type ReactNode } from "react";
import { ListOrdered, RefreshCw, X, Eye, EyeOff } from "lucide-react";
import { MoreMenu } from "./ExamStudio";

// ═════════════════════════════════════════════════════════════════════
// StudioToolFrame — the Studio look for a ToolShell tool (Whiteboard / Worked Example / Worksheet).
// Presentational only: ToolShellCore keeps all the state (options, share links, saved questions, worksheet) and hands this the
// pieces. Same design language as StudioSkill: one header card, round pills, indigo accent, floating actions.
// ═════════════════════════════════════════════════════════════════════

export interface StudioModeTab { key: string; label: string }

export function StudioToolFrame({ eyebrow, title, onBack, backLabel, tools, currentTool, onTool, modes, mode, onMode, levels, level, onLevel, levelInfo, options, pin, menu, onShare, wide, fit, actions, children, overlays }: {
  eyebrow: string; title: string; onBack: () => void; backLabel: string;
  tools: { key: string; label: string }[]; currentTool: string; onTool: (k: string) => void;
  modes: StudioModeTab[]; mode: string; onMode: (k: string) => void;
  levels: number; level: number; onLevel: (n: number) => void; levelInfo?: ReactNode;
  options?: ReactNode; pin?: ReactNode; menu?: ReactNode; onShare: () => void;
  /** the worksheet and the decks want more room than one question */
  wide?: boolean;
  /** a one-question page that fits the window on a laptop (no page scroll) */
  fit?: boolean;
  actions?: ReactNode; children: ReactNode; overlays?: ReactNode;
}) {
  const multiTool = tools.length > 1;
  const backBtn = (
    <button onClick={onBack} aria-label={`Back to ${backLabel}`} title={`Back to ${backLabel}`} className="flex h-9 w-9 items-center justify-center gap-1 rounded-full text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-800 xl:w-auto xl:px-3">
      ‹<span className="hidden text-sm font-medium xl:inline">{backLabel}</span>
    </button>
  );
  const titleBlock = (align: string) => (
    <div className={align}>
      <div className="truncate text-[11px] font-semibold uppercase tracking-widest text-slate-400">{eyebrow}</div>
      <h1 className="truncate text-lg font-semibold leading-tight tracking-tight sm:text-xl">{title}</h1>
    </div>
  );
  const modeControl = (
    <div role="tablist" aria-label="Mode" className="flex w-full lg:w-auto rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
      {modes.map((m) => (
        <button key={m.key} role="tab" aria-selected={mode === m.key} onClick={() => onMode(m.key)}
          className={`flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold transition sm:px-4 ${mode === m.key ? "bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200" : "text-slate-600 hover:text-slate-900"}`}>{m.label}</button>
      ))}
    </div>
  );
  const levelControl = levels > 1 ? (
    <div className="flex items-center gap-1">
      <div className="flex rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
        {Array.from({ length: levels }, (_, i) => (
          <button key={i} onClick={() => onLevel(i + 1)} aria-pressed={level === i + 1}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold transition sm:px-4 ${level === i + 1 ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>Level {i + 1}</button>
        ))}
      </div>
      {levelInfo}
    </div>
  ) : null;
  const toolPills = multiTool ? (
    <div className="flex flex-wrap gap-1.5">
      {tools.map((t) => (
        <button key={t.key} onClick={() => onTool(t.key)} aria-pressed={currentTool === t.key}
          className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${currentTool === t.key ? "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"}`}>{t.label}</button>
      ))}
    </div>
  ) : null;
  const more = <MoreMenu onShare={onShare}>{menu}</MoreMenu>;
  const rightCluster = <div className="flex items-center justify-end gap-2">{pin}{options}{more}</div>;

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-100 to-slate-200/70 text-slate-900 ${fit ? "lg:h-dvh lg:overflow-hidden" : ""}`}>
      <main className={`mx-auto px-4 pt-3 pb-28 ${wide ? "max-w-6xl" : "max-w-5xl"} ${fit ? "lg:flex lg:h-full lg:flex-col lg:pb-20" : ""}`}>
        <header className="rounded-2xl bg-white px-3 py-2.5 shadow-md ring-1 ring-slate-200 sm:px-4">
          {/* laptop and tablet landscape: title left, mode in the middle, options right; a second hairline row carries the sub-tool and the level */}
          <div className="hidden items-center gap-4 xl:grid xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <div className="flex min-w-0 items-center gap-3">{backBtn}<div className="min-w-0">{titleBlock("text-left")}</div></div>
            {modes.length > 1 ? modeControl : <span />}
            {rightCluster}
          </div>
          {/* phone and portrait tablet: back · title · more, then the mode, then the level and the options */}
          <div className="flex flex-col gap-2.5 xl:hidden">
            <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center">{backBtn}<div className="min-w-0 text-center">{titleBlock("text-center")}</div><div className="flex justify-end">{more}</div></div>
            {modes.length > 1 && modeControl}
          </div>
          {(multiTool || levels > 1 || options) && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
              {toolPills ?? <span />}
              <div className="flex flex-wrap items-center justify-end gap-2">
                {levelControl}
                <span className="flex items-center gap-2 xl:hidden">{pin}{options}</span>
              </div>
            </div>
          )}
        </header>
        <div className={`mt-4 ${fit ? "lg:flex lg:min-h-0 lg:flex-1 lg:flex-col" : ""}`}>{children}</div>
      </main>
      {actions && <div className="fixed bottom-4 right-4 z-20 flex max-w-[calc(100vw-2rem)] flex-wrap items-center justify-end gap-2">{actions}</div>}
      {overlays}
    </div>
  );
}

// ── the round action buttons (the same three sizes as the Studio skill page)
export const StudioPrimary = ({ onClick, icon, children }: { onClick: () => void; icon?: ReactNode; children: ReactNode }) => (
  <button onClick={onClick} className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60 transition hover:bg-indigo-700">{icon}{children}</button>
);
export const StudioSecondary = ({ onClick, icon, children, pressed }: { onClick: () => void; icon?: ReactNode; children: ReactNode; pressed?: boolean }) => (
  <button onClick={onClick} aria-pressed={pressed} className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 text-sm font-semibold text-slate-700 shadow-lg ring-1 ring-slate-200 hover:bg-slate-50">{icon}{children}</button>
);
export const NewQuestionBtn = ({ onClick }: { onClick: () => void }) => <StudioPrimary onClick={onClick} icon={<RefreshCw size={16} />}>New question</StudioPrimary>;
export const AnswerToggleBtn = ({ shown, onClick }: { shown: boolean; onClick: () => void }) => (
  <StudioSecondary onClick={onClick} pressed={shown} icon={shown ? <EyeOff size={16} /> : <Eye size={16} />}>{shown ? "Hide answer" : "Reveal answer"}</StudioSecondary>
);
export const WorkingBtn = ({ onClick }: { onClick: () => void }) => <StudioPrimary onClick={onClick} icon={<ListOrdered size={16} />}>Show the working</StudioPrimary>;

/** the question on a white card; the answer (when the tool has no renderer that draws it) opens in a tinted band at the foot of the card */
export function StudioQuestionCard({ instruction, question, answer, fill }: { instruction?: string; question: ReactNode; answer?: ReactNode; fill?: boolean }) {
  return (
    <section className={`relative flex flex-col rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 sm:p-7 ${fill ? "lg:min-h-0 lg:flex-1" : ""}`}>
      <div className={`flex min-h-[14rem] flex-1 flex-col items-center justify-center text-center ${fill ? "lg:min-h-0 lg:overflow-y-auto" : ""}`}>
        {instruction && <div className="mb-3 text-lg font-semibold text-slate-700 sm:text-xl">{instruction}</div>}
        <div className="w-full">{question}</div>
      </div>
      {answer && (
        <div className="-mx-5 -mb-5 mt-5 rounded-b-2xl border-t border-indigo-100 bg-indigo-50/70 px-5 py-4 text-center sm:-mx-7 sm:-mb-7 sm:px-7">
          <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-indigo-500">Answer</div>
          <div className="text-xl font-semibold text-green-800">{answer}</div>
        </div>
      )}
    </section>
  );
}

/** the working as a pop-up: a wide card over a dimmed page (the whole screen on a phone), Esc or the cross closes it */
export function StudioWorkingSheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-slate-900/40 sm:p-5" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="flex w-full max-w-5xl flex-col overflow-hidden bg-slate-50 shadow-2xl ring-1 ring-slate-200 sm:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <div className="text-base font-semibold">{title}</div>
          <button onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-5 [&_button.bg-blue-900]:!rounded-full [&_button.bg-blue-900]:!bg-indigo-600">{children}</div>
      </div>
    </div>
  );
}
