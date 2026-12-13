import { holds, levelForOptions, levelOption, offeredAt, optionValue, profileOptions, resolvedOptions } from "./options";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { homeTarget } from "../homeTarget";
import { Home, Menu, X, RotateCw, ChevronDown, ChevronLeft, ChevronRight, RefreshCw, Maximize2, Minimize2, PictureInPicture2, FastForward, Move, SlidersHorizontal, Eye } from "lucide-react";
import type { DecisionProblem, DecisionShellProps, GenerateContext, LegendItem, ShellWhen, SolveStep, StepList, StepListItem } from "./types";
import { netOf } from "./types";
import { InlineMath } from "../components/MathRenderer";
import QuestionText from "./QuestionText";
import type { InfoSection } from "../types";
import NetworkView, { EDGE_STYLE, NODE_ROLE_STYLE } from "./representations/NetworkView";
import MatrixView from "./representations/MatrixView";
import { SandboxOverlay } from "./representations/SandboxBoard";
import ExamPaper from "./ExamPaper";
import ExamPhone from "./ExamPhone";
import { useQuestionKeeper } from "../questionKeeper";
import { useRecentQuestions, questionFingerprint } from "../recentQuestions";
import { generateSeeded, generateFromSeed, replaySeeded } from "../seededGenerate";
import { PinButton } from "../components/PinButton";
import { STAGE_H } from "./layout";
import { printSheets } from "./printExam";
import { usePrintBasket, decisionRecipe, hasBasketPrint } from "./usePrintBasket";
import { savedId } from "../savedLists";
import { useLayoutMode } from "../layoutMode";
import { RotateHint } from "../components/RotateHint";
import type { QOTab, PrintMode } from "../types";
import TopicChooser from "./TopicChooser";
import { DifficultyToggle } from "../components/DifficultyToggle";
import { MenuDropdown } from "../components/MenuDropdown";
import { InfoModal } from "../components/InfoModal";
import { shouldAutoOpenAbout, markAboutSeen, type AboutModel } from "../about";
import { OptionGrid, SegButtons, usePopover, QOTabs, QO_TABS_ABOVE } from "../components/QOPopovers";
import { PAGE_BG, getQuestionBg } from "../colors";
import { GlossCaption, glossSegments } from "./glossary";
import StepCascade, { StepDots, type StepMeta } from "./StepCascade";
import PrintTemplates from "./PrintTemplates";
import DevNotice from "../components/DevNotice";
import { LevelInfoDialog, LevelInfoButton } from "../components/LevelInfoDialog";

// ═══════════════════════════════════════════════════════════════════════════
// DecisionShell — the shell for Decision Maths question generators. It follows the
// standard tool shell's page (nav bar · title · tool tabs · control bar ·
// content card) but is built for network questions, not worksheets:
//   Every question is a Worked Example: the question, ONE large network (kept in view as you
//   scroll) and a fading cascade of steps beside it — Back / Next / Show all.
// There is no worksheet / print mode: these questions are taught from the board.
// The page scrolls normally; the graph gets the width. The setup lives in the URL
// (tool, level, options) so a link reopens exactly what is on screen.
// ═══════════════════════════════════════════════════════════════════════════

const levelKey = (n: number) => `level${n}`;
/** on a tablet the fixed bars keep their buttons in the same 68rem column as the page */
const BAR_INSET = { paddingLeft: "max(0.75rem, calc((100vw - 68rem) / 2))", paddingRight: "max(4.75rem, calc((100vw - 68rem) / 2))" } as const;   // the right side leaves room for the pen (ink) button
const CARD = "bg-white rounded-2xl border border-slate-300 shadow-card min-w-0";
const BTN = "px-4 sm:px-6 py-2 rounded-xl font-semibold text-base transition-colors flex items-center gap-2";
const BTN_PRIMARY = `${BTN} bg-blue-900 text-white hover:bg-blue-800`;

const defaultOptions = (config: DecisionShellProps["config"], level: number): Record<string, string> =>
  Object.fromEntries((config.options ?? []).map((o) => [o.key, o.multi ? "" : o.defaultFor?.(level) ?? o.choices[0].value]));
/** The ticks a multi option shows and the generator sees: the teacher's own, or what the level and sub-tool call for (a comma list). */
const ticksOf = (o: NonNullable<DecisionShellProps["config"]["options"]>[number], value: string | undefined, level: number, sub: string): string[] => {
  return optionValue(o, value, level, sub).split(",").filter(Boolean);
};

// ── URL ⇄ state (only non-default values) ───────────────────────────────────────
/** Does this tab / option's `when` hold for these option values? */
const whenOk = (w: { key: string; values: string[] } | { key: string; values: string[] }[] | undefined, opts: Record<string, string>): boolean =>
  !w || (Array.isArray(w) ? w : [w]).every((c) => (opts[c.key] ?? "").split(",").some((x) => c.values.includes(x)));
/** The option values with every multi option that is still following its default replaced by the ticks it shows, so a `when` can read it (a multi option matches when ANY tick is listed). */
const withTicks = (config: DecisionShellProps["config"], opts: Record<string, string>, level: number, sub: string): Record<string, string> => {
  const out = { ...opts };
  for (const o of config.options ?? []) if (o.multi && !out[o.key]) out[o.key] = ticksOf(o, "", level, sub).join(",");
  return out;
};
/** An option that is no longer on offer (its `when` fails) goes back to its default, so a hidden choice can never keep the page on a tab that is not there. */
const settle = (config: DecisionShellProps["config"], opts: Record<string, string>, level: number): Record<string, string> => {
  const out = { ...opts };
  for (const o of config.options ?? []) if (o.when && !whenOk(o.when, withTicks(config, out, level, ""))) out[o.key] = o.multi ? "" : o.defaultFor?.(level) ?? o.choices[0].value;
  return out;
};
/** The question-type tabs on offer for these option values (an AS / A-level choice can hide some). */
const tabsFor = (config: DecisionShellProps["config"], opts: Record<string, string>) => (config.subTools ?? []).filter((t) => whenOk(t.when, opts));

function readUrl(config: DecisionShellProps["config"]) {
  const q = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const levels = config.levels ?? 1;
  const lv = parseInt(q.get("level") ?? "", 10);
  const level = lv >= 1 && lv <= levels ? lv : 1;
  const tool = q.get("tool");
  let options = defaultOptions(config, level);
  for (const o of config.options ?? []) {
    const v = q.get(`o_${o.key}`);
    if (v && (o.multi ? v.split(",").every((x) => o.choices.some((c) => c.value === x)) : o.choices.some((c) => c.value === v))) options[o.key] = v;
  }
  options = settle(config, options, level);
  const tabs = tabsFor(config, options);
  const subTool = tabs.some((t) => t.key === tool) ? (tool as string) : tabs[0]?.key ?? "";
  return { level: Math.min(level, config.subTools?.find(t => t.key === subTool)?.levels ?? levels), subTool, options };
}

let problemCount = 0;
// ── "Making a new question…": a tool whose generator is slow (`config.slowGenerate`) shows a small spinner while it works ──────────────────────────
// Generating blocks the page, so the spinner is painted first (one frame), and it is only CSS transform / opacity, which keeps turning while the page is busy. It fades in after
// 0.2 s, so a question that comes at once shows nothing. It keeps turning even when the device asks for reduced motion: it is the only sign that the page is working.
let generating = false;
const generatingSubs = new Set<() => void>();
const setGenerating = (v: boolean) => { generating = v; generatingSubs.forEach((f) => f()); };
function GeneratingBadge() {
  const on = useSyncExternalStore((f) => { generatingSubs.add(f); return () => { generatingSubs.delete(f); }; }, () => generating);
  if (!on) return null;
  return (
    <div role="status" aria-live="polite" className="fixed left-1/2 top-4 z-[300] -translate-x-1/2 pointer-events-none">
      <style>{`@keyframes mtSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}@keyframes mtFade{from{opacity:0}to{opacity:1}}`}</style>
      <div className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-lift" style={{ animation: "mtFade 0.2s ease 0.2s both" }}>
        <span className="block h-4 w-4 rounded-full border-2 border-slate-300" style={{ borderTopColor: "#1e3a8a", animation: "mtSpin 0.8s linear infinite", willChange: "transform" }} />
        Making a new question…
      </div>
    </div>
  );
}

export default function DecisionShell(props: DecisionShellProps) {
  return (
    <>
      <DecisionShellInner {...props} />
      <GeneratingBadge />
    </>
  );
}

