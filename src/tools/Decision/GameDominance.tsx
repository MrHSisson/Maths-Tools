import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionShellProps, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import GameCanvas, { GameStageFigure } from "../../shared/decision/GameWorking";
import { genFind, genRange, genReduce } from "../../shared/decision/gameDominanceGenerate";
import type { GameQuestion } from "../../shared/decision/gameGenerate";
import { solveGame } from "../../shared/decision/gameSolve";
import { mathProblem } from "../../shared/decision/gameSteps";

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Dominance — Decision Maths (AQA 7366 / 7367 DF4), built on DecisionShell with the pay-off table as its picture (specs/game-dominance.md).
//   Find dominated lines — which rows and columns are dominated and by what, or why one named line is not dominated;
//   Reduce a game        — delete dominated lines until none is left, then say whether the reduced game is stable and its value;
//   Range of values      — the range of x for which a line is dominated, when the table has a letter in it.
// The maths is in shared/decision/gameDominance.ts (checked against gameReference.ts), the generators in gameDominanceGenerate.ts, the working in
// gameDominanceSolve.ts and the picture in representations/PayoffView.tsx.
// ═════════════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "gtFind", label: "Find dominated lines", levels: 2, blurb: "Which line dominates which, or why none does" },
  { key: "gtReduce", label: "Reduce a game", levels: 2, blurb: "Delete dominated lines, then stability" },
  { key: "gtRange", label: "Range of values", levels: 3, blurb: "For which x is a line dominated?" },
];

