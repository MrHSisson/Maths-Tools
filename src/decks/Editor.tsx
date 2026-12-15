import {RepresentationPicker} from "../representations/Picker";
import {representationSlide} from "./representationSlide";
import {LineControls} from "../worksheets/LineControls";
import {regionDefault} from "../shared/grapher/region";
import {quadraticDefault} from "../shared/grapher/quadratic";
import {triangleDefault} from "../shared/geometry/TriangleModel";
import { ObjectMenu } from "./ObjectMenu";
import { copyObjects, paintFormat, selectionIds, toggleObject } from "./objectSelection";
import { InlineText, selectText, selectionIn } from "./InlineText";
import { changeText, formatText, styleAt, toggleBullets, type Span, type TextStyle, type Mark } from "./textStyles";
import { LayoutChooser } from "./LayoutChooser";
import { authoredSheetSlide } from "./worksheets";
import { DECK_PAGE } from "./theme";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  AlignCenterHorizontal, AlignCenterVertical, AlignEndHorizontal, AlignEndVertical, AlignHorizontalDistributeCenter, AlignStartHorizontal, AlignStartVertical,
  AlignVerticalDistributeCenter, ArrowDown, ArrowUp, Replace, ChevronsDown, ChevronsUp, Circle, Copy, Download, Image as ImageIcon, Minus, Move, MoveUpRight, Shapes,
  AlertTriangle, AlignCenter, AlignLeft, AlignRight, ArrowLeft, Bold, Italic, Underline, BookOpen, Eraser, PenLine, ChevronLeft, ChevronRight, Clipboard, ClipboardPaste, Dices, Globe, History, Keyboard, Layers, LayoutGrid, ListTree, MessagesSquare,
  BarChartHorizontal, FileText, PaintBucket, PanelLeft, PanelRight, Pencil, Play, Plus, Redo2, Sigma, Square, Table2, Trash2, Type, Undo2, Upload,
  Printer, RefreshCw, X, Lock, Unlock, Link2, Unlink, MoreHorizontal, Paintbrush, List,
} from "lucide-react";
import { loadKaTeX } from "../shared/katex";
import { autoTree } from "../shared/factorTree";
import { repeatedJumps } from "../shared/numberLine";
import { useLayoutMode } from "../shared/layoutMode";
import { useCloudState } from "./cloud";
import { fetchPublishedIndex, publishDeck, unpublishDeck, type PublishedEntry } from "./published";
import { LessonMap } from "./LessonMap";
import { EquationEditor } from "./EquationEditor";
import { GeneratorDialog, type GeneratorElement } from "./GeneratorDialog";
import { WorksheetsDialog, SheetProps } from "./WorksheetsDialog";
import { PrintSlidesDialog } from "./PrintSlidesDialog";
import { DepthPicker } from "./DepthPicker";
import { VersionsDialog } from "./VersionsDialog";
import { applyLayout, loadTemplates, removeTemplate, saveTemplate } from "./relayout";
import { MAX_PINNED, nextSheetTitle, pinnedSheets } from "./worksheets";
import { useShownSize } from "./shownSize";
import { PositionField, AreaModelProps, QuadraticProps, RegionProps, TriangleProps, PlaceProps, NumberLineProps, BarProps, BoardProps, FactorTreeProps, NumberGridProps, RatioTableProps, VennProps, Num, SNAP, Swatches, inlineErrors, input, readImage, reIdSlide, small, snap, toolBtn, uid } from "./EditorPanels";
import { BarDivider, Menu, MenuDivider, MenuItem, ObjectList, RibbonGroup, RibbonPanel, RibbonTabs, ShortcutsDialog, KIND_NAME, SlideStrip, Splitter, usePref } from "./EditorChrome";
import { GENERATOR_TOOLS } from "./generators";
import { align, alignFrame, proportionalSize, resizeSelection, bbox, distribute, intersects, moveIndex, snapBox, snapEdge, snapTargets, unionBox, type AlignHow, type Guide, type Rect } from "./geometry";
import { INK, LAYOUTS } from "./layouts";
import { SlideCanvas } from "./SlideCanvas";
import { QuestionWorkspace } from "./QuestionWorkspace";
import { editableDepthCopy, legacyItems, materializeDeck } from "./questions";
import { loadDepthItems } from "./generators";
import { withBriefs } from "./questionBrief";
import { adoptShared, bankQuestion, deckBase, deleteDeck, mergeIn, onDeckMerged, saveDeck } from "./store";
import { fetchDeck } from "./cloud";
import { inkPath } from "./InkLayer";
import { strokeTouches } from "./inkMath";
import { PEN_COLORS } from "../shared/components/BoardTools";
import { sameDeck } from "../../api/_deckMerge";
import { auditLayout, type LayoutIssue } from "./layoutAudit";
import { TIMER_MINUTES } from "./timerMath";
import { useVisibleHeight } from "../shared/visibleHeight";
import { CANVAS_H, CANVAS_W, FAMILY_STYLE, MIN_TEXT, type CuratedQuestion, type DeckDef, type DeckElement, type DeckFamily, type InkStroke, type Pitch, type Slide, PITCHES, PITCH_LABEL } from "./types";
import { FileUnder } from "./FileUnder";

// ─────────────────────────────────────────────────────────────────────────────
// The deck editor: a small slide editor around the site's own pieces. Slide strip on the left, the canvas in the
// middle, the selection's properties on the right. On the canvas: click to select (Shift-click adds; drag on empty
// space draws a selection box), drag to move with smart guides (edges and centres of the slide and of other
// elements; grid otherwise; Alt places freely), handles to resize, click text to type into it on the slide,
// double-click an equation to edit it. Every change is saved on this device as it happens; Undo / Redo cover the
// session. Keys: Delete · Ctrl+Z / Ctrl+Shift+Z · Ctrl+A · Ctrl+D · Ctrl+C / Ctrl+V (also between decks) · arrows
// nudge · Enter types into a selected text box · Esc stops typing, then clears the selection.
// ─────────────────────────────────────────────────────────────────────────────

const dockButton = "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40";
const HISTORY_MAX = 100;
const CLIP_KEY = "mt-deck-clip";
const PIECE_NOTE: Record<string, string> = {
  Board: "A table to fill in live, with Filled in / Structure only / Blank.",
  "Ratio table": "Quantities across the top, a row per step, the factor between rows; Filled in / Structure only / Blank, or one row per click.",
  "Bar model": "Boxes in coloured parts with braces for the parts and the total; Filled in / Structure only / Blank, or one step per click.",
  "Depth question": "A curated question with named wrong answers, drawn flat on the slide.",
  "Question grid": "Several hand-picked questions at once, for mini whiteboards.",
  "Generator question": "The tool's generator live: New question, answer and working.",
  "Book activity": "A numbered set of generated questions.",
  "Skill practice": "Write a fixed set of questions for this slide’s skill.",
};
const GUIDE_PX = 7;                                    // how close (on screen) an edge must come to a guide to snap to it

type Handle = "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "p1" | "p2";
type Drag =
  | { mode: "move"; copyOnDrag?: boolean; previous?: string[]; selectId?: string; editId?: string; x0: number; y0: number; origs: DeckElement[]; before: DeckDef; moved: boolean }
  | { mode: Handle; x0: number; y0: number; orig: Rect; origs: DeckElement[]; before: DeckDef; moved: boolean }
  | { mode: "marquee"; cx: number; cy: number; base: string[] };

type Clip = { els?: DeckElement[]; el?: DeckElement; slide?: Slide };

/** Elements with a text size, and the size each starts at when none was saved (the most Auto will use, or the size shown when set by hand). */
const DEFAULT_SIZE: Record<string, number> = { text: 46, maths: 96, board: 46, ratioTable: 46, bar: 40, questions: 46, practice: 46, generator: 110, worksheet: 110, grid: 110 };
const SIZED_KINDS = new Set(Object.keys(DEFAULT_SIZE));
/** One press of bigger / smaller: finer for smaller text. */
const sizeStep = (n: number) => (n >= 80 ? 6 : n >= 40 ? 4 : 2);

export function Editor(props: { start: DeckDef; startIndex: number; onPresent: (deck: DeckDef, index: number) => void }) {
  const [ready, setReady] = useState<DeckDef | null>(null);
  const [problem, setProblem] = useState("");
  useEffect(() => { let active = true; void materializeDeck(props.start, bankQuestion).then((d) => { if (active) setReady(withBriefs(d)); }).catch(() => { if (active) setProblem("The questions could not be prepared. Reload to retry; the saved deck has not changed."); }); return () => { active = false; }; }, [props.start]);
  if (!ready) return <div className="p-8" role="status">{problem || "Preparing your deck’s question copies…"}</div>;
  return <EditorInner {...props} start={ready} />;
}

