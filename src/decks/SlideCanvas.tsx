import {Axes} from "../shared/grapher/LineGraph";
import {RegionGraph} from "../shared/grapher/RegionGraph";
import {QuadraticGraph} from "../shared/grapher/QuadraticGraph";
import {TriangleModel} from "../shared/geometry/TriangleModel";
import {PlaceGrid} from "../shared/representations/PlaceGrid";
import { styledLines } from "./textStyles";
import { rectilinearQuestion } from "./rectilinear";
import { isConcealed } from "./clicks";
import { ShapeQuestion } from "./ShapeQuestion";
import { extras } from "../shared/questionExtras";
import type { Drawing, Focus } from "../shared/shapes/drawing";
import { DECK_SURFACE } from "./theme";
import { ForceAnswersCtx, ReportSizesCtx, useReportSize } from "./shownSize";
import { QuestionFrame } from "./QuestionFrame";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Eye, EyeOff, RefreshCw } from "lucide-react";
import { InlineMath, MathRenderer } from "../shared/components/MathRenderer";
import { RoundDigits } from "../shared/components/RoundDigits";
import { RatioTable } from "../shared/components/RatioTable";
import { BarModel } from "../shared/components/BarModel";
import { barAtStage, barStages } from "../shared/barModel";
import type { RatioTableData } from "../shared";
import type { AnyQuestion } from "../shared";
import { SolutionStepper, useSolutionStepper } from "../shared/components/SolutionStepper";
import { QuestionSequence, QuestionText } from "./QuestionPresentation";
import { legacyItems } from "./questions";
import { generateFrom, generateSet, instructionOf, loadConfig, loadDepthItems, questionContent } from "./generators";
import { isFrozen, sheetQuestions } from "./worksheets";
import { blockCols, partLetter } from "./textbookSheet";
import { itemLetter, questionNumber, shownParts } from "./bookSheet";
import { vennSheetCells } from "./vennSheet";
import { WorkedPicture } from "./WorkedPicture";
import { NumberGridEl } from "./NumberGrid";
import { VennEl } from "./Venn";
import { WhiteboardWorkspace } from "./WhiteboardWorkspace";
import { InkLayer } from "./InkLayer";
import { sieveSteps } from "../shared/numberGrid";
import { treeSteps } from "../shared/factorTree";
import { FactorTreeEl } from "./FactorTree";
import { AreaModelEl } from "./AreaModel";
import { NumberLineEl } from "./NumberLine";
import { DEFAULT_AREA_STAGES } from "../shared/areaModel";
import { lineClicks } from "../shared/numberLine";
import { InverseTrigEl } from "./InverseTrig";
import { INVERSE_STAGES } from "../shared/inverseTrig";
import { SLIDE_BUTTON_PX, slideButton } from "./slideButton";
import { DepthSlide } from "../shared/components/DepthSlide";
import type { DepthItem } from "../shared/depth";
import { bankQuestion } from "./store";
import { ElementBoundary, NewerCodePlaceholder, needsNewerCode } from "./newerCode";
import { CANVAS_H, CANVAS_W, FAMILY_STYLE, type BoardGrid, type DeckElement, type FillMode, type Slide } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// Draws one slide: a CANVAS_W × CANVAS_H page scaled to fit, its elements absolutely placed in canvas units.
// `live` makes the integrated elements work (the player); off, they are drawn as they first appear (the editor,
// thumbnails and the library), so dragging them never presses their buttons.
// ─────────────────────────────────────────────────────────────────────────────

const ACCENT_H = 14;

export function Lines({ text }: { text: string }) {
  return <>{text.split("\n").map((line, i) => <div key={i} style={{ minHeight: "1.25em" }}><InlineMath text={line} /></div>)}</>;
}

/** `size` is the body text; the header row is `headSize` (by default 0.8 of it), so the two can be fitted on their own. Each cell's content sits in a
 *  `data-cell` box so the fit can see how tall it really is. */
