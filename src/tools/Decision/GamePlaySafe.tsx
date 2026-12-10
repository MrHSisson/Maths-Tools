import { DecisionShell, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import GameCanvas, { GameSolution } from "../../shared/decision/GameWorking";
import { genPure, type GameQuestion } from "../../shared/decision/gameGenerate";
import { solveGame } from "../../shared/decision/gameSolve";

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Play-Safe and Stability — Decision Maths (AQA 7366 / 7367 DF2, DF3), built on DecisionShell with the pay-off table as its picture (specs/game-theory.md §5).
//   Play-safe strategies         — row minima and the maximin for A, column maxima and the minimax for B;
//   Stable or not                — compare maximin and minimax, and give the saddle point and the value if they are equal;
//   Full pure-strategy analysis  — both play-safe strategies, the verdict and the value, in one question.
// The maths is in shared/decision/game.ts (checked against gameReference.ts), the generators in gameGenerate.ts, the working in gameSolve.ts.
// ═════════════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "gtPlaySafe", label: "Play-safe strategies", levels: 3, blurb: "Maximin for A, minimax for B" },
  { key: "gtStable", label: "Stable or not", levels: 3, blurb: "Compare maximin and minimax" },
  { key: "gtPure", label: "Full pure-strategy analysis", levels: 3, blurb: "Play-safe, stability and value together" },
];
const KIND = { gtPlaySafe: "playsafe", gtStable: "stable", gtPure: "pure" } as const;

function generate(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = (ctx?.subTool ?? "gtPure") as keyof typeof KIND;
  const o = ctx?.options ?? {};
  const type = o.psType === "stable" || o.psType === "unstable" ? o.psType : "either";
  const q: GameQuestion = genPure(KIND[sub] ?? "pure", level, {
    sizes: o.psSize ?? "",
    type,
    ties: (o.psTies ?? "allow") === "allow",
    shows: o.psShows === "b" ? "b" : "a",
    named: level === 3 && o.psContext === "named",
  });
  return { kind: q.data.kind, level, game: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" } as unknown as DecisionProblem;
}

const solve = (p: DecisionProblem): SolveStep[] => solveGame(p);
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <GameCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <GameSolution p={p} steps={steps} />;

export default function App() {
  return (
    <DecisionShell
      generate={generate}
      solve={solve}
      renderCanvas={renderCanvas}
      renderSolution={renderSolution}
      config={{
        pageTitle: "Play-Safe and Stability",
        purpose: "Find each player's play-safe strategy, decide whether a game has a stable solution and find its value, with the row minima and column maxima built up step by step.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        hideMatrix: true,
        noSandbox: true,
        levelLabels: {
          default: [
            "A 2×2 or 2×3 table with one clear play-safe strategy for each player",
            "3×3 and 3×4 tables, with tied play-safe strategies and games with more than one saddle point",
            "Up to 4×4, near-miss games, B's pay-offs given, and named players",
          ],
        },
        subTools: SUB_TOOLS,
        options: [
          {
            key: "psSize",
            label: "Table Size",
            info: "How many strategies each player has. The sizes on offer grow with the level.",
            multi: true,
            defaultFor: (lv: number) => (lv === 1 ? "2x2,2x3" : lv === 2 ? "3x3,3x4" : "3x4,4x4"),
            choices: [
              { value: "2x2", label: "2×2", forLevels: [1] },
              { value: "2x3", label: "2×3", forLevels: [1] },
              { value: "3x3", label: "3×3", forLevels: [2, 3] },
              { value: "3x4", label: "3×4", forLevels: [2, 3] },
              { value: "4x4", label: "4×4", forLevels: [3] },
            ],
          },
          {
            key: "psType",
            label: "Game",
            info: "Whether the game has a stable solution. At Level 3 a game without one is a near miss: maximin and minimax differ by 1.",
            forSubTools: ["gtStable", "gtPure"],
            defaultFor: () => "either",
            choices: [
              { value: "either", label: "Either" },
              { value: "stable", label: "Stable" },
              { value: "unstable", label: "Not stable" },
            ],
          },
          {
            key: "psTies",
            label: "Tied Strategies",
            info: "Whether two rows can share the greatest row minimum, or two columns the least column maximum, so a player has more than one play-safe strategy.",
            forLevels: [2, 3],
            defaultFor: () => "allow",
            choices: [
              { value: "allow", label: "Allowed" },
              { value: "no", label: "Left out" },
            ],
          },
          {
            key: "psShows",
            label: "Table Shows",
            info: "Whether the table gives A's pay-offs, or B's, so that A's table has to be written first.",
            tab: "display",
            forLevels: [3],
            defaultFor: () => "a",
            choices: [
              { value: "a", label: "A's pay-offs" },
              { value: "b", label: "B's pay-offs" },
            ],
          },
          {
            key: "psContext",
            label: "Players",
            info: "Whether the players are A and B, or two named people whose strategies are labelled by their initials.",
            tab: "display",
            forLevels: [3],
            defaultFor: () => "plain",
            choices: [
              { value: "plain", label: "A and B" },
              { value: "named", label: "Named players" },
            ],
          },
        ],
      }}
    />
  );
}

export const __seed = { generate, subTools: SUB_TOOLS };
