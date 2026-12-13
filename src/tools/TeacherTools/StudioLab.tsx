import { useState } from "react";
import { Calculator, LineChart, Shuffle, Table2 } from "lucide-react";
import { StudioMenu, StudioQuestion, type StudioTopic } from "../../shared/studio/ExamStudio";
import LpExamCanvas from "../../shared/decision/LpExamCanvas";
import { generateLpExam, type LpChain } from "../../shared/decision/lpExam";
import type { DecisionProblem, SolveStep } from "../../shared/decision/types";

// Studio Lab — the exam question template (src/shared/studio/ExamStudio.tsx) running on real Linear Programming exam questions, so the look and feel can be judged on its own,
// outside DecisionShell. Developing-tools mode only.

const TOPICS: StudioTopic[] = [
  { key: "any", label: "Any exam question", blurb: "A mixed, multi-part question: the kind that turns up on the paper.", icon: <Shuffle size={24} /> },
  { key: "lpF", label: "Formulate", blurb: "Turn a situation into variables, an objective and every constraint.", icon: <Calculator size={24} /> },
  { key: "lpG1", label: "Draw and solve", blurb: "Draw the feasible region, then find the best point.", icon: <LineChart size={24} /> },
  { key: "lpS2", label: "Minimise by simplex", blurb: "Modify, build the tableau, iterate, read the answer.", icon: <Table2 size={24} /> },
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
  const changeLevel = (lv: number) => { setLevel(lv); if (topic) setProblem(make(topic, lv)); };

  if (!topic || !problem)
    return <StudioMenu eyebrow="Linear programming" title="Exam questions" topics={TOPICS} levels={LEVELS} level={level} onLevel={setLevel} onStart={start} onBack={() => { window.location.href = "/"; }} />;
  return (
    <StudioQuestion key={problem.exam!.id} problem={problem} shown={shown} eyebrow={TOPICS.find((t) => t.key === topic)?.label ?? ""}
      onNew={() => setProblem(make(topic, level))} onMenu={() => { setTopic(null); setProblem(null); }} level={level} levelCount={2} onLevel={changeLevel} />
  );
}