export function Board({ grid, fill, size, headSize }: { grid: BoardGrid; fill: FillMode; size: number; headSize?: number }) {
  const given = grid.given ?? 1;
  const rowH = `${100 / (grid.rows.length + 1)}%`;
  return (
    <table style={{ width: "100%", height: "100%", borderCollapse: "collapse", fontSize: size, tableLayout: "fixed" }}>
      <thead>
        <tr style={{ height: rowH }}>{grid.head.map((h, i) => <th key={i} style={{ border: "2px solid #cbd5e1", background: "#f1f5f9", padding: "0 0.5em", textAlign: "left", fontWeight: 600, color: "#1e293b", fontSize: headSize ?? size * 0.8, lineHeight: 1.15 }}><div data-cell=""><InlineMath text={h} /></div></th>)}</tr>
      </thead>
      <tbody>
        {grid.rows.map((row, r) => (
          <tr key={r} style={{ height: rowH }}>
            {row.map((cell, c) => {
              const shown = fill === "filled" || (fill === "structure" && c < given);
              return <td key={c} style={{ border: "2px solid #cbd5e1", padding: "0 0.5em", color: "#0f172a" }}><div data-cell="">{shown ? <InlineMath text={cell} /> : null}</div></td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Long worded questions (the ratio ones are two sentences) are set smaller so they still fit once the working opens beneath them. */
const wordedSize = (lines: string[]) => { const n = Math.max(...lines.map((l) => l.replace(/\$/g, "").length)); return n <= 60 ? 50 : n <= 90 ? 40 : n <= 120 ? 34 : 30; };

/** A board that fits its text to its cells (never above its size), unless the size was set by hand. The fit is measured on
 *  the filled-in table, so revealing the cells never changes the size. */
function BoardEl({ el, fill }: { el: Extract<DeckElement, { kind: "board" }>; fill: FillMode }) {
  const measure = useRef<HTMLDivElement>(null);
  // The header row and the body are fitted separately, each to its own cells, so a long heading never shrinks the numbers (or the other way round).
  // A cell is too big when its text is taller than FIT_FILL of its row, or wider than its column.
  const tooBig = (part: "th" | "td") => {
    const w = measure.current;
    if (!w) return false;
    const rowH = w.clientHeight / (el.grid.rows.length + 1);
    return [...w.querySelectorAll<HTMLElement>(`${part} > [data-cell]`)].some((d) => d.offsetHeight > rowH * FIT_FILL + 1 || d.scrollWidth > (d.parentElement?.clientWidth ?? 0) - 1);
  };
  const watch = () => { const t = measure.current?.querySelector("table"); return t ? [t] : []; };
  const key = `${JSON.stringify(el.grid)}|${el.size}|${el.w}|${el.h}`;
  const headStart = Math.round((el.size ?? 46) * 0.8);
  const body = useFitSize(el.size ?? 46, 20, `${key}|b`, () => tooBig("td"), watch, !!el.fixed);
  const head = useFitSize(headStart, 16, `${key}|h`, () => tooBig("th"), watch, !!el.fixed);
  const size = el.fixed ? el.size ?? 46 : body;
  const headSize = el.fixed ? size * 0.8 : head;
  useReportSize(el.id, size);
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {!el.fixed && <div ref={measure} aria-hidden style={{ position: "absolute", inset: 0, visibility: "hidden", pointerEvents: "none" }}><Board grid={el.grid} fill="filled" size={body} headSize={head} /></div>}
      <Board grid={el.grid} fill={fill} size={size} headSize={headSize} />
    </div>
  );
}

/** A ratio table slide piece. Filled in shows it all; Structure only keeps the headings and the given rows and hides the arrows;
 *  Blank is the headings and empty cells ("?"). Staged brings one more row in per click, with the arrow to it. */
function RatioTableEl({ el, fill, stage }: { el: Extract<DeckElement, { kind: "ratioTable" }>; fill: FillMode; stage: number }) {
  const t = el.table, given = t.given ?? 1;
  const last = t.rows.length - 1;
  const staged = !!el.staged && fill === "filled";
  const shownLast = staged ? Math.min(last, Math.max(0, stage)) : last;
  // The table is always laid out at its full size, with the rows not yet shown hidden in place, so a four- or five-step table
  // never rescales or moves as a row arrives; and it is fitted to its box once, from the whole table.
  const rows = t.rows.map((r, i) => (fill === "filled" || (fill === "structure" && i < given) ? r : r.map(() => "")));
  const data: RatioTableData = {
    headers: t.headers, rows, operations: t.operations,
    ...(t.spans ? { spans: t.spans } : {}), ...(t.lanes ? { lanes: t.lanes } : {}),
    ...(fill === "filled" ? { ...(t.emphasis ? { emphasis: t.emphasis } : {}), ...(t.marks ? { marks: t.marks } : {}), ...(t.sides ? { opSides: t.sides } : {}) } : {}),
    ...(fill === "filled" ? (staged ? { hideFrom: shownLast + 1 } : {}) : { opSides: t.operations.map(() => "none" as const) }),
  };
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  useEffect(() => {
    const node = inner.current;
    if (!node) return;
    const measure = () => {
      const w = node.offsetWidth, h = node.offsetHeight;      // layout size: unaffected by the slide's scale or by `fit`
      if (w && h) setFit(el.fixed ? 1 : Math.min(1, el.w / w, el.h / h));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    return () => ro.disconnect();
  }, [el.w, el.h, el.size, el.fixed, t]);
  useReportSize(el.id, (el.size ?? 46) * fit);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "visible" }}>
      <div ref={inner} style={{ transform: `scale(${fit})`, transformOrigin: "center", flexShrink: 0 }}><RatioTable data={data} scale={(el.size ?? 46) / 25.6} /></div>
    </div>
  );
}

/** A bar model slide piece: Filled in is the whole picture; Structure only the coloured boxes; Blank empty boxes to colour in. */
function BarEl({ el, fill, stage }: { el: Extract<DeckElement, { kind: "bar" }>; fill: FillMode; stage: number }) {
  const data = el.staged && fill === "filled" ? barAtStage(el.bar, stage) : el.bar;
  useReportSize(el.id, el.size ?? 40);
  return <BarModel data={fill === "filled" ? data : { ...data, braces: [] }} layout={el.bar} width={el.w} height={el.h} size={el.size ?? 40} fill={fill} />;
}

export const FILL_LABELS: [FillMode, string][] = [["filled", "Filled in"], ["structure", "Structure only"], ["blank", "Blank"]];

interface Shown { drawing?: Drawing; focuses?: (Focus | undefined)[]; latex: string; lines?: string[]; answer: string; suffix?: string; working: { label: string; latex: string; type?: string; plain?: string; extra?: unknown }[]; source: string;
  /** The picture of a closing "Answer:" step that was left out because it only repeats the answer (see `withoutRepeatedAnswer`). */
  answerPicture?: unknown }
export const fromGenerated = (q: AnyQuestion, source = "Generated"): Shown => ({
  latex: q.kind === "simple" ? (q.displayLatex ?? q.display) : "",
  lines: q.kind === "worded" ? q.lines : undefined,
  answer: q.answerLatex ?? q.answer,
  suffix: q.answerSuffix,
  working: q.working.map((w) => ({ label: w.label ?? "", latex: w.latex, type: w.type, plain: w.plain, extra: w.extra })),
  source,
  drawing: extras(q)._diagram as Drawing | undefined,
  focuses: extras(q)._stepFocus as (Focus | undefined)[] | undefined,
});

/** A working that ends with an "Answer:" step saying exactly what the answer box says would print it twice (the tool pages hide that step for the same reason):
 *  drop the step and keep its picture, if it has one, for when the answer is shown. */
const tidy = (x: string) => x.replace(/\s+/g, "");
function withoutRepeatedAnswer(q: Shown): Shown {
  const last = q.working[q.working.length - 1];
  if (q.working.length < 2 || !last || !/^answer\b/i.test(last.label) || tidy(last.latex) !== tidy(q.answer)) return q;
  return { ...q, working: q.working.slice(0, -1), answerPicture: last.extra };
}

/** A question as the class sees it: maths, or a worded question's lines (smaller, so a paragraph fits). */
/** An instruction such as "Write as a power of $b$:" (it ends in a colon), set the same whether or not it holds a variable. */
const isInstruction = (l: string) => l.trim().endsWith(":");
const isMathsLine = (l: string) => /^\s*\$[^$]+\$\s*$/.test(l);
/** `book` is a book activity: a worded question there is one short instruction and one line of maths, so the maths
 *  line is set at the full question size and the instruction beside it a little smaller, never a paragraph's size. */
function QuestionView({ q, size, book, centre }: { q: Pick<Shown, "latex" | "lines" | "drawing">; size: number; book?: boolean; centre?: boolean }) {
  if (q.drawing) return <ShapeQuestion drawing={q.drawing} />;
  return q.lines?.length
    ? <div style={{ fontSize: size * 0.45, lineHeight: 1.35, textAlign: centre ? "center" : "left" }}>{q.lines.map((l, i) => <div key={i} style={book ? { fontSize: isMathsLine(l) ? size : isInstruction(l) ? size * 0.45 : l.includes("$") ? size * 0.55 : size * 0.45, lineHeight: 1.2, ...(l.includes("$") && !isInstruction(l) ? { fontWeight: 600 } : {}), whiteSpace: l.includes("$") || l.length > 34 ? undefined : "nowrap" } : undefined}><InlineMath text={l} /></div>)}</div>
    : book ? <div className="deck-nowrap" style={centre ? { textAlign: "center" } : undefined}><MathRenderer latex={q.latex} style={{ fontSize: size }} /></div> : <MathRenderer latex={q.latex} style={{ fontSize: size }} />;
}
const AnswerView = ({ q }: { q: Pick<Shown, "answer" | "suffix"> }) => <><MathRenderer latex={q.answer} style={{ fontSize: "1em" }} />{q.suffix ? ` ${q.suffix}` : ""}</>;

function Practice({ el, live, depthSlide }: { el: Extract<DeckElement, { kind: "practice" }>; live: boolean; depthSlide?: boolean }) {
  const items = useMemo(() => legacyItems(el, bankQuestion), [el]);
  return <QuestionSequence items={items} live={live} depthSlide={depthSlide} />;
}
function DepthEl({ el, live, stage }: { el: Extract<DeckElement, { kind: "depth" }>; live: boolean; stage: number }) {
  const [item, setItem] = useState<DepthItem | null | undefined>();
  // Presenting, Next shows the answer (the slide's one click) and Back returns to the question; the button and `a` override that
  const beatAnswer = live && Number.isFinite(stage) && stage >= 1;
  const [manual, setManual] = useState<boolean | null>(null);
  useEffect(() => { setManual(null); }, [beatAnswer]);
  const answer = manual ?? beatAnswer;
  const setAnswer = (v: boolean) => setManual(v);
  useEffect(() => { let on = true; setManual(null); void loadDepthItems(el.tool).then((items) => { if (on) setItem(items.find((i) => i.id === el.item) ?? null); }); return () => { on = false; }; }, [el.tool, el.item]);
  if (item === undefined) return <div style={{ fontSize: 32 }}>Loading question…</div>;
  if (item === null) return <div role="alert" style={{ fontSize: 32, color: "#b91c1c" }}>Depth card {el.item} is not in {el.tool}'s bank. Choose another.</div>;
  // the same slide the tool's Depth section shows, on the deck's canvas
  return <DepthSlide item={item} answer={answer} onAnswerChange={setAnswer} live={live} base="48px" buttonSize={`${SLIDE_BUTTON_PX}px`} />;
}

const pill: CSSProperties = slideButton;

/** A maths question kept on one line: a range such as "0 \\le \\theta \\le 2\\pi" is never split across two lines, so when the line is wider than its
 *  box the whole line is scaled down to fit. */
function FitLine({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(1), [h, setH] = useState<number | undefined>(undefined);
  useLayoutEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const measure = () => { const w = i.scrollWidth, f = w ? Math.min(1, o.clientWidth / w) : 1; setK(f); setH(i.offsetHeight * f); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o); ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return <div ref={outer} style={{ width: "100%", textAlign: "center", height: h, contain: "inline-size" }}><div ref={inner} style={{ display: "inline-block", whiteSpace: "nowrap", transform: `scale(${k})`, transformOrigin: "top left" }}>{children}</div></div>;
}
/** A question whose maths line has an explicit gap in it (`\\quad`, between an equation and its range) is shown on one line. */
const oneLine = (latex: string) => latex.includes("\\quad");

/** The tool's generator running live, like its Whiteboard: opens on the question its seed gives (the same every time
 *  the slide is shown), New question draws a fresh one, and the working comes one step at a time. Keys: n, a, s. */
const workspaceLike = (el: { presentation?: string }) => el.presentation === "whiteboard" || el.presentation === "whiteboard-inverted";
function GeneratorEl({ el, live }: { el: Extract<DeckElement, { kind: "generator" }>; live: boolean }) {
  const [q, setQ] = useState<Shown | null | undefined>(undefined);
  const [prompt, setPrompt] = useState(el.prompt ?? "");
  const workspace = el.presentation === "whiteboard" || el.presentation === "whiteboard-inverted";   // a workspace reveals only the answer
  const solution = useSolutionStepper(workspace ? 0 : q?.working.length ?? 0, !!q);
  const { reset, next, toggleAnswer } = solution;
  const seen = useMemo(() => new Set<string>(), []);
  useEffect(() => {
    let on = true;
    void generateFrom(el.tool, el.preset, el.seed ?? 1).then((x) => { if (on) { reset(); setQ(x ? withoutRepeatedAnswer(fromGenerated(x, "Generated")) : null); } });
    setPrompt(el.prompt ?? "");
    if (!el.prompt) void loadConfig(el.tool).then((c) => { if (on && c) setPrompt(instructionOf(c, el.preset.sub)); });
    return () => { on = false; };
  }, [el.tool, el.preset, el.seed, el.prompt, reset]);
  const fresh = useCallback(async () => {
    reset();
    if (workspace) window.dispatchEvent(new Event("mt-ink-clear"));
    for (let i = 0; i < 20; i++) {                        // not one already shown on this slide
      const x = await generateFrom(el.tool, el.preset);
      if (!x) return;
      const key = x.key.replace(/-\d+$/, "");
      if (!seen.has(key) || i === 19) { seen.add(key); setQ(withoutRepeatedAnswer(fromGenerated(x))); return; }
    }
  }, [el.tool, el.preset, workspace, seen, reset]);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,select,[contenteditable],dialog")) return;
      if (e.key === "n") void fresh();
      else if (e.key === "a") toggleAnswer();
      else if (e.key === "s") next();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live, fresh, toggleAnswer, next]);
  const B = live ? "button" : "span";
  const size = el.size ?? 110;
  // Automatically a long worded question is set smaller; a size set by hand is used exactly, with the working in proportion.
  const autoQ = q?.lines?.length ? wordedSize(q.lines) : workspaceLike(el) ? Math.min(size, 90) : size;
  const questionSize = el.fixed ? size : autoQ;
  const workingSize = el.fixed ? Math.max(26, Math.min(64, Math.round(size * 0.45))) : q?.lines?.length ? Math.min(workspaceLike(el) ? 42 : 46, wordedSize(q.lines) + 4) : workspaceLike(el) ? 42 : 46;
  useReportSize(el.id, q ? questionSize : null);
  if (q === undefined) return <div style={{ fontSize: 32, color: "#94a3b8" }}>Loading…</div>;
  if (q === null) return <div style={{ fontSize: 32, color: "#b91c1c" }}>The generator for "{el.tool}" could not be loaded.</div>;
  const total = q.working.length;
  const whiteboard = workspace;
  /** The working's ratio table or bar model: with one, full-width shows it developing beside the steps. */
  const pictureOf = (w: Shown["working"][number]) => w.type === "ratioTable" ? { type: "ratioTable" as const, data: w.extra, caption: w.plain } : w.type === "fracBar" ? { type: "bar" as const, data: w.extra, caption: w.plain } : (w.extra as { kind?: string } | undefined)?.kind === "graphBuild" ? { type: "graph" as const, data: w.extra, caption: undefined } : null;
  const hasPicture = !whiteboard && q.working.some((w) => pictureOf(w));
  const finalPicture = q.answerPicture ? pictureOf({ label: "", latex: "", extra: q.answerPicture }) : null;
  const latest = (solution.answer && finalPicture) || [...q.working.slice(0, solution.all ? q.working.length : solution.shown)].reverse().map(pictureOf).find(Boolean);
  const content = <SolutionStepper
    question={q.drawing ? <ShapeQuestion drawing={q.drawing} focuses={q.focuses} shown={solution.all ? total : solution.shown} answer={solution.answer} /> : <div style={{ display: "flex", flexDirection: "column", gap: 16, textAlign: "center" }}>{prompt && <div style={{ fontSize: "0.6em", color: "#64748b" }}><InlineMath text={prompt} /></div>}{q.lines?.length ? <QuestionText lines={q.lines} /> : oneLine(q.latex) ? <FitLine><MathRenderer latex={q.latex} style={{ fontSize: "1em" }} /></FitLine> : <MathRenderer latex={q.latex} style={{ fontSize: "1em" }} />}</div>}
    steps={whiteboard ? [] : q.working.map((w, i) => <div key={i}>{w.label && <div style={{ fontSize: "0.75em", color: "#64748b", marginBottom: 8 }}>{w.label}</div>}{w.type === "roundDigits" ? <RoundDigits {...(w.extra as { numStr: string; e: number; sf: boolean })} /> : w.type === "tStep" ? <div style={{ fontSize: "0.75em", lineHeight: 1.4 }}>{w.plain}</div> : w.type === "ratioTable" || w.type === "fracBar" ? (hasPicture ? (w.plain && w.plain !== w.label ? <div style={{ fontSize: "0.75em", lineHeight: 1.4 }}>{w.plain}</div> : null) : <WorkedPicture type={w.type === "ratioTable" ? "ratioTable" : "bar"} data={w.extra} caption={w.type === "fracBar" ? w.plain : undefined} />) : <MathRenderer latex={w.latex} style={{ fontSize: "1em" }} />}</div>)}
    answer={<AnswerView q={q} />} state={solution} live={live} flip={el.presentation === "full-inverted"} picture={hasPicture ? (latest ? <WorkedPicture type={latest.type} data={latest.data} caption={latest.caption} /> : null) : undefined} fontSize={workingSize} questionFontSize={questionSize} layout={whiteboard ? "stacked" : "split"}
  />;
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ fontSize: 28, color: "#64748b", fontWeight: 600, padding: "0 4px 8px" }}>General practice · Level {el.preset.level.slice(-1)}</div>
      <div style={{ flex: 1, minHeight: 0 }}><QuestionFrame display={el} live={live}>{content}</QuestionFrame></div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8, fontSize: 28 }}>
        <B style={pill} onClick={() => void fresh()}><RefreshCw size={SLIDE_BUTTON_PX} />New question</B>
        {whiteboard ? <B style={pill} onClick={solution.toggleAnswer}>{solution.answer ? "Hide answer" : "Show answer"}</B> : total > 0 && !solution.open && <B style={pill} onClick={solution.next}>Show working</B>}
      </div>
    </div>
  );
}

