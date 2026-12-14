import { useState } from "react";
import { StudioMenu, StudioQuestion, type StudioTopic } from "../../shared/studio/ExamStudio";
import LpExamCanvas from "../../shared/decision/LpExamCanvas";
import { generateLpExam, type LpChain } from "../../shared/decision/lpExam";
import { condenseLpWorking } from "../../shared/decision/lpCondense";
import type { DecisionProblem, SolveStep } from "../../shared/decision/types";

// Studio Lab — the exam question template (src/shared/studio/ExamStudio.tsx) running on real Linear Programming exam questions, so the look and feel can be judged on its own,
// outside DecisionShell. Developing-tools mode only.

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

export default function StudioLab() {
  const [topic, setTopic] = useState<string | null>(null);
  const [level, setLevel] = useState(1);
  const make = (t: string, lv: number) => generateLpExam(lv >= 2 ? 2 : 1, t as LpChain | "any");
  const [problem, setProblem] = useState<DecisionProblem | null>(null);
  const shown = (st: SolveStep | undefined) => (problem ? <LpExamCanvas p={problem} step={st} /> : null);
  const start = (t: string) => { setTopic(t); setProblem(make(t, level)); };

  if (!topic || !problem)
    return <StudioMenu eyebrow="Linear programming" title="Exam questions" topics={TOPICS} levels={LEVELS} level={level} onLevel={setLevel} onStart={start} onBack={() => { window.location.href = "/"; }} />;
  return (
    <StudioQuestion key={problem.exam!.id} problem={problem} shown={shown} eyebrow={`${TOPICS.find((t) => t.key === topic)?.label ?? ""} · ${LEVELS[level - 1].label}`}
      condense={condenseLpWorking} onNew={() => setProblem(make(topic, level))} onMenu={() => { setTopic(null); setProblem(null); }} />
  );
}
