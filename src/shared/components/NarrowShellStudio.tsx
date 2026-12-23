// The restyled phone layout (Developing-tools mode): see NarrowShell.tsx for the layout everyone else still gets.
import type React from "react";
import { useEffect, useState } from "react";
import { RefreshCw, Eye, SlidersHorizontal, X, ListOrdered } from "lucide-react";
import { useLayoutMode } from "../layoutMode";
import type { AnyQuestion, DifficultyLevel, QOSnapshot, ToolConfig, InfoSection, ToolEntry } from "../types";
import type { QuestionKeeperMenu } from "../questionKeeper";
import type { DepthItem, DepthOptionInfo } from "../depth";
import { PAGE_BG } from "../colors";
import { WORKSHEET_FONT_SIZES as fontSizes } from "../useWorksheetFit";
import { DifficultyToggle } from "./DifficultyToggle";
import { PinButton } from "./PinButton";
import { QuestionDisplay, AnswerDisplay } from "./QuestionDisplay";
import { InlineMath } from "./MathRenderer";
import { InlineQOPanel } from "./QOPopovers";
import { ChevronLeft, ChevronDown, Info } from "lucide-react";

interface NarrowShellStudioProps {
  config: ToolConfig;
  infoSections?: InfoSection[];
  toolKeys: string[];
  currentTool: string;
  questionRenderer: ((q: AnyQuestion, showAnswer: boolean, compact?: boolean, idx?: number, qo?: QOSnapshot, fontClass?: string) => JSX.Element | null) | undefined;
  answerRenderer: ((q: AnyQuestion, qo?: QOSnapshot) => JSX.Element | null) | undefined;
  layout: ReturnType<typeof useLayoutMode>;
  qBg: string;
  renderNavBar: (compact: boolean, title?: string, crumbs?: Array<{ label: string; onClick: () => void; }>) => React.JSX.Element;
  renderMenu: (compact: boolean, dots?: boolean) => React.JSX.Element;
  renderWorkedExample: (compact?: boolean) => React.JSX.Element;
  getToolSettings: () => ToolEntry;
  getInstruction: (tool?: string) => string;
  getQOSnapshot: () => QOSnapshot;
  keeperOn: QuestionKeeperMenu | undefined;
  currentQuestion: AnyQuestion;
  onOpenAbout: (sub?: string) => void;
  nav: {
    mode: "whiteboard" | "single" | "worksheet" | "depth";
    setMode: React.Dispatch<React.SetStateAction<"whiteboard" | "single" | "worksheet" | "depth">>;
    narrowStarted: boolean;
    setNarrowStarted: React.Dispatch<React.SetStateAction<boolean>>;
    launchStep: "topic" | "mode";
    setLaunchStep: React.Dispatch<React.SetStateAction<"topic" | "mode">>;
    narrowDrawerOpen: boolean;
    setNarrowDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
    infoModal: React.JSX.Element | null;
    levelInfoDialog: React.JSX.Element | null;
  };
  levels: {
    difficulty: DifficultyLevel;
    toolLevels: DifficultyLevel[];
    showLevelToggle: boolean;
    levelInfoBtn: React.JSX.Element | null;
    setDifficultyGuarded: (v: DifficultyLevel) => void;
    selectTool: (k: string) => void;
  };
  options: {
    toolMultiSelect: Record<string, Record<string, boolean>>;
    getDropdownValue: () => string;
    setDropdownValue: (v: string) => void;
    getVariableValues: () => Record<string, boolean>;
    setVariableValue: (k: string, v: boolean) => void;
    setMultiSelectValue: (k: string, v: boolean) => void;
  };
  depth: {
    showDepth: boolean;
    toolDepthItems: DepthItem[];
    depthItemId: string | null;
    setDepthItemId: React.Dispatch<React.SetStateAction<string | null>>;
    depthOptionInfo: DepthOptionInfo;
    depthActiveOptions: Set<string>;
  };
  question: {
    showAnswer: boolean;
    setShowAnswer: React.Dispatch<React.SetStateAction<boolean>>;
    handleNewQuestion: () => void;
  };
  sheet: {
    numQuestions: number;
    setNumQuestions: React.Dispatch<React.SetStateAction<number>>;
    worksheet: AnyQuestion[];
    showWorksheetAnswers: boolean;
    setShowWorksheetAnswers: React.Dispatch<React.SetStateAction<boolean>>;
    worksheetFontSize: number;
    narrowRevealed: Set<number>;
    setNarrowRevealed: React.Dispatch<React.SetStateAction<Set<number>>>;
    handleGenerateWorksheet: () => void;
  };
}