/** How much of its cell the text of a book activity or grid fills while Auto is on: the largest size at which the question (and, on its own,
 *  the answer) takes up no more than this share of the cell's width and height. Change this one number to make Auto bigger or smaller. */
const BOOK_FILL = 0.75;
/** Where Auto starts looking, a size no cell will reach. */
const BOOK_AUTO_MAX = 160;

/** One cell of a book activity or a grid: the number, then the question, with its answer laid over it in the same box (so showing the
 *  answer never moves or resizes anything), divided from the next row by a hairline. A generated set and a hand-written one are drawn
 *  by this one component, so they always look alike. `qSize` is the question's drawn size; `extra` is for a control floating in the corner. */
function BookCell({ num, qSize, answerSize, up, question, answer, onHold, onNumber, title, extra, centre }: {
  centre?: boolean; num: number; qSize: number; answerSize: number; up: boolean; question: ReactNode; answer: ReactNode;
  onHold?: (e: PointerEvent) => void; onNumber?: () => void; title?: string; extra?: ReactNode;
}) {
  const hold = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number; pointer: number } | null>(null);
  const cancelHold = () => { if (hold.current) clearTimeout(hold.current.timer); hold.current = null; };
  useEffect(() => () => { if (hold.current) clearTimeout(hold.current.timer); }, []);
  return (
    <div data-ink-pass-through={onHold ? "hold" : undefined}
      onPointerDown={(e) => {
        cancelHold();
        if (!onHold || !e.isPrimary || e.button !== 0 || (e.target as Element).closest("button, a, input, select, textarea")) return;
        hold.current = { x: e.clientX, y: e.clientY, pointer: e.pointerId, timer: setTimeout(() => { hold.current = null; onHold(e); }, 500) };
      }}
      onPointerMove={(e) => { const h = hold.current; if (h && (h.pointer !== e.pointerId || Math.hypot(e.clientX - h.x, e.clientY - h.y) > 8)) cancelHold(); }}
      onPointerLeave={cancelHold} onPointerUp={cancelHold} onPointerCancel={cancelHold} onContextMenu={(e) => { if (onHold) e.preventDefault(); }}
      title={title} style={{ position: "relative", display: "flex", alignItems: "center", gap: 18, borderBottom: "1px solid #e2e8f0", minWidth: 0, userSelect: "none" }}>
      {/* in the player the number is a button: pressing it flips just this cell between its question and its answer */}
      {onNumber
        ? <button type="button" onClick={onNumber} aria-pressed={up} aria-label={`${up ? "Show the question" : "Show the answer"} for number ${num}`} data-cell-number
            style={{ fontSize: qSize * 0.4, fontWeight: 500, color: up ? "#475569" : "#94a3b8", background: "transparent", border: `1px solid ${up ? "#94a3b8" : "#e2e8f0"}`, borderRadius: "50%", width: "1.8em", height: "1.8em", padding: 0, flexShrink: 0, cursor: "pointer", lineHeight: 1 }}>{num}</button>
        : <span style={{ fontSize: qSize * 0.6, fontWeight: 600, color: "#94a3b8", width: "1.6em", flexShrink: 0 }}>{num}</span>}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", flex: 1, minWidth: 0 }}>
        <div data-part="q" style={{ gridArea: "1 / 1", alignSelf: "center", justifySelf: centre ? "center" : "start", textAlign: centre ? "center" : undefined, width: `${BOOK_FILL * 100}%`, minWidth: 0, fontSize: qSize, color: "#0f172a", visibility: up ? "hidden" : "visible" }}>{question}</div>
        <div data-part="a" style={{ gridArea: "1 / 1", alignSelf: "center", justifySelf: centre ? "center" : "start", textAlign: centre ? "center" : undefined, width: `${BOOK_FILL * 100}%`, minWidth: 0, fontSize: answerSize, color: "#1e3a8a", fontWeight: 600, whiteSpace: "nowrap", visibility: up ? "visible" : "hidden" }}>{answer}</div>
      </div>
      {extra}
    </div>
  );
}

