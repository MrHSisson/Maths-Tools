import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionShellProps, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import GameCanvas, { GameStageFigure } from "../../shared/decision/GameWorking";
import { genMix2, genMixGraph, genMixReduce } from "../../shared/decision/gameMixedGenerate";
import type { GameQuestion } from "../../shared/decision/gameGenerate";
import { solveGame } from "../../shared/decision/gameSolve";
import { mathProblem } from "../../shared/decision/gameSteps";

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Mixed Strategies — Decision Maths (AQA 7367 DF5), built on DecisionShell with the pay-off table and a graph of expected pay-offs (specs/game-mixed.md).
//   Solve a 2×2 game     — the optimal mixed strategy and the value by equating expected pay-offs;
//   Solve from the graph — a 2×n game (A mixes) or an n×2 game (B mixes), read from the lines of expected pay-off;
//   Reduce, then solve   — delete dominated lines first, then solve what is left.
// The maths is in shared/decision/gameMixed.ts (checked against gameReference.ts), the generators in gameMixedGenerate.ts, the working in
// gameMixedSolve.ts and the picture in representations/MixedGraph.tsx.
// ═════════════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "gtMix2", label: "Solve a 2×2 game", levels: 3, blurb: "Mix two strategies so the opponent cannot gain" },
  { key: "gtMixGraph", label: "Solve from the graph", levels: 2, blurb: "Read the best mix off the lines" },
  { key: "gtMixReduce", label: "Reduce, then solve", levels: 2, blurb: "Delete dominated lines, then mix" },
];

function generateRaw(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = ctx?.subTool ?? "gtMix2";
  const o = ctx?.options ?? {};
  const named = o.mxNamed === "named";
  const ask = o.mxAsk ?? "";
  let q: GameQuestion;
  if (sub === "gtMixGraph") q = genMixGraph(level, { player: o.mxPlayer ?? "either", ask, named, stable: o.mxStable === "yes" });
  else if (sub === "gtMixReduce") q = genMixReduce(level, { ask, named, letter: o.mxLetter === "yes" });
  else q = genMix2(level, { ask, named, graph: o.mxGraph === "yes" });
  return { kind: q.data.kind, level, game: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" } as unknown as DecisionProblem;
}

const generate = (level: number, ctx?: GenerateContext): DecisionProblem => mathProblem(generateRaw(level, ctx));
const solve = (p: DecisionProblem): SolveStep[] => solveGame(p);
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <GameCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioMixed.tsx) */
export const gameMixedProps: DecisionShellProps = {
      generate, solve, renderCanvas, renderSolution,
      config: {
        pageTitle: "Mixed Strategies",
        purpose: "Find the optimal mixed strategy and the value of a game that has no stable solution, by equating expected pay-offs in a 2×2 game, reading the best mix from a graph, or reducing the game by dominance first.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        hideMatrix: true,
        noSandbox: true,
        questionStage: { hasFigure: (p) => !!p.game, figure: (p) => <GameStageFigure p={p} /> },
        levelLabels: {
          gtMix2: [
            "Given a mix, find the expected pay-off against each of the opponent's choices",
            "Find the optimal mix, the value of the game, or both",
            "Larger pay-offs and the opponent's mix as well",
          ],
          gtMixGraph: [
            "A 2×3 game, with A mixing and the lines drawn one at a time",
            "3 or 4 strategies, with A or B mixing, and a game that turns out to be stable",
          ],
          gtMixReduce: [
            "Delete dominated lines to reach a 2×2 game, then solve it",
            "Chains of deletions, ending in a 2×2, 2×3 or 3×2 game",
          ],
        },
        subTools: SUB_TOOLS,
        options: [
          {
            key: "mxAsk",
            label: "Ask for",
            info: "What the student has to find: the mix, the value of the game, both, or the other player's mix. Left on its default, each level asks what it is built to practise.",
            forSubTools: ["gtMix2", "gtMixGraph", "gtMixReduce"],
            forSubToolLevels: { gtMix2: [2, 3] },
            defaultFor: () => "",
            choices: [
              { value: "", label: "Level's own" },
              { value: "mix", label: "The mix" },
              { value: "value", label: "The value" },
              { value: "both", label: "Mix and value" },
              { value: "other", label: "The other player's mix" },
            ],
          },
          {
            key: "mxPlayer",
            label: "Who Mixes",
            info: "Whether the graph is drawn for A, who chooses between rows in a 2×n game, or for B, who chooses between columns in an n×2 game.",
            forSubTools: ["gtMixGraph"],
            forLevels: [2],
            defaultFor: () => "either",
            choices: [
              { value: "either", label: "A or B" },
              { value: "A", label: "A" },
              { value: "B", label: "B" },
            ],
          },
          {
            key: "mxStable",
            label: "Stable Games",
            info: "Whether some games turn out to be stable, so that the best point is the end of the graph and the player never mixes.",
            forSubTools: ["gtMixGraph"],
            forLevels: [2],
            defaultFor: () => "yes",
            choices: [
              { value: "yes", label: "Included" },
              { value: "no", label: "Left out" },
            ],
          },
          {
            key: "mxGraph",
            label: "Graph",
            info: "Whether the working for a 2×2 game also draws the lines of expected pay-off, to show where the algebra comes from.",
            forSubTools: ["gtMix2"],
            forLevels: [2, 3],
            defaultFor: () => "no",
            choices: [
              { value: "no", label: "Algebra only" },
              { value: "yes", label: "With the graph" },
            ],
          },
          {
            key: "mxLetter",
            label: "Letter in the Table",
            info: "Whether one entry of a line that is going to be deleted is written as x, with the value of x given in the question.",
            forSubTools: ["gtMixReduce"],
            forLevels: [2],
            defaultFor: () => "no",
            choices: [
              { value: "no", label: "Numbers only" },
              { value: "yes", label: "With a letter" },
            ],
          },
          {
            key: "mxNamed",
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
  return <DecisionShell {...gameMixedProps} />;
}

export const __seed = { generate: generateRaw, subTools: SUB_TOOLS };