function DecisionShellInner({ generate, solve, renderCanvas, renderSolution, config }: DecisionShellProps) {
  const init = useMemo(() => readUrl(config), []); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: read from the address bar once, when the page opens
  const [level, setLevel] = useState(init.level);
  const [subTool, setSubTool] = useState(init.subTool);
  // a tab may have fewer levels than the tool (its own `levels`); the level picker follows the current tab
  const levelCount = config.subTools?.find((t) => t.key === subTool)?.levels ?? config.levels ?? 1;
  const hasLevels = config.levels != null; // a tool with levels always shows the level buttons, even with just Level 1
  const [options, setOptions] = useState<Record<string, string>>(init.options);
  const profiles = useRef<Record<string, Record<string, string>>>({});
  useEffect(() => { profiles.current[`${subTool}:${level}`] = options; }, [subTool, level, options]);
  const optionsFor = (sub: string, lv: number, base = options) => {
    profiles.current[`${subTool}:${level}`] = options;
    return profileOptions(config.options ?? [], base, profiles.current[`${sub}:${lv}`], lv, sub);
  };
  const chooseSubTool = (sub: string) => {
    const lv = Math.min(level, config.subTools?.find(t => t.key === sub)?.levels ?? config.levels ?? 1);
    const opts = optionsFor(sub, lv);
    setLevel(lv); setSubTool(sub); setOptions(opts); newQuestion(lv, sub, opts);
  };
  // a tab that is switched off (A2 questions left out) stays on show, greyed
  const tabOff = (t: { disabledWhen?: ShellWhen | ShellWhen[] }, opts: Record<string, string>, lv: number, sub: string) => !!t.disabledWhen && holds(t.disabledWhen, withTicks(config, opts, lv, sub));
  // the generator only ever sees the options that are on offer for this sub-tool (a hidden one never leaks in)
  const shownFor = (sub: string, opts: Record<string, string>, lv: number) => (o: NonNullable<DecisionShellProps["config"]["options"]>[number]) => offeredAt(o, lv, sub) && whenOk(o.when, withTicks(config, opts, lv, sub)) && levelOption(o, lv).choices.length > 0;
  const ctxOf = (sub: string, opts: Record<string, string>, lv: number): GenerateContext => ({
    subTool: sub,
    options: resolvedOptions(config.options ?? [], opts, lv, sub),
  });
  const [failed, setFailed] = useState(false); // generate() gave up: the page asks for a reload
  const [problem, setProblem] = useState<DecisionProblem>(() => generateSeeded(() => generate(init.level, ctxOf(init.subTool, init.options, init.level))));
  const recent = useRecentQuestions(problem, 8);   // a new problem is never one of the last 15 shown (fewer tries: these generators are heavier)
  // -1 = the question only; 0…last = the working, one step at a time; last+1 = the answer (when it fits on a line)
  const [stepIdx, setStepIdx] = useState(-1);
  const [showAll, setShowAll] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [sandbox, setSandbox] = useState(false); // the picture opened in the sandbox (the question's own picture never moves)
  const resumeAt = useRef(-1); // where the class was before Show all
  // Phone layout — the same ≤640px switch ToolShell uses: compact header, one settings banner + drawer instead of the tab rows and control bar
  const [stageTab, setStageTab] = useState<"graph" | "table" | null>(null); // phone: which picture the pinned stage shows (null = automatic)
  // The three screen sizes (src/shared/layoutMode.ts): a phone and a tablet both use the click-through start screens and the fixed bottom
  // bar (`narrow`); the tablet lays them out landscape, picture beside question and steps.
  const layout = useLayoutMode();
  const isPhone = layout.phone, isTablet = layout.tablet;
  const tabletLand = isTablet && !layout.portrait;   // a tablet held upright keeps the phone's stacked arrangement
  const narrow = !layout.laptop;
  // a phone (or an upright tablet) with a tool that can draw its whole solution as one open page shows that, not the stepped picture
  const phoneSolution = narrow && !tabletLand && !!renderSolution;
  const [drawer, setDrawer] = useState(false);
  const [promptOpen, setPromptOpen] = useState(false); // phone: with the answer showing, the question shrinks to two lines — tap for all of it
  // Phone: click-through start (the big either/or option, then the question type) before the tool; a link naming a setup skips it.
  const [started, setStarted] = useState(() => typeof window !== "undefined" && /[?&](tool|level)=/.test(window.location.search));
  const [launchIdx, setLaunchIdx] = useState(0);
  useEffect(() => setStageTab(null), [stepIdx]);
  useEffect(() => setPromptOpen(false), [problem]);
  // a short screen (a laptop, a projector at 720p) gives the fullscreen working less height: smaller question text keeps the steps from being squeezed
  const short = layout.short;
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const arrivalSearch = useRef(typeof window === "undefined" ? "" : window.location.search);
  useEffect(() => {   // "About this tool" opens once per live tool per device, from a plain address only
    const path = window.location.pathname;
    if (shouldAutoOpenAbout(path, arrivalSearch.current)) { markAboutSeen(path); setInfoOpen(true); }
  }, []);
  const [levelInfoOpen, setLevelInfoOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false); // laptop: the one setup sheet (question type, level, options) that the question page keeps out of sight
  const colorScheme = "default";   // the colour picker was removed (a future accessibility update)
  const optionsPop = usePopover();

  // a step that is one line of a longer chain (`more`) can be opened into its parts, one at a time: the opened steps replace it in the list
  const rawSteps = useMemo<SolveStep[]>(() => solve(problem), [problem, solve]);
  const [opened, setOpened] = useState<number[]>([]);
  const [diagramFull, setDiagramFull] = useState(false); // phone: the picture alone, full screen
  const [diagramTurn, setDiagramTurn] = useState(false); // …turned on its side
  useEffect(() => setOpened([]), [problem]);
  const { steps, rawOf, meta } = useMemo(() => {
    const out: SolveStep[] = [], map: number[] = [], info: StepMeta[] = [];
    rawSteps.forEach((st, i) => {
      const open = !!st.more && opened.includes(i);
      (open ? st.more! : [st]).forEach((x, k, all) => { out.push(x); map.push(i); info.push({ raw: i, part: open ? k : -1, of: all.length }); });
    });
    return { steps: out, rawOf: map, meta: info };
  }, [rawSteps, opened]);
  const closeStep = (raw: number) => {   // fold an opened chain back into its one step
    const first = rawOf.indexOf(raw), n = rawSteps[raw].more?.length ?? 1;
    setOpened((o) => o.filter((x) => x !== raw));
    if (stepIdx >= first + n) setStepIdx(stepIdx - (n - 1));
    else if (stepIdx > first) setStepIdx(first);
  };
  const openStep = (flat: number) => {
    const st = steps[flat];
    if (!st?.more) return;
    setOpened((o) => [...o, rawOf[flat]]);
    if (flat < stepIdx) setStepIdx(stepIdx + st.more.length - 1); // an earlier step opened: stay on the same step; the current one opened: start at its first part
  };
  const last = steps.length - 1;
  const answerText = problem.answer?.text && problem.answer.text.length <= 160 ? problem.answer.text : null;
  const maxBeat = last + (answerText ? 1 : 0);
  const atQuestion = stepIdx < 0;
  const onAnswer = !!answerText && stepIdx > last;
  const idx = Math.min(Math.max(stepIdx, 0), last);
  const current: SolveStep | undefined = atQuestion ? undefined : steps[idx];
  const jump = (b: number) => {
    setShowAll(false);
    setStepIdx(Math.max(-1, Math.min(maxBeat, b)));
  };
  // "Practise this" under an exam part: the tab for its skill, with the options that tab needs (anything the tool does not offer is left out)
  const practiseThis = (t: { subTool: string; options?: Record<string, string> }) => {
    const set: Record<string, string> = {};
    for (const o of config.options ?? []) {
      const v = t.options?.[o.key]; if (v === undefined) continue;
      if (o.multi ? v.split(",").every((x) => o.choices.some((c) => c.value === x)) : o.choices.some((c) => c.value === v)) set[o.key] = v;
    }
    const target = config.subTools?.find(s => s.key === t.subTool);
    const lv = levelForOptions(config.options ?? [], set, level, target?.levels ?? config.levels ?? 1, t.subTool);
    const opts = settle(config, { ...optionsFor(t.subTool, lv), ...set }, lv);
    // An exam part links back to Skills, and sometimes to the other course.
    for (const c of target?.when ? Array.isArray(target.when) ? target.when : [target.when] : []) {
      if (!c.values.includes(opts[c.key]) && config.options?.some(o => o.top && o.key === c.key)) opts[c.key] = c.values[0];
    }
    if (!tabsFor(config, opts).some((x) => x.key === t.subTool)) return;
    setLevel(lv); setOptions(opts); setSubTool(t.subTool); newQuestion(lv, t.subTool, opts);
  };
  const topOptions = (config.options ?? []).filter((o) => o.top && (!o.forSubTools || o.forSubTools.includes(subTool)) && (!o.forLevels || o.forLevels.includes(level)) && whenOk(o.when, withTicks(config, options, level, subTool)));
  const tabs = tabsFor(config, options);
  // picking a top-tier option can hide the current tab (AS has fewer): move to the first tab that is still on offer
  const chooseTop = (key: string, value: string) => {
    const opts = settle(config, { ...options, [key]: value }, level);
    const t = tabsFor(config, opts);
    const sub = t.some((x) => x.key === subTool) ? subTool : t[0]?.key ?? subTool;
    const lv = Math.min(level, config.subTools?.find(t => t.key === sub)?.levels ?? config.levels ?? 1);
    const scoped = optionsFor(sub, lv, opts);
    setLevel(lv); setOptions(scoped); setSubTool(sub); newQuestion(lv, sub, scoped);
  };

  // Phone Back: the start screens are React state, so a Back swipe would skip them and leave the tool. Mirror the
  // stage into history (one entry per screen) so Back steps out one screen at a time — same scheme as ToolShell.
  const chooser = narrow ? undefined : config.chooser;   // phone keeps the click-through start screens (course → practice → topic), which suit a thumb better than an expanding panel
  const chooserFilters = chooser ? topOptions.filter((o) => chooser.filters.includes(o.key)) : [];
  const nSteps = chooser ? 0 : topOptions.length + (tabs.length > 1 ? 1 : 0);
  const narrowStage = narrow && nSteps > 0 ? (started ? nSteps : Math.min(launchIdx, nSteps - 1)) : 0;
  const histStage = useRef(narrowStage);   // stage the current history entry represents
  const baseStage = useRef(narrowStage);   // stage of the entry the page loaded on (it carries no marker)
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      if (!narrow || nSteps === 0) return;
      const m = (e.state as { mtStage?: number } | null)?.mtStage;
      const target = typeof m === "number" ? m : baseStage.current;
      histStage.current = target;
      setStarted(target >= nSteps);
      setLaunchIdx(Math.min(target, nSteps - 1));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [narrow, nSteps]);
  useEffect(() => {
    if (!narrow || narrowStage === histStage.current) return;
    if (narrowStage > histStage.current) {
      for (let st = histStage.current + 1; st <= narrowStage; st++) window.history.pushState({ mtStage: st }, "", window.location.href);
    } else if (narrowStage >= baseStage.current) {
      window.history.go(-(histStage.current - narrowStage));   // tapped a crumb / ‹: drop the entries it skipped over
    } else {
      window.history.replaceState({ mtStage: narrowStage }, "", window.location.href);   // went back past where the page opened
      baseStage.current = narrowStage;
    }
    histStage.current = narrowStage;
  }, [narrow, narrowStage]);
  const optionsAt = (lv: number) => (config.options ?? []).filter(o => !o.top && shownFor(subTool, options, lv)(o)).map(o => levelOption(o, lv)).filter(o => o.choices.length > 1);
  const visibleOptions = optionsAt(level);
  const optionsSplit = optionsSplitFor(visibleOptions);
  const qBg = getQuestionBg(colorScheme);
  // level labels may differ by question type (the TSP table question has no "complete network" level)
  const levelLabelList = Array.isArray(config.levelLabels) ? config.levelLabels : config.levelLabels?.[subTool] ?? config.levelLabels?.default;

  // Changing a Question Option leaves the problem on screen alone (the next one follows the new options), unless the option only
  // changes how the same problem is shown: then it is redrawn at once from its saved seed.
  const changeOption = (o: { key: string; displayOnly?: boolean }, v: string) => {
    const opts = { ...options, [o.key]: v };
    // an option can switch the current tab off: move to the first tab still on
    const here = tabs.find((t) => t.key === subTool);
    if (here && tabOff(here, opts, level, subTool)) {
      const next = tabs.find((t) => !tabOff(t, opts, level, t.key));
      if (next) {
        const lv = Math.min(level, next.levels ?? config.levels ?? 1);
        const scoped = optionsFor(next.key, lv, opts);
        setLevel(lv); setOptions(scoped); setSubTool(next.key); newQuestion(lv, next.key, scoped);
        return;
      }
    }
    setOptions(opts);
    if (!o.displayOnly) return;
    try {
      const redrawn = replaySeeded(problem, () => generate(level, ctxOf(subTool, opts, level)));
      if (redrawn) setProblem(redrawn);
    } catch { /* keep the problem as it is */ }
  };

  const newTicket = useRef(0);
  useEffect(() => () => { newTicket.current++; setGenerating(false); }, []);
  const newQuestion = (lv = level, sub = subTool, opts = options) => {
    const make = () => {
      try {
        setProblem(recent.fresh(() => generateSeeded(() => generate(lv, ctxOf(sub, opts, lv)))));
        setStepIdx(-1);
        setShowAll(false);
      } catch {
        setFailed(true);
      }
    };
    if (!config.slowGenerate) { make(); return; }
    const mine = ++newTicket.current;
    setGenerating(true);
    const generateAsync = config.generateAsync;
    if (generateAsync) {
      // off the page: the page stays free (the spinner turns) while a Web Worker makes the question; a repeat of a recent one is asked for again
      (async () => {
        try {
          let q: DecisionProblem | null = null;
          for (let i = 0; i < 4; i++) { q = await generateAsync(lv, ctxOf(sub, opts, lv)); if (mine !== newTicket.current || recent.isFresh(q)) break; }
          if (mine !== newTicket.current) return;
          setProblem(q!); setStepIdx(-1); setShowAll(false); setGenerating(false);
        } catch (e) {
          if (mine !== newTicket.current) return;
          if (e instanceof Error && e.name === "WorkerUnavailable") { try { make(); } finally { setGenerating(false); } return; }
          setFailed(true); setGenerating(false);
        }
      })();
      return;
    }
    // a slow generator on the page: show the spinner, let the page paint it, then work (a newer request replaces one still waiting)
    // a short wait after the first paint, so the browser has started the animation before the page is blocked
    requestAnimationFrame(() => setTimeout(() => {
      if (mine !== newTicket.current) return;
      try { make(); } finally { setGenerating(false); }
    }, 60));
  };

  // ── Recent and pinned questions (burger menu; this visit only) ───────────────
  const problemIds = useRef(new WeakMap<object, number>());
  const problemNo = (p: DecisionProblem) => { let n = problemIds.current.get(p); if (!n) { n = ++problemCount; problemIds.current.set(p, n); } return n; };
  // a recent question is told apart by its number and its own sentence (the question's numbers), not the boilerplate opening
  const sentences = (problem.exam ? problem.exam.intro : problem.prompt).split(/(?<=[.?!])\s+/);
  const keeper = useQuestionKeeper<{ problem: DecisionProblem; level: number; subTool: string; options: Record<string, string> }>(
    { id: `q${problemNo(problem)}`, label: `#${problemNo(problem)} · ${tabs.find((t) => t.key === subTool)?.label ?? config.pageTitle}${levelCount > 1 ? ` · L${level}` : ""} · ${sentences[sentences.length > 1 ? 1 : 0]}`, state: { problem, level, subTool, options } },
    (k) => { setLevel(k.level); setSubTool(k.subTool); setOptions(k.options); setProblem(k.problem); setStepIdx(-1); setShowAll(false); setStarted(true); },
    !(narrow && !started && !config.chooser && (config.options ?? []).some((o) => o.top)),   // not while the phone start screens are choosing: those questions were never shown
    {
      pageTitle: config.pageTitle,
      toRecipe: (k) => decisionRecipe(k.problem, k.subTool, k.level, ctxOf(k.subTool, k.options, k.level).options),
      fingerprint: (k) => questionFingerprint(k.problem),
      // a saved recipe is every option as the generator received it: keep the ones this tool offers, then draw the question again from its seed
      fromRecipe: (it) => {
        if (!config.subTools?.some((x) => x.key === it.tab)) return null;
        const set: Record<string, string> = {};
        for (const o of config.options ?? []) { const v = it.options[o.key]; if (v !== undefined) set[o.key] = v; }
        const lv = Math.max(1, Math.min(it.level, config.subTools.find(t => t.key === it.tab)?.levels ?? config.levels ?? 1));
        const opts = settle(config, profileOptions(config.options ?? [], { ...options, ...set }, set, lv, it.tab), lv);
        return { problem: generateFromSeed(it.seed, () => generate(lv, ctxOf(it.tab, opts, lv))), level: lv, subTool: it.tab, options: opts };
      },
    },
  );

  // the print basket (the page that prints the saved questions, and its menu item): see usePrintBasket.tsx
  const printProblemsRef = useRef<(problems: DecisionProblem[], mode: PrintMode, win: Window, subtitle?: string) => Promise<void>>(async () => {});   // set where the printers are (below)
  const generateSaved = useCallback((lv: number, ctx?: GenerateContext) => {
    if (!ctx) return generate(lv, ctx);
    const target = Math.min(lv, config.subTools?.find(t => t.key === ctx.subTool)?.levels ?? config.levels ?? 1);
    return generate(target, { subTool: ctx.subTool, options: resolvedOptions(config.options ?? [], ctx.options, target, ctx.subTool) });
  }, [config, generate]);
  const basket = usePrintBasket({ config, saved: keeper.saved!, generate: generateSaved, onLoad: (it) => keeper.onPick(savedId(it)), printProblems: (problems, mode, win, subtitle) => printProblemsRef.current(problems, mode, win, subtitle) });
  // the saved-questions control (pin + print basket) the toolbar and the phone's bottom bar show
  const savedUi = hasBasketPrint(config) ? { ...keeper, basket: basket.basket } : keeper;
  // stepping through the saved list in a lesson: this tool's saved questions, and where the question on screen is among them
  const hereItems = (keeper.saved?.items ?? []).filter((i) => i.page === window.location.pathname);
  const hereRecipe = decisionRecipe(problem, subTool, level, ctxOf(subTool, options, level).options);
  const hereIdx = hereRecipe ? hereItems.findIndex((i) => savedId(i) === savedId({ ...hereRecipe, page: window.location.pathname, pageTitle: config.pageTitle })) : -1;
  const canStepBack = hereItems.length > 0 && (hereIdx < 0 || hereIdx > 0);
  const canStepOn = hereItems.length > 0 && hereIdx < hereItems.length - 1;
  const stepSaved = (dir: 1 | -1) => {
    // not on a saved question yet: forward goes to the first, back to the last
    const to = hereIdx < 0 ? (dir === 1 ? 0 : hereItems.length - 1) : hereIdx + dir;
    const it = hereItems[to];
    if (it) keeper.onPick(savedId(it));
  };

  // keep the address bar bookmarkable
  useEffect(() => {
    const q = new URLSearchParams();
    if (tabs.length && subTool !== tabs[0]?.key) q.set("tool", subTool);
    if (level !== 1) q.set("level", String(level));
    for (const o of config.options ?? []) if (shownFor(subTool, options, level)(o) && options[o.key] !== (o.multi ? "" : o.defaultFor?.(level) ?? o.choices[0].value)) q.set(`o_${o.key}`, optionValue(o, options[o.key], level, subTool));
    const keep = new URLSearchParams(window.location.search).get("tpl"); // dev link: pinned template
    if (keep) q.set("tpl", keep);
    const s = q.toString();
    window.history.replaceState(window.history.state, "", window.location.pathname + (s ? `?${s}` : ""));
  }, [level, subTool, options]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: config is fixed for a tool, and the tabs follow the options listed here

  // ← / → (or Space) step through a worked example, Home and End go to the question and the answer; Esc leaves fullscreen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !sandbox) setFullscreen(false);
      const t = e.target as HTMLElement | null;
      if (e.ctrlKey || e.metaKey || e.altKey || infoOpen || (t && /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))) return; // never step while typing or while a dialog is open
      if (e.key === "ArrowRight") { setShowAll(false); setStepIdx((i) => Math.min(maxBeat, i + 1)); }
      if (e.key === "ArrowLeft") { setShowAll(false); setStepIdx((i) => Math.max(-1, i - 1)); }
      // Space is "next" when nothing that uses Space itself (a button, link, summary) has the focus
      if (e.key === " " && t && !/^(BUTTON|A|SUMMARY)$/.test(t.tagName)) { e.preventDefault(); setShowAll(false); setStepIdx((i) => Math.min(maxBeat, i + 1)); }
      if (e.key === "Home" && t && !/^(BUTTON|A|SUMMARY)$/.test(t.tagName)) { setShowAll(false); setStepIdx(-1); }
      if (e.key === "End" && t && !/^(BUTTON|A|SUMMARY)$/.test(t.tagName)) { setShowAll(false); setStepIdx(maxBeat); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [maxBeat, infoOpen, sandbox]);

  const infoBase: InfoSection[] = config.infoSections ?? [
    {
      title: config.pageTitle,
      icon: "🕸️",
      content: [
        { label: "Worked Example", detail: "Every question is worked through: the question and one large network, with the working beside it one step at a time (Next / Back, or the arrow keys). Earlier steps fade but stay on screen; Show all jumps to the end." },
      ],
    },
  ];

  // what each level means lives in the Info (burger menu), as in the other tools, not under the toolbar
  const defaultLevelLabels = Array.isArray(config.levelLabels) ? config.levelLabels : config.levelLabels?.default;
  const infoSections: InfoSection[] = defaultLevelLabels && levelCount > 1 && !config.levelInfo
    ? [...infoBase, { title: "Levels", icon: "📶", content: defaultLevelLabels.slice(0, levelCount).map((d, i) => ({ label: `Level ${i + 1}`, detail: d })) }]
    : infoBase;

  // "About this tool": the purpose, then the tabs on offer now, each with its blurb, what its levels mean and the options that apply to it
  const aboutModel: AboutModel | undefined = tabs.length === 0 ? undefined : (() => {
    const labelsFor = (key: string) => (Array.isArray(config.levelLabels) ? config.levelLabels : config.levelLabels?.[key] ?? config.levelLabels?.default ?? []);
    const overview = infoSections.flatMap((s) => s.content).find((i) => /^overview$/i.test(i.label));
    return {
      summary: config.purpose ?? overview?.detail ?? "",
      topics: [],
      subTools: tabs.map((t) => {
        const n = t.levels ?? config.levels ?? 1;
        return {
          key: t.key, name: t.label, purpose: t.blurb ?? "", levels: n > 1 ? labelsFor(t.key).slice(0, n) : [],
          options: (config.options ?? []).filter((o) => (!o.forSubTools || o.forSubTools.includes(t.key)) && whenOk(o.when, withTicks(config, options, level, t.key)))
            .map((o) => { const list = o.choices.map((c) => (c.sub ? `${c.label} ${c.sub}` : c.label)).join(" · "); return { label: o.label, detail: o.info ?? `${list}.`, ...(o.info ? { choices: list } : {}) }; }),
        };
      }),
    };
  })();

  const questionNet = problem.vertexOnlyQuestion ? { ...netOf(problem), edges: [] } : netOf(problem); // a table-only question draws just the vertices
  // a problem with no network draws only through its tool's own `renderCanvas`
  const shownCanvas = (st: SolveStep | undefined) =>
    renderCanvas ? renderCanvas(problem, st) : problem.network || st?.network ? <NetworkView network={st?.network ?? (!st ? questionNet : netOf(problem))} step={st} background="#ffffff" /> : null;
  // `problem.caption` sits under the picture as the question is first shown (the working carries its own running figures)
  const shown = (st: SolveStep | undefined) => problem.caption && !st ? (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative min-h-0 flex-1">{shownCanvas(st)}</div>
      <div className="shrink-0 py-2 text-center text-base font-semibold text-gray-800"><InlineMath text={problem.caption} /></div>
    </div>
  ) : shownCanvas(st);
  /** print a set of questions (exam-style ones as papers with mark schemes, skill ones as a numbered worksheet with an answers page) into a window already opened at the click */
  const printProblemList = async (problems: DecisionProblem[], mode: PrintMode, win: Window, subtitle?: string) => {
    const examProblems = problems.filter((pr) => pr.exam);
    const skillProblems = problems.filter((pr) => !pr.exam);
    // skill questions: numbered, each with a blank working box (more room for a longer kind), then a page of answers
    const roomFor = (k: string | undefined): "s" | "m" | "l" => (k === "powers" ? "l" : k && k.startsWith("cons") ? "m" : "s");
    const sp = config.skillPrint;
    const html = async (node: React.ReactNode): Promise<string | undefined> => {
      if (node == null) return undefined;
      const { renderToStaticMarkup } = await import("react-dom/server");
      return renderToStaticMarkup(<>{node}</>);
    };
    const skillQuestions = await Promise.all(skillProblems.map(async (pr) => ({
      prompt: pr.prompt, answer: pr.answer?.text ?? "", space: sp ? ("l" as const) : roomFor(pr.dim?.kind),
      figure: sp?.figure ? await html(sp.figure(pr)) : undefined,
      working: sp?.working ? await html(sp.working(pr, solve ? solve(pr) : [])) : undefined,
    })));
    const skill = skillProblems.length ? { title: config.pageTitle, subtitle, layout: { perPage: !!sp?.perPage, fill: !!sp?.fill, space: sp?.noBox ? ("none" as const) : sp?.dots ? ("dots" as const) : ("auto" as const) }, questions: skillQuestions } : null;
    let inputs: Parameters<typeof printSheets>[0] = [];
    if (examProblems.length) {
      const { renderToStaticMarkup } = await import("react-dom/server");
      inputs = examProblems.map((pr) => {
        // a written-working picture (Dimensional Analysis) is drawn to fit a screen panel: on paper the student writes their own, so nothing is drawn
        const draw = (view?: unknown) => pr.dim ? "" : renderToStaticMarkup(<>{renderCanvas ? renderCanvas(pr, view ? { caption: "", edgeStates: {}, flowView: view as SolveStep["flowView"] } : undefined) : null}</>);
        const drawStep = (st: SolveStep) => pr.dim ? "" : renderToStaticMarkup(<>{renderCanvas ? renderCanvas(pr, st) : null}</>);
        const hasAug = pr.exam!.parts.some((x) => x.role === "augment");
        return {
          title: config.pageTitle, subtitle, exam: pr.exam!, questionFigure: pr.exam!.screenFigureOnly ? "" : draw(), workingBox: !!pr.dim, partFigures: pr.exam!.parts.map((p, k, all) => (p.figure && all[k - 1]?.figure?.label !== p.figure.label ? draw(p.figure.view) : null)), answerFigures: pr.exam!.parts.map((p) => (p.stepView ? drawStep(p.stepView) : p.view ? draw(p.view) : null)),
          // where the student draws (potentials, flow augmentation) they get the network with nothing on it: no capacities, no flows
          blankFigures: pr.exam!.parts.map((p) => {
            if (p.blankStep) return drawStep(p.blankStep);
            if (!p.view || !(p.role === "potentials" || p.role === "augment" || (p.role === "superAdd" && hasAug))) return null;
            // the student ADDS the supersource / supersink, so none of these networks has them: they draw them on the first one and work on it
            const addsSuper = pr.exam!.parts.some((x) => x.role === "superAdd");
            const base = (p.figure?.view ?? pr.flow?.examView ?? {}) as { net?: unknown; labelPos?: unknown };
            const v = (p.role === "superAdd" || (p.role === "augment" && addsSuper) ? base : p.view) as { net?: unknown; labelPos?: unknown };
            return draw({ net: v.net, labelPos: v.labelPos ?? pr.flow?.labelPos, hideBounds: true });
          }),
        };
      });
    }
    printSheets(inputs, skill, { papers: mode !== "answers", schemes: mode !== "questions", win });
  };
  printProblemsRef.current = printProblemList;
  const legendItems = problem.legend ?? config.legend;
  const matrixMode = problem.matrixMode ?? (config.hideMatrix ? "off" : config.questionMatrix ? "question" : "working");
  const showMatrix = matrixMode === "question" || (matrixMode === "working" && !atQuestion);
  const canvasStep = current; // undefined at the question: the network as given
  const footer = typeof config.canvasFooter === "function" ? config.canvasFooter(problem) : config.canvasFooter;

  // ── pieces ────────────────────────────────────────────────────────────────────
  const home = homeTarget();
  // The top of every page, as on the Decision and Mechanics hubs: no coloured bar, just a small "‹ back" breadcrumb at the left, the menu at the right, on the page itself.
  // On a phone, once a question is showing, the setup in one quiet line sits between them (tap to change it).
  const setupLine = narrow && started && !chooser
    ? [...topOptions.map((o) => o.choices.find((c) => c.value === options[o.key])?.label ?? ""), tabs.length > 1 ? tabs.find((t) => t.key === subTool)?.label ?? "" : "", hasLevels ? `L${level}` : ""].filter(Boolean).join(" · ")
    : "";
  const navBar = (
    <>
    <div style={{ backgroundColor: PAGE_BG }}>
      <div className="max-w-[1180px] mx-auto px-3 sm:px-8 pt-2.5 pb-0.5 flex justify-between items-center gap-2">
        <button onClick={() => { window.location.href = home.href; }} aria-label={home.hub ? `Back to ${home.label}` : "Home"} className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 px-1.5 py-2 min-h-[40px] rounded-lg transition-colors shrink-0">
          {home.hub ? <ChevronLeft size={18} /> : <Home size={18} />}
          <span className="font-semibold text-sm">{home.label}</span>
        </button>
        {setupLine && (
          <button onClick={() => setDrawer(true)} aria-label="Change the question type, level and options" className="min-w-0 flex items-center gap-1 px-2 py-2 -my-2 text-[13px] font-medium text-slate-500 active:text-slate-900">
            <span className="truncate">{setupLine}</span><ChevronDown size={14} className="shrink-0" />
          </button>
        )}
        <div className="relative shrink-0">
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close the menu" : "Open the menu"} aria-expanded={menuOpen} className="text-slate-500 hover:text-slate-900 p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg transition-colors">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          {menuOpen && <MenuDropdown onClose={() => setMenuOpen(false)} onOpenInfo={() => setInfoOpen(true)} keeper={isPhone ? undefined : keeper} printables={isPhone ? [] : [
            ...(config.printTemplates ? [{ label: "Print templates…", hint: "Blank grids and boxes to plot histograms and Gantt charts", onClick: () => setPrintOpen(true) }] : []),
            ...basket.menuItems,
          ]}  />}
        </div>
      </div>
    </div>
    {config.devNotice && <DevNotice id={window.location.pathname} text={config.devNotice} />}
    </>
  );

  const tabBtn = (active: boolean) =>
    `px-4 py-2 sm:px-5 rounded-full font-semibold text-sm sm:text-[15px] transition-colors ${active ? "bg-blue-900 border border-blue-900 text-white shadow-sm" : "bg-white border border-slate-300 text-slate-800 shadow-sm hover:bg-slate-50 hover:border-slate-400"}`;

  const levelInfoDialog = levelInfoOpen && levelLabelList ? <LevelInfoDialog title={tabs.find((x) => x.key === subTool)?.label} labels={levelLabelList.slice(0, levelCount)} level={level} onClose={() => setLevelInfoOpen(false)} onPickLevel={i => changeLevel(i + 1)}
    optionsAt={(i) => optionsAt(i + 1).map((o) => {
      const on = o.multi ? ticksOf(o, "", i + 1, subTool) : [o.defaultFor?.(i + 1, subTool) ?? o.choices[0].value];
      return { title: o.label, info: o.info, items: o.choices.map((c) => ({ label: c.label, on: on.includes(c.value) })) };
    }).filter((g) => g.items.length > 1)} /> : null;

  const changeLevel = (lv: number) => {
    setLevel(lv);
    const opts = optionsFor(subTool, lv);
    setOptions(opts);
    newQuestion(lv, subTool, opts);
  };
  const controlRowFor = (compact: boolean) => (
      // three cells like ToolShell's toolbar: the level buttons at the start, Question Options always in the exact centre (whatever the number of
      // levels), pin and New Question at the end. Narrower windows wrap instead.
      <div className={compact ? "flex flex-wrap items-center justify-end gap-2 [&_button]:whitespace-nowrap" : "flex flex-wrap items-center justify-between gap-x-2 xl:gap-x-4 gap-y-3 lg:grid lg:grid-cols-[1fr_auto_1fr] [&_button]:whitespace-nowrap"}>
        <div className="flex justify-start">{hasLevels && !compact && (
          <div className="relative flex items-center">
          <DifficultyToggle
            value={levelKey(Math.min(level, levelCount))}
            levels={Array.from({ length: levelCount }, (_, i) => levelKey(i + 1))}
            onChange={(v) => changeLevel(parseInt(v.replace("level", ""), 10))}
          />
          {config.levelInfo && levelLabelList && (
            <span className="ml-1.5"><LevelInfoButton onClick={() => setLevelInfoOpen(true)} /></span>
          )}
          </div>
        )}</div>
        {/* always present, always in the same place; greyed when this question type has nothing to choose (the slim exam bar leaves it out instead) */}
        {!compact && (
          <div className="relative" ref={optionsPop.ref}>
            <button
              onClick={() => { if (visibleOptions.length > 0) optionsPop.setOpen(!optionsPop.open); }}
              disabled={visibleOptions.length === 0}
              title={visibleOptions.length === 0 ? (problem.exam ? "Exam-style questions have no options: choose Skills to set options" : "No options for this question type") : undefined}
              className={`px-4 py-2 rounded-xl border font-semibold text-base transition-colors flex items-center gap-2 ${visibleOptions.length === 0 ? "bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed" : optionsPop.open ? "bg-blue-900 border-blue-900 text-white" : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"}`}
            >
              Question Options
              <ChevronDown size={18} style={{ transition: "transform 0.2s", transform: optionsPop.open ? "rotate(180deg)" : "rotate(0)" }} />
            </button>
            {optionsPop.open && visibleOptions.length > 0 && (
              <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-xl shadow-card border border-slate-300 z-50 p-5 max-h-[85dvh] overflow-y-auto ${optionsSplit ? "w-[min(54rem,calc(100vw-2rem))]" : "w-[min(38rem,92vw)]"}`}>
                <DecisionOptionGroups groups={visibleOptions} options={options} level={level} sub={subTool} onChange={changeOption} split={optionsSplit} />
              </div>
            )}
          </div>
        )}
        <div className={`flex gap-2 xl:gap-3 items-center justify-end ${compact ? "" : "ml-auto lg:ml-0"}`}>
          {hereItems.length > 0 && !isPhone && (
            <div className="flex items-center rounded-xl border border-slate-200 bg-white h-10" role="group" aria-label="Move through the saved questions">
              <button onClick={() => stepSaved(-1)} disabled={!canStepBack} aria-label="Previous saved question" title="Previous saved question" className="w-10 h-10 flex items-center justify-center text-blue-900 hover:bg-slate-50 rounded-l-xl disabled:opacity-30"><ChevronLeft size={18} /></button>
              <span className="px-1 text-sm font-semibold text-slate-600 tabular-nums whitespace-nowrap" title={hereIdx >= 0 ? `Saved question ${hereIdx + 1} of ${hereItems.length}` : `${hereItems.length} saved question${hereItems.length === 1 ? "" : "s"}`}>{hereIdx >= 0 ? hereIdx + 1 : "–"} / {hereItems.length}</span>
              <button onClick={() => stepSaved(1)} disabled={!canStepOn} aria-label="Next saved question" title="Next saved question" className="w-10 h-10 flex items-center justify-center text-blue-900 hover:bg-slate-50 rounded-r-xl disabled:opacity-30"><ChevronRight size={18} /></button>
            </div>
          )}
          <PinButton keeper={savedUi} />
          <button onClick={() => newQuestion()} className="px-4 xl:px-6 py-2 bg-blue-900 text-white rounded-xl font-semibold text-base hover:bg-blue-800 flex items-center gap-2">
            <RefreshCw size={18} /> New Question
          </button>
        </div>
      </div>
  );
  const controlRow = controlRowFor(false);

  // the tiles for every combination of the chooser's filters (course × practice…), so the open chooser keeps one height whatever is chosen
  const chooserVariants = chooser ? chooserFilters.reduce<Array<Record<string, string>>>((acc, o) => acc.flatMap((a) => o.choices.map((c) => ({ ...a, [o.key]: c.value }))), [{}]).map((values) => ({ values, tabs: tabsFor(config, settle(config, { ...options, ...values }, level)) })) : undefined;
  const topicChooserFor = (startOpen: boolean, after?: () => void) => chooser ? (
    <TopicChooser chooser={chooser} filters={chooserFilters} options={options} tabs={tabs} variants={chooserVariants} subTool={subTool} narrow={narrow}
      startOpen={startOpen}
      onFilter={chooseTop} onTopic={(k) => { chooseSubTool(k); after?.(); }} />
  ) : null;
  const topicChooser = topicChooserFor(typeof window !== "undefined" && !/[?&](tool|level)=/.test(window.location.search) && !problem.exam);

  // ── Laptop: the question page stays quiet. Choosing (question type, level, options) lives in one setup sheet, opened from a single chip on the slim bar. ──
  const setupLabel = [tabs.find((t) => t.key === subTool)?.label, hasLevels ? `Level ${Math.min(level, levelCount)}` : ""].filter(Boolean).join(" · ");
  const setupChip = (
    <button onClick={() => setSetupOpen(true)} aria-haspopup="dialog" title="Change the question type, level and options"
      className="h-10 min-w-0 max-w-[26rem] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
      <SlidersHorizontal size={16} className="shrink-0 text-slate-500" /><span className="truncate">{setupLabel || "Set up"}</span><ChevronDown size={16} className="shrink-0 text-slate-400" />
    </button>
  );
  const setupHeading = (t: string) => <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">{t}</div>;
  const setupSheet = setupOpen ? (
    <div className="fixed inset-0 z-[90] bg-slate-900/40 flex items-start justify-center overflow-y-auto p-4 sm:p-8" onClick={() => setSetupOpen(false)} role="dialog" aria-label="Set up questions">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-300 bg-white shadow-lift" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 pt-4 pb-3">
          <div className="text-base font-semibold text-slate-900">Set up questions</div>
          <button onClick={() => setSetupOpen(false)} aria-label="Close" className="-mr-2 w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="px-6 pb-5 flex flex-col gap-6">
          {!chooser && topOptions.map((o) => (
            <div key={o.key}>{setupHeading(o.label)}<SegButtons value={options[o.key]} opts={o.choices} onChange={(v) => chooseTop(o.key, v)} /></div>
          ))}
          {chooser ? topicChooserFor(true, () => setSetupOpen(false)) : tabs.length > 1 && (
            <div>{setupHeading("Question type")}
              <div className="flex flex-wrap gap-2">
                {tabs.map((t) => (
                  <button key={t.key} disabled={tabOff(t, options, level, t.key)} title={tabOff(t, options, level, t.key) ? "Not available with this A2 Questions setting" : undefined}
                    onClick={() => { chooseSubTool(t.key); setSetupOpen(false); }} className={`${tabBtn(subTool === t.key)} disabled:opacity-40 disabled:cursor-not-allowed`}>{t.label}</button>
                ))}
              </div>
            </div>
          )}
          {hasLevels && (
            <div>{setupHeading("Level")}
              <div className="flex items-center gap-2">
                <DifficultyToggle value={levelKey(Math.min(level, levelCount))} levels={Array.from({ length: levelCount }, (_, i) => levelKey(i + 1))} onChange={(v) => changeLevel(parseInt(v.replace("level", ""), 10))} />
                {config.levelInfo && levelLabelList && <LevelInfoButton onClick={() => setLevelInfoOpen(true)} />}
              </div>
            </div>
          )}
          {visibleOptions.length > 0 && <div>{setupHeading("Question options")}<DecisionOptionGroups groups={visibleOptions} options={options} level={level} sub={subTool} onChange={changeOption} split={optionsSplit} /></div>}
        </div>
        <div className="border-t border-slate-200 px-6 py-3 flex justify-end">
          <button onClick={() => setSetupOpen(false)} className="px-6 h-10 rounded-xl bg-blue-900 text-white font-semibold text-base hover:bg-blue-800">Done</button>
        </div>
      </div>
    </div>
  ) : null;

  // Step controls live at the foot of the Answer section (as in the other tools' worked examples), not in the
  // question control bar: ◀ back · where we are · Show all ⇄ Step by step · next ▶, then a dot strip.
  // `gutter`: fullscreen leaves room on the right for the floating pen (ink) button so it never sits on Next
  const stepNavFor = (gutter: boolean) => (
    <div className={`border-t border-gray-200 bg-gray-50 ${gutter ? "pl-4 pr-16" : "px-4"} py-3 flex flex-col gap-2`}>
      {/* row 1: back, then ONE wide primary button (Show working / Next step) so the label never wraps or gets squeezed */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => jump(stepIdx - 1)}
          disabled={atQuestion}
          title="Back (←)"
          aria-label="Previous step"
          className="w-12 h-12 shrink-0 rounded-xl border-2 border-gray-300 bg-white flex items-center justify-center text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={26} />
        </button>
        <button
          onClick={() => jump(stepIdx + 1)}
          disabled={stepIdx >= maxBeat}
          title="Next (→ or Space)"
          className="flex-1 min-w-0 h-12 px-3 rounded-xl bg-blue-900 text-white font-bold text-base whitespace-nowrap flex items-center justify-center gap-1.5 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span className="truncate">{atQuestion ? "Show working" : onAnswer ? "Answer shown" : stepIdx + 1 >= maxBeat && answerText ? "Show answer" : "Next step"}</span>
          <ChevronRight size={22} className="shrink-0" />
        </button>
      </div>
      {/* row 2: where we are, the dots (one line, fading at the edges) and Show all */}
      <div className="flex items-center justify-between gap-3">
        <div className="font-bold text-gray-600 text-sm whitespace-nowrap shrink-0">
          {atQuestion ? "Question" : onAnswer ? "Answer" : `Step ${idx + 1} of ${steps.length}`}
        </div>
        <StepDots n={steps.length} cur={atQuestion ? -1 : onAnswer ? steps.length : idx} hasAnswer={!!answerText} onJump={(i) => jump(i >= steps.length ? last + 1 : i)} />
        <button
          onClick={() => {
            // a second press in the same place puts the class back where they were, never at the start or the end
            if (showAll) jump(resumeAt.current);
            else { resumeAt.current = stepIdx; setShowAll(true); setStepIdx(maxBeat); }
          }}
          className="text-sm font-bold text-blue-900 hover:bg-blue-50 rounded-lg px-2.5 min-h-[40px] flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <FastForward size={14} /> {showAll ? "Step by step" : "Show all"}
        </button>
      </div>
      {!narrow && <div className="text-[11px] text-gray-500 text-center -mt-1">← → to step · Space for next</div>}
    </div>
  );
  const stepNav = stepNavFor(false);

  // once the working starts the question folds to one line (tap to read it in full) so the working gets the room
  const [qOpen, setQOpen] = useState(false);
  useEffect(() => { if (atQuestion) setQOpen(false); }, [atQuestion, problem]);
  // question stage (every Decision tool; laptop and tablet landscape only; `config.questionStage` adds a figure): before the steps start the question is shown large and centred over the tool, then shrinks away
  // toward the question card at the top right as the first step begins. It stays mounted and is only hidden, so the shrink is a transition.
  const questionStage = config.questionStage ?? {};   // every Decision tool has the enlarge button; a tool's own `questionStage` only adds its figure
  const stageOn = !narrow && !problem.exam;
  // it is never open on arrival: the enlarge button on the question card opens it (in the page and in fullscreen), and a step, a new question or its own button closes it
  const [stageOpen, setStageOpen] = useState(false);
  useEffect(() => { setStageOpen(false); }, [stepIdx, problem]);
  const cardPrompt = (size: string) => questionStage.paragraphsInCard
    ? <QuestionText prompt={problem.prompt} size={size} compact />
    : <div className={`${size} font-semibold text-gray-900 leading-snug`}><InlineMath text={problem.prompt} /></div>;
  const questionBlock = (big: boolean) => {
    const folded = !atQuestion && (stageOn || !qOpen);
    return (
      <div className={`relative rounded-xl ${folded ? "px-4 py-2" : big ? (short ? "px-5 py-3" : "px-6 py-4") : "px-4 py-2.5"} flex-shrink-0`} style={{ backgroundColor: qBg, border: "1px solid #e5e7eb" }}>
        {stageOn && (
          <button type="button" onClick={() => setStageOpen(true)} aria-label="Show the question large" title="Show the question large"
            className={`absolute right-3 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-lg bg-black/5 hover:bg-black/10`}><PictureInPicture2 size={16} color="#6b7280" /></button>
        )}
        {atQuestion ? (
          <>
            <div className={`text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5 ${stageOn ? questionStage.paragraphsInCard ? "min-h-7 pr-9" : "pr-9" : ""}`}>{config.instruction ?? "Question"}</div>
            <div className={questionStage.paragraphsInCard ? "max-h-[42dvh] overflow-y-auto" : stageOn ? "pr-9" : undefined}>{cardPrompt(big ? (short ? "text-lg" : "text-xl xl:text-2xl") : "text-base")}</div>
          </>
        ) : (
          <button type="button" onClick={() => (stageOn ? setStageOpen(true) : setQOpen(!qOpen))} title={stageOn ? "Show the question large" : qOpen ? "Fold the question" : "Show the whole question"} className={`w-full text-left flex items-start gap-2 ${stageOn ? "pr-9" : ""}`}>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-0.5">{config.instruction ?? "Question"}</div>
              <div className={`${big ? (short ? "text-lg" : "text-xl") : "text-base"} font-semibold text-gray-900 leading-snug ${qOpen && !stageOn ? "" : "truncate"}`}><InlineMath text={problem.prompt} /></div>
            </div>
            {!stageOn && <ChevronDown size={18} className="mt-1 flex-shrink-0 text-slate-400" style={{ transition: "transform 0.2s", transform: qOpen ? "rotate(180deg)" : "rotate(0)" }} />}
          </button>
        )}
      </div>
    );
  };

  const canvasBox = (height: string) => (
    <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-white" style={{ height, minHeight: narrow ? 200 : 300 }}>
      {shown(canvasStep)}
      <button
        onClick={() => setFullscreen(true)}
        title="Fullscreen"
        aria-label="Fullscreen"
        className={`absolute top-3 right-3 w-10 h-10 rounded-lg flex items-center justify-center bg-black/5 hover:bg-black/10`}
      >
        <Maximize2 size={18} color="#6b7280" />
      </button>
      {!config.noSandbox && (
      <button
        onClick={() => setSandbox(true)}
        title="Open this picture in the sandbox — move vertices, zoom and annotate"
        className="absolute top-3 left-14 h-9 px-2.5 rounded-lg flex items-center gap-1.5 bg-black/5 hover:bg-black/10 text-gray-500 font-bold text-sm"
      >
        <Move size={17} /> <span className={narrow ? "hidden" : ""}>Sandbox</span>
      </button>
      )}
    </div>
  );

  const overlay = sandbox ? (
    <SandboxOverlay
      title={config.pageTitle}
      problem={problem}
      step={current}
      steps={steps}
      idx={Math.min(stepIdx, last)}
      onStep={jump}
      renderCanvas={renderCanvas}
      matrixMissing={config.matrixMissing}
      footer={footer}
      onClose={() => setSandbox(false)}
    />
  ) : null;

  // ANSWER — empty until asked for, then built up one step at a time; the controls sit at its foot
  const answerCard = (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden flex flex-col flex-1 min-h-[300px] lg:min-h-[190px]">
      <div className="px-5 pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-gray-400">Answer</div>
      {/* the steps fill the space the card is given, so the controls below never move as steps are added */}
      <div className="relative flex-1 min-h-[7rem]">
        <div className="absolute inset-0">
          {atQuestion ? (
            <div className="px-5 pb-5 text-base text-gray-500 leading-snug">The working and the answer appear here, one step at a time.</div>
          ) : (
            <StepCascade steps={steps} idx={idx} answer={onAnswer ? answerText : null} all={showAll} onOpen={openStep} onClose={closeStep} meta={meta} />
          )}
        </div>
      </div>
      {stepNav}
    </div>
  );
  // The table is the working's main object, so it sits right under the question — above the step text, always in view with it
  const matrixInner = (
    <div className="mx-auto w-fit">
      <MatrixView network={netOf(problem)} step={canvasStep} bare missing={config.matrixMissing} />
    </div>
  );
  const matrixCard = showMatrix ? (
    <div className="rounded-xl border border-gray-200 bg-white p-4 overflow-x-auto">{matrixInner}</div>
  ) : null;
  const stageView: "graph" | "table" = stageTab ?? (current?.matrix ? "table" : "graph");
  const workingExtras = (
    <>
      {current?.list && current.list.items.length > 0 && <ListCard list={current.list} />}
      {current?.route && current.route.length > 0 && <RouteCard route={current.route} />}
    </>
  );
  const canvasCol = (
    <>
      {narrow ? canvasBox("250px") : <div className="flex-1 min-h-0">{canvasBox("100%")}</div>}
      {footer && <div className="flex justify-center">{footer}</div>}
      {!atQuestion && legendItems && <Legend items={legendItems} />}
    </>
  );

  // tablet (landscape): the phone's way of working (question, picture, then the working appears, the stepper and buttons fixed at the foot)
  // with the picture beside the question and steps instead of above them
  const exampleTablet = (
    <div className="grid gap-4 p-4 h-full" style={{ gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)" }}>
      <div className="flex flex-col gap-2 min-w-0 min-h-0">
        {showMatrix && (
          <div className="flex rounded-lg border border-gray-300 overflow-hidden self-center text-sm font-bold shrink-0">
            {(["graph", "table"] as const).map((t) => (
              <button key={t} onClick={() => setStageTab(t)} className={`px-5 py-1.5 ${stageView === t ? "bg-blue-900 text-white" : "bg-white text-gray-600"}`}>{t === "graph" ? "Graph" : "Table"}</button>
            ))}
          </div>
        )}
        <div className="flex-1 min-h-0">
          {showMatrix && stageView === "table"
            ? <div className="h-full overflow-auto rounded-xl border border-gray-200 bg-white p-2 flex justify-center">{matrixInner}</div>
            : canvasBox("100%")}
        </div>
        {footer && <div className="flex justify-center shrink-0">{footer}</div>}
        {legendItems && <div className="shrink-0"><Legend items={legendItems} /></div>}
      </div>
      <div className="flex flex-col gap-3 min-w-0 min-h-0">
        <div className="shrink-0 rounded-xl border border-gray-200 bg-white px-4 py-3 overflow-y-auto" style={{ maxHeight: "42%" }}>{cardPrompt("text-lg")}</div>
        {((current?.list && current.list.items.length > 0) || (current?.route && current.route.length > 0)) && (
          <div className="flex flex-col gap-2 shrink-0 overflow-y-auto" style={{ maxHeight: "16%" }}>{workingExtras}</div>
        )}
        <div className="relative flex-1 min-h-[8rem] rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden">
          <div className="absolute inset-0">
            {atQuestion
              ? <div className="p-5 text-base text-gray-500 leading-snug">Press Show working to work it through, one step at a time.</div>
              : <StepCascade steps={steps} idx={idx} answer={onAnswer ? answerText : null} all={showAll} onOpen={openStep} onClose={closeStep} meta={meta} />}
          </div>
        </div>
      </div>
    </div>
  );

  // an honest nudge: these tools are made for a bigger screen
  const phoneNote = <p className="text-center text-[11px] text-slate-400 leading-snug px-3 pt-1">Best on a tablet or laptop.</p>;
  // the phone's open page: the question as plain text, then (on request) the whole solution, scrolling: no cards, no stepper
  const examplePhoneSolution = (
    <div className="flex flex-col gap-5 px-1 pb-6">
      {cardPrompt("text-lg")}
      {!atQuestion && renderSolution ? renderSolution(problem, rawSteps) : null}
      {phoneNote}
    </div>
  );
  const example = tabletLand ? exampleTablet : phoneSolution ? examplePhoneSolution : narrow ? (
    // phone: laid out like the other tools' phone Worked Example — the whole question, the picture, then (once the answer is
    // asked for) the working in its own closed box that scrolls inside itself; the stepper and buttons are fixed at the bottom.
    // The table and the graph share the stage (a switch, automatic when a step builds the table).
    <div className={`flex flex-col gap-2.5 p-3 ${atQuestion ? "" : "h-full"}`}>
      {atQuestion
        ? <div className="text-left font-medium text-gray-900 leading-relaxed shrink-0 text-lg py-1"><InlineMath text={problem.prompt} /></div>
        : <button type="button" onClick={() => setPromptOpen((o) => !o)} aria-expanded={promptOpen}
            className={`text-left font-medium text-gray-900 leading-snug shrink-0 text-sm ${promptOpen ? "" : "line-clamp-2"}`}><InlineMath text={problem.prompt} /></button>}
      {showMatrix && (
        <div className="flex rounded-lg border border-gray-300 overflow-hidden self-center text-sm font-bold shrink-0">
          {(["graph", "table"] as const).map((t) => (
            <button key={t} onClick={() => setStageTab(t)} className={`px-4 py-1 ${stageView === t ? "bg-blue-900 text-white" : "bg-white text-gray-600"}`}>{t === "graph" ? "Graph" : "Table"}</button>
          ))}
        </div>
      )}
      {showMatrix && stageView === "table"
        ? <div className="overflow-auto rounded-xl border border-gray-200 bg-white p-2 flex justify-center shrink-0" style={{ maxHeight: atQuestion ? "40dvh" : "24dvh" }}>{matrixInner}</div>
        : canvasBox(problem.dim || problem.mech || problem.lp || problem.sx ? (atQuestion ? "40dvh" : "50dvh") : atQuestion ? (showMatrix ? "40dvh" : "48dvh") : (showMatrix ? "34dvh" : ((current?.list && current.list.items.length > 0) || (current?.route && current.route.length > 0)) ? "38dvh" : "47dvh"))} {/* a written working needs room to be read: the page is scaled to fit its box, so a short box makes small writing */}
      {atQuestion && legendItems && <Legend items={legendItems} />}
      {atQuestion && phoneNote}
      {!atQuestion && (
        <>
          {legendItems && (
            <details className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1">
              <summary className="text-xs font-bold uppercase tracking-wider text-gray-400 cursor-pointer">Key</summary>
              <div className="pt-1"><Legend items={legendItems} /></div>
            </details>
          )}
          {((current?.list && current.list.items.length > 0) || (current?.route && current.route.length > 0)) && (
            <div className="flex flex-col gap-2 shrink-0 overflow-y-auto" style={{ maxHeight: "17dvh" }}>{workingExtras}</div>
          )}
          {/* only the current step, in a compact card under the picture: the picture is what changes, so it leads. All the steps are one tap away. */}
          <div className="flex-1 min-h-[5.5rem] rounded-2xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 overflow-y-auto">
            <div className="flex items-start gap-2.5">
              <span className="shrink-0 w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center" style={{ background: onAnswer ? "#16a34a" : "#1e3a8a", color: "#fff" }}>{onAnswer ? "✓" : (meta[idx]?.raw ?? idx) + 1}</span>
              <div className="min-w-0 flex-1">
                {!onAnswer && steps[idx]?.phase && <span className="inline-block mb-1 rounded-full bg-indigo-100 text-blue-900 font-extrabold text-[11px] px-2 py-0.5">{steps[idx].phase}</span>}
                <div className="text-[15px] leading-snug text-slate-900 font-medium" style={{ whiteSpace: "pre-line", overflowWrap: "anywhere" }}>
                  {onAnswer ? <span className="font-bold text-green-800"><InlineMath text={answerText!} /></span> : <GlossCaption segments={glossSegments(steps[idx]?.caption ?? "", new Set())} />}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  ) : (
    <div className="p-3 sm:p-4 grid gap-4 sm:gap-5 items-stretch grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:h-[calc(var(--stage)+2rem)]" style={{ ["--stage" as string]: STAGE_H }}>
      {/* on a big screen both columns are exactly one laptop screen tall: the picture fills its column, the steps fill theirs; on a narrower one they stack */}
      <div className="flex flex-col gap-3 min-w-0 h-[46dvh] min-h-[300px] lg:min-h-0 lg:h-auto">
        {canvasCol}
      </div>
      <div className="flex flex-col gap-3 min-w-0 min-h-0 lg:overflow-y-auto">
        {questionBlock(false)}
        {matrixCard}
        {answerCard}
        {workingExtras}
      </div>
    </div>
  );

  // an exam-style question has its own layout (the picture and lettered parts with marks); everything else is the stepped working above
  // the question stage (see config.questionStage): laid over the working in the page and in fullscreen
  const stageEl = stageOn ? (
        <div data-question-stage="" aria-hidden={!stageOpen} className="absolute inset-0 z-20 flex items-start justify-center px-4 pt-4 pb-4 bg-slate-50"
          style={{ transformOrigin: "88% 6%", ...(stageOpen
            ? { opacity: 1, transform: "none", visibility: "visible", transition: "opacity .35s ease, transform .35s ease" }
            : { opacity: 0, transform: "scale(0.25)", visibility: "hidden", pointerEvents: "none", transition: "opacity .4s ease, transform .4s ease, visibility 0s linear .4s" }) }}>
          <div className="w-full max-w-4xl max-h-full overflow-auto rounded-2xl border border-slate-300 shadow-lift bg-white p-6 xl:p-8 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">{config.instruction ?? "Question"}</div>
              {atQuestion ? (
            <div className="flex items-center gap-2">
              <button onClick={() => setStageOpen(false)} tabIndex={stageOpen ? 0 : -1} className={`${BTN} bg-white text-slate-700 border border-slate-300 hover:bg-slate-50`}><Minimize2 size={18} /> Close</button>
              <button onClick={() => jump(0)} tabIndex={stageOpen ? 0 : -1} className={BTN_PRIMARY}><Eye size={18} /> Show working</button>
            </div>
          ) : (
            <button onClick={() => setStageOpen(false)} tabIndex={stageOpen ? 0 : -1} className={BTN_PRIMARY}><Minimize2 size={18} /> Back to the working</button>
          )}
            </div>
            <QuestionText prompt={problem.prompt} size={problem.prompt.length > 260 ? "text-lg xl:text-xl" : problem.prompt.length > 150 ? "text-xl xl:text-2xl" : "text-2xl xl:text-3xl"} />
            {questionStage.hasFigure?.(problem) && (questionStage.figure
          ? <div className="shrink-0 rounded-xl border border-slate-200 bg-white p-4">{questionStage.figure(problem)}</div>
          : <div className="relative shrink-0 rounded-xl border border-slate-200 overflow-hidden" style={{ height: "min(34vh, 320px)", minHeight: "13rem" }}>{shown(undefined)}</div>)}
          </div>
        </div>
  ) : null;
  const body = problem.exam ? isPhone ? null : <ExamPaper key={problem.exam.id} problem={problem} shown={shown} onPractise={practiseThis} footer={footer} narrow={narrow} /> : example;

  if (failed)
    return (
      <div>
        {navBar}
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-6 text-center" style={{ backgroundColor: PAGE_BG }}>
          <div className="text-2xl font-bold text-gray-900">Something went wrong building that question.</div>
          <button onClick={() => window.location.reload()} className={BTN_PRIMARY}><RefreshCw size={18} /> Reload the page</button>
        </div>
      </div>
    );

  // ── fullscreen: the whole working area — the network AND the question, working and step controls — filling the screen ──
  if (fullscreen)
    return (
      <div className="fixed inset-0 z-[200] flex flex-col" style={{ backgroundColor: PAGE_BG }}>
        {overlay}
        {levelInfoDialog}{printOpen && <PrintTemplates onClose={() => setPrintOpen(false)} />}{basket.ui}
        {/* the same level, options and New Question controls as the page, so a class never has to leave fullscreen to change question */}
        <div className="flex-shrink-0 px-4 pt-3 pb-2">{controlRow}</div>
        <div className="relative flex-1 min-h-0 overflow-auto md:overflow-hidden px-4 pb-4 pt-0 flex flex-col md:flex-row gap-4">
          {stageEl}
          <div className="flex flex-col gap-2 min-w-0 md:flex-[5] min-h-[60vh] md:min-h-0">
            <div className="relative flex-1 min-h-[320px] rounded-2xl border border-slate-300 shadow-card bg-white overflow-hidden">
              <div className="absolute inset-0">{shown(canvasStep)}</div>
              {/* in the same corner as the page's Fullscreen button, which this one replaces */}
              <button onClick={() => setFullscreen(false)} title="Exit fullscreen" className={`absolute top-3 right-3 w-9 h-9 rounded-lg flex items-center justify-center bg-black/5 hover:bg-black/10`}>
                <Minimize2 size={18} color="#6b7280" />
              </button>
              {!config.noSandbox && (
                <button onClick={() => setSandbox(true)} title="Open this picture in the sandbox — move vertices, zoom and annotate" className="absolute top-3 left-14 h-9 px-2.5 rounded-lg flex items-center gap-1.5 bg-black/5 hover:bg-black/10 text-gray-500 font-bold text-sm">
                  <Move size={17} /> Sandbox
                </button>
              )}
            </div>
            {footer && <div className="flex justify-center flex-shrink-0">{footer}</div>}
            {!atQuestion && legendItems && <div className="flex-shrink-0"><Legend items={legendItems} /></div>}
          </div>
          <div className="flex flex-col gap-3 min-w-0 min-h-0 md:flex-[3] md:max-w-[620px] md:overflow-y-auto">
            {questionBlock(true)}
            {matrixCard && <div className="flex-shrink-0">{matrixCard}</div>}
            <div className="rounded-2xl border border-slate-300 shadow-card bg-white overflow-hidden flex flex-col flex-1 min-h-[300px]">
              <div className="px-5 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Working</div>
              <div className="flex-1 min-h-0">
                {atQuestion ? (
                  <div className="px-5 pb-5 text-lg text-gray-500 leading-snug">The working and the answer appear here, one step at a time.</div>
                ) : (
                  <StepCascade steps={steps} idx={idx} answer={onAnswer ? answerText : null} all={showAll} big onOpen={openStep} onClose={closeStep} meta={meta} />
                )}
              </div>
              {stepNavFor(true)}
            </div>
            {current?.list && current.list.items.length > 0 && <div className="flex-shrink-0"><ListCard list={current.list} /></div>}
            {current?.route && current.route.length > 0 && <div className="flex-shrink-0"><RouteCard route={current.route} /></div>}
          </div>
        </div>
      </div>
    );

  if (narrow) {
    const launchSteps: Array<{ title: string; choices: Array<{ value: string; label: string }>; pick: (v: string) => void }> = [
      ...topOptions.map((o) => ({ title: o.label, choices: o.choices, pick: (v: string) => chooseTop(o.key, v) })),
      ...(tabs.length > 1 ? [{ title: "What are we practising?", choices: tabs.filter((t) => !tabOff(t, options, level, t.key)).map((t) => ({ value: t.key, label: t.label })), pick: (v: string) => { chooseSubTool(v); } }] : []),
    ];
    if (!started && launchSteps.length && !chooser) {
      const st = launchSteps[Math.min(launchIdx, launchSteps.length - 1)];
      return (
        <div>
          {navBar}
          <RotateHint show={isTablet && layout.portrait} />
          <div className="min-h-screen px-4 pt-6 pb-10" style={{ backgroundColor: PAGE_BG }}>
            <div className={`${isTablet ? "max-w-xl" : "max-w-md"} mx-auto flex flex-col gap-2`}>
              {launchIdx > 0 && <button onClick={() => setLaunchIdx(launchIdx - 1)} className="self-start text-sm font-semibold text-blue-900 mb-1">‹ Back</button>}
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{config.pageTitle}</h1>
              <h2 className="text-sm font-medium text-slate-500 mb-1">{st.title}</h2>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
              {st.choices.map((c) => (
                <button key={c.value} onClick={() => { st.pick(c.value); if (launchIdx + 1 >= launchSteps.length) setStarted(true); else setLaunchIdx(launchIdx + 1); }}
                  className="flex w-full items-center justify-between text-left px-4 py-3.5 font-medium text-slate-900 text-[15px] active:bg-slate-50">
                  {c.label}<span className="text-slate-300 text-lg">›</span>
                </button>
              ))}
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div>
        {navBar}
        <RotateHint show={isTablet && layout.portrait} />
        {/* phone: once the working starts it gets a screen of its own: the picture, the steps (scrolling) and < Step 4/19 > (nothing else) */}
        {narrow && !tabletLand && !problem.exam && !phoneSolution && !drawer && !atQuestion && (
          <div className="fixed inset-0 z-[60] flex flex-col bg-white" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}>
            <div className="flex items-center justify-between px-2 h-12 shrink-0">
              <button onClick={() => jump(-1)} aria-label="Back to the question" className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-500 active:bg-slate-100"><X size={22} /></button>
              <button onClick={() => setDiagramFull(true)} aria-label="Full screen picture" title="Full screen picture" className="w-11 h-11 rounded-xl flex items-center justify-center text-slate-500 active:bg-slate-100"><Maximize2 size={20} /></button>
            </div>
            <div className="shrink-0 px-2 pb-1" style={{ height: "45dvh" }}>
              <div className="relative h-full rounded-xl overflow-hidden border border-slate-200 bg-white"><div className="absolute" style={{ inset: 10 }}>{shown(canvasStep)}</div></div>
            </div>
            <div className="flex-1 min-h-0">
              <StepCascade steps={steps} idx={idx} answer={onAnswer ? answerText : null} all={showAll} onOpen={openStep} onClose={closeStep} meta={meta} />
            </div>
            <div className="shrink-0 flex items-center justify-center gap-5 px-3 pb-3 pt-2 border-t border-slate-100">
              <button onClick={() => jump(stepIdx - 1)} aria-label="Previous step" disabled={stepIdx <= 0} className="w-12 h-12 rounded-full flex items-center justify-center border border-slate-300 text-blue-900 disabled:opacity-30 active:bg-slate-100"><ChevronLeft size={24} /></button>
              <span className="min-w-[7.5rem] text-center text-base font-semibold text-slate-700">{onAnswer ? "Answer" : `Step ${idx + 1}/${steps.length}`}</span>
              <button onClick={() => jump(stepIdx + 1)} aria-label="Next step" disabled={stepIdx >= maxBeat} className="w-12 h-12 rounded-full flex items-center justify-center bg-blue-900 text-white disabled:opacity-30 active:bg-blue-800"><ChevronRight size={24} /></button>
            </div>
          </div>
        )}
        {/* the picture alone, full screen; it can be turned on its side for a wide network (flows, critical path) */}
        {diagramFull && (
          <div className="fit-all fixed inset-0 z-[80] bg-white overflow-hidden">
            {/* full screen shows the WHOLE picture: a diagram that normally keeps a minimum width (and scrolls sideways) shrinks to fit instead */}
            <style>{".fit-all svg { min-width: 0 !important; max-width: 100% !important; } .fit-all [style*='overflow: auto'] { overflow: hidden !important; }"}</style>
            <div style={diagramTurn
              ? { position: "fixed", top: 0, left: "100vw", width: "100dvh", height: "100vw", transformOrigin: "top left", transform: "rotate(90deg)" }
              : { position: "absolute", inset: 0 }}>
              <div className="absolute" style={diagramTurn ? { top: 12, left: 12, bottom: 12, right: 72 } : { top: 56, left: 12, right: 12, bottom: 72 }}>{shown(canvasStep)}</div>
            </div>
            <button onClick={() => setDiagramFull(false)} aria-label="Close full screen" className="absolute top-2 left-2 w-11 h-11 rounded-xl flex items-center justify-center bg-white/90 border border-slate-200 text-slate-600 z-10"><X size={22} /></button>
            <button onClick={() => setDiagramTurn((t) => !t)} aria-label="Turn the picture on its side" title="Turn on its side" className="absolute top-2 right-2 w-11 h-11 rounded-xl flex items-center justify-center bg-white/90 border border-slate-200 text-slate-600 z-10"><RotateCw size={20} /></button>
            <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-4 z-10">
              <button onClick={() => jump(stepIdx - 1)} aria-label="Previous step" disabled={stepIdx <= 0} className="w-11 h-11 rounded-full flex items-center justify-center bg-white/95 border border-slate-300 text-blue-900 disabled:opacity-30"><ChevronLeft size={22} /></button>
              <span className="px-3 py-1 rounded-full bg-white/95 border border-slate-200 text-sm font-semibold text-slate-700">{onAnswer ? "Answer" : atQuestion ? "Question" : `Step ${idx + 1}/${steps.length}`}</span>
              <button onClick={() => jump(stepIdx + 1)} aria-label="Next step" disabled={stepIdx >= maxBeat} className="w-11 h-11 rounded-full flex items-center justify-center bg-blue-900 text-white disabled:opacity-30"><ChevronRight size={22} /></button>
            </div>
          </div>
        )}
        {/* a phone: an exam-style question is a screen of its own, with none of the site's header, footer or cards */}
        {isPhone && problem.exam && !drawer && <ExamPhone key={problem.exam.id} problem={problem} shown={shown} onHome={() => { window.location.href = home.href; }} onNew={() => newQuestion()} onOptions={() => setDrawer(true)} onPractise={practiseThis} />}
        {overlay}
        {infoOpen && <InfoModal infoSections={infoSections} title={config.pageTitle} model={aboutModel} current={subTool} onClose={() => setInfoOpen(false)} />}{levelInfoDialog}{printOpen && <PrintTemplates onClose={() => setPrintOpen(false)} />}{basket.ui}
        <div className={`min-h-screen px-3 pt-3 ${isPhone ? "pb-10" : "pb-24"}`} style={{ backgroundColor: PAGE_BG }}>
          <div className={isTablet ? "max-w-[68rem] mx-auto" : undefined}>
            {topicChooser && <div className="sticky top-0 z-30 -mx-3 px-3 pb-2 pt-1" style={{ backgroundColor: PAGE_BG }}>{topicChooser}</div>}
            <div className={phoneSolution && !problem.exam ? "" : `${CARD} overflow-clip`} style={
              phoneSolution && !problem.exam ? undefined : tabletLand && !problem.exam ? { height: `calc(100dvh - ${atQuestion ? "9.5rem" : "12.5rem"} - env(safe-area-inset-bottom))`, minHeight: "24rem" }
              : atQuestion ? undefined : { height: "calc(100dvh - 12rem - env(safe-area-inset-bottom))", minHeight: "26rem" }}>{body}</div>
            {isPhone && !problem.exam && !drawer && (
              // a phone has no bar across the foot: the actions sit under the question, in the page
              <div className="flex items-center gap-2 pt-3">
                <button onClick={() => setDrawer(true)} aria-label="Options" className="w-12 h-12 shrink-0 text-blue-900 rounded-xl flex items-center justify-center active:bg-slate-100"><SlidersHorizontal size={20} /></button>
                <button onClick={() => jump(atQuestion ? 0 : -1)} className="flex-1 h-12 bg-blue-900 text-white rounded-xl font-semibold text-base flex items-center justify-center gap-2 active:bg-blue-800"><Eye size={18} /> {atQuestion ? "Show working" : "Back to the question"}</button>
                <button onClick={() => newQuestion()} aria-label="New question" title="New question" className="w-12 h-12 shrink-0 text-blue-900 rounded-xl flex items-center justify-center active:bg-slate-100"><RefreshCw size={20} /></button>
              </div>
            )}
          </div>
        </div>
        {!drawer && !isPhone && (
          <>
            {!atQuestion && !(phoneSolution && !problem.exam) && (
              // the stepper: fixed just above the buttons, in the same columns as them (as in the other tools' phone Worked Example)
              <div className="fixed inset-x-0 z-30 px-3 pt-2 pb-1 bg-[#f8f9fb]/95 backdrop-blur" style={{ bottom: "calc(3.75rem + env(safe-area-inset-bottom))", ...(isTablet ? BAR_INSET : {}) }}>
                <div className="flex items-center justify-between">
                  <button onClick={() => jump(stepIdx - 1)} aria-label="Previous step" disabled={stepIdx <= 0}
                    className="w-14 h-12 rounded-xl flex items-center justify-center bg-blue-900 text-white disabled:bg-black/10 disabled:text-gray-400 disabled:opacity-40"><ChevronLeft size={24} /></button>
                  <div className="flex flex-1 min-w-0 flex-col items-center gap-1.5 px-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-600 whitespace-nowrap">{onAnswer ? "Answer" : `Step ${idx + 1} of ${steps.length}`}</span>
                      <button
                        onClick={() => { if (showAll) jump(resumeAt.current); else { resumeAt.current = stepIdx; setShowAll(true); setStepIdx(maxBeat); } }}
                        className="px-4 py-2 min-h-[40px] rounded-lg font-bold text-sm border-2"
                        style={{ background: showAll ? "#fff" : "#1e3a8a", color: showAll ? "#6b7280" : "#fff", borderColor: showAll ? "#d1d5db" : "#1e3a8a" }}>
                        {showAll ? "Show All" : "Step-by-Step"}
                      </button>
                    </div>
                    <div className="flex w-full gap-1">
                      {Array.from({ length: steps.length + (answerText ? 1 : 0) }, (_, i) => (
                        <button key={i} aria-label={i === steps.length ? "Answer" : `Step ${i + 1}`} onClick={() => jump(i)} className="flex-1 py-[17px] flex items-center">
                          <span className="block h-1.5 w-full rounded-full" style={{ background: i <= (onAnswer ? steps.length : idx) ? "#1e3a8a" : "#e2e8f0" }} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => jump(stepIdx + 1)} aria-label="Next step" disabled={stepIdx >= maxBeat}
                    className="w-14 h-12 rounded-xl flex items-center justify-center bg-blue-900 text-white disabled:bg-black/10 disabled:text-gray-400 disabled:opacity-40"><ChevronRight size={24} /></button>
                </div>
              </div>
            )}
            <div className={`fixed bottom-0 inset-x-0 z-40 bg-[#f8f9fb]/95 backdrop-blur px-3 flex gap-2 ${atQuestion ? "pt-2" : "pt-1"}`} style={{ ...(isTablet ? BAR_INSET : {}), paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))", height: "calc(3.75rem + env(safe-area-inset-bottom))", boxShadow: atQuestion ? "0 -4px 16px rgba(0,0,0,0.06)" : "none" }}>
              <button onClick={() => setDrawer(true)} aria-label="Options" className={`${isTablet ? "px-5 gap-2 font-semibold" : "w-14"} h-12 shrink-0 text-blue-900 rounded-xl flex items-center justify-center active:bg-slate-100`}><SlidersHorizontal size={20} />{isTablet && "Options"}</button>
              {problem.exam ? (
                // an exam-style question reveals its answers part by part inside the question, so the bar just offers the next question
                <>
                  {!isPhone && <PinButton keeper={savedUi} size="phone" />}
                  <button onClick={() => newQuestion()} className="flex-1 h-12 bg-blue-900 text-white rounded-xl font-semibold text-base flex items-center justify-center gap-2 active:bg-blue-800"><RefreshCw size={18} /> New question</button>
                </>
              ) : (
                <>
                  <button onClick={() => jump(atQuestion ? 0 : -1)} className="flex-1 h-12 bg-blue-900 text-white rounded-xl font-semibold text-base flex items-center justify-center gap-2 active:bg-blue-800"><Eye size={18} /> {atQuestion ? "Show working" : "Hide working"}</button>
                  {!isPhone && <PinButton keeper={savedUi} size="phone" />}
                  <button onClick={() => newQuestion()} aria-label="New question" title="New question" className={`${isTablet ? "px-5 gap-2 font-semibold" : "w-14"} h-12 shrink-0 text-blue-900 rounded-xl flex items-center justify-center active:bg-slate-100`}><RefreshCw size={20} />{isTablet && "New"}</button>
                </>
              )}
            </div>
          </>
        )}
        {drawer && (
          // full-screen sheet: a clean page of its own for the options, one big Done at the thumb
          <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: PAGE_BG }}>
            <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 flex-shrink-0">
              <div className="min-w-0">
                <div className="font-bold text-gray-900 text-base leading-tight">Question options</div>
                <div className="text-xs text-gray-500 truncate">{config.pageTitle}</div>
              </div>
              <button onClick={() => setDrawer(false)} aria-label="Close" className="w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100"><X size={22} /></button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="px-4 py-4 flex flex-col gap-4">
                {!chooser && topOptions.map((o) => (
                  <div key={o.key} className="bg-white rounded-2xl border border-gray-200 p-4">
                    <OptionHeading o={o} sheet />
                    <SegButtons value={options[o.key]} opts={o.choices} onChange={(v) => chooseTop(o.key, v)} />
                  </div>
                ))}
                {!chooser && tabs.length > 1 && (
                  <div className="bg-white rounded-2xl border border-gray-200 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Question type</div>
                    <div className="flex flex-col gap-1.5">
                      {tabs.map((t) => (
                        <button
                          key={t.key}
                          disabled={tabOff(t, options, level, t.key)} title={tabOff(t, options, level, t.key) ? "Not available with this A2 Questions setting" : undefined}
                          onClick={() => { chooseSubTool(t.key); setDrawer(false); }}
                          className={`w-full text-left px-3.5 py-2 rounded-lg font-semibold text-sm border transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${subTool === t.key ? "bg-blue-900 border-blue-900 text-white" : "bg-white border-gray-200 text-gray-700"}`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {hasLevels && (
                  <div className="bg-white rounded-2xl border border-gray-200 p-4">
                    <div className="flex items-center gap-1 mb-3"><span className="text-xs font-bold uppercase tracking-wider text-gray-400">Level</span>{config.levelInfo && levelLabelList && <LevelInfoButton onClick={() => setLevelInfoOpen(true)} />}</div>
                    <DifficultyToggle fullWidth
                      value={levelKey(Math.min(level, levelCount))}
                      levels={Array.from({ length: levelCount }, (_, i) => levelKey(i + 1))}
                      onChange={(v) => {
                        const lv = parseInt(v.replace("level", ""), 10);
                        changeLevel(lv);
                      }}
                    />
                  </div>
                )}
                <DecisionOptionGroups groups={visibleOptions} options={options} level={level} sub={subTool} onChange={changeOption} sheet />
              </div>
            </div>
            <div className="flex-shrink-0 bg-white border-t border-gray-200 px-3 pt-2" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
              <button onClick={() => setDrawer(false)} className="w-full h-12 bg-blue-900 text-white rounded-xl font-bold text-base active:bg-blue-800">Done</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── Laptop: a quiet page. One slim sticky bar (title · the setup chip · pin · New Question), then the question; choosing lives in the setup sheet. An exam-style question
  //    is set out as a page of the paper (ExamPaper), the rest keeps the lesson layout's stage. ──
  return (
    <div>
      {navBar}
      {overlay}
      {infoOpen && <InfoModal infoSections={infoSections} title={config.pageTitle} model={aboutModel} current={subTool} onClose={() => setInfoOpen(false)} />}{levelInfoDialog}{printOpen && <PrintTemplates onClose={() => setPrintOpen(false)} />}{basket.ui}
      {setupSheet}
      <div style={{ backgroundColor: PAGE_BG }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-8 pt-1 pb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="min-w-0 truncate text-2xl font-semibold tracking-tight" style={{ color: "#0f172a" }}>{config.pageTitle}</h1>
          <div className="mr-auto min-w-0">{setupChip}</div>
          {controlRowFor(true)}
        </div>
      </div>
      <div className={`min-h-[calc(100dvh-7.9rem)] px-3 pt-4 ${problem.exam ? "pb-10" : "sm:px-8 pb-3"}`} style={{ backgroundColor: PAGE_BG }}>
        <div className={`${problem.exam ? "max-w-[900px]" : "max-w-[1180px]"} mx-auto flex flex-col gap-4`}>
          <div className={`${CARD} overflow-clip relative`} style={stageOn && stageOpen ? { minHeight: "min(36rem, calc(100dvh - 8rem))" } : undefined}>
            {body}
            {stageEl}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── The working, as the other tools show theirs ────────────────────────────────
// A numbered timeline in a scrolling box. Each new step fades in; earlier steps stay on screen at half strength
// so the class can see what came before; the box follows the newest step and fades out at the top once older
// steps have scrolled away. The answer arrives last, as a green "A" line. (Show all: everything at full strength.)
// The heading over one Question Option. Its `info` sentence is not shown here: it lives in "About this tool" and in the level pop-up.
function OptionHeading({ o, sheet }: { o: { label: string }; sheet?: boolean }) {
  return sheet
    ? <div className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">{o.label}</div>
    : <div className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">{o.label}</div>;
}

/** The same category tabs on the desktop popover and touch settings sheet. */
/** Whether these groups are shown on tabs (many choices over two or more tabs) rather than all at once. */
const optionsTabbed = (groups: NonNullable<DecisionShellProps["config"]["options"]>): boolean => {
  const tabs = new Set(groups.map((o) => o.tab ?? "questions"));
  return tabs.size > 1 && groups.reduce((n, o) => n + o.choices.length, 0) > QO_TABS_ABOVE;
};
/** A long untabbed list splits into two columns with a thin grey divider, as in ToolShell (the Split QO layout). */
const optionsSplitFor = (groups: NonNullable<DecisionShellProps["config"]["options"]>): boolean => !optionsTabbed(groups) && groups.length > 4;

function DecisionOptionGroups({ groups, options, level, sub, onChange, sheet = false, split = false }: {
  groups: NonNullable<DecisionShellProps["config"]["options"]>; options: Record<string, string>;
  level: number; sub: string; onChange: (o: { key: string; displayOnly?: boolean }, value: string) => void; sheet?: boolean; split?: boolean;
}) {
  const [picked, setPicked] = useState<QOTab | null>(null);
  const order: QOTab[] = ["questions", "numbers", "method", "display"];
  const tabs = order.filter(t => groups.some(o => (o.tab ?? "questions") === t));
  const tabbed = tabs.length > 1 && groups.reduce((n, o) => n + o.choices.length, 0) > QO_TABS_ABOVE;
  const active = tabbed ? picked && tabs.includes(picked) ? picked : tabs[0] : null;
  const shown = order.flatMap(t => groups.filter(o => (o.tab ?? "questions") === t && (!active || t === active)));
  const blocks = shown.map(o => <div key={o.key} className={sheet ? "bg-white rounded-2xl border border-slate-300 p-4" : split ? "break-inside-avoid mb-5" : ""}>
    <OptionHeading o={o} sheet={sheet} />
    <OptionControl o={o} value={options[o.key]} all={options} level={level} sub={sub} onChange={v => onChange(o, v)} />
  </div>);
  return <div className={`flex flex-col gap-4 ${sheet ? "[&_button]:min-h-10" : ""}`}>
    <QOTabs tabs={tabs} active={active} onPick={setPicked} />
    {split && !sheet ? <div style={{ columnCount: 2, columnGap: "2.5rem", columnRule: "1px solid #d1d5db" }}>{blocks}</div> : blocks}
  </div>;
}

// One Question Option: one choice from several (segmented), or — for a `multi` option — any of them ticked (never none). Ticking exactly what the level
// would have selected goes back to "" so the option keeps following the level.
function OptionControl({ o, value, all, onChange, level, sub }: { o: NonNullable<DecisionShellProps["config"]["options"]>[number]; value: string; all: Record<string, string>; onChange: (v: string) => void; level: number; sub: string }) {
  // single buttons, never more than two to a row; an odd last one sits centred on a row of its own
  const off = (c: { disabledWhen?: ShellWhen | ShellWhen[] }) => !!c.disabledWhen && holds(c.disabledWhen, all);
  const liveOnly = (xs: string[]) => { const kept = xs.filter((x) => !off(o.choices.find((c) => c.value === x) ?? {})); return kept.length ? kept : xs; };
  const on = o.multi ? liveOnly(ticksOf(o, value, level, sub)) : [optionValue(o, value, level, sub)];
  const auto = o.multi ? ticksOf(o, "", level, sub) : [];
  const press = (v: string) => {
    if (!o.multi) { onChange(v); return; }
    const next = on.includes(v) ? on.filter((x) => x !== v) : [...on, v];
    if (!next.length) return; // never none
    const ordered = o.choices.map((c) => c.value).filter((x) => next.includes(x));
    onChange(ordered.length === auto.length && ordered.every((x) => auto.includes(x)) ? "" : ordered.join(","));
  };
  return <OptionGrid items={o.choices.map((c) => ({ ...c, active: on.includes(c.value) && !off(c), disabled: off(c), title: off(c) ? "Not available with this A2 Questions setting" : undefined }))} onPress={press} />;
}

const CHIP_TONE: Record<NonNullable<StepListItem["tone"]>, { bg: string; border: string; fg: string; strike?: boolean }> = {
  pending: { bg: "#f1f5f9", border: "#cbd5e1", fg: "#334155" },
  current: { bg: "#fef3c7", border: "#f59e0b", fg: "#92400e" },
  good: { bg: "#dcfce7", border: "#16a34a", fg: "#166534" },
  bad: { bg: "#fee2e2", border: "#fca5a5", fg: "#991b1b", strike: true },
  note: { bg: "#e0e7ff", border: "#a5b4fc", fg: "#1e3a8a" },
};

// A titled row of chips: Kruskal's edges in order, Prim's candidates, the tour so far…
function ListCard({ list }: { list: StepList }) {
  if (list.prose) {
    const lines = list.items.filter((it) => it.tone !== "good"), write = list.items.filter((it) => it.tone === "good");
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
        <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{list.title}</div>
        <ol className="list-decimal pl-5 space-y-1 text-[15px] leading-snug text-gray-800">
          {lines.map((it, i) => <li key={i}>{it.text}</li>)}
        </ol>
        {write.map((it, i) => <p key={i} className="mt-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-[15px] leading-snug text-blue-950">{it.text}</p>)}
      </div>
    );
  }
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
      <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{list.title}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, ...(list.maxHeight ? { maxHeight: list.maxHeight, overflowY: "auto" } : {}) }}>
        {list.items.map((it, i) => {
          const t = CHIP_TONE[it.tone ?? "pending"];
          return (
            <span
              key={i}
              style={{
                padding: "3px 9px", borderRadius: 8, fontWeight: 800, fontSize: 15, background: t.bg, color: t.fg,
                border: `1.5px solid ${t.border}`, textDecoration: t.strike ? "line-through" : undefined, whiteSpace: it.text.length > 26 ? "normal" : "nowrap", maxWidth: "100%",
              }}
            >
              {it.text}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function RouteCard({ route }: { route: string[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-4 py-3">
      <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Route so far</div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}>
        {route.map((v, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            {i > 0 && <span style={{ color: "#94a3b8", fontWeight: 700 }}>→</span>}
            <span
              style={{
                minWidth: 30, textAlign: "center", padding: "3px 8px", borderRadius: 8, fontWeight: 800, fontSize: 15, color: "#1e3a8a",
                background: i === route.length - 1 ? "#fef3c7" : "#f1f5f9",
                border: `1px solid ${i === route.length - 1 ? "#f59e0b" : "#cbd5e1"}`,
              }}
            >
              {v}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Legend({ items }: { items: LegendItem[] }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 16px" }}>
      {items.map((it) => (
        <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#334155", fontWeight: 600, whiteSpace: "nowrap" }}>
          <Swatch kind={it.swatch} />
          {it.label}
        </div>
      ))}
    </div>
  );
}

function Swatch({ kind }: { kind: LegendItem["swatch"] }) {
  if (kind === "indirect") return <span style={{ width: 28, textAlign: "center", fontStyle: "italic", fontWeight: 700, color: "#1d4ed8" }}>12</span>;
  if (kind === "current" || kind === "visited" || kind === "deleted") {
    const s = NODE_ROLE_STYLE[kind];
    return (
      <svg width={20} height={20} style={{ flexShrink: 0 }}>
        <circle cx={10} cy={10} r={8} fill={s.fill} stroke={s.stroke} strokeWidth={2.5} />
      </svg>
    );
  }
  const s = EDGE_STYLE[kind];
  return (
    <svg width={28} height={20} style={{ flexShrink: 0 }}>
      <line x1={2} y1={10} x2={26} y2={10} stroke={s.stroke} strokeWidth={s.width} strokeDasharray={s.dash} strokeLinecap="round" opacity={s.opacity} />
    </svg>
  );
}