/** The grid the cells sit in: columns of equal width, rows of equal height, 40 units between columns. */
const bookGridStyle = (cols: number): CSSProperties => ({ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `repeat(${Math.max(1, cols)}, minmax(0, 1fr))`, gridAutoRows: "1fr", columnGap: 40, rowGap: 6 });

/** A book activity: a numbered set of generated questions (stable for its seed), answers on demand, a new set, and
 *  Keys: a answers. */
function WorksheetEl({ el, live }: { el: Extract<DeckElement, { kind: "worksheet" }>; live: boolean }) {
  const [qs, setQs] = useState<AnyQuestion[] | null>(null);
  const [seed, setSeed] = useState(el.seed ?? 1);
  const [answers, setAnswers] = useState(false);
  const [flips, setFlips] = useState<Set<string>>(new Set());   // cells flipped by a half-second hold, by question key
  // The regenerate buttons stay out of the way: a press anywhere on the activity shows them, and they fade after a few seconds
  const [tools, setTools] = useState(false);
  const toolsTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const showTools = () => { setTools(true); clearTimeout(toolsTimer.current); toolsTimer.current = setTimeout(() => setTools(false), 3500); };
  useEffect(() => () => clearTimeout(toolsTimer.current), []);
  const [prompt, setPrompt] = useState(el.prompt ?? "");
  const authored = el.authored;
  const frozen = el.pin && el.frozen && isFrozen(el) ? el.frozen.questions : null;
  useEffect(() => { setSeed(el.seed ?? 1); }, [el.seed]);
  useEffect(() => {
    let on = true;
    // a pinned worksheet shows the set kept with the deck, so the page on the desk and the slide always agree
    if (authored) void Promise.resolve(authored.map(q => { if (!q.rectilinear) throw new Error("Missing worksheet shape"); return { ...rectilinearQuestion(q.rectilinear), key: `authored-${q.id}` }; })).then((x) => { if (on) setQs(x); });
    else if (frozen) setQs(frozen);
    else void generateSet(el.tool, el.preset, el.count, seed).then((x) => { if (on) setQs(x); });
    setPrompt(el.prompt ?? "");
    if (!el.prompt) void loadConfig(el.tool).then((c) => { if (on && c) setPrompt(instructionOf(c, el.preset.sub)); });
    return () => { on = false; };
  }, [el.tool, el.preset, el.count, seed, el.prompt, frozen, authored]);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") { setAnswers((v) => !v); setFlips(new Set()); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const flip = (key: string) => setFlips((f) => { const n = new Set(f); if (n.has(key)) n.delete(key); else n.add(key); return n; });
  /** A half-second hold on a cell flips just that cell between its question and its answer. */
  const tap = (e: PointerEvent, key: string) => {
    if ((e.target as HTMLElement).closest("button")) return;
    flip(key);
  };
  /** Replace one question with a new one that is not already on the slide. */
  const reroll = async (i: number) => {
    if (!qs) return;
    const have = new Set(qs.map(questionContent));
    for (let t = 0; t < 30; t++) {
      const q = await generateFrom(el.tool, el.preset, Math.floor(Math.random() * 1e9));
      if (!q) return;
      if (have.has(questionContent(q))) continue;
      setQs((cur) => (cur ? cur.map((x, j) => (j === i ? q : x)) : cur));
      setFlips((f) => { const n = new Set(f); n.delete(qs[i].key); return n; });
      return;
    }
  };
  const B = live ? "button" : "span";
  // the text is as large as the cells allow (down to 20), unless the size was set by hand. Answers are laid out in the same cells,
  // hidden, so showing them never changes the size.
  const sheetRef = useRef<HTMLDivElement>(null);
  const rowsOverflow = () => { const g = sheetRef.current; return !!g && (g.scrollHeight > g.clientHeight + 1 || g.scrollWidth > g.clientWidth + 1); };
  const cells = () => [...(sheetRef.current?.children ?? [])];
  const size = useFitSize(el.fixed ? el.size ?? 60 : BOOK_AUTO_MAX, 20, `${qs?.map((q) => q.key).join("~")}|${prompt}|${el.cols}|${el.w}|${el.h}`,
    () => rowsOverflow() || partOverflows(cells(), "q", 0, BOOK_FILL), cells, !!el.fixed || !qs);
  // the answers have their own size: by default the largest (up to the question's) that fits, or a size set by hand
  const answerSize = useFitSize(el.answerFixed ? el.answerSize ?? 60 : Math.round(size), 20, `a|${qs?.map((q) => q.answer + (q.answerLatex ?? "")).join("~")}|${el.cols}|${el.w}|${el.h}`,
    () => rowsOverflow() || partOverflows(cells(), "a", 0, BOOK_FILL), cells, !!el.answerFixed || !qs);
  const forceAnswers = useContext(ForceAnswersCtx);
  useReportSize(el.id, size);
  useReportSize(`${el.id}#a`, answerSize);
  if (!qs) return <div style={{ fontSize: 32, color: "#94a3b8" }}>Loading…</div>;
  // Worded questions that all open with the same instruction ("Work out:") say it once above the set, not on every cell
  const shown = qs.map((q) => fromGenerated(q));
  const shared = shown[0]?.lines?.length === 2 && shown.every((s) => s.lines?.length === 2 && s.lines[0] === shown[0].lines![0] && isMathsLine(s.lines[1])) ? shown[0].lines![0] : "";
  const heading = prompt || shared;
  return (
    <div onPointerDown={live ? showTools : undefined} style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {heading && <div style={{ fontSize: 40, color: "#64748b", marginBottom: 8 }}><InlineMath text={heading} /></div>}
      <div ref={sheetRef} style={bookGridStyle(el.cols)}>
        {qs.map((q, i) => {
          const sh = shown[i], cell = shared && !prompt ? { ...sh, lines: sh.lines!.slice(1) } : sh;
          return (
            <BookCell key={q.key} centre={el.align === "center"} num={i + 1} qSize={size} answerSize={answerSize} up={(answers || forceAnswers) !== flips.has(q.key)}   // this cell's answer is up: the set's switch, flipped by a half-second hold on the cell
              onHold={live ? (e) => tap(e, q.key) : undefined} onNumber={live ? () => flip(q.key) : undefined} title={live ? "Press the number to flip between the question and its answer" : undefined}
              question={<QuestionView q={cell} size={size} book centre={el.align === "center"} />} answer={<AnswerView q={sh} />}
              extra={live && !el.authored && <button type="button" aria-label={`Regenerate question ${i + 1}`} title="Regenerate this question" onClick={() => { void reroll(i); showTools(); }} onFocus={showTools} onPointerUp={(e) => e.stopPropagation()}
                style={{ position: "absolute", top: 2, right: 0, width: 44, height: 44, display: "grid", placeItems: "center", borderRadius: 12, border: "none", background: "transparent", color: "#64748b", opacity: tools ? 0.75 : 0, pointerEvents: tools ? "auto" : "none", transition: "opacity 0.4s ease", cursor: "pointer" }}><RefreshCw size={24} /></button>} />
          );
        })}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10, fontSize: 26 }}>
        <B style={pill} onClick={() => { setAnswers((v) => !v); setFlips(new Set()); }}>{answers ? <EyeOff size={26} /> : <Eye size={26} />}{answers ? "Hide answers" : "Show answers"}</B>
        {!el.pin && <B style={pill} onClick={() => { setSeed(Math.floor(Math.random() * 1e9)); setAnswers(false); setFlips(new Set()); }}><RefreshCw size={26} />New set</B>}
      </div>
    </div>
  );
}

