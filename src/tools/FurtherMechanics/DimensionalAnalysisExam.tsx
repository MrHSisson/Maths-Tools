import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import DimCanvas from "../../shared/decision/DimWorking";
import { EXAM_CATEGORIES, generateBankQuestion } from "../../shared/decision/dimExamBank";

// Dimensional Analysis exam questions: the thirteen types of the Knowledge Base's exam chains, built from real and invented scenarios
// (shared/decision/dimExamBank.ts). Developing-tools mode only while it is reviewed; the chapter's Exam tab links to it.

const SUB_TOOLS = [
  { key: "any", label: "Randomise", blurb: "Any question type" },
  ...EXAM_CATEGORIES.map((c) => ({ key: c.key, label: `Any: ${c.label}`, blurb: "A random type from this group" })),
  ...EXAM_CATEGORIES.flatMap((c) => c.types.map(([key, label]) => ({ key, label, blurb: c.label }))),
].map((t) => ({ ...t, levels: 1 }));

const generate = (level: number, ctx?: GenerateContext): DecisionProblem => generateBankQuestion(level, ctx?.subTool ?? "any");
const solve = (): SolveStep[] => []; // an exam question is worked part by part, not stepped
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <DimCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

export default function DimensionalAnalysisExam() {
  return (
    <DecisionShell
      generate={generate}
      solve={solve}
      renderCanvas={renderCanvas}
      renderSolution={renderSolution}
      config={{
        pageTitle: "Dimensional Analysis Exam Questions",
        instruction: "Question",
        purpose: "Exam-style questions on dimensional analysis, with marks and a mark scheme. Press New question for another of the same kind.",
        levels: 1,
        hideMatrix: true,
        noSandbox: true,
        examSheet: true,
        subTools: SUB_TOOLS,
        chooser: {
          filters: [],
          groups: [
            { title: "Randomise", keys: ["any", ...EXAM_CATEGORIES.map((c) => c.key)] },
            ...EXAM_CATEGORIES.map((c) => ({ title: c.label, keys: c.types.map((t) => t[0]) })),
          ],
        },
        options: [],
      }}
    />
  );
}

export const __seed = { generate, subTools: SUB_TOOLS };
