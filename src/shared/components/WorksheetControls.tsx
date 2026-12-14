import type { ReactNode, RefObject } from "react";
import type { AnyQuestion, DifficultyLevel, PrintMode, ToolConfig, ToolShellDefaults } from "../types";
import type { ToolShellProps } from "../ToolShellCore";
import { RefreshCw, Eye, EyeOff, Minus, Plus, SlidersHorizontal } from "lucide-react";
import { LV_LABELS } from "../colors";
import { hasCondensed } from "../prompts";
import { handlePrint } from "../print";
import { PrintSplitButton } from "./PrintSplitButton";
import { SegButtons } from "./QOPopovers";

type Set<T> = (v: T) => void;

interface WorksheetControlsProps {
  advancedToggle: ReactNode;
  config: ToolConfig;
  defaults: ToolShellDefaults;
  currentTool: string;
  customPrintHandler?: ToolShellProps["customPrintHandler"];
  getInstruction: () => string;
  qoEl: (isDiff?: boolean) => ReactNode;
  // levels and the differentiated sheet
  showLevelToggle: boolean;
  toolLevels: DifficultyLevel[];
  availableLevels: DifficultyLevel[];
  difficulty: DifficultyLevel;
  diffToggle: boolean;
  diffLevels: DifficultyLevel[];
  isDifferentiated: boolean;
  toggleDiffLevel: (lv: DifficultyLevel) => void;
  toggleDiffMode: () => void;
  diffSameSize: boolean; setDiffSameSize: Set<boolean>;
  diffColorLevels: boolean; setDiffColorLevels: Set<boolean>;
  // questions, columns and the settings popover
  numQuestions: number; setNumQuestions: Set<number>;
  effCols: number; maxCols: number; colCap: number; setNumColumns: Set<number>;
  wsSettingsOpen: boolean; setWsSettingsOpen: (v: boolean | ((o: boolean) => boolean)) => void;
  worksheetLayout: "grid" | "list"; setWorksheetLayout: Set<"grid" | "list">;
  worksheetBorders: boolean; setWorksheetBorders: Set<boolean>;
  condensedWording: boolean; setCondensedWording: Set<boolean>;
  sharedPrompt: string | null; hideRepeatedText: boolean; setHideRepeatedText: Set<boolean>;
  hasSmartProgressor: boolean; smartProgressorEnabled: boolean; setSmartProgressorEnabled: Set<boolean>;
  // the sheet and its actions
  worksheet: AnyQuestion[];
  worksheetWrapRef: RefObject<HTMLDivElement | null>;
  handleGenerateWorksheet: () => void;
  showWorksheetAnswers: boolean; setShowWorksheetAnswers: Set<boolean>;
  printMode: PrintMode; setPrintMode: Set<PrintMode>;
}

const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
  <label className="flex cursor-pointer items-center justify-between gap-3">
    <span className="text-sm font-semibold text-slate-700">{label}</span>
    <span onClick={() => set(!on)} className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${on ? "bg-indigo-600" : "bg-slate-300"}`}>
      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : "translate-x-0.5"}`} />
    </span>
  </label>
);