/** A Venn sheet on the slide: the printed Venns in a grid (three across), each with its factorisations; `a` (or the button) fills every
 *  Venn in and shows the answer lines, in the same places. */
function VennSheetEl({ el, live }: { el: Extract<DeckElement, { kind: "worksheet" }>; live: boolean }) {
  const sheet = el.vennSheet!, cells = vennSheetCells(sheet);
  const [shown, setShown] = useState(false);
  const forced = useContext(ForceAnswersCtx);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") setShown((v) => !v); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const B = live ? "button" : "span";
  const answers = shown || forced, cols = Math.min(sheet.grid ? 4 : 3, cells.length), rows = Math.ceil(cells.length / cols), small = !!sheet.grid;   // the tall sheet: twelve go four across, three down
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, gap: 16 }}>
        {cells.map((c, i) => (
          <div key={i} style={{ minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ flex: 1, minHeight: 0, width: "100%" }} dangerouslySetInnerHTML={{ __html: (answers ? c.answerSvg : c.svg).replace("<svg ", '<svg style="width:100%;height:100%;display:block" ') }} />
            <div style={{ fontSize: small ? 24 : 30, lineHeight: 1.25, color: answers && c.lines ? "#166534" : "#334155", fontWeight: 600, minHeight: small ? 62 : 76, textAlign: "center", paddingTop: 6 }}>
              {(answers && c.lines ? c.answers : c.factors).map((t, k) => <div key={k}>{t}</div>)}
            </div>
          </div>
        ))}
      </div>
      {live && <div style={{ display: "flex", gap: 12, fontSize: 26, marginTop: 8 }}><B style={pill} onClick={() => setShown((v) => !v)}>{shown ? <EyeOff size={26} /> : <Eye size={26} />}{shown ? "Hide answers" : "Show answers"}</B></div>}
    </div>
  );
}

/** A picture sheet on the slide: the authored pictures in a grid (four across), numbered; `a` (or the button) swaps in the pictures with their pieces drawn
 *  and shows each answer in the same place, so showing them never moves anything. */
function PictureSheetEl({ el, live }: { el: Extract<DeckElement, { kind: "worksheet" }>; live: boolean }) {
  const sheet = el.pictureSheet!;
  const [shown, setShown] = useState(false);
  const forced = useContext(ForceAnswersCtx);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") setShown((v) => !v); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const B = live ? "button" : "span";
  const answers = shown || forced, cols = Math.min(4, sheet.items.length), rows = Math.ceil(sheet.items.length / cols);
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, gap: 12 }}>
        {sheet.items.map((it, i) => (
          <div key={i} style={{ minHeight: 0, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            <span style={{ position: "absolute", left: 4, top: 0, fontSize: 30, fontWeight: 700, color: "#1e3a8a" }}>{i + 1}</span>
            <img src={answers ? it.answerSrc ?? it.src : it.src} alt="" draggable={false} style={{ flex: 1, minHeight: 0, width: "100%", objectFit: "contain" }} />
            <div style={{ fontSize: 30, fontWeight: 700, color: "#166534", minHeight: 40, lineHeight: "40px" }}>{answers ? it.answer : ""}</div>
          </div>
        ))}
      </div>
      {live && <div style={{ display: "flex", gap: 12, fontSize: 26, marginTop: 8 }}><B style={pill} onClick={() => setShown((v) => !v)}>{shown ? <EyeOff size={26} /> : <Eye size={26} />}{shown ? "Hide answers" : "Show answers"}</B></div>}
    </div>
  );
}

/** The answer key of a worksheet that is pinned to the lesson: the cue to hand the sheet out, with the answers hidden until asked (`a`). */
/** A textbook-style sheet: each question's instruction, then its parts (a), (b), (c) ... in columns. `a` (or the button) shows the answers in the
 *  same places, so showing them never changes the layout. Sized to fill the slide. */
