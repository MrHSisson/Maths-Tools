import { useEffect, useRef, useState, type ReactNode } from "react";
import { Eye, ListOrdered, RefreshCw, SlidersHorizontal, X } from "lucide-react";
import type { DecisionProblem, DecisionShellProps, ShellOption, SolveStep } from "../decision/types";
import { holds, levelOption, offeredAt, optionValue, resolvedOptions } from "../decision/options";
import { generateFromSeed, generateSeeded, replaySeeded } from "../seededGenerate";
import { extras } from "../questionExtras";
import { useQuestionKeeper } from "../questionKeeper";
import { useRecentQuestions, questionFingerprint } from "../recentQuestions";
import { PinButton } from "../components/PinButton";
import { usePrintBasket, decisionRecipe, hasBasketPrint } from "../decision/usePrintBasket";
import { printSheets } from "../decision/printExam";
import { skillPrintFigure, skillPrintWorking } from "../decision/skillPrintFigure";
import { printCpaSheets } from "../decision/printCpa";
import { examPrintInputs } from "../decision/examPrintInputs";
import { savedId } from "../savedLists";
import type { PrintMode } from "../types";
import { InlineMath } from "../components/MathRenderer";
import { InfoModal } from "../components/InfoModal";
import type { AboutModel } from "../about";
import type { InfoSection } from "../types";
import { LevelInfoButton, LevelInfoDialog } from "../components/LevelInfoDialog";
import { OptionGrid, QOTabs, QO_TABS_ABOVE } from "../components/QOPopovers";
import type { QOTab } from "../types";
import { MoreMenu, StudioMenu, StudioQuestion, type StudioTopic } from "./ExamStudio";
import NetworkView from "../decision/representations/NetworkView";
import MatrixView from "../decision/representations/MatrixView";
import { Legend, ListCard, RouteCard } from "../decision/DecisionShell";
import { netOf } from "../decision";
import { Figure, FigurePanel } from "./figure";
import { SPLITS, type SplitId } from "./splits";
import { useLayoutMode } from "../layoutMode";
import { SplitButton } from "./SplitButton";
import QuestionText from "../decision/QuestionText";
import { ProjectButton } from "./ProjectCard";
import WorkingPopup from "./WorkingPopup";
import { GxGraphOnly } from "../decision/GxWorking";
import InfoTip from "./InfoTip";
import { InStudio } from "./studioContext";
import { WithExpand, ExpandButton, NoRotate } from "./Expandable";
import { Scaled, SwipePair, type PicturePart } from "./PicturePair";
import MixedGraph from "../decision/representations/MixedGraph";

// ═════════════════════════════════════════════════════════════════════
// StudioSkill — the Studio design for an ordinary skill tool (one question, its working, its answer), taking the same props as DecisionShell so a Decision tool can be switched over by
// changing one component name:   <DecisionShell {...p} />   →   <StudioSkill {...p} />
//
//   Way in   the question types as tiles, with a level switch (StudioMenu).
//   Question the question and its picture on a card; "Show the working" opens the working pop-up (WorkingPopup); "Reveal answer" opens the answer in place; one round "New question".
//   Options  a "Customise" button opens a sheet listing the tool's Question Options exactly as the tool defines them.
//   Link     ?tool=&level=&seed=&o_<option>= rebuilds the same question (a stale or invalid link falls back to the menu).
//   Saved    the pin control (saved and recent questions) sits beside the answer buttons; printing sits behind the ⋯ menu.
// Not wired yet: the sandbox.
// ═════════════════════════════════════════════════════════════════════

type Chosen = Record<string, string>;
let problemCount = 0;
const NONE = {} as DecisionProblem;
const sentenceOf = (p: DecisionProblem): string => {
  const t = (p.exam ? p.exam.intro : p.prompt).replace(/\$/g, "").split(/(?<=[.?!])\s+/).map((x) => x.trim()).filter(Boolean);
  // the opening line, then the sentences with the numbers in them (not "Let x be…", not the instruction at the end)
  const rest = t.slice(1, -1).filter((x) => !/^Let /.test(x)).join(" ");
  return rest ? `${t[0]}\n${rest}` : t[0] ?? "";
};
const seedOf = (p: DecisionProblem): number | undefined => { const s = extras(p)._seed; return typeof s === "number" ? s : undefined; };