/** a small group of equal pill buttons; the active one is indigo */
function Seg<T extends string | number>({ value, onChange, opts, disabled }: { value: T; onChange: (v: T) => void; opts: { value: T; label: string }[]; disabled?: boolean }) {
  return (
    <div className={`inline-flex rounded-full bg-slate-100 p-1 ring-1 ring-slate-300 ${disabled ? "opacity-50" : ""}`}>
      {opts.map((o) => (
        <button key={String(o.value)} disabled={disabled} aria-pressed={value === o.value} onClick={() => onChange(o.value)}
          className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${value === o.value ? "bg-indigo-600 text-white shadow-sm" : "text-slate-700 hover:text-slate-900"} ${disabled ? "cursor-not-allowed" : ""}`}>{o.label}</button>
      ))}
    </div>
  );
}

const Group = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</div>
    <div className="flex min-h-[2.5rem] items-center gap-2">{children}</div>
  </div>
);

/** The standard Worksheet tab's control panel, in three clear steps: who it is for (level, mixed levels, Question Options), how it is laid out
 *  (questions, columns, order, layout, and a "More" popover for the rest), then the actions (generate, answers, print). */
export function WorksheetControls(props: WorksheetControlsProps) {
  const {
    advancedToggle, config, defaults, currentTool, customPrintHandler, getInstruction, qoEl,
    showLevelToggle, toolLevels, availableLevels, difficulty, diffToggle, diffLevels, isDifferentiated, toggleDiffLevel, toggleDiffMode,
    diffSameSize, setDiffSameSize, diffColorLevels, setDiffColorLevels,
    numQuestions, setNumQuestions, effCols, maxCols, colCap, setNumColumns, wsSettingsOpen, setWsSettingsOpen,
    worksheetLayout, setWorksheetLayout, worksheetBorders, setWorksheetBorders, condensedWording, setCondensedWording,
    sharedPrompt, hideRepeatedText, setHideRepeatedText, hasSmartProgressor, smartProgressorEnabled, setSmartProgressorEnabled,
    worksheet, worksheetWrapRef, handleGenerateWorksheet, showWorksheetAnswers, setShowWorksheetAnswers, printMode, setPrintMode,
  } = props;
  const bordersDisabled = worksheetLayout !== "grid";
  const colMax = Math.min(maxCols, colCap);
  const setN = (n: number) => setNumQuestions(Math.max(1, Math.min(24, n)));
  const diffDisabled = availableLevels.length < 2;
  const stepBtn = "flex h-8 w-8 items-center justify-center rounded-full text-slate-700 hover:bg-white disabled:opacity-30";
  return (
    <div className="mb-4 rounded-2xl bg-white shadow-md ring-1 ring-slate-300">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-2.5">
        <div className="text-sm font-semibold text-slate-900">Set up the worksheet</div>
        {advancedToggle}
      </div>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4 px-5 py-4">
        {showLevelToggle && (
          <Group label={diffToggle ? "Levels (pick any)" : "Level"}>
            <div className="inline-flex rounded-full bg-slate-100 p-1 ring-1 ring-slate-300">
              {toolLevels.map((val) => {
                const active = diffToggle ? diffLevels.includes(val) : difficulty === val;
                return (
                  <button key={val} aria-pressed={active} onClick={() => toggleDiffLevel(val)}
                    className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${active ? "bg-indigo-600 text-white shadow-sm" : "text-slate-700 hover:text-slate-900"}`}>{LV_LABELS[val]}</button>
                );
              })}
            </div>
            <button onClick={toggleDiffMode} disabled={diffDisabled} aria-pressed={diffToggle} title="Put several levels on one sheet"
              className={`h-9 whitespace-nowrap rounded-full px-4 text-sm font-semibold ring-1 transition-colors ${diffDisabled ? "cursor-not-allowed bg-slate-100 text-slate-300 ring-slate-200" : diffToggle ? "bg-indigo-50 text-indigo-700 ring-indigo-300" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"}`}>
              Mix levels
            </button>
          </Group>
        )}
        <Group label="Question options">{qoEl(isDifferentiated)}</Group>
      </div>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4 border-t border-slate-100 px-5 py-4">
        <Group label="Questions">
          <div className="inline-flex items-center rounded-full bg-slate-100 p-0.5 ring-1 ring-slate-300">
            <button aria-label="Fewer questions" disabled={numQuestions <= 1} onClick={() => setN(numQuestions - 1)} className={stepBtn}><Minus size={16} /></button>
            <input aria-label="Number of questions" type="number" min={1} max={24} value={numQuestions} onChange={(e) => setN(parseInt(e.target.value) || (defaults.numQuestions ?? 15))}
              className="w-12 bg-transparent text-center text-base font-semibold text-slate-900 [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none" />
            <button aria-label="More questions" disabled={numQuestions >= 24} onClick={() => setN(numQuestions + 1)} className={stepBtn}><Plus size={16} /></button>
          </div>
        </Group>
        {!defaults.fixedColumns && colMax > 1 && (
          <Group label="Columns">
            <Seg value={isDifferentiated ? diffLevels.length : effCols} disabled={isDifferentiated} onChange={(n) => setNumColumns(n)}
              opts={Array.from({ length: colMax }, (_, i) => ({ value: i + 1, label: String(i + 1) }))} />
          </Group>
        )}
        {hasSmartProgressor && (
          <Group label="Order">
            <Seg value={smartProgressorEnabled ? "ramp" : "mixed"} onChange={(v) => setSmartProgressorEnabled(v === "ramp")}
              opts={[{ value: "ramp", label: "Easy \u2192 hard" }, { value: "mixed", label: "Mixed" }]} />
          </Group>
        )}
        <Group label="Layout">
          <Seg value={worksheetLayout} onChange={setWorksheetLayout} opts={[{ value: "grid", label: "Worksheet" }, { value: "list", label: "Textbook" }]} />
          <div className="relative">
            <button onClick={() => setWsSettingsOpen((o) => !o)} aria-expanded={wsSettingsOpen} aria-label="More layout settings" title="More layout settings"
              className={`flex h-9 w-9 items-center justify-center rounded-full ring-1 transition-colors ${wsSettingsOpen ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white text-slate-600 ring-slate-300 hover:bg-slate-50"}`}>
              <SlidersHorizontal size={16} />
            </button>
            {wsSettingsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setWsSettingsOpen(false)} />
                <div className="absolute right-0 z-50 mt-2 flex w-64 flex-col gap-3 rounded-2xl bg-white p-4 shadow-lift ring-1 ring-slate-300">
                  <div className={bordersDisabled ? "pointer-events-none opacity-40" : ""}><Toggle on={worksheetBorders && !bordersDisabled} set={setWorksheetBorders} label="Borders" /></div>
                  {worksheet.some(hasCondensed) && <Toggle on={condensedWording} set={setCondensedWording} label="Condensed wording" />}
                  {sharedPrompt && <Toggle on={hideRepeatedText} set={setHideRepeatedText} label="Say the prompt once" />}
                  {isDifferentiated && (
                    <div className="flex flex-col gap-3 border-t border-slate-100 pt-3">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Mixed levels</div>
                      <SegButtons value={diffSameSize ? "same" : "fit"} onChange={(v) => setDiffSameSize(v === "same")} opts={[{ value: "fit", label: "Fit each level" }, { value: "same", label: "Fit all levels" }]} />
                      <Toggle on={diffColorLevels} set={setDiffColorLevels} label="Colour levels" />
                    </div>
                  )}
                  {!bordersDisabled || worksheet.some(hasCondensed) || sharedPrompt || isDifferentiated ? null : <div className="text-sm text-slate-500">Nothing more to set for this layout.</div>}
                </div>
              </>
            )}
          </div>
        </Group>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 bg-slate-50/70 px-5 py-3.5 rounded-b-2xl">
        <button onClick={handleGenerateWorksheet} className="inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700">
          <RefreshCw size={16} /> {worksheet.length ? "New worksheet" : "Generate worksheet"}
        </button>
        {worksheet.length > 0 && (
          <>
            <button onClick={() => setShowWorksheetAnswers(!showWorksheetAnswers)} aria-pressed={showWorksheetAnswers}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-slate-300 hover:bg-slate-50">
              {showWorksheetAnswers ? <EyeOff size={16} /> : <Eye size={16} />} {showWorksheetAnswers ? "Hide answers" : "Show answers"}
            </button>
            <div className="ml-auto">
              <PrintSplitButton
                onPrint={m => customPrintHandler
                  ? customPrintHandler(worksheet, m, worksheetWrapRef.current, {
                      toolName: config.tools[currentTool].name, difficulty, isDifferentiated, diffLevels, diffSameSize, diffColorLevels,
                      numColumns: effCols, instruction: getInstruction(), layout: worksheetLayout, showBorders: worksheetBorders,
                    })
                  : handlePrint(worksheet, config.tools[currentTool].name, difficulty, isDifferentiated, diffLevels, effCols, getInstruction(), m, worksheetLayout, worksheetBorders, diffSameSize, diffColorLevels)}
                printMode={printMode} setPrintMode={setPrintMode}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
