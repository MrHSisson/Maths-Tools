import { DecisionShell, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import LpExamCanvas from "../../shared/decision/LpExamCanvas";
import { generateLpExam, type LpChain } from "../../shared/decision/lpExam";

// ═════════════════════════════════════════════════════════════════════════════════════
// Linear Programming Exam Questions — the exam layer over Formulating, Graphical and the Simplex Algorithm (AQA 7367 DD1–DD4).
// Brief: specs/linear-programming-exam-questions.md. First slice: formulate a situation, draw the region then solve, minimise by simplex.
// The chains are in shared/decision/lpExam.ts; the picture is shared/decision/LpExamCanvas.tsx.
// ═════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "lpAny", label: "Any exam question", blurb: "A mixed multi-part question" },
  { key: "lpF", label: "Formulate", blurb: "Variables, objective and every constraint (AS and A-level)" },
  { key: "lpG1", label: "Draw and solve", blurb: "Draw the region, then find the optimum (AS and A-level)" },
  { key: "lpS2", label: "Minimise by simplex", blurb: "Modify, tableau, iterate, explain, read (A-level)" },
];

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const lv = level >= 2 ? 2 : 1;
  const key = ctx?.subTool ?? "lpAny";
  return generateLpExam(lv, key === "lpAny" ? "any" : (key as LpChain));
}
const solve = (): SolveStep[] => [{ caption: "", edgeStates: {} }]; // an exam question is worked part by part in ExamView, not stepped
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <LpExamCanvas p={p} step={step} />;

export default function LpExam() {
  return (
    <DecisionShell
      generate={generate}
      solve={solve}
      renderCanvas={renderCanvas}
      config={{
        pageTitle: "Linear Programming Exam Questions",
        instruction: "Question",
        purpose: "Multi-part exam-style questions on linear programming: formulate a situation, draw a region and solve, or minimise by the simplex algorithm, each with a model answer and a mark scheme.",
        levels: 2,
        levelInfo: true,
        levelLabels: ["Two variables (AS-sized)", "Three variables, or a longer chain (A-level)"],
        hideMatrix: true,
        noSandbox: true,
        examSheet: true,
        devNotice: "These exam questions are being built in stages and are still being reviewed.",
        subTools: SUB_TOOLS,
        options: [],
      }}
    />
  );
}

// Seed-replay contract surface — discovered by src/tests/seedReplay.test.ts.
export const __seed = { generate, subTools: SUB_TOOLS };