export function NarrowShellStudio(props: NarrowShellStudioProps) {
  const { config, toolKeys, currentTool, questionRenderer, answerRenderer, layout, qBg, renderMenu, currentQuestion, onOpenAbout, renderWorkedExample, getToolSettings, getInstruction, getQOSnapshot, keeperOn } = props;
  const { mode, setMode, narrowStarted, setNarrowStarted, setLaunchStep, narrowDrawerOpen, setNarrowDrawerOpen, infoModal, levelInfoDialog } = props.nav;
  const { difficulty, toolLevels, showLevelToggle, levelInfoBtn, setDifficultyGuarded, selectTool } = props.levels;
  const { toolMultiSelect, getDropdownValue, setDropdownValue, getVariableValues, setVariableValue, setMultiSelectValue } = props.options;
  const { showAnswer, setShowAnswer, handleNewQuestion } = props.question;
  const { numQuestions, setNumQuestions, worksheet, showWorksheetAnswers, setShowWorksheetAnswers, worksheetFontSize, narrowRevealed, setNarrowRevealed, handleGenerateWorksheet } = props.sheet;
  const toolName = config.tools[currentTool].name;
  const [qOpen, setQOpen] = useState(false);
  const [answerShown, setAnswerShown] = useState(false);   // the answer on its own, without the working
  // a tool with one sub-tool has no menu of them: straight to the question
  useEffect(() => { if (!narrowStarted && toolKeys.length < 2) setNarrowStarted(true); }, [narrowStarted, toolKeys.length, setNarrowStarted]);   // the question folded to one line on the working page
  // Depth (and, on a phone, Worksheet) has no narrow layout: an old link or saved mode lands on Worked example instead
  useEffect(() => { if (mode === "depth" || mode === "worksheet") setMode("single"); }, [mode, setMode]);
  const toggleNarrowReveal = (idx: number) => {
    // A no-op while "Show All" is on — every card already reads as revealed
    // via showWorksheetAnswers, so recording it here too would let it stay
    // stuck revealed after "Hide All" turns showWorksheetAnswers back off.
    if (showWorksheetAnswers) return;
    setNarrowRevealed(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx); else next.add(idx);
      return next;
    });
  };

  const modeChoices: Array<{ m: "whiteboard" | "single" | "worksheet"; label: string; sub: string }> = [
    { m: "single", label: "Worked example", sub: "Step through a full solution" },
    // the phone has no Worksheet for now; tablets keep it
  ];
  const modeLabel = mode === "worksheet" ? "Worksheet" : "Worked example";
  const multiTopic = toolKeys.length > 1;
  const title = multiTopic ? toolName : config.pageTitle;
  const eyebrow = multiTopic ? config.pageTitle : modeLabel;
  const pill = "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold shadow-lg active:scale-[0.98]";
  const answerBtn = (on: boolean, toggle: () => void, labels: [string, string]) => (
    <button onClick={toggle} className={`${pill} ${on ? "bg-white text-slate-700 ring-1 ring-slate-200" : "bg-indigo-600 text-white shadow-indigo-200"}`}><Eye size={16} /> {on ? labels[1] : labels[0]}</button>
  );
  const floatingBtn = (label: string, onClick: () => void) => (
    <div className="fixed right-4 z-30" style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}>
      <button onClick={onClick} className="inline-flex h-12 items-center gap-2 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60 active:bg-indigo-700"><RefreshCw size={16} /> {label}</button>
    </div>
  );

  if (!narrowStarted) {
    // the sub-tool menu: what the tool is for in a line or two, then one tile per sub-tool (name and what it is for)
    return (
      <div className="min-h-screen px-3 pt-3 pb-10" style={{ background: "linear-gradient(to bottom, #f1f5f9, #e2e8f0)" }}>
        {infoModal}{levelInfoDialog}
        <div className={`max-w-md mx-auto`}>
          <div className="mb-4 rounded-2xl bg-white px-3 py-3 shadow-md ring-1 ring-slate-200">
            <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center">
              <button onClick={() => { window.location.href = "/"; }} aria-label="Back" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 active:bg-slate-100"><ChevronLeft size={22} /></button>
              <div className="min-w-0 text-center text-base font-semibold text-slate-900"><span className="block truncate">{config.pageTitle}</span></div>
              <div className="flex justify-end">{renderMenu(true, true)}</div>
            </div>
            {config.purpose && <p className="mt-2 px-1 text-center text-sm leading-snug text-slate-500">{config.purpose}</p>}
          </div>
          <div className="flex flex-col gap-3">
            {toolKeys.map(k => (
              <div key={k} className="flex items-stretch rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
                <button onClick={() => { selectTool(k); setLaunchStep("mode"); setNarrowStarted(true); }} className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-l-2xl p-4 text-left active:bg-slate-50">
                  <span className="min-w-0">
                    <span className="block text-base font-semibold text-slate-900">{config.tools[k].name}</span>
                    {config.tools[k].purpose && <span className="mt-0.5 block text-sm leading-snug text-slate-500">{config.tools[k].purpose}</span>}
                  </span>
                  <span className="shrink-0 text-xl text-slate-300">›</span>
                </button>
                <button onClick={() => onOpenAbout(k)} aria-label={`More about ${config.tools[k].name}`} className="flex w-12 shrink-0 items-center justify-center rounded-r-2xl border-l border-slate-100 text-slate-400 active:bg-slate-50"><Info size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {infoModal}{levelInfoDialog}

      <div className="min-h-screen px-3 pt-3 pb-24" style={{ background: "linear-gradient(to bottom, #f1f5f9, #e2e8f0)" }}>
        <div className={`max-w-md mx-auto`}>
          <div className="mb-4 flex flex-col gap-3 rounded-2xl bg-white px-3 py-3 shadow-md ring-1 ring-slate-200">
            <div className="flex items-center gap-1">
              <button onClick={() => { if (multiTopic) { setLaunchStep("topic"); setNarrowStarted(false); } else window.location.href = "/"; }} aria-label="Back" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-600 active:bg-slate-100"><ChevronLeft size={22} /></button>
              <button onClick={() => setNarrowDrawerOpen(true)} aria-label="Choose topic and mode" className="min-w-0 flex-1 px-1 text-center leading-tight">
                <span className="block truncate text-[11px] font-semibold uppercase tracking-wider text-slate-400">{eyebrow}</span>
                <span className="block truncate text-base font-semibold text-slate-900">{title}</span>
              </button>
              {renderMenu(true, true)}
            </div>
            <div className="flex items-center gap-2.5">
              <div className="min-w-0 flex-1">{showLevelToggle && <DifficultyToggle fullWidth value={difficulty} onChange={v => setDifficultyGuarded(v as DifficultyLevel)} levels={toolLevels} />}</div>
              {showLevelToggle && levelInfoBtn}
              {mode !== "worksheet" && !layout.phone && <PinButton keeper={keeperOn} size="bar" studio />}
              <button onClick={() => setNarrowDrawerOpen(true)} aria-label="Options" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-indigo-700 ring-1 ring-slate-300 active:bg-slate-50"><SlidersHorizontal size={18} /></button>
            </div>
          </div>

          {mode === "worksheet" ? (
            <>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <div className="flex h-10 items-center gap-0.5 rounded-full bg-white px-1 shadow-lg ring-1 ring-slate-200">
                  <button onClick={() => setNumQuestions(n => Math.max(1, n - 1))} aria-label="Fewer questions" className="flex h-8 w-8 items-center justify-center text-lg font-semibold text-slate-600">−</button>
                  <span className="w-7 text-center text-sm font-semibold text-slate-800">{numQuestions}</span>
                  <button onClick={() => setNumQuestions(n => Math.min(24, n + 1))} aria-label="More questions" className="flex h-8 w-8 items-center justify-center text-lg font-semibold text-slate-600">+</button>
                </div>
                {worksheet.length > 0 && answerBtn(showWorksheetAnswers, () => setShowWorksheetAnswers(x => !x), ["Show answers", "Hide answers"])}
              </div>
              <div className={"flex flex-col gap-3"}>
                {worksheet.length === 0 && (
                  <div className="rounded-2xl bg-white py-10 text-center text-slate-400 shadow-md ring-1 ring-slate-200">Tap Generate for a set of questions</div>
                )}
                {worksheet.map((q, idx) => {
                  const revealed = showWorksheetAnswers || narrowRevealed.has(idx);
                  return (
                    <button key={idx} onClick={() => toggleNarrowReveal(idx)}
                      className="rounded-2xl bg-white p-5 text-left shadow-md ring-1 ring-slate-200" style={{ backgroundColor: qBg }}>
                      <div className="mb-1 text-xs font-semibold text-slate-400">{idx + 1}</div>
                      {getInstruction() && <div className="mb-1 text-sm font-semibold" style={{ color: "#000" }}>{getInstruction()}</div>}
                      {questionRenderer
                        ? questionRenderer(q, revealed, true, idx, getQOSnapshot(), fontSizes[worksheetFontSize])
                        : <QuestionDisplay q={q} cls="text-base" />
                      }
                      {revealed && !questionRenderer && (
                        <div className="mt-2 pt-2 text-center text-sm font-bold" style={{ borderTop: "1px solid rgba(0,0,0,0.08)", color: "#059669" }}>
                          {answerRenderer ? answerRenderer(q, getQOSnapshot()) : <AnswerDisplay q={q} />}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              {floatingBtn(worksheet.length ? "New worksheet" : "Generate", handleGenerateWorksheet)}
            </>
          ) : (
            <>
              <div className="overflow-clip rounded-2xl shadow-md ring-1 ring-slate-200">
                {!showAnswer && renderWorkedExample(true)}
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button onClick={() => setShowAnswer(true)} className={`${pill} bg-indigo-600 text-white shadow-indigo-200`}><ListOrdered size={16} /> Show the working</button>
                <button onClick={() => setAnswerShown(true)} className={`${pill} bg-white text-slate-700 ring-1 ring-slate-200`}><Eye size={16} /> Reveal answer</button>
              </div>
              {answerShown && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={() => setAnswerShown(false)}>
                  <div role="dialog" aria-modal="true" aria-label="Answer" onClick={e => e.stopPropagation()} className="max-h-full w-full overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-slate-200">
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-sm font-semibold text-slate-900">Answer</div>
                      <button onClick={() => setAnswerShown(false)} aria-label="Close the answer" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 active:bg-slate-100"><X size={20} /></button>
                    </div>
                    <div className="text-center">
                      {questionRenderer
                        ? questionRenderer(currentQuestion, true, undefined, undefined, getQOSnapshot(), "text-2xl")   // as the laptop Whiteboard reveals it
                        : <div className="text-xl font-semibold text-green-800">{answerRenderer ? answerRenderer(currentQuestion, getQOSnapshot()) : <AnswerDisplay q={currentQuestion} />}</div>}
                    </div>
                  </div>
                </div>
              )}
              {showAnswer && (
                // like the Decision tools: the working opens as a page of its own (X to come back to the question), not squeezed under the question
                <div role="dialog" aria-modal="true" aria-label="Working" className="fixed inset-0 z-50 flex flex-col bg-white">
                  <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
                    <div className="text-sm font-semibold text-slate-900">Working</div>
                    <button onClick={() => setShowAnswer(false)} aria-label="Close the working" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 active:bg-slate-100"><X size={20} /></button>
                  </div>
                  <div className="shrink-0 border-b border-slate-100">
                    <button onClick={() => setQOpen(o => !o)} aria-expanded={qOpen} className="flex w-full items-start gap-2 px-4 py-2 text-left">
                      <span className={`min-w-0 flex-1 text-[13px] leading-snug text-slate-600 ${qOpen ? "" : "truncate"}`}>
                        {!qOpen && <span className="font-semibold text-slate-800">Question · </span>}
                        {qOpen && (questionRenderer ? questionRenderer(currentQuestion, false, true, undefined, getQOSnapshot(), "text-base") : <QuestionDisplay q={currentQuestion} cls="text-base" />)}
                        {!qOpen && <InlineMath text={(currentQuestion.kind === "simple" ? currentQuestion.display : currentQuestion.lines.join(" ")).replace(/\n+/g, " ")} />}
                      </span>
                      <ChevronDown size={16} className={`mt-0.5 shrink-0 text-slate-400 transition ${qOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 [&_[data-we-question]]:hidden">{renderWorkedExample(true)}</div>
                </div>
              )}
              {floatingBtn("New question", handleNewQuestion)}
            </>
          )}
        </div>
      </div>

      {narrowDrawerOpen && (
        // Full-screen sheet: a clean page of its own for the options, with one big Done at the thumb
        <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: PAGE_BG }}>
          <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 flex-shrink-0">
            <div className="min-w-0">
              <div className="font-bold text-gray-900 text-base leading-tight">Question options</div>
              <div className="text-xs text-gray-500 truncate">{config.pageTitle}</div>
            </div>
            <button onClick={() => setNarrowDrawerOpen(false)} aria-label="Close" className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100"><X size={22} /></button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
            {modeChoices.length > 1 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 text-center">Mode</div>
              <div className="flex flex-wrap justify-center gap-2">
                {modeChoices.map(c => (
                  <button key={c.m} onClick={() => setMode(c.m)}
                    className={`px-4 py-2.5 rounded-xl font-semibold text-sm border transition-colors ${mode === c.m ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-slate-200 text-slate-700"}`}>{c.label}</button>
                ))}
              </div>
            </div>
            )}
            {toolKeys.length > 1 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 text-center">Topic</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {toolKeys.map(k => (
                    <button key={k} onClick={() => selectTool(k)}
                      className={`px-4 py-2.5 rounded-xl font-semibold text-sm border transition-colors ${currentTool === k ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-gray-200 text-gray-700"}`}>
                      {config.tools[k].name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {showLevelToggle && (
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-1 mb-3"><span className="text-xs font-bold uppercase tracking-wider text-gray-400">Difficulty</span>{levelInfoBtn}</div>
                <DifficultyToggle fullWidth value={difficulty} onChange={v => setDifficultyGuarded(v as DifficultyLevel)} levels={toolLevels} />
              </div>
            )}
            <div className="bg-white rounded-2xl border border-gray-200 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Question options</div>
              <InlineQOPanel
                centerTabs
                toolEntry={getToolSettings()}
                level={difficulty}
                variables={getVariableValues()}
                onVariableChange={setVariableValue}
                dropdownValue={getDropdownValue()}
                onDropdownChange={setDropdownValue}
                multiSelectValues={toolMultiSelect[currentTool] ?? {}}
                onMultiSelectChange={setMultiSelectValue}
                hideWorksheetOnly={mode !== "worksheet"}
              />
            </div>
          </div>
          <div className="flex-shrink-0 bg-white border-t border-gray-200 px-3 pt-2" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
            <button onClick={() => setNarrowDrawerOpen(false)} className="w-full h-12 bg-indigo-600 text-white rounded-full shadow shadow-indigo-200 font-bold text-base active:bg-blue-800">Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