function TextbookEl({ el, live }: { el: Extract<DeckElement, { kind: "worksheet" }>; live: boolean }) {
  const tb = el.textbook!;
  const [shown, setShown] = useState(false);
  const forced = useContext(ForceAnswersCtx);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") setShown((v) => !v); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const B = live ? "button" : "span";
  // a row of fractions or roots is taller than a row of plain text, so a block that has them counts as taller rows
  const rows = tb.blocks.reduce((n, b) => n + Math.ceil(b.parts.length / blockCols(tb, b)) * (b.parts.some((p) => /\\(frac|sqrt)/.test(p)) ? 1.2 : 1), 0), lines = rows + tb.blocks.length * 1.6 + 0.8;
  const size = Math.max(22, Math.min(56, Math.floor(el.h / (lines * 1.5))));
  const answers = shown || forced;
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, minHeight: 0 }}>
        {tb.blocks.map((b, bi) => (
          <div key={bi} style={{ marginBottom: size * 0.5 }}>
            <div style={{ fontSize: size * 0.62, color: "#0f172a", marginBottom: size * 0.2 }}><b>Question {(tb.firstQuestion ?? 1) + bi}:</b> {b.instruction}</div>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${blockCols(tb, b)}, 1fr)`, columnGap: 24, rowGap: size * 0.22 }}>
              {b.parts.map((part, i) => (
                <div key={i} style={{ display: "flex", alignItems: "baseline", gap: size * 0.3, fontSize: size, whiteSpace: "nowrap", color: answers ? "#1e3a8a" : "#0f172a" }}>
                  <span style={{ fontSize: size * 0.55, color: "#0f172a", fontWeight: 600, minWidth: size * 1.1 }}>({partLetter(i)})</span>
                  <InlineMath text={`$${answers ? b.answers[i] : part}$`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {live && <div style={{ display: "flex", gap: 12, fontSize: 26 }}><B style={pill} onClick={() => setShown((v) => !v)}>{shown ? <EyeOff size={26} /> : <Eye size={26} />}{shown ? "Hide answers" : "Show answers"}</B></div>}
    </div>
  );
}

/** A worded book sheet on a cue slide: the answer key of the parts it shows, numbered as on the printed sheet, hidden until `a` (or the button)
 *  and always taking their place, so showing them never changes the layout. The questions are on the paper, not repeated here. */
function BookSheetEl({ el, live }: { el: Extract<DeckElement, { kind: "worksheet" }>; live: boolean }) {
  const bs = el.bookSheet!;
  const [shown, setShown] = useState(false);
  const forced = useContext(ForceAnswersCtx);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") setShown((v) => !v); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const B = live ? "button" : "span";
  const parts = shownParts(bs), visible = shown || forced;
  const n = parts.reduce((k, { p }) => k + p.items.length, 0), cols = bs.across ? 2 : n > 9 ? 3 : 2;
  const size = Math.max(26, Math.min(48, Math.floor(el.h / (Math.ceil(n / cols) * 1.9 + parts.length * 2.2))));
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, minHeight: 0 }}>
        {parts.map(({ p, i }) => (
          <div key={p.id} style={{ marginBottom: size * 0.4 }}>
            <div style={{ fontSize: size * 0.8, fontWeight: 700, color: "#1e3a8a", marginBottom: size * 0.2 }}>Question {questionNumber(i)} · {p.title} <span style={{ fontWeight: 400, color: "#94a3b8", fontSize: size * 0.6 }}>answers</span></div>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, ...(bs.across ? {} : { gridAutoFlow: "column", gridTemplateRows: `repeat(${Math.ceil(p.items.length / cols)}, auto)` }), columnGap: 40, rowGap: size * 0.14 }}>
              {p.items.map((it, k) => (
                <div key={k} style={{ display: "flex", alignItems: "baseline", gap: size * 0.5, fontSize: size, borderBottom: "1px solid #e2e8f0", visibility: visible ? "visible" : "hidden" }}>
                  <b style={{ minWidth: size * 1.4, color: "#94a3b8", fontSize: size * 0.7 }}>{itemLetter(k)}</b>
                  <span style={{ color: "#1e3a8a", fontWeight: 600 }}><InlineMath text={it.answer} /></span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {live && <div style={{ display: "flex", gap: 12, fontSize: 26 }}><B style={pill} onClick={() => setShown((v) => !v)}>{shown ? <EyeOff size={26} /> : <Eye size={26} />}{shown ? "Hide answers" : "Show answers"}</B></div>}
    </div>
  );
}

function SheetKey({ el, live }: { el: Extract<DeckElement, { kind: "worksheet" }>; live: boolean }) {
  const [qs, setQs] = useState<AnyQuestion[] | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => { let on = true; void sheetQuestions(el).then((x) => { if (on) setQs(x); }); return () => { on = false; }; }, [el]);
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") setShown((v) => !v); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const B = live ? "button" : "span";
  if (!qs) return <div style={{ fontSize: 32, color: "#94a3b8" }}>Loading…</div>;
  const cols = qs.length > 9 ? 4 : qs.length > 4 ? 3 : 2, size = el.size ?? 56;
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: 34, color: "#64748b", marginBottom: 10 }}>Answers</div>
      <div style={{ flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gridAutoRows: "min-content", columnGap: 40, rowGap: 18, alignContent: "start" }}>
        {qs.map((q, i) => (
          <div key={`${q.key}-${i}`} style={{ display: "flex", alignItems: "baseline", gap: 18, borderBottom: "1px solid #e2e8f0", paddingBottom: 6, visibility: shown ? "visible" : "hidden" }}>
            <span style={{ fontSize: size * 0.6, fontWeight: 600, color: "#94a3b8", width: "1.6em", flexShrink: 0 }}>{i + 1}</span>
            <span style={{ fontSize: size, color: "#1e3a8a", fontWeight: 600 }}><AnswerView q={fromGenerated(q)} /></span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 10, fontSize: 26 }}>
        <B style={pill} onClick={() => setShown((v) => !v)}>{shown ? <EyeOff size={26} /> : <Eye size={26} />}{shown ? "Hide answers" : "Show answers"}</B>
      </div>
    </div>
  );
}

/** Does the question (`q`) or answer (`a`) part of any cell overflow it? Each part is measured on its own, so the answers fit by themselves
 *  and are not shrunk to the question's size, or the other way round. `padY` is the cell's own vertical padding. */
const partOverflows = (cells: Element[], part: "q" | "a", padY = 0, fill = 1) => cells.some((c) => {
  const p = c.querySelector<HTMLElement>(`[data-part="${part}"]`);
  return !!p && (p.scrollWidth > p.clientWidth + 1 || p.offsetHeight > c.clientHeight * fill - padY + 1);
});

/** What the fit search has found so far. */
interface FitState { key: string; lo: number; hi: number; size: number }

/** The largest font size, from `start` down to `min`, at which `overflows()` is false. Re-fits whenever `key` changes or the
 *  measured content changes size (KaTeX arriving, a font loading). Hand-set sizes (`fixed`) skip it. */
function useFitSize(start: number, min: number, key: string, overflows: () => boolean, watch: () => Element[], off = false): number {
  key = `${key}|${start}`;
  // A bisection between `lo` (a size known to fit, or the floor) and `hi` (the most it could be): the largest whole size that fits, found in a handful of
  // passes that all happen before the browser paints. `size` is what is drawn (and so measured) on each pass.
  const fresh = (): FitState => ({ key, lo: min, hi: Math.max(min, start), size: Math.max(min, start) });
  const [state, setState] = useState<FitState>(fresh);
  const [tick, setTick] = useState(0);
  const cur = state.key === key ? state : null;
  const size = off ? start : cur ? (cur.lo >= cur.hi ? cur.lo : cur.size) : Math.max(min, start);
  useLayoutEffect(() => {
    if (off) return;
    if (!cur) { setState(fresh()); return; }
    if (cur.lo >= cur.hi) { if (cur.lo > min && overflows()) setState(fresh()); return; }   // settled; only a change in what it holds (maths arriving, a font loading) starts the search again
    const fits = !overflows();
    const lo = fits ? cur.size : cur.lo, hi = fits ? cur.hi : cur.size - 1;
    setState({ key, lo, hi, size: lo >= hi ? lo : Math.ceil((lo + hi) / 2) });
  }, [off, key, size, min, start, tick, state]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: overflows is read fresh on each pass
  useEffect(() => {
    if (off || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setTick((t) => t + 1));
    // maths arriving (KaTeX loads after the first paint) changes what a box holds without changing the box, so watch the content too
    const mo = new MutationObserver(() => setTick((t) => t + 1));
    watch().forEach((e) => { ro.observe(e); mo.observe(e, { childList: true, subtree: true, characterData: true }); });
    return () => { ro.disconnect(); mo.disconnect(); };
  }, [off, key]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: observe the elements present when the content changes
  return size;
}

/** Text boxes on one slide that play the same role share one size: each is fitted to its own box, then all of the role are shown at
 *  the smallest of those, so two prompts or two questions never sit at different sizes. Roles by size: titles (60 and over),
 *  body text (40 to 59) and labels (under 40). A box whose size was set by hand is left out. */
interface FitShare { sizes: Record<string, Record<string, number>>; report: (role: string, id: string, size: number | null) => void }
const FitShareCtx = createContext<FitShare | null>(null);
const roleOf = (size: number) => (size >= 60 ? "title" : size >= 40 ? "body" : "label");
function FitShareProvider({ children }: { children: ReactNode }) {
  const [sizes, setSizes] = useState<Record<string, Record<string, number>>>({});
  const report = useCallback((role: string, id: string, size: number | null) => setSizes((all) => {
    const cur = all[role] ?? {};
    if (size === null ? !(id in cur) : cur[id] === size) return all;
    const next = { ...cur };
    if (size === null) delete next[id]; else next[id] = size;
    return { ...all, [role]: next };
  }), []);
  const value = useMemo(() => ({ sizes, report }), [sizes, report]);
  return <FitShareCtx.Provider value={value}>{children}</FitShareCtx.Provider>;
}

/** How much of its box Auto lets text and equations fill (the height; text wraps to the full width). The one number to change to make Auto bigger or smaller. */
const FIT_FILL = 0.75;

/** A text box that shrinks its text to fit the box (never above the element's size), unless its size was set by hand. */
function TextEl({ el }: { el: Extract<DeckElement, { kind: "text" }> }) {
  const share = useContext(FitShareCtx);
  const measure = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null);
  const fitted = useFitSize(el.size, 20, `${el.text}|${el.size}|${el.bold}|${el.italic}|${el.font}|${el.spacing}|${JSON.stringify(el.runs)}|${el.w}|${el.h}`,
    () => { const o = measure.current, i = inner.current; return !!o && !!i && (i.scrollHeight > o.clientHeight * FIT_FILL + 1 || i.scrollWidth > o.clientWidth + 1); },
    () => (inner.current ? [inner.current] : []), !!el.fixed);
  const role = roleOf(el.size);
  useEffect(() => {
    if (!share || el.fixed || !el.text.trim()) return;
    share.report(role, el.id, fitted);
    return () => share.report(role, el.id, null);
  }, [share?.report, role, el.id, el.fixed, el.text, fitted]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: only the report function is needed from the context
  const peers = share && !el.fixed ? Object.values(share.sizes[role] ?? {}) : [];
  const shown = el.fixed ? el.size : Math.min(fitted, ...peers);
  useReportSize(el.id, shown);
  const content = el.runs?.length || el.italic || el.underline || el.spacing
    ? styledLines(el).map((line, i) => <div key={i} style={{ minHeight: `${el.spacing ?? 1.25}em`, whiteSpace: "pre-wrap" }}>
        {line.map((run, j) => <span key={j} style={run.style}><InlineMath text={run.text} /></span>)}
      </div>)
    : <Lines text={el.text} />;
  const box = { width: "100%", height: "100%", lineHeight: el.spacing ?? 1.25, fontFamily: el.font, color: el.colour ?? "#0f172a", fontWeight: el.bold ? 600 : 400, textAlign: el.align ?? "left",
    display: "flex", flexDirection: "column", justifyContent: el.middle ? "center" : "flex-start" } as const;
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* the same text at its own fitted size, unseen, is what is measured: the shown size may be smaller than this box needs */}
      <div ref={measure} aria-hidden style={{ ...box, position: "absolute", inset: 0, fontSize: fitted, visibility: "hidden", pointerEvents: "none", overflow: "hidden" }}><div ref={inner}>{content}</div></div>
      <div style={{ ...box, fontSize: shown, overflow: el.fixed ? "visible" : "hidden" }}>{content}</div>
    </div>
  );
}

/** Several hand-picked questions in a grid, numbered; the answers appear on demand (or `a`). */
function GridEl({ el, live }: { el: Extract<DeckElement, { kind: "grid" }>; live: boolean }) {
  const qs = useMemo(() => legacyItems(el, bankQuestion), [el]);
  const [answers, setAnswers] = useState(false);
  const [flips, setFlips] = useState<Set<string>>(new Set());   // cells flipped by a half-second hold
  useEffect(() => {
    if (!live) return;
    const h = (e: KeyboardEvent) => { if (!(e.target as HTMLElement).closest("input,textarea,select") && e.key === "a") { setAnswers((v) => !v); setFlips(new Set()); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [live]);
  const B = live ? "button" : "span";
  // Drawn exactly like a generated book activity (`BookCell`). A grid's `size` is a nominal size: the question is drawn at 0.7 of it (as it
  // always was, so sizes saved by hand still look the same); the text is as large as the cells allow, up to a comfortable maximum.
  const Q_SCALE = 0.7;
  const gridRef = useRef<HTMLDivElement>(null);
  const cells = () => [...(gridRef.current?.children ?? [])];
  const rowsOverflow = () => { const g = gridRef.current; return !!g && (g.scrollHeight > g.clientHeight + 1 || g.scrollWidth > g.clientWidth + 1); };
  const size = useFitSize(el.fixed ? el.size ?? 56 : BOOK_AUTO_MAX / Q_SCALE, 20, `${qs.map((q) => q.id + q.question.join("|") + q.answer.join("|") + JSON.stringify(q.rectilinear ?? null)).join("~")}|${el.cols}|${el.w}|${el.h}`,
    () => rowsOverflow() || partOverflows(cells(), "q", 0, BOOK_FILL), cells, !!el.fixed || qs.length === 0);
  // the answers have their own size: by default as large as the question's if they fit, or a size set by hand
  const answerSize = useFitSize(el.answerFixed ? el.answerSize ?? 40 : Math.round(size * Q_SCALE), 20, `a|${qs.map((q) => q.id + q.answer.join("|")).join("~")}|${el.cols}|${el.w}|${el.h}`,
    () => rowsOverflow() || partOverflows(cells(), "a", 0, BOOK_FILL), cells, !!el.answerFixed || qs.length === 0);
  const forceAnswers = useContext(ForceAnswersCtx);
  useReportSize(el.id, size);
  useReportSize(`${el.id}#a`, answerSize / Q_SCALE);
  /** A half-second hold on a cell flips just that cell between its question and its answer. */
  const tap = (e: PointerEvent, id: string) => {
    if (!live || (e.target as HTMLElement).closest("button")) return;
    setFlips((f) => { const n = new Set(f); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  };
  const instructionAndMaths = (lines: string[]) => lines.length === 2 && !isMathsLine(lines[0]) && isMathsLine(lines[1]);
  const sharedInstruction = qs.length > 1 && qs.every((q) => instructionAndMaths(q.question) && q.question[0] === qs[0].question[0]) ? qs[0].question[0] : "";
  if (!qs.length) return <div style={{ fontSize: 36, color: "#64748b" }}>Add questions to this grid (Edit → choose it → Questions).</div>;
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* a question that is one short instruction and one line of maths is set like a generated one (the maths large, the instruction small),
          and when every question opens with the same instruction it is said once above the set */}
      {sharedInstruction && <div style={{ fontSize: 40, color: "#64748b", marginBottom: 8 }}><InlineMath text={sharedInstruction} /></div>}
      <div ref={gridRef} data-question-grid={el.id} style={bookGridStyle(el.cols)}>
        {qs.map((q, i) => (
          <BookCell key={q.id} centre={el.align === "center"} num={i + 1} qSize={size * Q_SCALE} answerSize={answerSize} up={(answers || forceAnswers) !== flips.has(q.id)}
            onHold={live ? (e) => tap(e, q.id) : undefined} onNumber={live ? () => setFlips((f) => { const n = new Set(f); if (n.has(q.id)) n.delete(q.id); else n.add(q.id); return n; }) : undefined} title={live ? "Press the number to flip between the question and its answer" : undefined}
            question={q.rectilinear ? <ShapeQuestion drawing={extras(rectilinearQuestion(q.rectilinear))._diagram as Drawing} /> : instructionAndMaths(q.question) ? <QuestionView q={{ latex: "", lines: sharedInstruction ? q.question.slice(1) : q.question }} size={size * Q_SCALE} book centre={el.align === "center"} /> : <QuestionText lines={q.question} />}
            answer={<QuestionText lines={q.answer} />} />
        ))}
      </div>
      <div style={{ marginTop: 12, fontSize: 26 }}>
        <B onClick={() => { setAnswers((v) => !v); setFlips(new Set()); }} style={slideButton}>
          {answers ? <EyeOff size={26} /> : <Eye size={26} />}{answers ? "Show questions" : "Show answers"}</B>
        {live && <span style={{ marginLeft: 18, fontSize: 22, color: "#94a3b8" }}>Press a number to show its answer</span>}
      </div>
    </div>
  );
}

/** An equation on its own: as large as its box allows, never above its size, unless the size was set by hand. */
function MathsEl({ el }: { el: Extract<DeckElement, { kind: "maths" }> }) {
  const box = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null);
  const size = useFitSize(el.size, 20, `${el.latex}|${el.size}|${el.w}|${el.h}`,
    () => { const o = box.current, i = inner.current; return !!o && !!i && (i.scrollHeight > o.clientHeight * FIT_FILL + 1 || i.scrollWidth > o.clientWidth * FIT_FILL + 1); },
    () => (inner.current ? [inner.current] : []), !!el.fixed);
  useReportSize(el.id, size);
  return (
    <div ref={box} style={{ width: "100%", height: "100%", fontSize: size, color: el.colour ?? "#0f172a", display: "flex", alignItems: "center", overflow: el.fixed ? "visible" : "hidden",
      justifyContent: el.align === "left" ? "flex-start" : el.align === "right" ? "flex-end" : "center" }}><div ref={inner} style={{ flexShrink: 0 }}><MathRenderer latex={el.latex} style={{ fontSize: "1em" }} /></div></div>
  );
}