function generateRaw(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = ctx?.subTool ?? "gtFind";
  const o = ctx?.options ?? {};
  const dominance = o.dmKind ?? (level === 1 ? "strict" : "either");
  const named = o.dmNamed === "named";
  let q: GameQuestion;
  if (sub === "gtReduce") {
    q = genReduce(level, { sizes: o.dmSizeR ?? "", dominance, named, stability: (o.dmMethod ?? "stable") === "stable" });
  } else if (sub === "gtRange") {
    q = genRange(level, { dominance, axis: o.dmAxis ?? "either", named });
  } else {
    q = genFind(level, { sizes: o.dmSize ?? "", dominance, axis: o.dmAxis ?? "either", ask: o.dmAsk ?? "mixed", equal: o.dmEqual === "yes", decoys: (o.dmDecoy ?? "yes") === "yes", named });
  }
  return { kind: q.data.kind, level, game: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" } as unknown as DecisionProblem;
}

const generate = (level: number, ctx?: GenerateContext): DecisionProblem => mathProblem(generateRaw(level, ctx));
const solve = (p: DecisionProblem): SolveStep[] => solveGame(p);
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <GameCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

const KIND_CHOICES = [
  { value: "strict", label: "Strict" },
  { value: "weak", label: "Weak" },
  { value: "either", label: "Strict or weak" },
];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioDominance.tsx) */
export const gameDominanceProps: DecisionShellProps = {
      generate, solve, renderCanvas, renderSolution,
      config: {
        pageTitle: "Dominance",
        purpose: "Find the rows and columns of a pay-off matrix that are dominated, reduce a game by deleting them and check the stability of what is left, and find the range of a letter for which a line is dominated.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        hideMatrix: true,
        noSandbox: true,
        questionStage: { hasFigure: (p) => !!p.game, figure: (p) => <GameStageFigure p={p} /> },
        levelLabels: {
          gtFind: [
            "Strict dominance in a 2×3 or 3×3 table, with one dominated line",
            "Weak dominance too, in 3×4 and 4×4 tables, with equal lines and lines that only look dominated",
          ],
          gtReduce: [
            "Delete one or two dominated lines to reach a smaller game",
            "Chains of deletions, where each one makes the next possible",
          ],
          gtRange: [
            "One entry is x",
            "Entries such as x + 2 or 2x, with strict or weak dominance",
            "x in two entries, so the answer is an interval or two ranges joined with or",
          ],
        },
        subTools: SUB_TOOLS,
        options: [
          {
            key: "dmSize",
            label: "Table Size",
            info: "How many strategies each player has. The sizes on offer grow with the level.",
            forSubTools: ["gtFind"],
            multi: true,
            defaultFor: (lv: number) => (lv === 1 ? "2x3,3x3" : "3x4,4x4"),
            choices: [
              { value: "2x3", label: "2×3", forLevels: [1] },
              { value: "3x3", label: "3×3", forLevels: [1] },
              { value: "3x4", label: "3×4", forLevels: [2] },
              { value: "4x4", label: "4×4", forLevels: [2] },
            ],
          },
          {
            key: "dmSizeR",
            label: "Table Size",
            info: "How many strategies each player has. A game to reduce starts with at least three of each, so that two are left at the end.",
            forSubTools: ["gtReduce"],
            multi: true,
            defaultFor: (lv: number) => (lv === 1 ? "3x3" : "3x4,4x4"),
            choices: [
              { value: "3x3", label: "3×3", forLevels: [1] },
              { value: "3x4", label: "3×4", forLevels: [2] },
              { value: "4x4", label: "4×4", forLevels: [2] },
            ],
          },
          {
            key: "dmKind",
            label: "Dominance",
            info: "Whether a line must be better in every position (strict) or at least as good everywhere and better somewhere (weak). With the mix, each question uses one of the two.",
            defaultFor: (lv: number) => (lv === 1 ? "strict" : "either"),
            choices: KIND_CHOICES,
          },
          {
            key: "dmAxis",
            label: "Ask for",
            info: "Whether the question is about A's rows, B's columns or either. For columns, smaller pay-offs are better.",
            forSubTools: ["gtFind", "gtRange"],
            defaultFor: () => "either",
            choices: [
              { value: "either", label: "Rows or columns" },
              { value: "row", label: "Rows" },
              { value: "col", label: "Columns" },
            ],
          },
          {
            key: "dmAsk",
            label: "Question",
            info: "Whether the student finds every dominated line, or is asked about one named line and must give a reason, which can be that it is not dominated.",
            forSubTools: ["gtFind"],
            defaultFor: () => "mixed",
            choices: [
              { value: "mixed", label: "Mixed" },
              { value: "list", label: "Find the dominated lines" },
              { value: "explain", label: "Is this line dominated?" },
            ],
          },
          {
            key: "dmEqual",
            label: "Equal Lines",
            info: "Whether two rows or two columns can be identical. Neither of two identical lines dominates the other.",
            forSubTools: ["gtFind"],
            forLevels: [2],
            defaultFor: () => "no",
            choices: [
              { value: "no", label: "Left out" },
              { value: "yes", label: "Included" },
            ],
          },
          {
            key: "dmDecoy",
            label: "Look-alikes",
            info: "Whether a table can hold a line that is beaten almost everywhere and so looks dominated, but is better in one position and so is not.",
            forSubTools: ["gtFind"],
            forLevels: [2],
            defaultFor: () => "yes",
            choices: [
              { value: "yes", label: "Included" },
              { value: "no", label: "Left out" },
            ],
          },
          {
            key: "dmMethod",
            label: "Method",
            info: "Whether the question stops at the reduced matrix, or goes on to say whether the reduced game is stable and, if it is, what its value is.",
            forSubTools: ["gtReduce"],
            defaultFor: () => "stable",
            choices: [
              { value: "stable", label: "Then check stability" },
              { value: "stop", label: "Stop at the reduced matrix" },
            ],
          },
          {
            key: "dmNamed",
            label: "Players",
            info: "Whether the players are A and B, or two named people whose strategies are labelled by their initials.",
            tab: "display",
            forLevels: [2, 3],
            defaultFor: () => "plain",
            choices: [
              { value: "plain", label: "A and B" },
              { value: "named", label: "Named players" },
            ],
          },
        ],
      },
};

export default function App() {
  return <DecisionShell {...gameDominanceProps} />;
}

export const __seed = { generate: generateRaw, subTools: SUB_TOOLS };