function StudioSkillPage({ generate, solve, renderCanvas, config, condense, backHref = "/", backLabel }: DecisionShellProps & { backHref?: string; backLabel?: string; condense?: (steps: SolveStep[], problem: DecisionProblem, subTool: string) => SolveStep[] }) {
  const groups: ShellOption[] = config.options ?? [];
  const tools = config.subTools?.length ? config.subTools : [{ key: "", label: config.pageTitle, blurb: config.purpose, levels: config.levels }];
  const levelsOf = (sub: string) => tools.find((t) => t.key === sub)?.levels ?? config.levels ?? 1;
  const labelList = (sub: string): string[] => (Array.isArray(config.levelLabels) ? config.levelLabels : config.levelLabels?.[sub] ?? config.levelLabels?.default ?? []);

  // a topic that only exists under one course or kind of practice (`when`) carries that choice with it, since the Studio has no course or practice switch of its own
  const whenOf = (sub: string): Chosen => {
    const w = tools.find((t) => t.key === sub)?.when;
    return Object.fromEntries((w ? (Array.isArray(w) ? w : [w]) : []).map((c) => [c.key, c.values[0]]));
  };
  const ctxOf = (sub: string, lv: number, chosen: Chosen) => ({ subTool: sub, options: resolvedOptions(groups, { ...whenOf(sub), ...chosen }, lv, sub) });
  const make = (sub: string, lv: number, chosen: Chosen) => generateSeeded(() => generate(lv, ctxOf(sub, lv, chosen)));

  const fromLink = () => {
    try {
      const q = new URLSearchParams(window.location.search);
      const sub = q.get("tool") ?? "", lv = q.get("level") === null ? 1 : Number(q.get("level")), seedRaw = q.get("seed");
      // a link with no level starts at Level 1 and one with no seed (the hub's skill rows, the exam page's "Practise this") draws a fresh question of that kind; a seed that is there but wrong is stale
      const noSeed = seedRaw === null;
      if (!tools.some((t) => t.key === sub) || !Number.isInteger(lv) || lv < 1 || lv > levelsOf(sub) || (!noSeed && (seedRaw === "" || !Number.isFinite(Number(seedRaw))))) return null;
      const chosen: Chosen = {};
      for (const o of groups) { const v = q.get(`o_${o.key}`); if (v && v.split(",").every((x) => o.choices.some((c) => c.value === x))) chosen[o.key] = v; }
      return { sub, lv, chosen, problem: noSeed ? generateSeeded(() => generate(lv, ctxOf(sub, lv, chosen))) : generateFromSeed(Number(seedRaw), () => generate(lv, ctxOf(sub, lv, chosen))) };
    } catch { return null; }
  };
  const [start0] = useState(fromLink);
  const [sub, setSub] = useState<string | null>(start0 ? start0.sub : null);
  const [level, setLevel] = useState(start0?.lv ?? 1);
  const [chosen, setChosen] = useState<Chosen>(start0?.chosen ?? {});
  const [problem, setProblem] = useState<DecisionProblem | null>(start0?.problem ?? null);
  const [optsOpen, setOptsOpen] = useState(false);   // the Customise sheet
  const [levelInfoOpen, setLevelInfoOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const phoneSteps = useLayoutMode().mode === "phone";
  const [splitPick, setSplitPick] = useState<{ sub: string; id: SplitId } | null>(null);   // the picture size the teacher picked, for one topic
  useEffect(() => {
    if (!aboutOpen) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setAboutOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [aboutOpen]);
  const [tabPicked, setTabPicked] = useState<QOTab | null>(null);
  const [working, setWorking] = useState(() => !!start0 && /[?&]working=1\b/.test(window.location.search));   // a link with working=1 opens the working at once (the layouts page)
  const [projected, setProjected] = useState(false);
  const [workingOnTop, setWorkingOnTop] = useState(false);   // the working was opened from the large question (else the large question was opened from the working, and sits over it)
  const [every, setEvery] = useState(false);
  const [answer, setAnswer] = useState(false);
  useEffect(() => {
    if (!projected || working || answer) return;   // Esc closes what is on top first
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") setProjected(false); };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [projected, working, answer]);
  useEffect(() => {
    if (!answer) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setAnswer(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [answer]);

  const setUrl = (s: string | null, lv: number, ch: Chosen, p: DecisionProblem | null) => {
    const seed = p && seedOf(p);
    if (s === null || seed === undefined) { window.history.replaceState(null, "", window.location.pathname); return; }
    const q = new URLSearchParams({ tool: s, level: String(lv), seed: String(seed) });
    for (const [k, v] of Object.entries(ch)) q.set(`o_${k}`, v);
    window.history.replaceState(null, "", `${window.location.pathname}?${q.toString()}`);
  };
  const show = (s: string | null, lv: number, ch: Chosen, p: DecisionProblem | null) => { setSub(s); setLevel(lv); setChosen(ch); setProblem(p); setAnswer(false); setWorking(false); setUrl(s, lv, ch, p); };   // the large view stays: New question keeps it

  // the tool's chooser groups ("Flows", "Exam style questions"…) become headings on the menu
  const groupOf = (key: string) => config.chooser?.groups.find((g) => g.keys.includes(key))?.title;
  const topics: StudioTopic[] = tools.map((t) => ({ key: t.key, label: t.label, blurb: t.blurb ?? "", group: groupOf(t.key) }))
    .sort((a, b) => (config.chooser ? (config.chooser.groups.findIndex((g) => g.title === a.group) + 1 || 99) - (config.chooser.groups.findIndex((g) => g.title === b.group) + 1 || 99) : 0));

  // ── recent and saved questions, and printing (the same machinery as the Decision shell)
  const recent = useRecentQuestions(problem ?? NONE, 8);
  const freshQuestion = (s: string, lv: number, ch: Chosen) => recent.fresh(() => make(s, lv, ch));
  const problemIds = useRef(new WeakMap<object, number>());
  const problemNo = (p: DecisionProblem) => { let n = problemIds.current.get(p); if (!n) { n = ++problemCount; problemIds.current.set(p, n); } return n; };
  const chosenFrom = (o: Record<string, string>): Chosen => { const c: Chosen = {}; for (const g of groups) { const v = o[g.key]; if (v && v.split(",").every((x) => g.choices.some((k) => k.value === x))) c[g.key] = v; } return c; };
  type Kept = { problem: DecisionProblem; level: number; sub: string; chosen: Chosen };
  const keeper = useQuestionKeeper<Kept>(
    { id: `q${problem ? problemNo(problem) : 0}`, label: problem ? sentenceOf(problem) : "", state: { problem: problem ?? NONE, level, sub: sub ?? "", chosen } },
    (k) => show(k.sub, k.level, k.chosen, k.problem),
    sub !== null && !!problem,
    {
      pageTitle: config.pageTitle,
      toRecipe: (k) => (k.problem === NONE ? null : decisionRecipe(k.problem, k.sub, k.level, ctxOf(k.sub, k.level, k.chosen).options)),
      fingerprint: (k) => questionFingerprint(k.problem),
      fromRecipe: (it) => {
        if (!tools.some((t) => t.key === it.tab)) return null;
        const lv = Math.max(1, Math.min(it.level, levelsOf(it.tab)));
        const ch = chosenFrom(it.options);
        return { problem: generateFromSeed(it.seed, () => generate(lv, ctxOf(it.tab, lv, ch))), level: lv, sub: it.tab, chosen: ch };
      },
    },
  );
  const printRef = useRef<(problems: DecisionProblem[], mode: PrintMode, win: Window, subtitle?: string) => Promise<void>>(async () => {});
  const generateSaved = (lv: number, ctx?: { subTool?: string; options?: Record<string, string> }) => generate(lv, ctx ? { subTool: ctx.subTool ?? "", options: resolvedOptions(groups, ctx.options ?? {}, lv, ctx.subTool ?? "") } : undefined);
  const basket = usePrintBasket({ config, saved: keeper.saved!, generate: generateSaved, onLoad: (it) => keeper.onPick(savedId(it)), printProblems: (ps, mode, win, subtitle) => printRef.current(ps, mode, win, subtitle) });
  // (the topic menu is not a question: it never counts as a recent one)
  const keeperShown = { ...keeper, history: keeper.history.filter((h) => h.id !== "q0") };
  const savedUi = hasBasketPrint(config) ? { ...keeperShown, basket: basket.basket } : keeperShown;
  printRef.current = async (ps, mode, win, subtitle) => {
    const exam = ps.filter((x) => x.exam), skillQs = ps.filter((x) => !x.exam);
    const sp = config.skillPrint;
    const html = async (node: ReactNode): Promise<string | undefined> => {
      if (node == null) return undefined;
      const { renderToStaticMarkup } = await import("react-dom/server");
      return renderToStaticMarkup(<>{node}</>);
    };
    const questions = await Promise.all(skillQs.map(async (x) => ({
      prompt: x.prompt, answer: x.answer?.text ?? "", space: x.writeRoom ? ("s" as const) : ("l" as const), noBox: x.matrixByQuestion && !x.writeRoom,
      figure: await html(sp?.figure ? sp.figure(x) : skillPrintFigure(x, renderCanvas)),
      working: await html(sp?.working ? sp.working(x, solve(x)) : skillPrintWorking(solve(x))),
    })));
    const skill = skillQs.length ? { title: config.pageTitle, subtitle, layout: { perPage: !!sp?.perPage, fill: !!sp?.fill, space: sp?.noBox ? ("none" as const) : sp?.dots ? ("dots" as const) : ("auto" as const) }, questions } : null;
    const inputs = exam.length ? await examPrintInputs(exam, renderCanvas, config.pageTitle, subtitle) : [];
    printSheets(inputs, skill, { papers: mode !== "answers", schemes: mode !== "questions", win });
  };
  // print the question on screen (the window opens at the click, then fills)
  const printThis = (mode: PrintMode) => {
    if (!problem) return;
    const win = window.open("", "_blank");
    if (!win) { alert("Please allow popups to use the PDF export."); return; }
    // a topic with a working sheet (the Critical Path networks and charts) prints that sheet, which is where its diagram is, as the saved-questions print does
    const sheet = sub && config.questionSheet?.tabs.includes(sub) ? config.questionSheet : undefined;
    if (!sheet) { void printRef.current([problem], mode, win, tools.find((t) => t.key === sub)?.label); return; }
    void (async () => {
      try {
        const q = mode !== "answers" ? (await sheet.build(problem, false)) ?? [] : [];
        const ans = mode !== "questions" ? (await sheet.build(problem, true)) ?? [] : [];
        if (q.length + ans.length) printCpaSheets([...q, ...ans], win); else win.close();
      } catch { win.close(); alert("Sorry, that could not be printed."); }
    })();
  };

  // no topic in the address (a hub tool card, an old link): open the first topic in place rather than a menu of this tool's topics, because the hub is where topics are chosen
  const firstTopic = topics[0]?.key;
  useEffect(() => { if (sub === null && firstTopic) { const lv = Math.min(level, levelsOf(firstTopic)); show(firstTopic, lv, {}, freshQuestion(firstTopic, lv, {})); } }, [sub, firstTopic]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: runs once when the page opens with no topic
  if (sub === null && firstTopic) return null;
  if (sub === null || !problem) {
    return <StudioMenu eyebrow={config.pageTitle} title={config.instruction ? `${config.instruction}s` : "Questions"} topics={topics} levels={[]} level={level} onLevel={setLevel}
      onStart={(key) => { const lv = Math.min(level, levelsOf(key)); show(key, lv, {}, freshQuestion(key, lv, {})); }} onBack={() => { window.location.href = backHref; }} backLabel={backLabel} />;
  }

  const tool = tools.find((t) => t.key === sub)!;
  const values = Object.fromEntries(groups.map((o) => [o.key, optionValue(o, chosen[o.key], level, sub)]));
  // (a tool may define the same option twice, as FormulatingLP does for its two display options: the first is the one shown)
  const offered = groups.filter((o, i) => !o.top && groups.findIndex((g) => g.key === o.key) === i && offeredAt(o, level, sub) && levelOption(o, level).choices.length > 0 && holds(o.when, values));
  const levelCount = levelsOf(sub);

  // "About this tool": its purpose, then each question type with what its levels mean and the options that apply to it
  const aboutModel: AboutModel = {
    summary: config.purpose ?? "",
    topics: [],
    subTools: tools.map((t) => {
      const n = t.levels ?? config.levels ?? 1;
      return {
        key: t.key, name: t.label, purpose: t.blurb ?? "", levels: n > 1 ? labelList(t.key).slice(0, n) : [],
        options: groups.filter((o, i) => groups.findIndex((g) => g.key === o.key) === i && (!o.forSubTools || o.forSubTools.includes(t.key)))
          .map((o) => { const list = o.choices.map((c) => (c.sub ? `${c.label} ${c.sub}` : c.label)).join(" · "); return { label: o.label, detail: o.info ?? `${list}.`, ...(o.info ? { choices: list } : {}) }; }),
      };
    }),
  };
  const aboutSections: InfoSection[] = config.infoSections ?? [];

  const change = (o: ShellOption, value: string) => {
    const next = { ...chosen, [o.key]: value };
    // an option that only changes how the SAME question is shown redraws it from its seed; any other waits for the next question (the current one is never thrown away)
    if (o.displayOnly) {
      const again = replaySeeded(problem, () => generate(level, ctxOf(sub, level, next)));
      show(sub, level, next, again ?? problem);
    } else { show(sub, level, next, freshQuestion(sub, level, next)); setProjected(false); }   // a choice that changes the numbers gives a new question straight away
  };
  const pick = (o: ShellOption, v: string) => {
    if (!o.multi) return change(o, v);
    const on = values[o.key].split(",").filter(Boolean);
    const next = on.includes(v) ? on.filter((x) => x !== v) : [...on, v];
    if (next.length) change(o, levelOption(o, level).choices.map((c) => c.value).filter((x) => next.includes(x)).join(","));
  };

  // the picture as the old page drew it: the tool's own canvas, or the network; with the matrix, the key and the tool's footer beneath
  const questionNet = () => problem.questionNetwork ?? (problem.vertexOnlyQuestion ? { ...netOf(problem), edges: [] } : netOf(problem));
  // the table a question gives (part-filled) stands until the working starts
  const tableStep = (st: SolveStep | undefined): SolveStep | undefined => st ?? (problem.givenMatrix ? { edgeStates: {}, caption: "", matrix: problem.givenMatrix } : undefined);   // a table-only question draws just the vertices
  const matrixMode = problem.matrixMode ?? (config.hideMatrix ? "off" : config.questionMatrix ? "question" : "working");
  const canvasOf = (st: SolveStep | undefined): ReactNode => (renderCanvas ? renderCanvas(problem, st) : problem.network || st?.network ? <NetworkView drawingNetwork={problem.drawnNetwork ? problem.drawnNetwork : problem.matrixByQuestion ? netOf(problem) : st?.network ?? netOf(problem)} network={st?.network ?? (!st ? questionNet() : netOf(problem))} step={st ?? (problem.questionStates && { caption: "", edgeStates: problem.questionStates })} background="#ffffff" /> : null);
  // a network and its matrix are two pictures at a step: the phone swipes between them as pages, the laptop keeps the network large and puts the matrix over the steps (PicturePair)
  const partsOf = (st: SolveStep | undefined): PicturePart[] | null => {
    // a game with its graph drawn: the pay-off table and the graph are two pictures, the graph the one a step is about
    const gv = problem.game ? st?.gameView : undefined;
    if (gv?.graph) {
      return [
        { key: "table", title: "Pay-off table", node: canvasOf(st ? { ...st, gameView: { ...gv, graph: undefined } } : st) },
        { key: "graph", title: `Expected pay-offs for ${problem.game!.players.a}`, current: true, node: <div className="h-full w-full p-1"><MixedGraph g={gv.graph} fill /></div> },
      ];
    }
    const canvas = canvasOf(st);
    if (!canvas || !problem.network || !(matrixMode === "question" || (matrixMode === "working" && !!st))) return null;
    const aboutTable = st?.focus ? st.focus === "matrix" : !!st?.matrixCells?.length;   // a step that marks cells of the table is about the table, unless it says which picture it is about
    return [{ key: "network", title: "Network", current: !aboutTable, node: canvas }, { key: "matrix", title: "Table", current: aboutTable, natural: true, node: <MatrixView network={netOf(problem)} step={tableStep(st)} bare missing={config.matrixMissing} /> }];
  };
  const shown = (st: SolveStep | undefined): ReactNode => {
    const canvas = canvasOf(st);
    // a phone gives the whole picture box to the network: a list marked for it is shown in the working step, and the key is left off
    const list = st?.list && !(phoneSteps && st.list.phoneInStep) ? st.list : undefined;
    const legend = config.legendInWorking && (!st || phoneSteps) ? undefined : problem.legend ?? config.legend;
    const footer = typeof config.canvasFooter === "function" ? config.canvasFooter(problem) : config.canvasFooter;
    const matrix = (matrixMode === "question" || (matrixMode === "working" && !!st)) && !!problem.network && !(problem.matrixByQuestion && !st);
    if (!canvas || (!legend && !footer && !matrix && !list?.items.length && !st?.route?.length && !problem.caption)) return canvas;
    return (
      <div className="flex h-full w-full flex-col gap-2">
        {/* a table-only question: the vertices are to be drawn on, so they keep a readable box (beside the table on the laptop) instead of the strip the table leaves */}
        <div className={problem.vertexOnlyQuestion && !st && matrix ? "flex shrink-0 flex-col gap-2 lg:min-h-0 lg:shrink lg:grow lg:flex-row lg:items-center" : "contents"}>
          <div className={problem.vertexOnlyQuestion && !st && matrix ? "relative h-[220px] shrink-0 lg:h-full lg:min-w-0 lg:flex-1 lg:shrink" : "relative min-h-0 flex-1"}>{canvas}</div>
          {matrix && <div className="mx-auto max-w-full shrink-0 overflow-x-auto"><MatrixView network={netOf(problem)} step={tableStep(st)} bare missing={config.matrixMissing} /></div>}
        </div>
        {list && list.items.length > 0 && <ListCard list={list} />}
        {st?.route && st.route.length > 0 && <RouteCard route={st.route} />}
        {problem.caption && !st && <div className="shrink-0 text-center text-sm text-slate-600">{problem.caption}</div>}
        {legend && <div className="shrink-0"><Legend items={legend} /></div>}
        {footer}
      </div>
    );
  };
  // an exam-style question (one picture, then lettered parts with marks) has its own Studio page; the tool's canvas, working and printing are the same
  if (problem.exam) {
    const label = tools.find((t) => t.key === sub)?.label ?? "";
    return (
      <StudioQuestion key={problem.exam.id} problem={problem} shown={shown} eyebrow={`${label} · Level ${level}`}
        condense={condense ? (st) => condense(st, problem, sub) : undefined} onPrint={printThis}
        onShare={() => { void navigator.clipboard?.writeText(window.location.href); }}
        onNew={() => show(sub, level, chosen, freshQuestion(sub, level, chosen))} onMenu={() => toHub(backHref)} />
    );
  }

  // a phone takes a step in two, turning between the pictures; a laptop has both on screen, so each is one step and the large picture stays put
  const allSteps = solve(problem);
  const steps = phoneSteps ? allSteps : allSteps.filter((s) => !s.lookUp).map((s) => (s.wide ? { ...s, ...s.wide, phase: s.phase?.split(" · ")[0] ?? s.phase } : s));
  const folded = condense ? condense(steps, problem, sub) : steps;
  const wSteps = every ? steps : folded;
  const answerText = problem.answer?.text ?? "";
  // part of the answer is often the finished picture (the flow after augmenting, the graph with its best point, the tree): the last step's picture goes under the answer
  const lastStep = steps[steps.length - 1];
  // an answer worked on a table from bare dots is two pictures: the marked-up table and the finished tree, a page each
  const answerPair: PicturePart[] | null = lastStep && problem.vertexOnlyQuestion && problem.matrixByQuestion ? [
    { key: "matrix", title: "Table", natural: true, node: <MatrixView network={netOf(problem)} step={lastStep} bare missing={config.matrixMissing} /> },
    { key: "network", title: "Network", node: <div className="relative h-full w-full">{canvasOf(lastStep)}</div> },
  ] : null;
  const answerPicture: ReactNode = answerPair ? <div className="h-full px-3 pb-2 pt-3"><SwipePair fill parts={answerPair} /></div> : lastStep && !problem.mech?.scene && (problem.gx || problem.network || problem.flow || problem.cpa || problem.game || steps.some((x) => x.flowView || x.cpaView || Object.keys(x.edgeStates ?? {}).length > 0))
    ? (problem.gx ? <GxGraphOnly p={problem} step={lastStep} /> : shown(lastStep)) : null;
  const qs = config.questionStage;
  const stageFig = !!qs?.figure && (!qs.hasFigure || qs.hasFigure(problem)) && (!qs.figureInStudio || qs.figureInStudio(problem));   // the tool's own question picture (a table, a given graph)
  // the canvas before any working: a graph's blank axes on their own (not the old page's "your graph and working build up here"), any other tool's canvas as it is
  const canvasFigure = problem.gx ? <WithExpand className="h-[min(46vh,420px,80vw)] lg:h-full"><GxGraphOnly p={problem} step={undefined} /></WithExpand> : <div className="h-[min(46vh,420px)] overflow-y-auto lg:h-full lg:overflow-visible"><Figure problem={problem} shown={shown} step={undefined} height="100%" /></div>;
  // a tool with its own Studio question layout (mechanics: the diagram alone in its cell, the givens under the words) uses that; otherwise its question figure or its canvas as it stands
  const studioFigRaw = qs?.studio ? (qs.studio.figure?.(problem, false) ?? null) : null;
  const studioFig = studioFigRaw ? <WithExpand className="h-full">{studioFigRaw}</WithExpand> : null;   // a mechanics diagram: its own full screen button
  const studioExtra = qs?.studio?.extra?.(problem) ?? null;
  const showFigure = qs?.studio ? !!studioFig : stageFig || !qs?.figure || !!qs.blankCanvas?.(problem);   // else its canvas as it stands before any working (a graph's blank axes)
  // a network and the table that goes with its question: the laptop keeps the table under the words, the phone puts the two side by side in the picture's place
  const byQuestion = !!problem.matrixByQuestion && matrixMode === "question";
  const questionTable = byQuestion ? <MatrixView network={netOf(problem)} step={tableStep(undefined)} bare missing={config.matrixMissing} /> : null;
  const networkPart: PicturePart = { key: "network", title: "Network", node: <div className="relative h-full w-full"><Figure problem={problem} shown={shown} step={undefined} height="100%" /></div> };
  const tablePart: PicturePart = { key: "matrix", title: "Table", natural: true, node: questionTable };
  const figureNode: ReactNode = byQuestion ? (
    <>
      <div className="lg:hidden">{/* a new question starts again at its first picture */}<SwipePair key={JSON.stringify(netOf(problem).edges)} parts={problem.vertexOnlyQuestion ? [tablePart, networkPart] : [networkPart, tablePart]} /></div>
      {/* a question answered from the table alone: the table is what the room reads, so it has the whole picture area and the dots are a page along, as on a phone */}
      <div className="hidden lg:block lg:h-full">{problem.vertexOnlyQuestion
        ? <SwipePair fill key={JSON.stringify(netOf(problem).nodes)} parts={[tablePart, networkPart]} />
        : canvasFigure}</div>
    </>
  ) : qs?.studio ? studioFig : stageFig && qs?.figure ? <WithExpand className={problem.lp || problem.sx || problem.game ? "max-lg:pt-9 lg:h-full" : "lg:h-full"}><div className={`${problem.game ? "" : "max-h-[50vh]"} overflow-auto lg:flex lg:h-full lg:max-h-none lg:items-center lg:justify-center`} style={{ zoom: 0.8 }}>{qs.figure(problem)}</div></WithExpand> : canvasFigure;

  // ── header pieces (shared by the laptop and phone arrangements)
  // "Topics" goes back to the hub page the student came from (the chapter, on its Practise tab), never to a menu of this tool's topics
  // the picture stands on the left, as in the working; each kind of picture has its own natural share, and a teacher's pick holds until the topic changes (splitPick)
  const drawn = !!(problem.gx || problem.network || problem.flow || problem.cpa);
  const splitId: SplitId = splitPick?.sub === sub ? splitPick.id : problem.mech?.scene ? "11" : drawn ? "21" : "11";   // a drawn network or graph matters most; a mechanics scene, a table or a tableau shares half and half
  const split = SPLITS.find((x) => x.id === splitId)!;
  const goBack = () => toHub(backHref);
  const backBtn = <button onClick={goBack} aria-label="Back to the topics" title="Back to the topics" className="flex h-9 w-9 items-center justify-center gap-1 rounded-full text-xl leading-none text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:w-auto lg:px-3">‹<span className="hidden text-sm font-medium lg:inline">Topics</span></button>;
  const titleBlock = (align: string) => (
    <div className={align}>
      <div className="truncate text-[11px] font-semibold uppercase tracking-widest text-slate-400">{config.pageTitle}</div>
      <h1 className="truncate text-lg font-semibold leading-tight tracking-tight sm:text-xl">{tool.label}</h1>
    </div>
  );
  const levelControl = (
    <div className="flex items-center justify-center gap-1">
      <div className="flex w-full rounded-full bg-slate-100 p-1 ring-1 ring-slate-200">
        {Array.from({ length: levelCount }, (_, i) => (
          <button key={i} onClick={() => show(sub, i + 1, {}, freshQuestion(sub, i + 1, {}))} title={labelList(sub)[i]} aria-pressed={level === i + 1}
            className={`flex-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm sm:px-4 font-semibold transition ${level === i + 1 ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>Level {i + 1}</button>
        ))}
      </div>
      {config.levelInfo && labelList(sub).length > 0 && <LevelInfoButton onClick={() => setLevelInfoOpen(true)} />}
    </div>
  );
  const optionsBtn = (labelled: boolean) => offered.length > 0 ? (
    <button onClick={() => setOptsOpen(true)} aria-label="Question options" title="Question options" className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 ${labelled ? "px-4" : "w-9 sm:w-auto sm:px-4"}`}>
      <SlidersHorizontal size={16} /><span className={labelled ? "" : "hidden sm:inline"}>Question options</span>
    </button>
  ) : null;
  const menuItem = "px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50";
  const pinBtn = <PinButton keeper={savedUi} studio />;
  const moreMenu = (
    <MoreMenu onShare={() => { void navigator.clipboard?.writeText(window.location.href); }}>
      <button onClick={() => setAboutOpen(true)} className={menuItem}>About this tool</button>
      {hasBasketPrint(config) && <button onClick={() => printThis("both")} className={menuItem}>Print this question</button>}
    </MoreMenu>
  );

  // Customise sheet: the usual Question Options look (a card per group, an uppercase label, equal buttons two or more to a row, tabs when there are many), full screen on a phone and a panel from the right on a laptop.
  const TABS: QOTab[] = ["questions", "numbers", "method", "display"];
  const tabsPresent = TABS.filter((t) => offered.some((o) => (o.tab ?? "questions") === t));
  const tabbed = tabsPresent.length > 1 && offered.reduce((n, o) => n + levelOption(o, level).choices.length, 0) > QO_TABS_ABOVE;
  const activeTab = tabbed ? (tabPicked && tabsPresent.includes(tabPicked) ? tabPicked : tabsPresent[0]) : null;
  const sheet = optsOpen && (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40" onClick={() => setOptsOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label="Customise the question" onClick={(e) => e.stopPropagation()} className="flex h-full w-full flex-col bg-slate-50 sm:max-w-sm sm:shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <div><div className="text-base font-semibold">Question options</div><div className="text-xs text-slate-500">{tool.label}{levelCount > 1 ? ` · Level ${level}` : ""}</div></div>
          <button onClick={() => setOptsOpen(false)} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-3 py-3 [&_button[aria-pressed=true]]:!border-indigo-600 [&_button[aria-pressed=true]]:!bg-indigo-600 [&_button[aria-selected=true]]:!bg-indigo-600 sm:[&_button[aria-pressed]]:!min-h-8 sm:[&_button[aria-pressed]]:!px-2.5 sm:[&_button[aria-pressed]]:!py-1.5 sm:[&_button[aria-pressed]]:!text-xs">
          {tabbed && <QOTabs tabs={tabsPresent} active={activeTab} onPick={setTabPicked} />}
          {offered.filter((o) => !activeTab || (o.tab ?? "questions") === activeTab).map((o) => {
            const on = values[o.key].split(",");
            return (
              <div key={o.key} className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{o.label}</span>
                  {o.multi && <span className="text-[11px] text-slate-400">choose any</span>}
                  {o.info && <InfoTip text={o.info} label={`About ${o.label}`} />}
                  {o.displayOnly && <span className="text-[11px] text-slate-400">· changes this question</span>}
                </div>
                <OptionGrid items={levelOption(o, level).choices.map((c) => { const off = !!c.disabledWhen && holds(c.disabledWhen, values); return { ...c, active: on.includes(c.value) && !off, disabled: off }; })} onPress={(v) => pick(o, v)} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const workingBtn = <button onClick={() => { setWorkingOnTop(projected); setWorking(true); }} className="inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"><ListOrdered size={16} /> <span className="lg:hidden">Working</span><span className="hidden lg:inline">Show the working</span></button>;
  const answerBtn = answerText ? <button onClick={() => setAnswer(true)} className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-slate-700 shadow-lg ring-1 ring-slate-200 hover:bg-slate-50"><Eye size={16} /> <span className="lg:hidden">Answer</span><span className="hidden lg:inline">Reveal answer</span></button> : null;
  const newBtn = <button onClick={() => show(sub, level, chosen, freshQuestion(sub, level, chosen))} className="inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60 transition hover:bg-indigo-700"><RefreshCw size={16} /> New question</button>;
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200/70 text-slate-900 lg:h-dvh lg:overflow-hidden">
      <main className="mx-auto max-w-[1500px] px-4 pt-3 pb-28 lg:flex lg:h-full lg:flex-col lg:pb-20">
        {/* one header card, balanced: laptop = title on the left, the level in the middle, the options on the right; phone = a centred title between back and more, then the level full width. The level's meaning is behind the (i), never written under the title. */}
        <header className="rounded-2xl bg-white px-3 py-2.5 shadow-md ring-1 ring-slate-200 sm:px-4">
          <div className="hidden items-center gap-4 lg:grid lg:grid-cols-[1.35fr_auto_1fr]">
            <div className="flex min-w-0 items-center gap-3">
              {backBtn}
              <div className="min-w-0">{titleBlock("text-left")}</div>
            </div>
            {levelCount > 1 ? levelControl : <span />}
            <div className="flex items-center justify-end gap-2">{pinBtn}{optionsBtn(true)}{moreMenu}</div>
          </div>
          <div className="flex flex-col gap-2.5 lg:hidden">
            <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center">
              {backBtn}
              <div className="min-w-0 text-center">{titleBlock("text-center")}</div>
              <div className="flex justify-end">{moreMenu}</div>
            </div>
            {(levelCount > 1 || offered.length > 0) && (
              <div className="flex items-center gap-2">
                {levelCount > 1 && <div className="min-w-0 flex-1">{levelControl}</div>}
                {pinBtn}
                {optionsBtn(levelCount <= 1)}
              </div>
            )}
          </div>
        </header>

        <div className="mt-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col">
          {/* enlarged ("the question large") is this same card stretched over the screen, so the two always look alike */}
          <section {...(projected ? { role: "dialog", "aria-label": "The question, large" } : {})} className={`rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 ${projected ? "fixed inset-x-3 bottom-[4.5rem] top-3 z-[60] flex flex-col overflow-auto lg:overflow-hidden" : "relative lg:flex lg:min-h-0 lg:flex-1 lg:flex-col"}`}>
            <div className="lg:flex lg:min-h-0 lg:flex-1 lg:items-stretch lg:gap-6">
              <div className="relative min-w-0 lg:order-2 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-y-auto">
                <QuestionText centre={!showFigure} prompt={problem.prompt} size={showFigure ? "text-base sm:text-lg lg:text-xl xl:text-2xl" : "text-base sm:text-lg lg:text-xl xl:text-2xl"} compact={showFigure} flat />
                {/* the table takes the room the words leave and shrinks into it, so this column never scrolls */}
                {byQuestion && !problem.vertexOnlyQuestion && <div className="mt-3 hidden lg:block lg:min-h-0 lg:flex-1"><Scaled node={questionTable} natural max={1} /></div>}
                {studioExtra && <div className="mt-4">{studioExtra}</div>}
              </div>
              {/* the picture the tool gives the question: its own question figure when it has one (the table of data, the tableau), else its canvas; nothing when it has none */}
              {showFigure && <div className={`relative mt-3 lg:order-1 lg:mt-0 lg:h-full lg:shrink-0 ${split.pic}`}><FigurePanel className="!mt-0 lg:h-full">{figureNode}</FigurePanel><SplitButton value={splitId} onPick={(id) => setSplitPick({ sub, id })} /><ProjectButton corner close={projected} onClick={() => setProjected(!projected)} /></div>}
            </div>
          {!showFigure && <div className="absolute right-3 top-3"><ProjectButton close={projected} onClick={() => setProjected(!projected)} /></div>}
          </section>
        </div>
      </main>

      {/* enlarged: the same actions as the page, and the working and the answer open on top, so a lesson can stay in this view */}
      {projected && (
        <>
          <div className="fixed inset-0 z-[59] bg-slate-100" />
          {!working && <div className="fixed bottom-4 left-4 z-[61] flex">{workingBtn}</div>}
          <div className="fixed bottom-4 right-4 z-[61] flex items-center gap-2">
            {!working && answerBtn}
            <span onClick={() => setWorking(false)} className="contents">{newBtn}</span>
          </div>
        </>
      )}

      {sheet}
      {answer && answerText && (
        <div className="fixed inset-0 z-[62] flex items-center justify-center bg-slate-900/40 p-4" onClick={() => setAnswer(false)}>
          <div role="dialog" aria-modal="true" aria-label="Answer" onClick={(e) => e.stopPropagation()} className={`max-h-full w-full overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 ${answerPicture ? "max-w-4xl" : "max-w-lg"}`}>
            <div className="mb-2 flex items-center justify-between"><div className="text-[11px] font-bold uppercase tracking-wider text-indigo-500">Answer</div>
              <button onClick={() => setAnswer(false)} aria-label="Close the answer" className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={18} /></button></div>
            <div className="text-xl leading-relaxed">{answerText.split("\n").map((ln, i) => <div key={i}><InlineMath text={ln} /></div>)}</div>
            {answerPicture && <div className="relative mt-4 h-[min(52vh,460px)] overflow-hidden rounded-xl border border-slate-200 bg-white" data-answer-picture="">{answerPicture}<ExpandButton render={() => answerPicture} /></div>}
          </div>
        </div>
      )}
      {aboutOpen && <InfoModal infoSections={aboutSections} title={config.pageTitle} model={aboutModel} current={sub} onClose={() => setAboutOpen(false)} />}
      {basket.ui}

      {levelInfoOpen && <LevelInfoDialog title={tool.label} labels={labelList(sub).slice(0, levelCount)} level={level} onClose={() => setLevelInfoOpen(false)} onPickLevel={(i) => { setLevelInfoOpen(false); show(sub, i + 1, {}, freshQuestion(sub, i + 1, {})); }}
        optionsAt={(i) => groups.filter((o, k) => groups.findIndex((g) => g.key === o.key) === k && offeredAt(o, i + 1, sub)).map((o) => levelOption(o, i + 1)).filter((o) => o.choices.length > 1)
          .map((o) => { const on = optionValue(o, undefined, i + 1, sub).split(","); return { title: o.label, info: o.info, items: o.choices.map((c) => ({ label: c.label, on: on.includes(c.value) })) }; })} />}

      {working && <WorkingPopup key={String(every)} problem={problem} shown={shown} parts={partsOf} title="Working" prompt={problem.prompt} steps={wSteps} model={answerText ? answerText.split("\n") : null} onClose={() => setWorking(false)} onTop={workingOnTop && projected}
        onShowQuestion={workingOnTop && projected ? () => setWorking(false) : () => setProjected(true)}
        toggle={folded.length !== steps.length ? { every, onToggle: () => setEvery((e) => !e) } : undefined} />}

      {/* laptop and tablet: the actions float at the bottom right, so the card can use the whole screen above them; the phone has one bar across the bottom, (the page's bottom padding keeps the card clear of it) */}
      <div className="fixed bottom-4 left-4 z-20 hidden lg:flex">{workingBtn}</div>
      <div className="fixed bottom-4 right-4 z-20 hidden items-center gap-2 lg:flex">{answerBtn}{newBtn}</div>
      <div data-phone-actions="" className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-1.5 border-t border-slate-200 bg-white/95 p-2 lg:hidden [&>button]:flex-1 [&>button]:justify-center [&>button]:gap-1 [&>button]:whitespace-nowrap [&>button]:px-1 [&>button]:text-xs max-[379px]:[&_svg]:hidden">{workingBtn}{answerBtn}{newBtn}</div>
    </div>
  );
}

/** back to the hub the student came from (the browser's own Back when they came from this site), else the hub itself; never a menu of this tool's topics */
export const toHub = (backHref: string) => { if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) window.history.back(); else window.location.href = backHref; };

export default function StudioSkill(props: Parameters<typeof StudioSkillPage>[0]) {
  return <InStudio.Provider value><NoRotate.Provider value={!!props.config.noRotate}><StudioSkillPage {...props} /></NoRotate.Provider></InStudio.Provider>;
}
