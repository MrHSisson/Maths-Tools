import { useState } from "react";
import { StudioMenu, StudioQuestion, type StudioTopic } from "../../shared/studio/ExamStudio";
import LpExamCanvas from "../../shared/decision/LpExamCanvas";
import { generateLpExam, type LpChain } from "../../shared/decision/lpExam";
import { condenseLpWorking } from "../../shared/decision/lpCondense";
import { examPrintInputs } from "../../shared/decision/examPrintInputs";
import { printSheets } from "../../shared/decision/printExam";
import { generateFromSeed, generateSeeded } from "../../shared/seededGenerate";
import { extras } from "../../shared/questionExtras";
import type { DecisionProblem, SolveStep } from "../../shared/decision/types";

// Studio Lab — the exam question template (src/shared/studio/ExamStudio.tsx) running on real Linear Programming exam questions, so the look and feel can be judged on its own,
// outside DecisionShell. Developing-tools mode only.
// A question is rebuilt from its link: ?topic=lpG1&level=2&seed=123 (the seed is how every generator replays the same numbers). An old or odd link falls back to the menu.

const TOPICS: StudioTopic[] = [
  { key: "any", label: "Any exam question", blurb: "A mixed, multi-part question: the kind that turns up on the paper." },
  { key: "lpF", label: "Formulate", blurb: "Turn a situation into variables, an objective and every constraint." },
  { key: "lpG1", label: "Draw and solve", blurb: "Draw the feasible region, then find the best point." },
  { key: "lpS2", label: "Minimise by simplex", blurb: "Modify, build the tableau, iterate, read the answer." },
];
const LEVELS = [
  { label: "AS", hint: "Two variables: AS-sized questions." },
  { label: "A-level", hint: "Three variables, or a longer chain." },
];
const TITLE = "Linear Programming Exam Questions";

const build = (t: string, lv: number) => generateLpExam(lv >= 2 ? 2 : 1, t as LpChain | "any");
const fresh = (t: string, lv: number) => generateSeeded(() => build(t, lv));
const seedOf = (p: DecisionProblem): number | undefined => { const s = extras(p)._seed; return typeof s === "number" ? s : undefined; };
const setUrl = (t: string | null, lv: number, p: DecisionProblem | null) => {
  const seed = p && seedOf(p);
  window.history.replaceState(null, "", t && seed !== undefined ? `${window.location.pathname}?topic=${t}&level=${lv}&seed=${seed}` : window.location.pathname);
};

/** the state a link asks for, or null when it is missing, stale or invalid */
function fromLink(): { topic: string; level: number; problem: DecisionProblem } | null {
  try {
    const q = new URLSearchParams(window.location.search);
    const topic = q.get("topic"), level = Number(q.get("level")), seed = Number(q.get("seed"));
    if (!topic || !TOPICS.some((t) => t.key === topic) || !(level === 1 || level === 2) || !Number.isFinite(seed) || q.get("seed") === "") return null;
    return { topic, level, problem: generateFromSeed(seed, () => build(topic, level)) };
  } catch { return null; }
}

/** "Practise this" under a part: the Studio skill page for that part's skill. Only the tools already on Studio have a page to go to (the rest leave the button out until they move). */
const PRACTISE_PAGE: Record<string, string> = { problem: "/studio-formulating", region: "/studio-graphical", solve: "/studio-graphical" };
const SIMPLEX_PAGE = "/studio-simplex";
const practiseHref = (t: { subTool: string; options?: Record<string, string>; tool?: string }): string | null => {
  const page = t.tool === "simplex" ? SIMPLEX_PAGE : PRACTISE_PAGE[t.subTool];
  if (!page) return null;
  const q = new URLSearchParams({ tool: t.subTool, level: "1" });
  for (const [k, v] of Object.entries(t.options ?? {})) q.set(`o_${k}`, v);
  return `${page}?${q.toString()}`;
};

export default function StudioLab() {
  const [start0] = useState(fromLink);
  const [topic, setTopic] = useState<string | null>(start0?.topic ?? null);
  const [level, setLevel] = useState(start0?.level ?? 1);
  const [problem, setProblem] = useState<DecisionProblem | null>(start0?.problem ?? null);
  const shown = (st: SolveStep | undefined) => (problem ? <LpExamCanvas p={problem} step={st} /> : null);
  const show = (t: string | null, lv: number, p: DecisionProblem | null) => { setTopic(t); setLevel(lv); setProblem(p); setUrl(t, lv, p); };

  const print = async (what: "both" | "questions" | "answers") => {
    if (!problem) return;
    const win = window.open("", "_blank");   // opened at the click, so the browser does not take the window for an unrequested popup
    const inputs = await examPrintInputs([problem], (p, st) => <LpExamCanvas p={p} step={st} />, TITLE, `${TOPICS.find((t) => t.key === topic)?.label ?? ""} · ${LEVELS[level - 1].label}`);
    printSheets(inputs, null, { papers: what !== "answers", schemes: what !== "questions", win });
  };

  if (!topic || !problem)
    return <StudioMenu eyebrow="Linear programming" title="Exam questions" topics={TOPICS} levels={LEVELS} level={level} onLevel={setLevel} onStart={(t) => show(t, level, fresh(t, level))} onBack={() => { window.location.href = "/"; }} />;
  return (
    <StudioQuestion practiseHref={practiseHref} key={problem.exam!.id} problem={problem} shown={shown} eyebrow={`${TOPICS.find((t) => t.key === topic)?.label ?? ""} · ${LEVELS[level - 1].label}`}
      condense={condenseLpWorking} onPrint={print} onShare={() => { void navigator.clipboard?.writeText(window.location.href); }}
      onNew={() => show(topic, level, fresh(topic, level))} onMenu={() => show(null, level, null)} />
  );
}