/** The line drawn from (x, y) to (x + w, y + h), in a box padded so the stroke and arrowhead are never clipped. */
function LineEl({ el }: { el: Extract<DeckElement, { kind: "line" }> }) {
  const sw = el.width ?? 6, pad = sw * 4;
  const x0 = Math.min(0, el.w), y0 = Math.min(0, el.h);
  const W = Math.abs(el.w) + pad * 2, H = Math.abs(el.h) + pad * 2;
  const ax = -x0 + pad, ay = -y0 + pad, bx = el.w - x0 + pad, by = el.h - y0 + pad;
  const len = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / len, uy = (by - ay) / len, head = sw * 4;
  const colour = el.colour ?? "#0f172a";
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: x0 - pad, top: y0 - pad, overflow: "visible" }}>
      <line x1={ax} y1={ay} x2={el.arrow ? bx - ux * head * 0.8 : bx} y2={el.arrow ? by - uy * head * 0.8 : by} stroke={colour} strokeWidth={sw} strokeLinecap="round" />
      {el.arrow && <polygon points={`${bx},${by} ${bx - ux * head - uy * head * 0.6},${by - uy * head + ux * head * 0.6} ${bx - ux * head + uy * head * 0.6},${by - uy * head - ux * head * 0.6}`} fill={colour} />}
    </svg>
  );
}

/** What one element draws. One this version of the site cannot read, or that fails to draw, shows a placeholder (see newerCode.tsx). */
function ElementView(props: { el: DeckElement; live: boolean; depthSlide?: boolean; fill?: FillMode; stage: number }) {
  if (needsNewerCode(props.el)) return <NewerCodePlaceholder />;
  return <ElementBoundary resetKey={props.el}><ElementViewInner {...props} /></ElementBoundary>;
}