function EditorInner({ start, startIndex, onPresent }: { start: DeckDef; startIndex: number; onPresent: (deck: DeckDef, index: number) => void }) {
  const [deck, setDeck] = useState(start);
  const [si, setSi] = useState(Math.min(startIndex, start.slides.length - 1));
  const [sel, setSel] = useState<string[]>([]);
  const [editing, setEditing] = useState<string | null>(null);          // the text box being typed into on the slide
  const [guides, setGuides] = useState<Guide[]>([]);
  const [marquee, setMarquee] = useState<Rect | null>(null);
  const [status, setStatus] = useState("");
  const [pickingRepresentation,setPickingRepresentation]=useState(false);
  const [lessonMap, setLessonMap] = useState(false);
  const [keys, setKeys] = useState(false);                              // the keyboard shortcuts window
  const [sheetsOpen, setSheetsOpen] = useState(false);
  const [printSlidesOpen, setPrintSlidesOpen] = useState(false);
  const [versionsOpen, setVersionsOpen] = useState(false);
  const [depthSwap, setDepthSwap] = useState<string | null>(null);            // the Depth card being changed                  // File → Worksheets
  const [question, setQuestion] = useState<{ id: string; items: CuratedQuestion[]; grid: boolean; pending?: DeckElement; initialId?: string; sheet?: boolean } | null>(null);
  const [equation, setEquation] = useState<{ mode: "new" | "edit" | "insert"; id?: string; latex: string } | null>(null);
  const [generator, setGenerator] = useState<GeneratorElement | null>(null);
  const [bankVersion, setBankVersion] = useState(0);
  const [ribbonTab, setRibbonTab] = usePref<"home" | "insert" | "design" | "arrange" | "questions" | "draw" | "view">("ribbon-tab", "home");           // which ribbon tab is showing, and whether it is folded away
  const [ribbonOpen, setRibbonOpen] = usePref("ribbon-open", true);
  const [leftPref, setLeftPref] = usePref("left-open", true);          // panel sizes and views are remembered on this device
  const [rightPref, setRightPref] = useState(false);
  // On a phone the slide gets the screen: both panels start shut and only one opens at a time (not remembered).
  const { phone } = useLayoutMode();
  const [phonePanel, setPhonePanel] = useState<"left" | "right" | null>(null);
  const leftOpen = phone ? phonePanel === "left" : leftPref, rightOpen = phone ? phonePanel === "right" : rightPref;
  const setLeftOpen = (v: boolean) => (phone ? setPhonePanel(v ? "left" : null) : setLeftPref(v));
  const setRightOpen = (v: boolean) => (phone ? setPhonePanel(v ? "right" : null) : setRightPref(v));
  const [leftW, setLeftW] = usePref("left-w", 240);
  const [rightW, setRightW] = usePref("right-w", 320);
  const [stripView, setStripView] = usePref<"thumbs" | "list">("strip-view", "thumbs");
  useVisibleHeight();
  const [fitScale, setScale] = useState(0.5);            // what makes the whole slide fit the middle column
  const [zoom, setZoom] = useState(1);                     // 1 = the whole slide; more makes the slide larger inside a scrolling area (pinch, Ctrl + scroll or the buttons)
  const scale = fitScale * zoom;
  const [, setHist] = useState(0);
  const cloud = useCloudState();
  const [published, setPublished] = useState<PublishedEntry | null | undefined>(undefined);   // undefined: not known (no connection)
  const [publishNote, setPublishNote] = useState("");
  const past = useRef<DeckDef[]>([]);
  const future = useRef<DeckDef[]>([]);
  const drag = useRef<Drag | null>(null);
  const editStart = useRef<DeckDef | null>(null);
  const [selection, setSelection] = useState<Span>({ start: 0, end: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<{ id: string; selectAll: boolean; point?: { clientX: number; clientY: number } } | null>(null);
  const inlineRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => { void loadKaTeX().then(() => setBankVersion((v) => v + 1)); }, []);

  // keep the canvas as large as the middle column allows
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => setScale(Math.max(0.2, Math.min((el.clientWidth - 16) / CANVAS_W, (el.clientHeight - 16) / CANVAS_H)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // every change is saved on this device as it happens
  const saved = useRef(start);                                     // opening the editor is not an edit; undoing back to the start is
  useEffect(() => {
    if (deck === saved.current) return;
    saved.current = deck;
    const note = mergedNote.current; mergedNote.current = false;
    setStatus(saveDeck(deck) ? (note ? "Saved. Changes made elsewhere were merged in" : "Saved on this device") : "Not saved: this device's storage is full (try smaller images)");
  }, [deck]);
  const mergedNote = useRef(false);                                // set when changes from elsewhere were just merged in

  // History lives in refs and is changed outside state updaters (development mode runs an updater twice).
  const deckRef = useRef(deck);
  deckRef.current = deck;
  const record = (before: DeckDef) => { past.current = [...past.current.slice(-(HISTORY_MAX - 1)), before]; future.current = []; setHist((h) => h + 1); };
  const apply = useCallback((fn: (d: DeckDef) => DeckDef) => {
    const d = deckRef.current, n = fn(d);
    if (n === d) return;
    if (editStart.current && editStart.current !== d) record(editStart.current);
    if (editStart.current) editStart.current = n;
    record(d); deckRef.current = n; setDeck(n);
  }, []);
  /** A change made many times a second (dragging, typing): no history entry here; the caller records once at the end. */
  const live = (fn: (d: DeckDef) => DeckDef) => { const n = fn(deckRef.current); deckRef.current = n; setDeck(n); };
  const undo = useCallback(() => { const p = past.current.pop(); if (!p) return; future.current.push(deckRef.current); deckRef.current = p; setDeck(p); setHist((h) => h + 1); }, []);
  const redo = useCallback(() => { const f = future.current.pop(); if (!f) return; past.current.push(deckRef.current); deckRef.current = f; setDeck(f); setHist((h) => h + 1); }, []);

  // ── Changes made elsewhere (Claude, or another of Harry's devices) are merged in while the editor is open ──
  // `shared` is the shared copy and `base` the version this editor started from; `mergeIn` folds the one into what is on screen, so nothing
  // on screen is lost, and the undo history gets the same changes so that undoing never takes them away again.
  const takeShared = useCallback((shared: DeckDef, base: DeckDef) => {
    if (drag.current) { window.setTimeout(() => takeShared(shared, base), 800); return; }          // not in the middle of a drag
    const mine = deckRef.current;
    adoptShared(shared);
    const adopted = mergeIn(base, mine, shared);
    if (sameDeck(adopted as never, mine as never)) return;
    past.current = past.current.slice(-40).map((p) => mergeIn(base, p, shared));
    future.current = future.current.map((f) => mergeIn(base, f, shared));
    mergedNote.current = true;
    deckRef.current = adopted; setDeck(adopted); setHist((h) => h + 1);
  }, []);
  useEffect(() => onDeckMerged(start.id, takeShared), [start.id, takeShared]);                       // right after one of this editor's saves
  // Nothing polls: the deck is read when it opens, a save is merged by the server, and this looks for newer changes only when asked
  // (File → Check for changes), so an editor left open does not keep the database awake.
  const checkForUpdates = useCallback(async () => {
    setStatus("Checking the shared copy…");
    const shared = await fetchDeck(start.id), base = deckBase(start.id);
    if (!shared) { setStatus("Could not reach the shared copy"); return; }
    if (!base || (base.updatedAt ?? "") >= (shared.updatedAt ?? "")) { setStatus("Up to date: nothing newer in the shared copy"); return; }
    takeShared(shared, base);
    setStatus("Changes from the shared copy were merged in");
  }, [start.id, takeShared]);

  const slide = deck.slides[Math.min(si, deck.slides.length - 1)];
  const [painter, setPainter] = useState<DeckElement | null>(null);
  const [context, setContext] = useState<{x: number; y: number} | null>(null);
  const closeContext = useCallback(() => setContext(null), []);
  const selSet = new Set(selectionIds(slide.els, sel));
  const chosen = slide.els.filter((e) => selSet.has(e.id));
  const one = chosen.length === 1 ? chosen[0] : null;
  const locked = chosen.some(el => el.positionLocked);
  const allGrouped = !!chosen[0]?.groupId && chosen.every(el => el.groupId === chosen[0].groupId);
  const canGroup = chosen.length > 1 && !allGrouped && !chosen.some(el => el.kind === "ink");
  const canUngroup = chosen.some(el => el.groupId);
  const shownSize = useShownSize(one?.id);
  const shownAnswerSize = useShownSize(one ? `${one.id}#a` : undefined);
  /** The Questions / Answers switch: Answers shows every book activity and grid on the slide with its answers up, and the size control then sets the answers' own size. */
  const [answerView, setAnswerView] = useState(false);
  // Layout warnings for the open slide: measured from the drawn text once the slide has settled (fitted text takes a moment to size itself)
  const [layoutIssues, setLayoutIssues] = useState<LayoutIssue[]>([]);
  const [issuesOpen, setIssuesOpen] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => { const root = canvasRef.current; setLayoutIssues(root ? auditLayout(root, slide.els) : []); }, 900);
    return () => window.clearTimeout(timer);
  }, [slide, bankVersion, answerView]);
  const issueIds = new Set(layoutIssues.flatMap((i) => (i.other ? [i.id, i.other] : [i.id])));
  const hasAnswers = slide.els.some((e) => e.kind === "worksheet" || e.kind === "grid");
  const mapSlide = (d: DeckDef, fn: (s: Slide) => Slide): DeckDef => ({ ...d, slides: d.slides.map((s) => (s.id === slide.id ? fn(s) : s)) });
  const setSlide = (fn: (s: Slide) => Slide) => apply((d) => mapSlide(d, fn));
  const patchEl = (d: DeckDef, id: string, patch: Partial<DeckElement>): DeckDef => ({ ...d, slides: d.slides.map((s) => s.els.some((e) => e.id === id) ? { ...s, els: s.els.map((e) => e.id === id ? ({ ...e, ...patch } as DeckElement) : e) } : s) });
  const setEl = (id: string, patch: Partial<DeckElement>) => apply((d) => patchEl(d, id, patch));
  const addEls = (els: DeckElement[]) => { setSlide((s) => ({ ...s, els: [...s.els, ...els] })); setSel(els.map((e) => e.id)); const g = els.find((e) => e.kind === "generator" || e.kind === "worksheet"); if (g) setGenerator(g as GeneratorElement); };
  const openQuestions = async (el: DeckElement, point?: { clientX: number; clientY: number }) => {
    stopEditing();
    if (el.kind === "worksheet" && el.authored) setQuestion({ id: el.id, items: el.authored, grid: false, sheet: true });
    else if (el.kind === "questions") setQuestion({ id: el.id, items: el.items, grid: false });
    else if (el.kind === "grid") {
      const items = legacyItems(el, bankQuestion);
      const grid = point && Array.from(canvasRef.current?.querySelectorAll<HTMLElement>("[data-question-grid]") ?? [])
        .find(node => node.dataset.questionGrid === el.id);
      const index = grid && point ? Array.from(grid.children).findIndex(cell => {
        const { left, right, top, bottom } = cell.getBoundingClientRect();
        return point.clientX >= left && point.clientX < right && point.clientY >= top && point.clientY < bottom;
      }) : -1;
      setQuestion({ id: el.id, items, grid: true, initialId: items[index]?.id });
    }
    else if (el.kind === "depth") {
      // a Depth card from the bank becomes this deck's own copy (same slide, same design), so its wording can be tweaked; the bank is not touched
      const item = (await loadDepthItems(el.tool)).find((i) => i.id === el.item);
      if (!item) return;
      setQuestion({ id: el.id, items: [editableDepthCopy(el.tool, item)], grid: false });   // the slide changes only when the edit is applied
    }
    else if (el.kind === "practice") {
      const prepared = await materializeDeck({ ...deckRef.current, slides: [{ ...slide, els: [el] }] }, bankQuestion);
      const next = prepared.slides[0].els[0];
      if (next.kind === "questions") { setEl(el.id, next); setQuestion({ id: el.id, items: next.items, grid: false }); }
    }
  };
  const updateSelection = (patch: { groupId?: string; positionLocked?: boolean }) => {
    stopEditing();
    setSel(chosen.map(el => el.id));
    setSlide(s => ({ ...s, els: s.els.map(el => selSet.has(el.id) ? { ...el, ...patch } : el) }));
  };
  const groupSelection = () => { if (canGroup) updateSelection({ groupId: uid("group") }); };
  const ungroupSelection = () => { if (canUngroup) updateSelection({ groupId: undefined }); };
  const toggleLock = () => updateSelection({ positionLocked: locked ? undefined : true });
  const deleteSel = () => { stopEditing(); setSlide((s) => ({ ...s, els: s.els.filter((e) => !selSet.has(e.id)) })); setSel([]); };
  const duplicateSel = () => addEls(copyObjects(chosen, () => uid(slide.id)).map((e) => ({ ...e, x: e.x + 30, y: e.y + 30 })));
  const layer = (to: "front" | "back" | "up" | "down") => setSlide((s) => {
    const moving = s.els.filter((e) => selSet.has(e.id)), rest = s.els.filter((e) => !selSet.has(e.id));
    if (!moving.length) return s;
    if (to === "front") return { ...s, els: [...rest, ...moving] };
    if (to === "back") return { ...s, els: [...moving, ...rest] };
    const els = [...s.els];
    const order = to === "up" ? [...els.keys()].reverse() : [...els.keys()];
    for (const i of order) {
      if (!selSet.has(els[i].id)) continue;
      const j = to === "up" ? i + 1 : i - 1;
      if (j < 0 || j >= els.length || selSet.has(els[j].id)) continue;
      [els[i], els[j]] = [els[j], els[i]];
    }
    return { ...s, els };
  });
  const [toSlide, setToSlide] = useState(false);
  const doAlign = (how: AlignHow) => setSlide((s) => ({ ...s, els: (toSlide ? alignFrame : align)(s.els, selSet, how) }));
  const doDistribute = (axis: "x" | "y") => setSlide((s) => ({ ...s, els: distribute(s.els, selSet, axis) }));

  // ── typing on the slide ──
  const stopEditing = useCallback(() => {
    if (editStart.current && editStart.current !== deckRef.current) record(editStart.current);
    editStart.current = null; setSelection({ start: 0, end: 0 });
    setEditing(null);
  }, []);
  const startEditing = (id: string, selectAll = false, point?: { clientX: number; clientY: number }) => {
    stopEditing();
    editStart.current = deckRef.current;
    setSel([id]); setEditing(id);
    setRibbonTab("home");
    pendingFocus.current = { id, selectAll, point };
  };
  const editingEl = editing ? slide.els.find((e) => e.id === editing && e.kind === "text") as Extract<DeckElement, { kind: "text" }> | undefined : undefined;
  // a text box grows to fit what is typed into it
  useLayoutEffect(() => {
    const ta = inlineRef.current;
    if (!ta || !editingEl) return;
    ta.style.paddingTop = "0px";
    ta.style.height = "auto";
    const need = Math.ceil(ta.scrollHeight);
    ta.style.height = editingEl.h + "px";
    if (editingEl.middle) ta.style.paddingTop = Math.max(0, (editingEl.h - need) / 2) + "px";
    if (Math.min(need, CANVAS_H - editingEl.y) > editingEl.h + 1) live((d) => patchEl(d, editingEl.id, { h: Math.min(need, CANVAS_H - editingEl.y) }));
  });   // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: measures after every render while a box is being typed into
  // The editable node and its text spans must exist before we position the
  // selection. A frame callback can fire before React commits a new text box.
  useLayoutEffect(() => {
    const ta = inlineRef.current;
    const target = pendingFocus.current;
    if (!ta || !target || target.id !== editing) return;
    pendingFocus.current = null;
    ta.focus({ preventScroll: true });
    const { point, selectAll } = target;
    const hit = point && document.caretPositionFromPoint?.(point.clientX, point.clientY);
    if (!selectAll && hit && ta.contains(hit.offsetNode)) {
      window.getSelection()?.collapse(hit.offsetNode, hit.offset);
    } else {
      const end = ta.textContent?.length ?? 0;
      selectText(ta, { start: selectAll ? 0 : end, end });
    }
  });
  /** Puts `$latex$` where the caret was in the text box being typed into (or the selected one, at its end). */
  const insertMaths = (latex: string) => {
    const el = editingEl ?? (one?.kind === "text" ? one : null);
    if (!el) return;
    const { start, end } = editingEl ? selection : { start: el.text.length, end: el.text.length };
    const piece = `$${latex}$`;
    const at = start + piece.length;
    setEl(el.id, changeText(el, el.text.slice(0, start) + piece + el.text.slice(end), at));
    if (editingEl) restoreSelection({ start: at, end: at });
  };
  function restoreSelection(range: Span) {
    requestAnimationFrame(() => {
      const root = inlineRef.current;
      if (root) { root.focus(); selectText(root, range); }
    });
  }
  const textRange = editingEl ? selection : { start: 0, end: 0 };
  const activeStyle = one?.kind === "text" ? (textRange.start === textRange.end ? one : styleAt(one, textRange.start)) : {};
  const format = (change: TextStyle) => {
    if (one?.kind !== "text") return;
    const range = inlineRef.current && selectionIn(inlineRef.current) || textRange;
    setEl(one.id, formatText(one, range, change));
    if (editingEl) restoreSelection(range);
  };
  const toggleMark = (key: Mark) => format({ [key]: !activeStyle[key] });
  const finishUndo = () => { stopEditing(); undo(); };
  const finishRedo = () => { stopEditing(); redo(); };

  // ── slides ──
  const goSlide = (i: number) => { stopEditing(); setSi(Math.max(0, Math.min(deck.slides.length - 1, i))); setSel([]); };
  const addSlide = (s0: Slide) => { const s: Slide = { ...s0, els: s0.els.map((e) => (e.kind === "worksheet" && e.pin ? { ...e, pin: { ...e.pin, title: nextSheetTitle(deckRef.current) } } : e)) }; stopEditing(); apply((d) => ({ ...d, slides: [...d.slides.slice(0, si + 1), s, ...d.slides.slice(si + 1)] })); setSi(si + 1); setSel([]); const g = s.els.find((e) => e.kind === "generator" || e.kind === "worksheet"); if (g) setGenerator(g as GeneratorElement); const q = s.els.find((e) => ["questions", "practice", "depth", "grid"].includes(e.kind)); if (q) void openQuestions(q); };
  const moveSlide = (d: number) => { const j = si + d; if (j < 0 || j >= deck.slides.length) return; apply((x) => { const ss = [...x.slides]; [ss[si], ss[j]] = [ss[j], ss[si]]; return { ...x, slides: ss }; }); setSi(j); };
  const deleteAt = (i: number) => { if (deck.slides.length < 2) return; stopEditing(); apply((d) => ({ ...d, slides: d.slides.filter((_, k) => k !== i) })); setSi(i <= si ? Math.max(0, si - 1) : si); setSel([]); };
  const duplicateAt = (i: number) => { stopEditing(); apply((d) => ({ ...d, slides: [...d.slides.slice(0, i + 1), reIdSlide(d.slides[i]), ...d.slides.slice(i + 1)] })); setSi(i + 1); setSel([]); };
  /** Drag in the slide strip: the open slide stays open wherever it ends up. */
  const reorderSlide = (from: number, to: number) => { const next = moveIndex(deck.slides, from, to); apply((d) => ({ ...d, slides: moveIndex(d.slides, from, to) })); setSi(next.findIndex((s) => s.id === slide.id)); };
  /** From the list of what is on the slide: select it (Shift adds or removes). */
  const pickFromList = (id: string, add: boolean) => {
    stopEditing();
    setSel(cur => add ? toggleObject(slide.els, cur, id) : [id]);
  };
  /** One layer step for one element, from the list (+1 is nearer the front). */
  const layerOne = (id: string, dir: 1 | -1) => setSlide((s) => {
    const i = s.els.findIndex((e) => e.id === id), j = i + dir;
    return i < 0 || j < 0 || j >= s.els.length ? s : { ...s, els: moveIndex(s.els, i, j) };
  });

  const copy = (what: Clip) => { try { localStorage.setItem(CLIP_KEY, JSON.stringify(what)); setStatus(what.slide ? "Copied the slide" : `Copied ${what.els?.length === 1 ? "the element" : `${what.els?.length} elements`}`); } catch { /* ignore */ } };
  const paste = () => {
    let clip: Clip = {};
    try { clip = JSON.parse(localStorage.getItem(CLIP_KEY) ?? "{}") as Clip; } catch { /* ignore */ }
    const els = clip.els ?? (clip.el ? [clip.el] : []);
    if (els.length) addEls(copyObjects(els, () => uid(slide.id)));
    else if (clip.slide) addSlide(reIdSlide(clip.slide));
  };

  // ── adding ──
  const centre = (w2: number, h2: number) => ({ x: snap((CANVAS_W - w2) / 2, false), y: snap((CANVAS_H - h2) / 2, false), w: w2, h: h2 });
  const addText = () => { const el: DeckElement = { id: uid(slide.id), kind: "text", ...centre(800, 80), text: "New text", size: 56, colour: INK }; addEls([el]); setTimeout(() => startEditing(el.id, true), 0); };
  const BASIC: { label: string; icon: ReactNode; note?: string; run: () => void }[] = [
    { label: "Text", icon: <Type size={16} />, note: "A text box, ready to type into", run: addText },
    { label: "Equation", icon: <Sigma size={16} />, note: "Fractions, powers, roots: built visually", run: () => setEquation({ mode: "new", latex: "" }) },
    { label: "Image", icon: <ImageIcon size={16} />, note: "A picture from a file (or paste or drop one onto the slide)", run: () => fileRef.current?.click() },
  ];
  const SHAPES: { label: string; icon: ReactNode; note?: string; run: () => void }[] = [
    { label: "Rectangle", icon: <Square size={16} />, run: () => addEls([{ id: uid(slide.id), kind: "shape", shape: "rect", ...centre(400, 250), fill: "#dbeafe", stroke: "#1e3a8a", strokeWidth: 4, radius: 16 }]) },
    { label: "Ellipse", icon: <Circle size={16} />, run: () => addEls([{ id: uid(slide.id), kind: "shape", shape: "ellipse", ...centre(300, 300), fill: "#ede9fe", stroke: "#7c3aed", strokeWidth: 4 }]) },
    { label: "Line", icon: <Minus size={16} />, run: () => addEls([{ id: uid(slide.id), kind: "line", x: 600, y: 450, w: 400, h: 0, colour: INK, width: 6 }]) },
    { label: "Arrow", icon: <MoveUpRight size={16} />, run: () => addEls([{ id: uid(slide.id), kind: "line", x: 600, y: 450, w: 400, h: 0, colour: INK, width: 6, arrow: true }]) },
  ];
  const QUESTION_PIECES = ["Skill practice", "Question grid", "Generator question", "Book activity"];
  const PIECES: { label: string; icon: ReactNode; note?: string; run: () => void }[] = [
    { label: "Skill practice", icon: <MessagesSquare size={16} />, run: () => { const el: DeckElement = { id: uid(slide.id), kind: "questions", x: 24, y: 24, w: 1552, h: 852, items: [] }; setQuestion({ pending: el, id: el.id, items: [], grid: false }); } },
    { label: "Question grid", icon: <LayoutGrid size={16} />, run: () => { const el: DeckElement = { id: uid(slide.id), kind: "grid", x: 100, y: 190, w: 1400, h: 660, bank: [], items: [], cols: 2 }; setQuestion({ pending: el, id: el.id, items: [], grid: true }); } },
    { label: "Generator question", icon: <Dices size={16} />, run: () => setGenerator({ id: uid(slide.id), kind: "generator", x: 24, y: 24, w: 1552, h: 852, tool: deck.tool ?? GENERATOR_TOOLS[0][0], preset: { level: "level1" }, seed: 1 }) },
    { label: "Book activity", icon: <BookOpen size={16} />, run: () => setGenerator({ id: uid(slide.id), kind: "worksheet", x: 100, y: 170, w: 1400, h: 690, tool: deck.tool ?? GENERATOR_TOOLS[0][0], preset: { level: "level1" }, count: 12, cols: 3, seed: 1 }) },
    { label: "Ratio table", icon: <Table2 size={16} />, note: "Quantities across the top, a row per step, the factor between rows.", run: () => addEls([{ id: uid(slide.id), kind: "ratioTable", ...centre(1000, 420), table: { headers: ["Red", "Blue"], given: 1, rows: [["3", "2"], ["6", "4"], ["12", "8"]], operations: ["\\times 2", "\\times 2"] }, fill: "filled", size: 56 }]) },
    { label: "Number grid", icon: <LayoutGrid size={16} />, note: "1 to 100: tap to scribble, finish a times table in one click, or build the sieve click by click.", run: () => addEls([{ id: uid(slide.id), kind: "numberGrid", ...centre(760, 800), fill: "structure" }]) },
    { label: "Venn diagram", icon: <Table2 size={16} />, note: "A box with two circles and cards to drag: words, numbers or prime tiles. Cards can appear one per click, then the HCF and LCM lines.", run: () => addEls([{ id: uid(slide.id), kind: "venn", ...centre(1000, 680), left: "Left rule", right: "Right rule", cards: [{ text: "12" }, { text: "18" }, { text: "30" }] }]) },
    { label: "Factor tree", icon: <Table2 size={16} />, note: "A number splits in two until every branch ends in a circled prime; one split per click.", run: () => addEls([{ id: uid(slide.id), kind: "factorTree", ...centre(1300, 640), tree: autoTree(20), fill: "filled", staged: true }]) },
    { label: "Area model", icon: <LayoutGrid size={16} />, note: "A grid for multiplying by partitioning: one number across the top, one down the side, every box its row part times its column part.", run: () => addEls([{ id: uid(slide.id), kind: "areaModel", ...centre(1300, 720), across: [10, 2], down: [20, 1], fill: "filled", staged: true, stages: ["across", "down", "products", "values", "total"] }]) },
    { label:"Quadratic graph",icon:<Table2 size={16}/>,note:"Sketch a parabola.",run:()=>addEls([{id:uid(slide.id),kind:"quadratic",...centre(900,700),model:{...quadraticDefault},staged:true}]) },
    { label:"Overlapping inequalities",icon:<Table2 size={16}/>,note:"Shade a common region.",run:()=>addEls([{id:uid(slide.id),kind:"region",...centre(900,700),model:{...regionDefault},staged:true}]) },
    { label:"Triangle angles",icon:<Table2 size={16}/>,note:"Find a missing angle.",run:()=>addEls([{id:uid(slide.id),kind:"triangle",...centre(750,700),model:{...triangleDefault},staged:true}]) },
    { label:"Place value",icon:<Table2 size={16}/>,note:"Multiply or divide by powers of 10.",run:()=>addEls([{id:uid(slide.id),kind:"placeValue",...centre(1200,620),value:"4.07",power:2,fill:"filled",staged:true}]) },
    { label: "Number line", icon: <Table2 size={16} />, note: "A number line from 0 with jumps, one per click: repeated addition.", run: () => addEls([{ id: uid(slide.id), kind: "numberLine", ...centre(1500, 600), jumps: repeatedJumps(3, 12), fill: "filled", staged: true }]) },
    { label: "Bar model", icon: <BarChartHorizontal size={16} />, note: "Boxes in coloured parts, with braces for the parts and the total.", run: () => addEls([{ id: uid(slide.id), kind: "bar", ...centre(1200, 420), bar: { parts: [], rows: [{ name: "Red", units: 3 }, { name: "Blue", units: 2 }], sideBrace: { label: "total: 5 parts" } }, fill: "filled", size: 64 }]) },
    { label: "Board", icon: <Table2 size={16} />, run: () => addEls([{ id: uid(slide.id), kind: "board", ...centre(1000, 400), grid: { head: ["", ""], given: 1, rows: [["", ""], ["", ""], ["", ""]] }, fill: "filled", size: 46 }]) },
  ];


  const onImage = async (file: File | undefined) => {
    if (!file) return;
    try {
      const img = await readImage(file);
      const k = Math.min(1, 800 / img.w, 600 / img.h);
      addEls([{ id: uid(slide.id), kind: "image", src: img.src, ...centre(Math.round(img.w * k), Math.round(img.h * k)) }]);
    } catch { setStatus("That file could not be read as an image"); }
  };

  const exportDeck = async () => {
    const portable = await materializeDeck(deckRef.current, bankQuestion);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(portable, null, 2)], { type: "application/json" }));
    a.download = `${deck.id}.deck.json`; a.click(); URL.revokeObjectURL(a.href);
  };
  useEffect(() => { let on = true; void fetchPublishedIndex().then((d) => { if (on) setPublished(d ? d[start.id] ?? null : undefined); }); return () => { on = false; }; }, [start.id]);
  const publish = async () => {
    setPublishNote("Publishing…");
    const portable = await materializeDeck(deckRef.current, bankQuestion);
    const result = await publishDeck({ ...portable, updatedAt: new Date().toISOString() });
    if (result.ok) { setPublished(result.entry ?? null); setPublishNote(`Published: ${portable.slides.length} slides, read-only for everyone`); }
    else setPublishNote(`Not published: ${result.message}`);
  };
  const unpublish = async () => {
    const result = await unpublishDeck(deckRef.current.id);
    if (result.ok) { setPublished(null); setPublishNote("Taken down: no longer published"); } else setPublishNote(`Not taken down: ${result.message}`);
  };
  const importSlides = async (file: File | undefined) => {
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text()) as DeckDef;
      if (!Array.isArray(raw.slides) || !raw.slides.every((s) => Array.isArray(s.els) && typeof s.family === "string" && s.family in FAMILY_STYLE)) throw new Error();
      const d = withBriefs(await materializeDeck(raw, bankQuestion));
      if (!Array.isArray(d.slides)) throw new Error();
      apply((x) => ({ ...x, slides: [...x.slides, ...d.slides.map(reIdSlide)] }));
      setStatus(`Added ${d.slides.length} slides from ${d.title ?? "the file"}`);
    } catch { setStatus("That file is not a deck"); }
  };

  // ── pointer: select, move, resize, select-by-box ──
  const toCanvas = (e: { clientX: number; clientY: number }) => {
    const r = canvasRef.current?.getBoundingClientRect();
    return r ? { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale } : { x: 0, y: 0 };
  };
  // ── zoom: two fingers pinch and pan the slide (Ctrl + scroll and the buttons too), so a starter's box can be made large to write in ──
  // The slide is drawn larger inside a scrolling area (not magnified as a picture), so drawing, dragging and the handles keep working
  // at the new size. A touch screen with a stylus: the pen writes and one finger pans; with no stylus one finger writes.
  const ZOOM_MIN = 0.3, ZOOM_MAX = 6;                              // 100% is the whole slide fitted to the window
  const touches = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d0: number; z0: number; u: { x: number; y: number } } | null>(null);
  const focus = useRef<{ u: { x: number; y: number }; at: { x: number; y: number } } | null>(null);
  const penSeen = useRef(false);
  // Palm rejection: with the Pen on, a hand resting on the screen must do nothing. A contact is a palm when it is large, or when it lands
  // while the stylus is touching or hovering (or just was); such contacts are swallowed here and never reach the slide.
  const lastPenAt = useRef(0);
  const palms = useRef(new Set<number>());
  const PALM_SIZE = 32, PALM_WINDOW_MS = 800;                  // css px; a finger tip is about 10 to 20
  const isPalm = (e: React.PointerEvent) => Math.max(e.width, e.height) > PALM_SIZE || performance.now() - lastPenAt.current < PALM_WINDOW_MS;
  /** Zoom to `z`, keeping the slide point `u` under the screen point `at`. */
  const [focusTick, setFocusTick] = useState(0);                    // changes on every zoom or pan, so the scroll below runs even when the zoom itself stays the same (two fingers panning)
  const zoomKeeping = (z: number, u: { x: number; y: number }, at: { x: number; y: number }) => { focus.current = { u, at }; setZoom(Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z))); setFocusTick((t) => t + 1); };
  const unitAt = (cx: number, cy: number) => { const r = canvasRef.current?.getBoundingClientRect(); return r ? { x: (cx - r.left) / scale, y: (cy - r.top) / scale } : { x: 0, y: 0 }; };
  useLayoutEffect(() => {                                           // once the new size is drawn, scroll so the point stays under the fingers
    const f = focus.current, st = stageRef.current, r = canvasRef.current?.getBoundingClientRect();
    if (!f || !st || !r) return;
    focus.current = null;
    st.scrollLeft += r.left + f.u.x * scale - f.at.x; st.scrollTop += r.top + f.u.y * scale - f.at.y;
  }, [zoom, scale, focusTick]);
  const zoomBy = (factor: number) => { const st = stageRef.current?.getBoundingClientRect(); if (!st) return; const at = { x: st.left + st.width / 2, y: st.top + st.height / 2 }; zoomKeeping(zoom * factor, unitAt(at.x, at.y), at); };
  const zoomFit = () => { setZoom(1); stageRef.current?.scrollTo({ left: 0, top: 0 }); };
  const zoomApi = useRef({ zoom, unitAt, zoomKeeping }); zoomApi.current = { zoom, unitAt, zoomKeeping };
  useEffect(() => {                                                 // Ctrl + scroll (and a trackpad pinch, which arrives as the same) zooms at the pointer
    const el = stageRef.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const a = zoomApi.current;
      a.zoomKeeping(a.zoom * Math.exp(-e.deltaY * 0.003), a.unitAt(e.clientX, e.clientY), { x: e.clientX, y: e.clientY });
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  const touchDown = (e: React.PointerEvent) => {
    if (e.pointerType === "pen") { penSeen.current = true; lastPenAt.current = performance.now(); }
    if (e.pointerType !== "touch") return;
    if (pen && isPalm(e)) { palms.current.add(e.pointerId); e.stopPropagation(); return; }
    touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.current.size === 2) {                               // a second finger: this is a pinch, so drop whatever the first finger had begun
      const [a, b] = [...touches.current.values()];
      pinch.current = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: zoom, u: unitAt((a.x + b.x) / 2, (a.y + b.y) / 2) };
      inking.current = null; showLive(null);
      const d = drag.current; drag.current = null; setMarquee(null); setGuides([]);
      if (d?.mode === "move" && d.copyOnDrag) setSel(d.previous ?? []);
      if (d && d.mode !== "marquee" && d.moved) { deckRef.current = d.before; setDeck(d.before); }
      e.stopPropagation();
    }
  };
  const touchMove = (e: React.PointerEvent) => {
    if (e.pointerType === "pen") lastPenAt.current = performance.now();          // hovering counts, so a palm that lands next to the pen is caught
    if (palms.current.has(e.pointerId)) { e.stopPropagation(); return; }
    const was = touches.current.get(e.pointerId);
    if (e.pointerType !== "touch" || !was) return;
    touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && touches.current.size >= 2) {
      const [a, b] = [...touches.current.values()];
      zoomKeeping(pinch.current.z0 * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.current.d0), pinch.current.u, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      e.stopPropagation();
    } else if (pen && penSeen.current && touches.current.size === 1) {            // with a stylus in use, one finger pans
      const st = stageRef.current;
      if (st) { st.scrollLeft -= e.clientX - was.x; st.scrollTop -= e.clientY - was.y; }
      e.stopPropagation();
    }
  };
  const touchUp = (e: React.PointerEvent) => {
    if (palms.current.delete(e.pointerId)) { e.stopPropagation(); return; }
    touches.current.delete(e.pointerId);
    if (touches.current.size < 2) pinch.current = null;
  };

  // ── the Pen: hand-writing saved with the slide (one full-slide "ink" layer per slide) ──
  const [pen, setPen] = useState<{ colour: string; width: number; erase: boolean } | null>(null);
  const [liveStroke, setLiveStroke] = useState<InkStroke | null>(null);
  const liveRef = useRef<InkStroke | null>(null);
  const inking = useRef<{ erasedFrom: DeckDef | null } | null>(null);
  const showLive = (s: InkStroke | null) => { liveRef.current = s; setLiveStroke(s); };
  const inkOf = (sl: Slide) => sl.els.find((e): e is Extract<DeckElement, { kind: "ink" }> => e.kind === "ink");
  const addStroke = (st: InkStroke) => apply((d) => mapSlide(d, (sl) => {
    const ink = inkOf(sl);
    return ink ? { ...sl, els: sl.els.map((e) => (e === ink ? { ...ink, strokes: [...ink.strokes, st] } : e)) }
      : { ...sl, els: [...sl.els, { id: `${sl.id}-ink`, kind: "ink", x: 0, y: 0, w: CANVAS_W, h: CANVAS_H, strokes: [st] }] };
  }));
  const eraseAt = (x: number, y: number) => live((d) => mapSlide(d, (sl) => {
    const ink = inkOf(sl);
    if (!ink) return sl;
    const kept = ink.strokes.filter((s) => !strokeTouches(s, x, y, 22));
    if (kept.length === ink.strokes.length) return sl;
    return { ...sl, els: kept.length ? sl.els.map((e) => (e === ink ? { ...ink, strokes: kept } : e)) : sl.els.filter((e) => e !== ink) };
  }));
  const penDown = (e: React.PointerEvent) => {
    if (!pen) return;
    e.stopPropagation();                                          // with the Pen on, nothing under it may react (no box-select, no deselect)
    if (pinch.current || (e.pointerType === "touch" && penSeen.current)) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const p = toCanvas(e);
    if (pen.erase) { inking.current = { erasedFrom: deckRef.current }; eraseAt(p.x, p.y); }
    else { inking.current = { erasedFrom: null }; showLive({ c: pen.colour, w: pen.width, p: [Math.round(p.x), Math.round(p.y)] }); }
  };
  const penMove = (e: React.PointerEvent) => {
    if (!pen || !inking.current || pinch.current) return;
    const p = toCanvas(e);
    if (inking.current.erasedFrom) { eraseAt(p.x, p.y); return; }
    const s = liveRef.current;
    if (!s) return;
    const x = Math.round(p.x), y = Math.round(p.y);
    if (Math.hypot(x - s.p[s.p.length - 2], y - s.p[s.p.length - 1]) < 3) return;       // closer than 3 units adds nothing
    showLive({ ...s, p: [...s.p, x, y] });
  };
  const penUp = () => {
    const i = inking.current; inking.current = null;
    if (!i) return;
    if (i.erasedFrom) { if (deckRef.current !== i.erasedFrom) record(i.erasedFrom); return; }
    const s = liveRef.current; showLive(null);
    if (s) addStroke(s);
  };
  useEffect(() => {
    if (!pen) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setPen(null); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [pen]);

  const pressElement = (e: React.PointerEvent, el: DeckElement) => {
    e.stopPropagation();
    if (editing === el.id || e.button !== 0) return;
    e.preventDefault();
    stopEditing();
    if (painter) {
      const styled = paintFormat(painter, el);
      if (styled !== el) {
        setEl(el.id, styled);
        setSel([el.id]);
        setPainter(null);
      }
      return;
    }
    const copyOnDrag = e.ctrlKey || e.metaKey;
    const additive = e.shiftKey || copyOnDrag;
    const next = additive ? toggleObject(slide.els, sel, el.id)
      : selSet.has(el.id) ? [...selSet] : selectionIds(slide.els, [el.id]);
    setSel(next);
    if (!copyOnDrag && !next.includes(el.id)) return;
    const ids = copyOnDrag ? (selSet.has(el.id) ? selSet : new Set(selectionIds(slide.els, [el.id]))) : new Set(next);
    if (slide.els.some(item => ids.has(item.id) && item.positionLocked)) {
      if (!additive && next.length === 1 && el.kind === "text") startEditing(el.id, false, e);
      return;
    }
    drag.current = { mode: "move", copyOnDrag, previous: sel, selectId: !additive && next.length > 1 ? el.id : undefined, editId: el.kind === "text" && !additive && next.length === 1 && e.button === 0 ? el.id : undefined, x0: e.clientX, y0: e.clientY, origs: slide.els.filter((x) => ids.has(x.id)), before: deck, moved: false };
  };
  const pressHandle = (e: React.PointerEvent, el: Rect, mode: Handle) => {
    e.stopPropagation(); e.preventDefault();
    drag.current = { mode, x0: e.clientX, y0: e.clientY, orig: el, origs: chosen, before: deck, moved: false };
  };
  const pressCanvas = (e: React.PointerEvent) => {
    e.stopPropagation();
    stopEditing();
    const p = toCanvas(e);
    if (e.button !== 0) return;
    setPainter(null);
    const base = e.shiftKey ? [...selSet] : [];
    setSel(base);
    drag.current = { mode: "marquee", cx: p.x, cy: p.y, base };
  };

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const d = drag.current; if (!d) return;
      if (d.mode === "marquee") {
        const p = toCanvas(e);
        const r = { x: Math.min(d.cx, p.x), y: Math.min(d.cy, p.y), w: Math.abs(p.x - d.cx), h: Math.abs(p.y - d.cy) };
        setMarquee(r);
        const hit = deckRef.current.slides.find((s) => s.id === slide.id)?.els.filter((el) => el.kind !== "ink" && intersects(bbox(el), r)).map((el) => el.id) ?? [];
        setSel([...new Set([...d.base, ...hit])]);
        return;
      }
      let dx = (e.clientX - d.x0) / scale, dy = (e.clientY - d.y0) / scale;
      if (!d.moved && Math.hypot(dx, dy) * scale < 3) return;
      if (d.mode === "move" && d.copyOnDrag && !d.moved) {
        const copies = copyObjects(d.origs, () => uid(slide.id));
        d.origs = copies;
        setSel(copies.map(el => el.id));
        live(deck => mapSlide(deck, sl => ({ ...sl, els: [...sl.els, ...copies] })));
      }
      d.moved = true;
      const free = e.altKey, thr = GUIDE_PX / scale;
      if (d.mode === "move") {
        const lock = e.shiftKey ? (Math.abs(dx) >= Math.abs(dy) ? "y" : "x") : null;
        if (lock === "y") dy = 0;
        if (lock === "x") dx = 0;
        const box = unionBox(d.origs.map(bbox));
        const moved = { ...box, x: box.x + dx, y: box.y + dy };
        const s = free ? { dx: 0, dy: 0, guides: [] as Guide[] } : snapBox(moved, snapTargets(slide.els, new Set(d.origs.map((o) => o.id))), thr);
        const gx = lock === "x" ? 0 : s.guides.some((g) => g.axis === "x") ? s.dx : free ? 0 : snap(moved.x, false) - moved.x;
        const gy = lock === "y" ? 0 : s.guides.some((g) => g.axis === "y") ? s.dy : free ? 0 : snap(moved.y, false) - moved.y;
        setGuides(s.guides.filter(g => g.axis !== lock));
        const byId = new Map(d.origs.map((o) => [o.id, o]));
        live((x) => mapSlide(x, (sl) => ({ ...sl, els: sl.els.map((el) => { const o = byId.get(el.id); return o ? { ...el, x: Math.round(o.x + dx + gx), y: Math.round(o.y + dy + gy) } : el; }) })));
        return;
      }
      // resizing: snap whichever edges (or line end) are moving
      const o = d.orig, t = snapTargets(slide.els, new Set(d.origs.map(el => el.id)));
      const g: Guide[] = [];
      const sx = (v: number) => { if (free) return Math.round(v); const r = snapEdge(v, t.xs, thr); if (r.at !== null) { g.push({ axis: "x", at: r.at }); return r.v; } return snap(v, false); };
      const sy = (v: number) => { if (free) return Math.round(v); const r = snapEdge(v, t.ys, thr); if (r.at !== null) { g.push({ axis: "y", at: r.at }); return r.v; } return snap(v, false); };
      let patch: Partial<DeckElement>;
      if (d.mode === "p1") { const x = sx(o.x + dx), y = sy(o.y + dy); patch = { x, y, w: o.x + o.w - x, h: o.y + o.h - y }; }
      else if (d.mode === "p2") patch = { w: sx(o.x + o.w + dx) - o.x, h: sy(o.y + o.h + dy) - o.y };
      else {
        const m = d.mode, min = 20;
        let L = o.x, R = o.x + o.w, T = o.y, B = o.y + o.h;
        if (m.includes("w")) L = Math.min(sx(L + dx), R - min);
        if (m.includes("e")) R = Math.max(sx(R + dx), L + min);
        if (m === "n" || m === "ne" || m === "nw") T = Math.min(sy(T + dy), B - min);
        if (m === "s" || m === "se" || m === "sw") B = Math.max(sy(B + dy), T + min);
        const keepRatio = d.origs.length > 1 || d.origs[0].kind === "image";
        if (m.length === 2 && o.w && o.h && keepRatio !== e.shiftKey) {
          const { w: W, h: H } = proportionalSize(o, R - L, B - T);
          if (m.includes("w")) L = R - W; else R = L + W;
          if (m.includes("n")) T = B - H; else B = T + H;
        }
        const visibleGuides = g.filter(line => (line.axis === "x" ? [L, R] : [T, B]).includes(line.at));
        setGuides(visibleGuides);
        if (d.origs.length > 1) {
          const scaled = resizeSelection(d.origs, o, { x: L, y: T, w: R - L, h: B - T });
          const updates = new Map(scaled.map(el => [el.id, el]));
          live(deck => mapSlide(deck, sl => ({ ...sl, els: sl.els.map(el => updates.get(el.id) ?? el) })));
          return;
        }
        patch = { x: L, y: T, w: R - L, h: B - T };
      }
      if (d.mode === "p1" || d.mode === "p2") setGuides(g);
      live((x) => patchEl(x, d.origs[0].id, patch));
    };
    const up = () => {
      const d = drag.current; drag.current = null;
      setGuides([]); setMarquee(null);
      if (d && d.mode !== "marquee" && d.moved) record(d.before);
      else if (d?.mode === "move" && d.selectId) setSel([d.selectId]);
      else if (d?.mode === "move" && d.editId) startEditing(d.editId, false, { clientX: d.x0, clientY: d.y0 });
    };
    const cancel = () => {
      const d = drag.current;
      if (!d) return;
      drag.current = null;
      setMarquee(null); setGuides([]);
      if (d.mode === "move" && d.copyOnDrag) setSel(d.previous ?? []);
      if (d.mode === "marquee") setSel(d.base);
      else if (d.moved) { deckRef.current = d.before; setDeck(d.before); }
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drag.current) { e.preventDefault(); e.stopImmediatePropagation(); cancel(); }
    };
    window.addEventListener("keydown", escape, true);
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", cancel);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("blur", cancel);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  });   // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: re-bound every render so it always sees the current slide and scale

  // ── keys ──
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,select,[contenteditable],math-field")) return;
      if (pickingRepresentation || question || equation || generator || keys || lessonMap || context) return;
      const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
      if (e.key === "Escape" && painter) { setPainter(null); return; }
      if (mod && one?.kind === "text" && (k === "b" || k === "i" || k === "u")) {
        e.preventDefault(); toggleMark(k === "b" ? "bold" : k === "i" ? "italic" : "underline"); return;
      }
      if (mod && k === "z") { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
      if (mod && k === "y") { e.preventDefault(); redo(); return; }
      if (e.key === "?" && !mod) { e.preventDefault(); setKeys(true); return; }
      if (e.key === "\\" && !mod) { e.preventDefault(); const show = !(leftOpen || rightOpen); setLeftOpen(show); setRightOpen(show); return; }
      if (mod && k === "a") { e.preventDefault(); setSel(slide.els.map((x) => x.id)); return; }
      if (chosen.length) {
        if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault();
          const r = canvasRef.current?.getBoundingClientRect();
          const box = unionBox(chosen.map(bbox));
          setContext({ x: (r?.left ?? 0) + box.x * scale, y: (r?.top ?? 0) + box.y * scale });
          return;
        }
        if (mod && k === "g") { e.preventDefault(); if (e.shiftKey) ungroupSelection(); else groupSelection(); return; }
        if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); deleteSel(); }
        else if (mod && k === "d") { e.preventDefault(); duplicateSel(); }
        else if (mod && k === "c") { e.preventDefault(); copy({ els: chosen }); }
        else if (e.key === "Escape") setSel([]);
        else if (e.key === "Enter" && one?.kind === "text") { e.preventDefault(); startEditing(one.id); }
        else if (e.key.startsWith("Arrow")) {
          e.preventDefault();
          if (locked) return;
          const step = e.shiftKey ? 1 : SNAP;
          const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0, dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
          setSlide((s) => ({ ...s, els: s.els.map((el) => (selSet.has(el.id) ? { ...el, x: el.x + dx, y: el.y + dy } : el)) }));
        }
      } else if (e.key === "PageDown") goSlide(si + 1);
      else if (e.key === "PageUp") goSlide(si - 1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });   // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: re-bound every render so it always sees the current slide and selection

  // Paste: a picture on the clipboard (a screenshot, a copied image) becomes an image element; otherwise the copied elements or slide.
  // This is the paste event, not the Ctrl+V key, so the browser hands over the clipboard's files.
  useEffect(() => {
    const h = (e: ClipboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,select,[contenteditable],math-field")) return;
      if (question || equation) return;
      const file = [...(e.clipboardData?.files ?? [])].find((f) => f.type.startsWith("image/"));
      e.preventDefault();
      if (file) void onImage(file); else paste();
    };
    window.addEventListener("paste", h);
    return () => window.removeEventListener("paste", h);
  });   // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: re-bound every render so it always sees the current slide

  const handles = (el: Rect) => {
    const pts = one?.kind === "line"
      ? [["p1", el.x, el.y], ["p2", el.x + el.w, el.y + el.h]] as const
      : ([["nw", 0, 0], ["n", 0.5, 0], ["ne", 1, 0], ["e", 1, 0.5], ["se", 1, 1], ["s", 0.5, 1], ["sw", 0, 1], ["w", 0, 0.5]] as const).map(([m, fx, fy]) => [m, el.x + el.w * fx, el.y + el.h * fy] as const);
    const r = 11 / scale;
    return pts.filter(([m]) => m.startsWith("p") || (el.w || !/[ew]/.test(m)) && (el.h || !/[ns]/.test(m)))
      .map(([m, x, y]) => (
      <div key={m} data-resize={m} onPointerDown={e => pressHandle(e, el, m)}
        style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, display: "grid", placeItems: "center",
          cursor: m.startsWith("p") ? "crosshair" : `${m}-resize`, touchAction: "none", zIndex: 10 }}>
        <div style={{ width: 10 / scale, height: 10 / scale, borderRadius: 3 / scale, background: "white", border: `${1.5 / scale}px solid #2563eb` }} />
      </div>
    ));
  };

  const hist = { canUndo: past.current.length > 0 || !!editStart.current && editStart.current !== deck, canRedo: future.current.length > 0 };
  const group = chosen.length > 1 ? unionBox(chosen.map(bbox)) : null;

  const present = () => { stopEditing(); onPresent(deckRef.current, si); };
  const openThread = () => { stopEditing(); setLessonMap(true); };
  /** The layouts a new slide can start from, grouped by kind (New slide in the toolbar, Add slide under the strip). */
  const slideLayouts = (close: () => void, pick: (l: (typeof LAYOUTS)[number]) => void = (l) => addSlide(l.make(uid("slide"))), withExtras = true) => (
    <>
      {withExtras && <MenuItem icon={<LayoutGrid size={14}/>} label="Representations" note="Browse diagrams and saved presets" onClick={()=>{close();setPickingRepresentation(true);}}/>}
      <LayoutChooser pick={(layout) => { close(); pick(layout); }}
        templates={withExtras ? loadTemplates() : []}
        insert={slide => { close(); addSlide(reIdSlide(slide)); }}
        remove={name => { removeTemplate(name); close(); }} />
      {withExtras && <>
        <MenuDivider /><MenuItem icon={<ClipboardPaste size={14} />} label="Paste a copied slide" onClick={() => { close(); paste(); }} />
      </>}
    </>
  );
  const iconOn = (b: boolean) => (b ? "!bg-blue-50 !text-blue-800 ring-1 ring-blue-200" : "");
  const colourMenu = (label: string, value: string | undefined, onChange: (c: string | undefined) => void, none = false, icon?: ReactNode) => (
    <Menu label={label} title={label} button={<>{icon}<span className="h-4 w-4 rounded border border-slate-300" style={{ background: value ?? "transparent" }} /></>}>
      {() => <div className="p-2"><div className="mb-1.5 text-xs font-semibold text-slate-500">{label}</div><Swatches value={value} none={none} onChange={onChange} /></div>}
    </Menu>
  );
  const sizeField = (value: number, onChange: (n: number) => void) => (
    <div className="flex h-9 shrink-0 items-center rounded-lg border border-slate-300" title="Text size">
      <button className="h-full rounded-l-lg px-1.5 text-slate-600 hover:bg-slate-100" aria-label="Smaller" onClick={() => onChange(Math.max(12, value - sizeStep(value)))}><Minus size={14} /></button>
      <input key={Math.round(value)} type="number" aria-label="Size" defaultValue={Math.round(value)} min={12}
        onFocus={e => e.target.select()}
        onKeyDown={e => {
          if (e.key === "Escape") e.currentTarget.value = String(Math.round(value));
          if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
        }}
        onBlur={e => {
          const n = e.target.valueAsNumber;
          if (Number.isFinite(n) && n >= 12 && n !== Math.round(value)) onChange(n);
          else e.target.value = String(Math.round(value));
        }}
        className={`h-full w-11 border-x border-slate-200 text-center text-sm tabular-nums focus:outline-none ${value < MIN_TEXT ? "text-amber-700" : "text-slate-800"}`} />
      <button className="h-full rounded-r-lg px-1.5 text-slate-600 hover:bg-slate-100" aria-label="Bigger" onClick={() => onChange(value + sizeStep(value))}><Plus size={14} /></button>
    </div>
  );
  /** The text size control for what is selected. Its number is what is on screen (the automatic fit while Auto is on); pressing bigger or
   *  smaller, or typing, takes over by hand from that size, and Auto hands it back to the fit. */
  const sized = one && SIZED_KINDS.has(one.kind) ? (one as DeckElement & { size?: number; fixed?: boolean }) : null;
  const answerMode = answerView && !!sized && (sized.kind === "worksheet" || sized.kind === "grid");
  const sized2 = sized as (typeof sized & { answerSize?: number; answerFixed?: boolean }) | null;
  const isFixed = sized2 ? (answerMode ? !!sized2.answerFixed : !!sized2.fixed) : false;
  const sizeNow = sized2 ? (answerMode
    ? (sized2.answerFixed || shownAnswerSize === undefined ? sized2.answerSize ?? DEFAULT_SIZE[sized2.kind] ?? 46 : shownAnswerSize)
    : (sized2.fixed || shownSize === undefined ? sized2.size ?? DEFAULT_SIZE[sized2.kind] ?? 46 : shownSize)) : 0;
  const setSize = (n: number) => {
    if (one?.kind === "text") {
      const patch = formatText(one, textRange, { size: n });
      setEl(one.id, { ...patch, fixed: true });
      if (editingEl) restoreSelection(textRange);
      return;
    }
    if (sized2) setEl(sized2.id, (answerMode ? { answerSize: n, answerFixed: true } : sized2.kind === "bar" ? { size: n } : { size: n, fixed: true }) as Partial<DeckElement>); };
  // Turning Auto off keeps the size on screen: the number that was shown becomes the hand-set size, so nothing jumps and the box and the number agree.
  const toggleAuto = () => {
    if (!sized2) return;
    const now = Math.round(sizeNow);
    setEl(sized2.id, (answerMode ? (sized2.answerFixed ? { answerFixed: false } : { answerFixed: true, answerSize: now })
      : (sized2.fixed ? { fixed: false } : { fixed: true, size: now })) as Partial<DeckElement>);
  };
  const answerToggle = hasAnswers && (
    <div className="flex h-9 shrink-0 items-center rounded-lg border border-slate-300 p-0.5 text-sm" role="group" aria-label="Show on the slide" title="Switch the slide between its questions and its answers, to set the size of each">
      {([[false, "Questions"], [true, "Answers"]] as const).map(([v, label]) => (
        <button key={label} aria-pressed={answerView === v} onClick={() => setAnswerView(v)} className={`h-full rounded-md px-2 font-semibold ${answerView === v ? "bg-blue-50 text-blue-800 ring-1 ring-blue-200" : "text-slate-600 hover:bg-slate-100"}`}>{label}</button>
      ))}
    </div>
  );
  const sizeControl = sized && (
    <>
      {sizeField(textRange.start !== textRange.end ? activeStyle.size ?? sizeNow : sizeNow, setSize)}
      {sized.kind !== "bar" && <button className={`${toolBtn} ${iconOn(!isFixed)}`} title="Auto: fit the text to its box. Pressing bigger or smaller (or typing a size) sets it by hand instead." aria-pressed={!isFixed}
        onClick={toggleAuto}>Auto</button>}
    </>
  );
  const alignButtons = (value: "left" | "center" | "right", onChange: (a: "left" | "center" | "right") => void) =>
    ([["left", <AlignLeft size={16} />, "Align left"], ["center", <AlignCenter size={16} />, "Centre"], ["right", <AlignRight size={16} />, "Align right"]] as const).map(([a, icon, t]) => (
      <button key={a} className={`${toolBtn} ${iconOn(value === a)}`} title={t} aria-label={t} aria-pressed={value === a} onClick={() => onChange(a)}>{icon}</button>
    ));

  // ── the menus that used to be a bar of their own: File and View now sit in the tab row, Edit and Slide on Home, Layout on Design ──
  const menuFile = (
    <Menu bare button="File" title="Export, import, reset">
      {(close) => (
        <>
          <div className="p-1">
            <input value={deck.title} onChange={(e) => apply((d) => ({ ...d, title: e.target.value }))} size={Math.max(8, Math.min(32, deck.title.length + 1))}
            className="w-full min-w-0 rounded-md px-1.5 text-base font-semibold text-slate-900 hover:bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" aria-label="Deck title" />
            <div className="mt-1 px-1.5 text-xs text-slate-500">{status || "Changes save on this device"}</div>
          </div>
          <MenuDivider />
          <MenuItem icon={<Download size={14} />} label="Export this deck" note="Download it as a file." onClick={() => { close(); exportDeck(); }} />
          <MenuItem icon={<Upload size={14} />} label="Import slides" note="Add the slides from a deck file." onClick={() => { close(); importRef.current?.click(); }} />
          <MenuDivider />
          <MenuItem icon={<Globe size={14} />} label={published ? "Publish again" : "Publish this deck"} note={published ? `Published ${new Date(published.publishedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}. Replaces it with this version.` : "A read-only copy for everyone to play, listed on the Decks tab."} onClick={() => { close(); void publish(); }} />
          {published && <MenuItem icon={<Globe size={14} />} label="Unpublish" note="Takes the published copy down. This working copy stays." onClick={() => { close(); if (window.confirm("Take the published copy of this deck down? Anyone with the link will lose it.")) void unpublish(); }} />}
          <MenuDivider />
          <MenuItem icon={<FileText size={14} />} label="Worksheets…" note="Print pinned activities or open linked worksheets." onClick={() => { close(); setSheetsOpen(true); }} />
          <MenuItem icon={<Printer size={14} />} label="Print slides…" note="Key points or every slide, 1, 2, 4 or 8 to an A4 sheet, to stick into books." onClick={() => { close(); setPrintSlidesOpen(true); }} />
          <MenuItem icon={<RefreshCw size={14} />} label="Check for changes" note="Look in the shared copy for edits made on another device or by Claude." onClick={() => { close(); void checkForUpdates(); }} />
          <MenuItem icon={<History size={14} />} label="Version history…" note="Go back to an earlier version of this deck." onClick={() => { close(); setVersionsOpen(true); }} />
          <MenuItem icon={<Play size={14} />} label="Present from this slide" onClick={() => { close(); present(); }} />
          <MenuItem icon={<ArrowLeft size={14} />} label="Back to all decks" onClick={() => { close(); window.location.href = "/deck-gallery"; }} />
          <MenuDivider />
          <MenuItem danger icon={<Trash2 size={14} />} label="Delete this deck" note="Removes it from the shared copy and this device."
            onClick={() => { close(); if (window.confirm("Delete this deck? It is removed from the shared copy and from this device. Version history can bring it back.")) { deleteDeck(deck.id); window.location.href = "/deck-gallery"; } }} />
        </>
      )}
    </Menu>
  );
  const menuSlide = (
    <Menu label="Slide" title="Duplicate, copy, move or delete this slide" button={<><LayoutGrid size={16} /></>}>
      {(close) => (
        <>
          <MenuItem icon={<Copy size={14} />} label="Duplicate slide" onClick={() => { close(); duplicateAt(si); }} />
          <MenuItem icon={<Clipboard size={14} />} label="Copy slide" note="Paste it here or into another deck." onClick={() => { close(); copy({ slide }); }} />
          <MenuItem icon={<ClipboardPaste size={14} />} label="Paste a copied slide" onClick={() => { close(); paste(); }} />
          <MenuItem icon={<LayoutGrid size={14} />} label="Save as a template…" note="Keep this slide to add again from Add slide." onClick={() => { close(); const name = window.prompt("Name for this template", slide.title); if (name?.trim()) saveTemplate(name.trim(), slide); }} />
          <MenuDivider />
          <MenuItem icon={<ArrowUp size={14} />} label="Move slide earlier" disabled={si === 0} onClick={() => { close(); moveSlide(-1); }} />
          <MenuItem icon={<ArrowDown size={14} />} label="Move slide later" disabled={si === deck.slides.length - 1} onClick={() => { close(); moveSlide(1); }} />
          <MenuItem danger icon={<Trash2 size={14} />} label="Delete slide" disabled={deck.slides.length < 2} onClick={() => { close(); deleteAt(si); }} />
          <MenuDivider />
          <MenuItem icon={<ChevronLeft size={14} />} label="Previous slide" shortcut="PgUp" disabled={si === 0} onClick={() => { close(); goSlide(si - 1); }} />
          <MenuItem icon={<ChevronRight size={14} />} label="Next slide" shortcut="PgDn" disabled={si === deck.slides.length - 1} onClick={() => { close(); goSlide(si + 1); }} />
          <MenuDivider />
          <MenuItem icon={<ListTree size={14} />} label="Lesson thread…" note="Each slide's purpose and question brief, in order." onClick={() => { close(); openThread(); }} />
        </>
      )}
    </Menu>
  );
  const menuLayout = (
    <Menu panel label="Layout" title="Change this slide to another layout, keeping what is on it" button={<><LayoutGrid size={16} />Layout</>}>
      {(close) => slideLayouts(close, (l) => { stopEditing(); setSlide((cur) => applyLayout(cur, l.make(cur.id))); setSel([]); }, false)}
    </Menu>
  );
  const menuSelect = (
    <Menu label="Select" title="Select everything on the slide, or nothing" button={<><span className="hidden lg:inline">Select</span><span className="lg:hidden">Sel</span></>}>
      {(close) => (
        <>
          <MenuItem label="Select all on this slide" shortcut="Ctrl+A" disabled={!slide.els.length} onClick={() => { close(); stopEditing(); setSel(slide.els.filter((x) => x.kind !== "ink").map((x) => x.id)); }} />
          <MenuItem label="Select nothing" shortcut="Esc" disabled={!chosen.length} onClick={() => { close(); stopEditing(); setSel([]); }} />
        </>
      )}
    </Menu>
  );

  const hint = (text: string) => <span className="max-w-[16rem] px-1 text-xs leading-tight text-slate-500">{text}</span>;
  const textBtn = (label: string, icon: ReactNode, onClick: () => void, extra = "", title?: string) => <button className={`${toolBtn} ${extra}`} onClick={onClick} title={title ?? label}>{icon}<span className="sr-only">{label}</span></button>;

  const none = chosen.length === 0;
  const frame = one ?? group;
  const positionFields = frame && (
    <div className="grid grid-cols-2 gap-2" key={chosen.map(el => el.id).join(",")}>
      {([["x", "X"], ["y", "Y"], ["w", "Width"], ["h", "Height"]] as const).map(([key, label]) => (
        <PositionField disabled={locked || !!group && (key === "w" || key === "h") && !frame[key]} key={key} label={label} value={frame[key]}
          min={(key === "w" || key === "h") && one?.kind !== "line" ? 1 : undefined}
          commit={value => {
            if (one) setEl(one.id, { [key]: value });
            else {
              const resized = resizeSelection(chosen, frame, { ...frame, [key]: value });
              const updates = new Map(resized.map(el => [el.id, el]));
              setSlide(sl => ({ ...sl, els: sl.els.map(el => updates.get(el.id) ?? el) }));
            }
          }} />
      ))}
    </div>
  );
  const objectActions = <>
    <button className={toolBtn} aria-label="Group" title="Group (Ctrl+G)" disabled={!canGroup} onClick={groupSelection}><Link2 size={17} /></button>
    <button className={toolBtn} aria-label="Ungroup" title="Ungroup (Ctrl+Shift+G)" disabled={!canUngroup} onClick={ungroupSelection}><Unlink size={17} /></button>
    <button className={`${toolBtn} ${iconOn(locked)}`} disabled={none} aria-pressed={locked} aria-label={locked ? "Unlock position" : "Lock position"} title={locked ? "Unlock position" : "Lock position"} onClick={toggleLock}>
      {locked ? <Lock size={16} /> : <Unlock size={16} />}
    </button>
  </>;
  const alignment = <>
    {group && <select className="h-8 rounded-md border border-slate-200 bg-white px-1 text-xs text-slate-700"
      aria-label="Align relative to" value={toSlide ? "slide" : "selection"} onChange={e => setToSlide(e.target.value === "slide")}>
      <option value="selection">Selection</option><option value="slide">Slide</option>
    </select>}
    {([["left", AlignStartVertical], ["centre", AlignCenterVertical], ["right", AlignEndVertical],
      ["top", AlignStartHorizontal], ["middle", AlignCenterHorizontal], ["bottom", AlignEndHorizontal]] as const)
      .map(([how, Icon]) => <button key={how} className={toolBtn} disabled={none || locked} aria-label={`Align ${how}`}
        title={`Align ${how}`} onClick={() => doAlign(how)}><Icon size={17} /></button>)}
    {chosen.length >= 3 && !locked && <>
      <BarDivider />
      {textBtn("Space evenly across", <AlignHorizontalDistributeCenter size={17} />, () => doDistribute("x"))}
      {textBtn("Space evenly down", <AlignVerticalDistributeCenter size={17} />, () => doDistribute("y"))}
    </>}
  </>;

  // ── Home: the selection's own formatting, in labelled groups ──
  const formatGroups = (() => {
    if (group) return <RibbonGroup label="Align">{alignment}</RibbonGroup>;
    if (!one) return <RibbonGroup label="Insert">
      {textBtn("Text box", <Type size={17} />, addText)}
      {textBtn("Image", <ImageIcon size={17} />, () => fileRef.current?.click())}
    </RibbonGroup>;
    const kindBadge = <span className="mr-1 hidden whitespace-nowrap rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 xl:inline">{KIND_NAME[one.kind] ?? one.kind}</span>;
    return (
      <>
        {sized && <RibbonGroup label="Font">{one.kind !== "text" && kindBadge}{answerToggle}
          {one.kind === "text" && <select className="h-8 w-24 rounded-md border border-slate-200 px-1 text-sm" aria-label="Font"
            value={one.font ?? ""} onChange={e => { setEl(one.id, { font: e.target.value || undefined }); if (editingEl) restoreSelection(textRange); }}>
            <option value="">Default</option>
            {["Arial", "Georgia", "Verdana", "Trebuchet MS", "Times New Roman", "Courier New"].map(font =>
              <option key={font} style={{ fontFamily: font }}>{font}</option>)}
          </select>}
          {sizeControl}
          {one.kind === "text" && <>
            {([["bold", "Bold", Bold, "B"], ["italic", "Italic", Italic, "I"], ["underline", "Underline", Underline, "U"]] as const).map(([key, label, Icon, shortcut]) =>
              <button key={key} className={`${toolBtn} ${iconOn(!!activeStyle[key])}`} title={`${label} (Ctrl+${shortcut})`}
                aria-label={label} aria-pressed={!!activeStyle[key]} onMouseDown={e => e.preventDefault()} onClick={() => toggleMark(key)}>
                <Icon size={16} />
              </button>)}
            {colourMenu("Text colour", activeStyle.colour ?? INK, (colour) => format({ colour: colour ?? INK }))}
          </>}
          {one.kind === "maths" && colourMenu("Colour", one.colour ?? INK, (colour) => setEl(one.id, { colour: colour ?? INK }))}
        </RibbonGroup>}
        {(one.kind === "text" || one.kind === "maths") && <RibbonGroup label="Paragraph">
          {alignButtons(one.align ?? (one.kind === "maths" ? "center" : "left"), (a) => setEl(one.id, { align: a }))}
          {one.kind === "text" && <>
            <button className={toolBtn} title="Bullets" aria-label="Bullets" onMouseDown={e => e.preventDefault()} onClick={() => {
              const patch = toggleBullets(one, textRange);
              setEl(one.id, patch);
              if (editingEl) {
                const end = Math.max(0, textRange.end + patch.text.length - one.text.length);
                restoreSelection({ start: Math.min(textRange.start, end), end });
              }
            }}><List size={17} /></button>
            <select className="h-8 rounded-md border border-slate-200 px-1 text-xs" title="Line spacing" aria-label="Line spacing"
              value={one.spacing ?? 1.25} onChange={e => { setEl(one.id, { spacing: Number(e.target.value) }); if (editingEl) restoreSelection(textRange); }}>
              {[1, 1.15, 1.25, 1.5, 2].map(n => <option key={n} value={n}>{n}×</option>)}
            </select>
          </>}
          {one.kind === "text" && <button className={`${toolBtn} ${iconOn(!!one.middle)}`} title="Centre the text vertically in its box" aria-pressed={!!one.middle} onClick={() => setEl(one.id, { middle: !one.middle })}>Middle</button>}
        </RibbonGroup>}
        {one.kind === "text" && <RibbonGroup label="Text">
          {!editing && textBtn("Type", <Type size={16} />, () => startEditing(one.id), "", "Type on the slide")}
          {textBtn("Equation", <Sigma size={16} />, () => setEquation({ mode: "insert", latex: "" }), "", "Insert an equation into the text")}
          {!editing && <Menu wide label="Edit text" title="The text in a box, with any maths errors" button={<><FileText size={16} /></>}>
            {() => (
              <div className="p-2">
                <textarea value={one.text} rows={5} onChange={(e) => setEl(one.id, changeText(one, e.target.value, e.target.selectionStart))} className={`${input} ${inlineErrors(one.text).length ? "border-red-400" : ""}`} aria-label="Text" />
                {inlineErrors(one.text).map((er, i) => <div key={i} className="text-xs text-red-600">{er}</div>)}
                {one.size < MIN_TEXT && <div className="mt-1 text-xs text-amber-700">Smaller than {MIN_TEXT}: hard to read from the back of the room.</div>}
              </div>
            )}
          </Menu>}
        </RibbonGroup>}
        {one.kind === "maths" && <RibbonGroup label="Equation">{textBtn("Edit", <Sigma size={16} />, () => setEquation({ mode: "edit", id: one.id, latex: one.latex }), "", "Edit the equation")}</RibbonGroup>}
        {one.kind === "shape" && <>
          <RibbonGroup label="Colours">{colourMenu("Fill", one.fill, (fill) => setEl(one.id, { fill }), true, <PaintBucket size={16} />)}{colourMenu("Outline", one.stroke, (stroke) => setEl(one.id, { stroke }), true, <Square size={16} />)}</RibbonGroup>
          <RibbonGroup label="Shape">
            {(["rect", "ellipse"] as const).map((sh) => <button key={sh} className={`${toolBtn} ${iconOn(one.shape === sh)}`} aria-pressed={one.shape === sh} onClick={() => setEl(one.id, { shape: sh })}>{sh === "rect" ? <Square size={16} /> : <Circle size={16} />}<span className="hidden lg:inline">{sh === "rect" ? "Rectangle" : "Ellipse"}</span></button>)}
            <Num label="Outline" value={one.strokeWidth ?? 4} min={0} onChange={(strokeWidth) => setEl(one.id, { strokeWidth })} />
            {one.shape === "rect" && <Num label="Corners" value={one.radius ?? 0} min={0} onChange={(radius) => setEl(one.id, { radius })} />}
          </RibbonGroup>
        </>}
        {one.kind === "line" && <RibbonGroup label="Line">
          {colourMenu("Colour", one.colour ?? INK, (colour) => setEl(one.id, { colour: colour ?? INK }))}
          <button className={`${toolBtn} ${iconOn(!!one.arrow)}`} title="Arrowhead" aria-label="Arrowhead" aria-pressed={!!one.arrow} onClick={() => setEl(one.id, { arrow: !one.arrow })}><MoveUpRight size={16} /></button>
          <Num label="Thickness" value={one.width ?? 6} min={1} onChange={(width) => setEl(one.id, { width })} />
        </RibbonGroup>}
        {(one.kind === "questions" || one.kind === "practice" || one.kind === "grid" || one.kind === "depth" || one.kind === "generator" || one.kind === "worksheet") && <RibbonGroup label="Questions">
          {(one.kind === "questions" || one.kind === "practice" || one.kind === "grid") && textBtn("Edit questions", <Pencil size={16} />, () => { void openQuestions(one); })}
          {one.kind === "depth" && <>{textBtn("Edit card", <Pencil size={16} />, () => { void openQuestions(one); })}{textBtn("Change card", <Replace size={16} />, () => setDepthSwap(one.id))}</>}
          {(one.kind === "generator" || one.kind === "worksheet") && textBtn(one.kind === "worksheet" && one.authored ? "Edit questions" : "Edit generator", <Pencil size={16} />, () => { stopEditing(); one.kind === "worksheet" && one.authored ? void openQuestions(one) : setGenerator(one); })}
          {one.kind === "worksheet" && <Menu panel label="Worksheet settings" title="Worksheet and print settings" button={<><BookOpen size={16} /><span className="hidden lg:inline">Worksheet</span></>}>
            {() => <div className="p-2"><SheetProps el={one} set={(pt) => setEl(one.id, pt)} canPin={pinnedSheets(deck).length < MAX_PINNED} /></div>}
          </Menu>}
          {one.kind === "grid" && <Num label="Columns" value={one.cols} min={1} onChange={(cols) => setEl(one.id, { cols: Math.max(1, Math.min(4, cols)) })} />}
          {(one.kind === "grid" || one.kind === "worksheet") && (["left", "center"] as const).map((al) => <button key={al} className={`${toolBtn} ${iconOn((one.align ?? "left") === al)}`} aria-pressed={(one.align ?? "left") === al} title={`Questions ${al === "left" ? "at the left of" : "centred in"} their cells`} onClick={() => setEl(one.id, { align: al === "left" ? undefined : al })}>{al === "left" ? <AlignLeft size={16} /> : <AlignCenter size={16} />}</button>)}
        </RibbonGroup>}
        {(one.kind === "board" || one.kind === "ratioTable" || one.kind === "numberGrid" || one.kind === "venn" || one.kind === "factorTree" || one.kind === "areaModel" || one.kind==="quadratic" || one.kind==="axes" || one.kind==="region" || one.kind==="triangle" || one.kind==="placeValue" || one.kind === "numberLine" || one.kind === "bar") && <RibbonGroup label={KIND_NAME[one.kind] ?? one.kind}>
          <Menu panel label="Edit table" title="The cells, headings and options" button={<><Table2 size={16} /><span className="hidden lg:inline">{one.kind==="quadratic"?"Graph options":(one.kind==="axes"||one.kind==="region")?"Graph options":one.kind==="triangle"?"Triangle options":one.kind === "bar" ? "Edit bar model" : one.kind === "numberGrid" ? "Grid options" : one.kind === "venn" ? "Venn options" : one.kind === "factorTree" ? "Tree options" : one.kind === "areaModel" ? "Area model options" : one.kind === "numberLine" ? "Number line options" : "Edit table"}</span></>}>
            {() => <div className="p-2">
              {one.kind === "board" && <BoardProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind === "ratioTable" && <RatioTableProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind === "numberGrid" && <NumberGridProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind === "venn" && <VennProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind === "factorTree" && <FactorTreeProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind === "areaModel" && <AreaModelProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind==="quadratic" && <QuadraticProps el={one} set={pt=>setEl(one.id,pt)}/>}
              {one.kind==="axes" && <LineControls line={one.line} change={line=>setEl(one.id,{line})}/>}
              {one.kind==="region" && <RegionProps el={one} set={pt=>setEl(one.id,pt)}/>}
              {one.kind==="triangle" && <TriangleProps el={one} set={pt=>setEl(one.id,pt)}/>}
              {one.kind==="placeValue" && <PlaceProps el={one} set={pt=>setEl(one.id,pt)}/>}
              {one.kind === "numberLine" && <NumberLineProps el={one} set={(pt) => setEl(one.id, pt)} />}
              {one.kind === "bar" && <BarProps el={one} set={(pt) => setEl(one.id, pt)} />}
            </div>}
          </Menu>
        </RibbonGroup>}
        {!sized && one.kind !== "shape" && one.kind !== "line" && one.kind !== "questions" && one.kind !== "practice" && one.kind !== "grid" && one.kind !== "depth" && one.kind !== "generator" && one.kind !== "worksheet" && one.kind !== "board" && one.kind !== "ratioTable" && one.kind !== "numberGrid" && one.kind !== "venn" && one.kind !== "factorTree" && one.kind !== "bar" && <RibbonGroup label={KIND_NAME[one.kind] ?? one.kind}>{hint(one.kind === "image" ? "Drag a corner to resize; Shift stretches it." : "Select it on the slide to change it.")}</RibbonGroup>}
      </>
    );
  })();

  const setTimerMinutes = (m: number) => setSlide((sl) => { const { timer: _t, ...rest } = sl; void _t; return m ? { ...rest, timer: { minutes: m, ...(sl.timer?.auto === false ? { auto: false } : {}) } } : rest; });

  const ribbonBody = ribbonTab === "home" ? (
    <>
      <RibbonGroup label="Undo"><button className={toolBtn} onClick={finishUndo} disabled={!hist.canUndo} title="Undo (Ctrl+Z)" aria-label="Undo"><Undo2 size={16} /></button>
        <button className={toolBtn} onClick={finishRedo} disabled={!hist.canRedo} title="Redo (Ctrl+Shift+Z)" aria-label="Redo"><Redo2 size={16} /></button></RibbonGroup>
      {(group || editing) && formatGroups}
      {editing && <RibbonGroup label="Finish editing">
        <button className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100" title="Finish editing (Esc)" onClick={stopEditing}>Done</button>
      </RibbonGroup>}
      {!editing && <RibbonGroup label="Slides">
        <Menu panel label="New slide" title="New slide" button={<Plus size={18} />}>{(close) => slideLayouts(close)}</Menu>
        {menuSlide}
        <button className={toolBtn} onClick={() => goSlide(si - 1)} disabled={si === 0} title="Previous slide (Page Up)" aria-label="Previous slide"><ChevronLeft size={16} /></button>
        <span className="whitespace-nowrap px-0.5 text-sm tabular-nums text-slate-600">{si + 1} / {deck.slides.length}</span>
        <button className={toolBtn} onClick={() => goSlide(si + 1)} disabled={si === deck.slides.length - 1} title="Next slide (Page Down)" aria-label="Next slide"><ChevronRight size={16} /></button>
      </RibbonGroup>}
      {!editing && <RibbonGroup label="Edit">
        <button className={toolBtn} onClick={() => copy({ els: chosen })} disabled={none} title="Copy (Ctrl+C)" aria-label="Copy"><Clipboard size={16} /></button>
        <button className={toolBtn} onClick={paste} title="Paste (Ctrl+V)" aria-label="Paste"><ClipboardPaste size={16} /></button>
        <button className={toolBtn} onClick={duplicateSel} disabled={none} title="Duplicate (Ctrl+D)" aria-label="Duplicate"><Copy size={16} /></button>
        <button className={`${toolBtn} hover:text-red-700`} onClick={deleteSel} disabled={none} title="Delete (Del)" aria-label="Delete"><Trash2 size={16} /></button>
        {(painter || one?.kind === "text" || one?.kind === "shape" || one?.kind === "line") &&
          <button className={`${toolBtn} ${iconOn(!!painter)}`} title="Copy formatting to another object of the same type (Esc to cancel)"
            aria-label="Format painter" aria-pressed={!!painter} onClick={() => { stopEditing(); setPainter(painter ? null : one); }}>
            <Paintbrush size={16} />
          </button>}
        {menuSelect}
        <button className={toolBtn} disabled={none} title="Object actions" aria-label="Object actions"
          onClick={e => { const r = e.currentTarget.getBoundingClientRect(); stopEditing(); setContext({ x: r.left, y: r.bottom }); }}>
          <MoreHorizontal size={17} />
        </button>
      </RibbonGroup>}
      {none && hasAnswers && <RibbonGroup label="Show">{answerToggle}</RibbonGroup>}
      {!group && !editing && formatGroups}
    </>
  ) : ribbonTab === "questions" ? (
    <>
      <RibbonGroup label="Questions">
        <Menu label="Write" title="Write your own questions" button={<><Pencil size={16} />Write</>}>
          {close => PIECES.filter(a => ["Skill practice", "Question grid"].includes(a.label)).map(a =>
            <MenuItem key={a.label} icon={a.icon} label={a.label === "Skill practice" ? "One at a time" : "Question grid"} onClick={() => { close(); a.run(); }} />)}
        </Menu>
        <Menu label="Generate" title="Generate questions from a tool" button={<><Dices size={16} />Generate</>}>
          {close => PIECES.filter(a => ["Generator question", "Book activity"].includes(a.label)).map(a =>
            <MenuItem key={a.label} icon={a.icon} label={a.label === "Generator question" ? "Live question" : "Worksheet"} onClick={() => { close(); a.run(); }} />)}
        </Menu>
      </RibbonGroup>
      {hasAnswers && <RibbonGroup label="Answers">{answerToggle}</RibbonGroup>}
    </>
  ) : ribbonTab === "draw" ? (
    <RibbonGroup label="Draw">
        <button className={`${toolBtn} ${iconOn(!!pen)}`} aria-pressed={!!pen} title="Write or draw on the slide with a pen. It is saved with the slide (Esc to stop)" aria-label="Pen"
          onClick={() => { stopEditing(); setSel([]); setPen((p) => (p ? null : { colour: PEN_COLORS[0], width: 9, erase: false })); }}><PenLine size={16} />Pen</button>
      {pen && <>
              {PEN_COLORS.map((c) => <button key={c} aria-label={`Pen colour ${c}`} aria-pressed={!pen.erase && pen.colour === c} onClick={() => setPen({ ...pen, colour: c, erase: false })}
                className={`h-7 w-7 rounded-full border-2 ${!pen.erase && pen.colour === c ? "border-slate-900" : "border-white ring-1 ring-slate-300"}`} style={{ background: c }} />)}
              <span className="mx-1 h-5 w-px bg-slate-200" />
              {[5, 9, 15, 26].map((w) => <button key={w} aria-label={`Pen thickness ${w}`} aria-pressed={pen.width === w} onClick={() => setPen({ ...pen, width: w, erase: false })}
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${pen.width === w && !pen.erase ? "bg-slate-200" : "hover:bg-slate-100"}`}><span className="rounded-full bg-slate-800" style={{ width: Math.max(4, w / 1.6), height: Math.max(4, w / 1.6) }} /></button>)}
              <span className="mx-1 h-5 w-px bg-slate-200" />
              <button className={`${toolBtn} whitespace-nowrap ${iconOn(pen.erase)}`} aria-pressed={pen.erase} title="Rub out whole lines you touch" onClick={() => setPen({ ...pen, erase: !pen.erase })}><Eraser size={16} />Rub out</button>
              <button className={`${toolBtn} whitespace-nowrap hover:text-red-700`} title="Remove all the writing on this slide" disabled={!inkOf(slide)} onClick={() => apply((d) => mapSlide(d, (sl) => ({ ...sl, els: sl.els.filter((e) => e.kind !== "ink") })))}><Trash2 size={16} />Clear</button>
              <button className="ml-1 inline-flex h-8 items-center rounded-lg bg-blue-900 px-3 text-sm font-semibold text-white hover:bg-blue-800" onClick={() => setPen(null)} title="Stop writing (Esc)">Done</button>
      </>}
    </RibbonGroup>
  ) : ribbonTab === "view" ? (
    <>
      <RibbonGroup label="Panels">
        <button className={`${toolBtn} ${iconOn(leftOpen)}`} aria-pressed={leftOpen} onClick={() => setLeftOpen(!leftOpen)}><PanelLeft size={16} />Slides</button>
        <button className={`${toolBtn} ${iconOn(rightOpen)}`} aria-pressed={rightOpen} onClick={() => setRightOpen(!rightOpen)}><PanelRight size={16} />Properties</button>
        <button className={toolBtn} onClick={() => { const show = !leftOpen && !rightOpen; setLeftOpen(show); setRightOpen(show); }}>{leftOpen || rightOpen ? "Hide panels" : "Show panels"}</button>
      </RibbonGroup>
      <RibbonGroup label="Slide list">
        {(["thumbs", "list"] as const).map(mode => <button key={mode} className={`${toolBtn} ${iconOn(leftOpen && stripView === mode)}`}
          onClick={() => { setStripView(mode); setLeftOpen(true); }}>{mode === "thumbs" ? "Thumbnails" : "List"}</button>)}
      </RibbonGroup>
      <RibbonGroup label="View">
        <button className={toolBtn} onClick={zoomFit}>Fit slide</button>
        {textBtn("Keyboard shortcuts", <Keyboard size={17} />, () => setKeys(true))}
      </RibbonGroup>
    </>
  ) : ribbonTab === "insert" ? (
    <>
      <RibbonGroup label="Basics">
        {BASIC.map((a) => <button key={a.label} className={toolBtn} onClick={a.run} title={a.note} aria-label={`Add ${a.label.toLowerCase()}`}>{a.icon}<span className="hidden lg:inline">{a.label}</span></button>)}
      </RibbonGroup>
      <RibbonGroup label="Add">
        <Menu label="Shapes" title="Rectangles, ellipses, lines and arrows" button={<><Shapes size={16} /><span className="hidden lg:inline">Shapes</span></>}>
          {(close) => SHAPES.map((a) => <MenuItem key={a.label} icon={a.icon} label={a.label} onClick={() => { close(); a.run(); }} />)}
        </Menu>
        <Menu wide label="Tables and pictures" title="Boards, ratio tables, number grids and bar models" button={<><Table2 size={16} /><span className="hidden lg:inline">Tables</span></>}>
          {(close) => PIECES.filter((a) => !QUESTION_PIECES.includes(a.label)).map((a) => <MenuItem key={a.label} icon={a.icon} label={a.label} note={PIECE_NOTE[a.label]} onClick={() => { close(); a.run(); }} />)}
        </Menu>
      </RibbonGroup>
    </>
  ) : ribbonTab === "design" ? (
    <>
      <RibbonGroup label="This slide">
        <input value={slide.title} onChange={(e) => setSlide((sl) => ({ ...sl, title: e.target.value }))} className={`${input} !w-44`} aria-label="Slide title" placeholder="Slide title (for the list)" title="The slide's name in the slide list" />
        <Menu label="Kind of slide" title="The kind of slide sets its colour in the slide list" button={<><span className="h-2.5 w-2.5 rounded-full" style={{ background: FAMILY_STYLE[slide.family].colour }} />{FAMILY_STYLE[slide.family].label}</>}>
          {(close) => (Object.keys(FAMILY_STYLE) as DeckFamily[]).map((f) => <MenuItem key={f} icon={<span className="h-2.5 w-2.5 rounded-full" style={{ background: FAMILY_STYLE[f].colour }} />} label={FAMILY_STYLE[f].label} checked={slide.family === f} onClick={() => { close(); setSlide((sl) => ({ ...sl, family: f })); }} />)}
        </Menu>
        {menuLayout}
      </RibbonGroup>
      <RibbonGroup label="Notes">
        <Menu wide label="Slide brief" title="What this slide's questions test, or the key skill" button={<><FileText size={16} />Brief{slide.brief ? " •" : ""}</>}>
          {() => <div className="p-2"><textarea value={slide.brief ?? ""} rows={4} onChange={(e) => setSlide((sl) => ({ ...sl, brief: e.target.value || undefined }))} className={input} placeholder="What should this slide's questions test, or the key skill?" aria-label="Slide brief" /></div>}
        </Menu>
      </RibbonGroup>
      <RibbonGroup label="Timer">
        <select aria-label="Slide timer" className={`${input} !w-auto`} value={slide.timer?.minutes ?? 0} onChange={(e) => setTimerMinutes(Number(e.target.value))} title="A timer line shows along the bottom of the slide. In the player, press T to start one on any slide.">
          <option value={0}>No timer</option>{TIMER_MINUTES.map((m) => <option key={m} value={m}>{m} minute{m > 1 ? "s" : ""}</option>)}
        </select>
        {slide.timer && <label className="flex items-center gap-1.5 whitespace-nowrap px-1 text-xs text-slate-600"><input type="checkbox" className="h-4 w-4 accent-blue-900" checked={slide.timer.auto !== false}
          onChange={(e) => setSlide((sl) => (sl.timer ? { ...sl, timer: { minutes: sl.timer.minutes, ...(e.target.checked ? {} : { auto: false }) } } : sl))} />Starts with the slide</label>}
      </RibbonGroup>
      <RibbonGroup label="Deck">
        <Menu wide label="About the deck" title="Which folders the deck is in, and what it covers" button={<><Layers size={16} />About the deck</>}>
          {() => (
            <div className="space-y-2 p-2 text-sm">
              <div className="text-xs font-semibold text-slate-500">Filed under (where it appears on the Decks page; make and move folders there)</div>
              <FileUnder deckId={deck.id} />
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">Lesson pitch (shown only in the deck's (i))
                <select value={deck.pitch ?? ""} onChange={(e) => apply((d) => ({ ...d, pitch: (e.target.value || undefined) as Pitch | undefined }))} aria-label="Lesson pitch"
                  className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm font-normal text-slate-800">
                  <option value="">Not set</option>{PITCHES.map((p) => <option key={p} value={p}>{PITCH_LABEL[p]}</option>)}
                </select>
              </label>
              <textarea value={deck.summary} onChange={(e) => apply((d) => ({ ...d, summary: e.target.value }))} rows={3} className={input} placeholder="One sentence: what this lesson covers." aria-label="Deck summary" />
            </div>
          )}
        </Menu>
      </RibbonGroup>
    </>
  ) : (
    <>
      <RibbonGroup label="Arrange">
        {objectActions}<BarDivider />
        {alignment}
        <BarDivider />
        <Menu label="Layer" title="Bring forward or send back" button={<><Layers size={16} /><span className="hidden lg:inline">Layer</span></>}>
          {(close) => ([["front", <ChevronsUp size={14} />, "Bring to front"], ["up", <ArrowUp size={14} />, "Forward one"], ["down", <ArrowDown size={14} />, "Back one"], ["back", <ChevronsDown size={14} />, "Send behind all"]] as const).map(([how, icon, title]) => <MenuItem key={how} icon={icon} label={title} disabled={none} onClick={() => { close(); layer(how); }} />)}
        </Menu>
        <button className={toolBtn} title="Size and position" aria-label="Size and position"
          aria-pressed={rightOpen} onClick={() => setRightOpen(!rightOpen)}><Move size={17} /></button>
      </RibbonGroup>
      <RibbonGroup label="Reveal">
        {one ? <select value={one.step ?? 0} onChange={(e) => setEl(one.id, { step: Number(e.target.value) || undefined })} className={`${input} !w-auto`} aria-label="Appears when presenting" title="When this appears in the player">
          <option value={0}>Appears with the slide</option>
          {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>Appears on click {n}</option>)}
        </select> : hint("Select one thing on the slide.")}
      </RibbonGroup>
    </>
  );

  return (
    <div className="flex h-app flex-col" style={{ background: DECK_PAGE }}>
      {pickingRepresentation && <RepresentationPicker action={"Insert after slide "+(si+1)}
        close={()=>setPickingRepresentation(false)} insert={({model})=>{
          addSlide(representationSlide(uid("slide"),model));
          setPickingRepresentation(false);
        }}/>}
      {context && !none && <ObjectMenu {...context} close={closeContext}>
        <MenuItem label="Copy" icon={<Clipboard size={15} />} shortcut="Ctrl+C" onClick={() => copy({ els: chosen })} />
        <MenuItem label="Duplicate" icon={<Copy size={15} />} shortcut="Ctrl+D" onClick={duplicateSel} />
        <MenuDivider />
        {canGroup && <MenuItem label="Group" icon={<Link2 size={15} />} shortcut="Ctrl+G" onClick={groupSelection} />}
        {canUngroup && <MenuItem label="Ungroup" icon={<Unlink size={15} />} shortcut="Ctrl+Shift+G" onClick={ungroupSelection} />}
        <MenuItem label={locked ? "Unlock position" : "Lock position"} icon={locked ? <Unlock size={15} /> : <Lock size={15} />} onClick={toggleLock} />
        <MenuItem label="Bring to front" icon={<ChevronsUp size={15} />} onClick={() => layer("front")} />
        <MenuItem label="Send to back" icon={<ChevronsDown size={15} />} onClick={() => layer("back")} />
        <MenuItem label="Properties" icon={<PanelRight size={15} />} onClick={() => setRightOpen(true)} />
        <MenuDivider />
        <MenuItem danger label="Delete" icon={<Trash2 size={15} />} shortcut="Del" onClick={deleteSel} />
      </ObjectMenu>}
        <input ref={importRef} type="file" accept=".json,application/json" className="hidden" onChange={(e) => { void importSlides(e.target.files?.[0]); e.target.value = ""; }} />
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { void onImage(e.target.files?.[0]); e.target.value = ""; }} />
      <RibbonTabs tabs={[
        { key: "home", label: "Home" }, { key: "insert", label: "Insert" },
        { key: "questions", label: "Questions" }, { key: "draw", label: "Draw" },
        { key: "design", label: "Design" }, { key: "arrange", label: "Arrange" }, { key: "view", label: "View" },
      ]} value={ribbonTab} onChange={tab => {
        if (tab !== "draw") setPen(null);
        setPainter(null);
        if (tab !== "home") stopEditing();
        setRibbonTab(tab);
      }} lead={menuFile} open={ribbonOpen} onToggle={() => { if (ribbonOpen) setPen(null); setRibbonOpen(!ribbonOpen); }} />
      {ribbonOpen && <RibbonPanel>{ribbonBody}</RibbonPanel>}

      <div className="flex min-h-0 flex-1">
        {/* slide strip */}
        {leftOpen && <div style={{ width: leftW }} className="shrink-0 overflow-hidden border-r border-slate-200 bg-white">
          <SlideStrip slides={deck.slides} si={si} width={leftW} view={stripView} setView={setStripView} onGo={goSlide} onReorder={reorderSlide} onDuplicate={duplicateAt} onDelete={deleteAt} bankVersion={bankVersion}
            add={(
              <Menu up full panel label="Add slide" title="Add slide" button={<Plus size={18} />}>{(close) => slideLayouts(close)}</Menu>
            )} />
        </div>}
        {leftOpen && <Splitter side="left" width={leftW} min={170} max={420} onChange={setLeftW} />}

        {/* canvas */}
        <div className="relative min-w-0 flex-1">
        <div ref={stageRef} className="absolute inset-0 flex overflow-auto p-2" style={{ touchAction: "none" }}
          onPointerDownCapture={touchDown} onPointerMoveCapture={touchMove} onPointerUpCapture={touchUp} onPointerCancelCapture={touchUp}
          onPointerDown={() => { stopEditing(); setSel([]); }}
          onDragOver={(e) => { if ([...e.dataTransfer.types].includes("Files")) e.preventDefault(); }}
          onDrop={(e) => { const f = [...e.dataTransfer.files].find((x) => x.type.startsWith("image/")); if (f) { e.preventDefault(); void onImage(f); } }}>
          <div ref={canvasRef} className="m-auto shrink-0 rounded-sm shadow-card" onPointerDown={pressCanvas}>
            <SlideCanvas key={`${slide.id}-${bankVersion}`} slide={slide} scale={scale} reportSizes forceAnswers={answerView} hidden={editing ? new Set([editing]) : undefined}>
              {slide.els.filter((el) => el.kind !== "ink").map((el) => {
                const b = bbox(el);
                const pad = el.kind === "line" ? 14 / scale : 0;
                const picked = selSet.has(el.id);
                return (
                  <div key={el.id} data-object={el.id}
                    onContextMenu={e => {
                      e.preventDefault(); e.stopPropagation(); stopEditing(); drag.current = null;
                      if (!selSet.has(el.id)) setSel([el.id]);
                      setContext({ x: e.clientX, y: e.clientY });
                    }}
                    onPointerDown={(e) => pressElement(e, el)}
                    onDoubleClick={(e) => { if (el.groupId) return; if (el.kind === "text") startEditing(el.id, false, e); else if (el.kind === "maths") setEquation({ mode: "edit", id: el.id, latex: el.latex }); else if (el.kind === "worksheet" && el.authored) void openQuestions(el); else if (el.kind === "generator" || el.kind === "worksheet") setGenerator(el); else if (["questions", "practice", "depth", "grid"].includes(el.kind)) void openQuestions(el, e); }}
                    style={{ position: "absolute", left: b.x - pad, top: b.y - pad, width: b.w + pad * 2, height: b.h + pad * 2, cursor: painter ? painter.kind === el.kind ? "copy" : "not-allowed" : el.kind === "text" ? "text" : el.positionLocked ? "default" : "move",
                      outline: picked ? `${2 / scale}px solid #2563eb` : issueIds.has(el.id) ? `${2 / scale}px dashed #d97706` : undefined, outlineOffset: 2 / scale }}
                    className={picked ? "" : "hover:outline hover:outline-1 hover:outline-blue-300"}>
                    {picked && el.positionLocked && !editing && <Lock aria-label="Position locked" size={18 / scale}
                      className="pointer-events-none absolute right-0 top-0 rounded bg-blue-600 text-white" style={{ padding: 2 / scale }} />}
                  </div>
                );
              })}
              {editingEl && (
                <InlineText key={editingEl.id} root={inlineRef} box={editingEl} onSelection={setSelection}
                  onText={(text, at) => live(d => patchEl(d, editingEl.id, changeText(editingEl, text, at)))}
                  onKeys={e => {
                    if (e.key === "Escape" && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      const before = editStart.current;
                      if (before) live(() => before);
                      stopEditing();
                      return;
                    }
                    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
                    const key = e.key.toLowerCase();
                    if (key === "z" || key === "y") {
                      e.preventDefault();
                      if (key === "y" || e.shiftKey) finishRedo(); else finishUndo();
                    } else if (key === "b" || key === "i" || key === "u") {
                      e.preventDefault();
                      toggleMark(key === "b" ? "bold" : key === "i" ? "italic" : "underline");
                    }
                  }}
                  style={{ position: "absolute", left: editingEl.x, top: editingEl.y, width: editingEl.w, height: editingEl.h, fontSize: editingEl.size, lineHeight: editingEl.spacing ?? 1.25,
                    fontWeight: editingEl.bold ? 600 : 400, color: editingEl.colour ?? INK, textAlign: editingEl.align ?? "left", fontFamily: editingEl.font ?? "inherit",
                    background: "rgba(255,255,255,0.96)", outline: `${2 / scale}px solid #2563eb`, border: "none", resize: "none", padding: 0, margin: 0, overflow: "hidden", zIndex: 20 }} />
              )}
              {slide.els.filter((el) => (el.step ?? 0) > 0).map((el) => { const b = bbox(el); const r = 18 / scale; return (
                <div key={`step-${el.id}`} title={`Appears on click ${el.step}`} style={{ position: "absolute", left: b.x - r, top: b.y - r, width: r * 2, height: r * 2, borderRadius: 999, background: "#be185d", color: "white",
                  fontSize: 20 / scale, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 15 }}>{el.step}</div>); })}
              {!editing && !locked && frame && handles(frame)}
              {group && <div style={{ position: "absolute", left: group.x, top: group.y, width: group.w, height: group.h, outline: `${1.5 / scale}px dashed #2563eb`, pointerEvents: "none" }} />}
              {pen && (
                <div onPointerDown={penDown} onPointerMove={penMove} onPointerUp={penUp} onPointerCancel={penUp}
                  style={{ position: "absolute", inset: 0, zIndex: 45, cursor: pen.erase ? "cell" : "crosshair", touchAction: "none" }}>
                  {liveStroke && <svg viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}><path d={inkPath(liveStroke)} fill="none" stroke={liveStroke.c} strokeWidth={liveStroke.w} strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
              )}
              {guides.map((g, i) => <div key={i} style={g.axis === "x"
                ? { position: "absolute", left: g.at - 1 / scale, top: 0, width: 2 / scale, height: CANVAS_H, background: "#db2777", pointerEvents: "none", zIndex: 30 }
                : { position: "absolute", top: g.at - 1 / scale, left: 0, height: 2 / scale, width: CANVAS_W, background: "#db2777", pointerEvents: "none", zIndex: 30 }} />)}
              {marquee && <div style={{ position: "absolute", left: marquee.x, top: marquee.y, width: marquee.w, height: marquee.h, background: "rgba(37,99,235,0.08)", outline: `${1.5 / scale}px solid #2563eb`, pointerEvents: "none" }} />}
            </SlideCanvas>
          </div>
        </div>
        {layoutIssues.length > 0 && (
          <div className="absolute bottom-3 right-3 z-40 flex max-w-[min(22rem,calc(100%-1.5rem))] flex-col items-end gap-2" onPointerDown={(e) => e.stopPropagation()}>
            {issuesOpen && (
              <div role="dialog" aria-label="Layout warnings" className="w-full rounded-xl border border-amber-300 bg-white p-2 shadow-lift">
                <div className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-amber-800">Layout warnings on this slide</div>
                <ul className="max-h-60 overflow-y-auto">
                  {layoutIssues.map((i, n) => (
                    <li key={n}><button onClick={() => { setSel(i.other ? [i.id, i.other] : [i.id]); setIssuesOpen(false); }} className="w-full rounded-lg px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-amber-50">{i.message}</button></li>
                  ))}
                </ul>
                <p className="px-2 pt-1 text-xs text-slate-400">Click one to select it. Only text is checked; a shape behind text is fine.</p>
              </div>
            )}
            <button onClick={() => setIssuesOpen((o) => !o)} aria-expanded={issuesOpen} title="Text that spills out of its box, runs off the slide or overlaps other text"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 text-sm font-semibold text-amber-900 shadow-card hover:bg-amber-100">
              <AlertTriangle size={16} />{layoutIssues.length} layout warning{layoutIssues.length > 1 ? "s" : ""}
            </button>
          </div>
        )}
        </div>

        {/* properties */}
        {rightOpen && <Splitter side="right" width={rightW} min={260} max={560} onChange={setRightW} />}
        {rightOpen && <div style={{ width: rightW }} className="shrink-0 overflow-y-auto border-l border-slate-200 bg-white p-3 text-sm">
          <div className="mb-2 flex items-center justify-between">
            <strong>{one ? KIND_NAME[one.kind] ?? "Properties" : group ? `${chosen.length} selected` : "Layers"}</strong>
            <button className={toolBtn} onClick={() => setRightOpen(false)} aria-label="Close properties" title="Close properties"><X size={16} /></button>
          </div>
          {frame && <>
            <div className="mb-2 flex items-center">{objectActions}</div>
            <div className="mb-3 border-b border-slate-200 pb-4">
              <h3 className="mb-2 text-xs font-semibold text-slate-600">Size and position</h3>
              {positionFields}
            </div>
            <h3 className="mb-2 text-sm font-semibold">Layers</h3>
          </>}
          <ObjectList els={slide.els} selected={selSet} onSelect={pickFromList} onLayer={layerOne} />
        </div>}
      </div>

      <div className="flex shrink-0 items-center justify-end gap-2 px-1 pb-1">
        <div role="status" className="min-w-0 truncate text-right text-xs text-slate-500" title={[status, publishNote, cloud.message].filter(Boolean).join(" · ")}>
          {status}
          {publishNote && <span className="block truncate text-slate-600">{publishNote}</span>}
          {cloud.message && <span className={`block truncate ${cloud.mode === "error" ? "text-red-600" : cloud.mode === "shared" ? "text-emerald-700" : "text-slate-500"}`}>{cloud.message}</span>}
        </div>
        <div role="group" aria-label="Deck controls" className="flex max-w-full shrink-0 items-center overflow-x-auto rounded-lg border border-slate-200 bg-white p-px shadow-sm">
          <a href="/deck-gallery" title="All decks" aria-label="All decks" className={dockButton}><ArrowLeft size={13} /></a>
          <span className="mx-0.5 h-3.5 w-px shrink-0 bg-slate-200" />
          <button className={dockButton} onClick={() => zoomBy(1 / 1.5)} disabled={zoom <= ZOOM_MIN + 0.001} aria-label="Zoom out" title="Zoom out"><Minus size={13} /></button>
          <button className="h-6 min-w-10 rounded px-1 text-[11px] font-semibold tabular-nums text-slate-700 hover:bg-slate-100" onClick={zoomFit} aria-label="Fit the whole slide" title="Fit the whole slide (pinch with two fingers, or Ctrl + scroll, to zoom)">{Math.round(zoom * 100)}%</button>
          <button className={dockButton} onClick={() => zoomBy(1.5)} disabled={zoom >= ZOOM_MAX} aria-label="Zoom in" title="Zoom in"><Plus size={13} /></button>
          <span className="mx-0.5 h-3.5 w-px shrink-0 bg-slate-200" />
          <button className={`${dockButton} ${leftOpen ? "bg-slate-100" : ""}`} onClick={() => setLeftOpen(!leftOpen)} title="Show or hide the slide list" aria-label="Slide list" aria-pressed={leftOpen}><PanelLeft size={13} /></button>
          <button className={`${dockButton} ${rightOpen ? "bg-slate-100" : ""}`} onClick={() => setRightOpen(!rightOpen)} title="Show or hide the properties" aria-label="Properties" aria-pressed={rightOpen}><PanelRight size={13} /></button>
          <span className="mx-0.5 h-3.5 w-px shrink-0 bg-slate-200" />
          <button className={dockButton} onClick={openThread} aria-label="Lesson thread" title="Each slide's purpose and question brief, in order"><ListTree size={13} /></button>
          {pinnedSheets(deck).length > 0 && <button onClick={() => setSheetsOpen(true)} aria-label="Worksheets" title="Lesson worksheets" className={dockButton}><FileText size={13} /></button>}
          <button onClick={present} aria-label="Present" className="ml-0.5 inline-flex h-6 shrink-0 items-center gap-1 rounded-md bg-blue-900 px-2 text-[11px] font-semibold text-white hover:bg-blue-800"><Play size={13} /><span className="hidden sm:inline">Present</span></button>
        </div>
      </div>

      {keys && <ShortcutsDialog onClose={() => setKeys(false)} />}
      {versionsOpen && <VersionsDialog deck={deck} onClose={() => setVersionsOpen(false)} onRestore={(d) => apply(() => d)} />}
      {depthSwap && (() => {
        const target = slide.els.find((e) => e.id === depthSwap);
        if (!target || target.kind !== "depth") return null;
        return (
          <div className="fixed inset-0 z-[2600] flex items-center justify-center bg-slate-900/30 p-4" onPointerDown={() => setDepthSwap(null)}>
            <div role="dialog" aria-modal="true" aria-label="Choose a Depth card" onPointerDown={(e) => e.stopPropagation()} className="max-h-full w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-300 bg-white p-5 shadow-lift">
              <DepthPicker tool={target.tool} onPreview={() => undefined} onChoose={(q) => { if (q.source?.kind === "depth") setEl(target.id, { tool: q.source.tool, item: q.source.id }); setDepthSwap(null); }} />
              <button className={`${small} mt-3`} onClick={() => setDepthSwap(null)}>Cancel</button>
            </div>
          </div>
        );
      })()}
      {printSlidesOpen && <PrintSlidesDialog deck={deck} onClose={() => setPrintSlidesOpen(false)} />}
      {sheetsOpen && <WorksheetsDialog working deck={deck} onClose={() => setSheetsOpen(false)} onPatch={(id, patch) => setEl(id, patch)} onGo={(n) => goSlide(n - 1)}
        onAdd={() => { const l = LAYOUTS.find((x) => x.key === "worksheet"); if (l) addSlide(l.make(uid("slide"))); }} />}
      {lessonMap && <LessonMap deckTitle={deck.title} slides={deck.slides} index={si} onClose={() => setLessonMap(false)} onApply={(slides) => { apply((d) => ({ ...d, slides })); setLessonMap(false); }} />}
      {generator && <GeneratorDialog start={generator} brief={slide.brief} onClose={() => setGenerator(null)} onApply={(el) => { if (slide.els.some(e => e.id === el.id)) setEl(el.id, el);
        else {
          setSlide(s => ({ ...s, els: [...s.els, el] }));
          setSel([el.id]);
        }
        setGenerator(null); }} />}

      {question && <QuestionWorkspace context={{ title: slide.title, brief: slide.brief }} identity={`${deck.title} / ${slide.id}`} mode={slide.family === "depth" ? "depth" : "skill"} display={(() => { const el = slide.els.find((e) => e.id === question.id); return el?.kind === "questions" ? { presentation: el.presentation, visualiser: el.visualiser } : {}; })()} start={question.items} tool={deck.tool ?? "estimation"} draftKey={`${deck.id}:${question.id}`} onWorksheet={!question.sheet && pinnedSheets(deck).length < MAX_PINNED ? (items, title) => {
        const next = authoredSheetSlide(uid(deck.id), title, items);
        stopEditing(); apply(d => ({ ...d, slides: [...d.slides.slice(0, si + 1), next, ...d.slides.slice(si + 1)] })); setSi(si + 1); setSel([]);
      } : undefined} initialId={question.initialId} grid={question.grid} onClose={() => setQuestion(null)} onApply={(items, context, display) => {
        if (question.pending) setSel([question.id]);
        setSlide((s) => ({ ...s, title: context.title, brief: context.brief?.trim() ? context.brief : undefined, els: (question.pending ? [...s.els, question.pending] : s.els).map((e) => e.id === question.id ? (e.kind === "worksheet" && e.authored ? { ...e, authored: items, count: items.length, pin: e.pin ? { ...e.pin, title: context.title } : undefined } : e.kind === "depth" ? { id: e.id, kind: "questions", x: e.x, y: e.y, w: e.w, h: e.h, ...(e.step ? { step: e.step } : {}), presentation: "full", visualiser: false, items } as DeckElement : ({ ...e, ...(question.grid ? { items, bank: [] } : { kind: "questions", items, ...display }) } as DeckElement)) : e.kind === "text" && e.text === s.title ? { ...e, text: context.title } : e) }));
      }} />}
      {equation && (
        <EquationEditor initial={equation.latex} title={equation.mode === "edit" ? "Edit equation" : "Equation"} action={equation.mode === "insert" ? "Insert" : equation.mode === "new" ? "Add to slide" : "Done"}
          onClose={() => { setEquation(null); if (editing) requestAnimationFrame(() => inlineRef.current?.focus()); }}
          onDone={(latex) => {
            if (equation.mode === "new") addEls([{ id: uid(slide.id), kind: "maths", latex, size: 72, ...centre(800, 160) }]);
            else if (equation.mode === "edit" && equation.id) setEl(equation.id, { latex });
            else insertMaths(latex);
            setEquation(null);
          }} />
      )}
    </div>
  );
}
