import { useState, useEffect, useRef } from "react";
import { ArrowLeftRight, ChevronLeft, ChevronDown, GitFork, Pin, X } from "lucide-react";
import type { QuestionKeeperMenu } from "../questionKeeper";
import { setSwapSides, useSwapSides, useLayoutMode } from "../layoutMode";
import { useRestyle } from "../useRestyle";
import { DesignSwitch } from "./DesignSwitch";
import { useDevMode } from "../../devMode";
import { openProjectPlan } from "../../projectPlan/openPlan";

const CLAMP2 = { display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" };

export const MenuDropdown = ({
  onClose,
  onOpenInfo,
  lessons,
  decks,
  onSendToDeck,
  onOpenLessons,
  printables,
  keeper,
}: {
  onClose: () => void;
  onOpenInfo: () => void;
  /** Lessons this tool offers (inside the tool, never across tools). Listed above Tool Information. */
  lessons?: { id: string; title: string; summary: string }[];
  /** Opens the lessons page (one item here instead of every lesson listed in the menu). */
  onOpenLessons?: () => void;
  /** Decks for this tool (whole lessons on their own page, /decks/<id>). Listed under Lessons. */
  decks?: { id: string; title: string }[];
  /** Opens "Send to a deck": the current setup or question becomes a deck slide (Developing-tools mode). */
  onSendToDeck?: () => void;
  /** Extra items a tool adds (printables and the like), listed under Copy Link. */
  /** Ready-made sheets to print, listed under one "Printables" heading (see `src/shared/printables.ts`). */
  printables?: { label: string; hint?: string; onClick: () => void }[];
  /** Recent and pinned questions (this visit only). */
  keeper?: QuestionKeeperMenu;
}) => {
  const swapped = useSwapSides();
  const phoneLayout = useLayoutMode().phone, restyle = useRestyle();
  const isPhone = phoneLayout && restyle;   // restyle: a phone has one column (no side to swap) and each sub-tool tile carries its own details
  const devMode = useDevMode();
  const [copied, setCopied] = useState(false);
  const [keptOpen, setKeptOpen] = useState(false);   // the recent / pinned questions pop out beside the menu (below it on a phone)
  const ref = useRef<HTMLDivElement>(null);

  // The URL always reflects the current setup (ToolShell keeps it in sync),
  // so copying it gives a link that reopens the tool exactly as configured.
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => { setCopied(false); onClose(); }, 900);
    } catch {
      window.prompt("Copy this link:", window.location.href);
      onClose();
    }
  };
  useEffect(() => {
    const h = (e: MouseEvent) => {
      // a tap on the ink layer must reach the menu item under it (the layer freezes so the second tap is a real click), not close the menu first
      if ((e.target as Element | null)?.closest?.("[data-ink-ui]")) return;
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onClose]);
  return (
    <div ref={ref} className="absolute right-0 mt-2 bg-white rounded-xl shadow-lift border border-gray-200 z-50" style={{ minWidth: "200px" }}>
      <div className="py-1">
        <button
          onClick={copyLink}
          className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          {copied ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-green-600 flex-shrink-0">
              <path d="M2.5 8.5l3.5 3.5L13.5 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-400 flex-shrink-0">
              <path d="M6.5 9.5a3 3 0 004.2.3l2-2a3 3 0 00-4.2-4.2l-1 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M9.5 6.5a3 3 0 00-4.2-.3l-2 2a3 3 0 004.2 4.2l1-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
          {copied ? "Link copied!" : "Copy Link to Setup"}
        </button>
        {!isPhone && <button
          onClick={() => setSwapSides(!swapped)}
          aria-pressed={swapped}
          title="Mirror the two-sided layouts, so the question is on the other side. Kept on this device."
          className="w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ArrowLeftRight size={16} className="text-gray-400 flex-shrink-0" />
            Swap Sides
          </span>
          <span className={`text-xs font-semibold ${swapped ? "text-blue-900" : "text-gray-400"}`}>{swapped ? "On" : "Off"}</span>
        </button>}
        <div className="border-t border-gray-100 my-1" />
        <div className="px-4 py-2"><DesignSwitch compact /></div>
        {printables && printables.length > 0 && (<>
          <div className="border-t border-gray-100 my-1" />
          <div className="px-4 pt-1.5 pb-0.5 text-[11px] font-semibold uppercase tracking-wide text-gray-400">Printables</div>
          {printables.map(m => (
            <button
              key={m.label}
              data-trusted-click
              onClick={() => { m.onClick(); onClose(); }}
              title={m.hint}
              className="w-full text-left px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {m.label}
              {m.hint && <span className="block text-xs font-normal text-gray-400">{m.hint}</span>}
            </button>
          ))}
        </>)}
        {keeper && !isPhone && (<>
          <div className="border-t border-gray-100 my-1" />
          <div className="relative">
            <button onClick={() => setKeptOpen(!keptOpen)} aria-expanded={keptOpen}
              className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors ${keptOpen ? "bg-gray-50" : ""}`}>
              <ChevronLeft size={16} className="hidden sm:block text-gray-400 shrink-0" />
              <ChevronDown size={16} className={`sm:hidden text-gray-400 shrink-0 transition-transform ${keptOpen ? "" : "-rotate-90"}`} />
              <span className="flex-1 text-left">Recent &amp; saved questions</span>
              {keeper.pins.length > 0 && <span className="text-xs font-normal text-gray-400">{keeper.pins.length} saved</span>}
            </button>
            {keptOpen && (
              <div className="sm:absolute sm:right-full sm:top-0 sm:mr-2 sm:bg-white sm:rounded-xl sm:shadow-lift sm:border sm:border-gray-200 border-t border-gray-100 bg-gray-50 sm:bg-white py-1" style={{ width: "min(24rem, 86vw)" }}>
                <div className="px-4 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">Recent questions</div>
                {keeper.history.length === 0 && <div className="px-4 pb-2 text-xs text-gray-400">Questions you move on from appear here.</div>}
                {keeper.history.map(h => (
                  <button key={h.id} onClick={() => { keeper.onPick(h.id); onClose(); }} title={h.label}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 sm:hover:bg-gray-50 transition-colors"><span style={CLAMP2}>{h.label}</span></button>
                ))}
                <div className="px-4 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">{keeper.currentListName ?? "Saved"} ({keeper.pins.length}/{keeper.maxPins})</div>
                {keeper.pins.map(h => (
                  <div key={h.id} className={`flex items-center ${h.id === keeper.currentId ? "bg-blue-50" : ""}`}>
                    <button onClick={() => { keeper.onPick(h.id); onClose(); }} title={h.label}
                      className="flex-1 min-w-0 text-left pl-4 pr-2 py-2 text-sm text-gray-700 hover:bg-gray-100 sm:hover:bg-gray-50 transition-colors"><span style={CLAMP2}>{h.label}</span></button>
                    <button onClick={() => keeper.onUnpin(h.id)} aria-label="Remove from saved" className="shrink-0 w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-700"><X size={15} /></button>
                  </div>
                ))}
                <button onClick={keeper.onPin} disabled={!keeper.canPin}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-900 hover:bg-gray-100 sm:hover:bg-gray-50 transition-colors disabled:text-gray-400 disabled:hover:bg-transparent">
                  <Pin size={15} className="shrink-0" />{keeper.isPinned ? "Remove from saved" : keeper.canPin ? "Save this question" : `Remove one first (${keeper.maxPins} saved)`}
                </button>
              </div>
            )}
          </div>
        </>)}
        {lessons && lessons.length > 0 && onOpenLessons && (<>
          <div className="border-t border-gray-100 my-1" />
          <button
            onClick={() => { onOpenLessons(); onClose(); }}
            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Lessons…
            <span className="block text-xs font-normal text-gray-400">{lessons.length} lesson{lessons.length > 1 ? "s" : ""} for this tool</span>
          </button>
        </>)}
        {((decks && decks.length > 0) || onSendToDeck) && <div className="border-t border-gray-100 my-1" />}
        {decks && decks.length > 0 && (<>
          {decks.map((d) => (
            <a key={d.id} href={`/decks/${d.id}`} className="block w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              Deck: {d.title}
              <span className="block text-xs font-normal text-gray-400">A whole lesson for the projector</span>
            </a>
          ))}
        </>)}
        {onSendToDeck && (
          <button onClick={() => { onSendToDeck(); onClose(); }} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Send to a deck…
            <span className="block text-xs font-normal text-gray-400">This setup or question as a deck slide</span>
          </button>
        )}
        <div className="border-t border-gray-100 my-1" />
        {devMode && <button
          onClick={() => { onClose(); openProjectPlan(); }}
          title="The project dashboard: tasks, playbooks and the site map (Ctrl+I or Alt+P)"
          className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <GitFork size={16} className="text-gray-400 flex-shrink-0" />
          Project dashboard
        </button>}
        {!isPhone && <button
          onClick={() => { onOpenInfo(); onClose(); }}
          className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-400 flex-shrink-0">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 7v5M8 5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          About this tool
        </button>}
      </div>
    </div>
  );
};