function ElementViewInner({ el, live, fill, depthSlide, stage }: { el: DeckElement; live: boolean; depthSlide?: boolean; fill?: FillMode; stage: number }) {
  switch (el.kind) {
    case "text":
      return <TextEl el={el} />;
    case "maths": return <MathsEl el={el} />;
    case "shape": {
      const sw = el.strokeWidth ?? 4;
      return (
        <svg width="100%" height="100%" viewBox={`0 0 ${el.w} ${el.h}`} preserveAspectRatio="none" style={{ overflow: "visible" }}>
          {el.shape === "rect"
            ? <rect x={sw / 2} y={sw / 2} width={Math.max(0, el.w - sw)} height={Math.max(0, el.h - sw)} rx={el.radius ?? 0} fill={el.fill ?? "none"} stroke={el.stroke ?? "none"} strokeWidth={sw} />
            : <ellipse cx={el.w / 2} cy={el.h / 2} rx={Math.max(0, el.w / 2 - sw / 2)} ry={Math.max(0, el.h / 2 - sw / 2)} fill={el.fill ?? "none"} stroke={el.stroke ?? "none"} strokeWidth={sw} />}
        </svg>
      );
    }
    case "line": return <LineEl el={el} />;
    case "image": return <img src={el.src} alt="" draggable={false} style={{ width: "100%", height: "100%", objectFit: "contain" }} />;
    case "board": {
      return <BoardEl el={el} fill={fill ?? el.fill ?? "filled"} />;
    }
    case "ratioTable": return <RatioTableEl el={el} fill={fill ?? el.fill ?? "filled"} stage={stage} />;
    case "bar": return <BarEl el={el} fill={fill ?? el.fill ?? "filled"} stage={stage} />;
    case "ink": return <InkLayer strokes={el.strokes} w={el.w} h={el.h} />;
    case "numberGrid": return <NumberGridEl el={el} fill={fill ?? el.fill ?? "structure"} stage={stage} live={live} />;
    case "venn": return <VennEl el={el} stage={stage} live={live} />;
    case "visualiser": return <div style={{ width: "100%", height: "100%", padding: 6 }}><WhiteboardWorkspace live={live} visualiser autoStart /></div>;
    case "inverseTrig": return <InverseTrigEl el={el} stage={stage} live={live} />;
    case "factorTree": return <FactorTreeEl el={el} fill={fill ?? el.fill ?? "filled"} stage={stage} />;
    case "areaModel": return <AreaModelEl el={el} fill={fill ?? el.fill ?? "filled"} stage={stage} />;
    case "quadratic": return <QuadraticGraph caption model={el.model} stage={el.staged?stage:2}/>;
    case "axes": return <Axes line={el.line} slide answers={!el.staged||stage>=1}/>;
    case "region": return <RegionGraph caption model={el.model} stage={el.staged?stage:Infinity}/>;
    case "triangle": return <TriangleModel model={el.model} stage={el.staged?stage:0}/>;
    case "placeValue": {
      const mode=fill??el.fill??"filled";
      const step=mode==="blank"?"blank":mode==="structure"?"vin":!el.staged||stage>=2?"all":stage===1?"move":"vin";
      return <PlaceGrid model={el} stage={step} title/>;
    }
    case "numberLine": return <NumberLineEl el={el} fill={fill ?? el.fill ?? "filled"} stage={stage} />;
    case "questions": return <QuestionSequence items={el.items} live={live} size={el.size} fixed={el.fixed} reportId={el.id} display={el} depthSlide={depthSlide} />;
    case "practice": return <Practice el={el} live={live} depthSlide={depthSlide} />;
    case "depth": return <DepthEl el={el} live={live} stage={stage} />;
    case "grid": return <GridEl el={el} live={live} />;
    case "generator": return <GeneratorEl el={el} live={live} />;
    case "worksheet": return el.textbook ? <TextbookEl el={el} live={live} /> : el.bookSheet ? <BookSheetEl el={el} live={live} /> : el.vennSheet ? <VennSheetEl el={el} live={live} /> : el.pictureSheet ? <PictureSheetEl el={el} live={live} /> : el.view === "key" ? <SheetKey el={el} live={live} /> : <WorksheetEl el={el} live={live} />;
    default: return <NewerCodePlaceholder />;      // an element kind a newer version of the site adds
  }
}

/** Where an element sits on the canvas: a line's box starts at its first point (its own SVG reaches the second). */
const placeStyle = (el: DeckElement): CSSProperties =>
  el.kind === "line" ? { position: "absolute", left: el.x, top: el.y, width: 0, height: 0 } : { position: "absolute", left: el.x, top: el.y, width: el.w, height: el.h };

/** Positions are local to the presentation, so replaying a slide restores the authored layout. */
function MovablePiece({ el, scale, turned, concealed, raise, children }: {
  el: DeckElement; scale: number; turned: boolean; concealed: boolean; raise: () => number; children: ReactNode;
}) {
  const [position, setPosition] = useState({ x: el.x, y: el.y });
  const [order, setOrder] = useState(0);
  const [dragging, setDragging] = useState(false);
  const grab = useRef<{ id: number; clientX: number; clientY: number; x: number; y: number } | null>(null);

  const start = (e: PointerEvent<HTMLDivElement>) => {
    if (grab.current || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { id: e.pointerId, clientX: e.clientX, clientY: e.clientY, ...position };
    setOrder(raise());
    setDragging(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const start = grab.current;
    if (start?.id !== e.pointerId) return;
    const dx = (e.clientX - start.clientX) / scale;
    const dy = (e.clientY - start.clientY) / scale;
    setPosition({
      x: Math.max(0, Math.min(CANVAS_W - el.w, start.x + (turned ? dy : dx))),
      y: Math.max(0, Math.min(CANVAS_H - el.h, start.y + (turned ? -dx : dy))),
    });
  };
  const end = (e: PointerEvent<HTMLDivElement>) => {
    if (grab.current?.id !== e.pointerId) return;
    grab.current = null;
    setDragging(false);
  };

  return (
    <div data-movable-piece="" data-no-swipe="" onPointerDown={start} onPointerMove={move}
      onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      style={{ ...placeStyle(el), left: position.x, top: position.y, zIndex: order, visibility: concealed ? "hidden" : undefined,
        cursor: dragging ? "grabbing" : "grab", touchAction: "none", userSelect: "none" }}>
      {children}
      {el.w < 44 && <div aria-hidden style={{ position: "absolute", inset: `0 ${(el.w - 44) / 2}px` }} />}
    </div>
  );
}

export function SlideCanvas({ slide, scale, turned = false, live = false, fills, hidden, upTo, reportSizes = false, forceAnswers = false, children }: {
  slide: Slide; scale: number; turned?: boolean; live?: boolean; fills?: Record<string, FillMode>;
  /** Presenting: only elements whose click (`step`) is at most this are shown; the rest keep their space, unseen. */ upTo?: number;
  /** The editor's main canvas: elements tell the editor what text size they are drawn at (see `shownSize.ts`). */ reportSizes?: boolean;
  /** The editor's Answers view: every book activity and grid shows its answers. */ forceAnswers?: boolean;
  /** Elements drawn invisibly (the editor hides a text box while it is being typed into). */ hidden?: ReadonlySet<string>; children?: ReactNode;
}) {
  const pieceOrder = useRef(0);
  return (
    <ReportSizesCtx.Provider value={reportSizes}><ForceAnswersCtx.Provider value={forceAnswers}><FitShareProvider><div data-slide-canvas="" style={{ width: CANVAS_W * scale, height: CANVAS_H * scale, position: "relative", overflow: "hidden" }}>
      <div style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})`, transformOrigin: "0 0", position: "absolute", left: 0, top: 0, background: DECK_SURFACE, isolation: "isolate", "--deck-surface": DECK_SURFACE } as CSSProperties}>
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: ACCENT_H, background: FAMILY_STYLE[slide.family].colour }} />
        {slide.els.map((el) => {
          const concealed = hidden?.has(el.id) || isConcealed(el, upTo, reportSizes);
          const content = <ElementView el={el} live={live} depthSlide={slide.family === "depth"} fill={fills?.[el.id]} stage={(upTo ?? Infinity) - (el.step ?? 0)} />;
          if (live && (el.kind === "shape" || el.kind === "image") && el.movable) {
            return <MovablePiece key={el.id} el={el} scale={scale} turned={turned} concealed={concealed} raise={() => ++pieceOrder.current}>{content}</MovablePiece>;
          }
          return <div key={el.id} style={{ ...placeStyle(el), pointerEvents: live && !concealed ? "auto" : "none", ...(el.hideAt !== undefined ? { opacity: concealed ? 0 : 1, transition: "opacity 0.3s ease" } : { visibility: concealed ? "hidden" : undefined }) }}>{content}</div>;
        })}
        {children}
      </div>
    </div></FitShareProvider></ForceAnswersCtx.Provider></ReportSizesCtx.Provider>
  );
}

/** How many clicks a slide's build has (0 when everything shows at once). */
export const slideSteps = (slide: Slide) => Math.max(0, ...slide.els.map((e) => (e.step ?? 0) + stagedClicks(e)));

/** Extra clicks a staged piece takes after the click it appears on: a ratio table one per further row, a bar one per further part and brace. */
export const stagedClicks = (el: DeckElement) => (el.kind==="axes" && el.staged ? 1 : el.kind==="region" && el.staged ? el.model.bounds.length+1 : el.kind === "depth" ? 1 : el.kind === "inverseTrig" ? INVERSE_STAGES : el.kind === "ratioTable" && el.staged ? Math.max(0, el.table.rows.length - 1) : el.kind === "bar" && el.staged ? barStages(el.bar) : el.kind === "numberGrid" && el.staged ? sieveSteps(el.stages) : el.kind === "factorTree" && el.staged ? treeSteps(el.tree, el.reveal) : el.kind === "areaModel" && el.staged ? (el.stages ?? DEFAULT_AREA_STAGES).length : (el.kind==="quadratic" || el.kind==="triangle" || el.kind==="placeValue") && el.staged ? 2 : el.kind === "numberLine" && el.staged ? lineClicks(el.jumps) : el.kind === "venn" ? (el.staged ? Math.max(0,el.cards.length-(el.givenCards??0)) : 0) + (el.lines?.length ?? 0) : 0);
