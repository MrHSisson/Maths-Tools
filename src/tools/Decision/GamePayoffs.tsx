import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionShellProps, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import GameCanvas, { GameStageFigure } from "../../shared/decision/GameWorking";
import { genBuild, genRead, type GameQuestion } from "../../shared/decision/gameGenerate";
import { solveGame } from "../../shared/decision/gameSolve";
import { mathProblem } from "../../shared/decision/gameSteps";

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Pay-off Matrices — Decision Maths (AQA 7366 / 7367 DF1), built on DecisionShell with the pay-off table as its picture (specs/game-theory.md §4).
//   Read a table             — what an entry means, who gains, a player's best reply, the least a strategy guarantees;
//   Build a table            — a rule, a shared total or a cycle of moves, written as A's zero-sum pay-off matrix; or the other player's table (negate and turn the table over).
// The maths is in shared/decision/game.ts, the generators in gameGenerate.ts, the working in gameSolve.ts and the picture in representations/PayoffView.tsx.
// ═════════════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "gtRead", label: "Read a table", levels: 3, blurb: "What an entry means, best replies" },
  { key: "gtBuild", label: "Build a table", levels: 2, blurb: "Write a pay-off matrix from a situation, or the other player's" },
];

function generateRaw(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = ctx?.subTool ?? "gtRead";
  const o = ctx?.options ?? {};
  const pick = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];
  let q: GameQuestion;
  if (sub === "gtBuild") {
    // two levels: the second draws on the harder half of the old range (a cycle, named players, up to a 4×4 table)
    q = genBuild(level === 1 ? 1 : pick([2, 3]), { situations: o.bdSituation ?? "", both: (o.bdBoth ?? "mine") === "both", named: false, layout: o.otLayout === "b" ? "b" : "a" });
  } else {
    q = genRead(level, { sizes: o.gmSize ?? "", asks: o.rdAsk ?? "", named: level === 3 });
  }
  return { kind: q.data.kind, level, game: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" } as unknown as DecisionProblem;
}

const generate = (level: number, ctx?: GenerateContext): DecisionProblem => mathProblem(generateRaw(level, ctx));
const solve = (p: DecisionProblem): SolveStep[] => solveGame(p);
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <GameCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioPayoffs.tsx) */
export const gamePayoffsProps: DecisionShellProps = {
      generate, solve, renderCanvas, renderSolution,
      config: {
        pageTitle: "Pay-off Matrices",
        purpose: "Read a pay-off table, build one from a situation (including turning a shared total into a zero-sum game) and write the other player's table.",
        instruction: "Question",
        levels: 3,
        levelInfo: true,
        hideMatrix: true,
        noSandbox: true,
        questionStage: { hasFigure: (p) => !!p.game, figure: (p) => <GameStageFigure p={p} /> },
        levelLabels: {
          gtRead: ["A pay-off in a 2×2 or 2×3 table", "Best replies and the least a strategy guarantees, in 3×3 and 3×4 tables", "Named players, and which strategies guarantee at least a number"],
          gtBuild: ["A 2×2 table from a number game, a shared total or the other player's pay-offs", "Three or four strategies, a cycle of moves such as rock, paper, scissors, named players and up to a 4×4 table"],
        },
        subTools: SUB_TOOLS,
        options: [
          {
            key: "gmSize",
            label: "Table Size",
            info: "How many strategies each player has. The sizes on offer grow with the level.",
            forSubTools: ["gtRead"],
            multi: true,
            defaultFor: (lv: number) => (lv === 1 ? "2x2,2x3" : lv === 2 ? "3x3" : "3x4"),
            choices: [
              { value: "2x2", label: "2×2", forLevels: [1] },
              { value: "2x3", label: "2×3", forLevels: [1] },
              { value: "3x3", label: "3×3", forLevels: [2, 3] },
              { value: "3x4", label: "3×4", forLevels: [2, 3] },
              { value: "4x4", label: "4×4", forLevels: [3] },
            ],
          },
          {
            key: "rdAsk",
            label: "Ask for",
            info: "What the student is asked to find from the table. A best reply is the strategy that does best against a fixed choice by the other player, and a guaranteed minimum is what a strategy gives whatever the other player does.",
            forSubTools: ["gtRead"],
            forLevels: [2, 3],
            multi: true,
            defaultFor: () => "pair,aBest,bBest,guarantee",
            choices: [
              { value: "pair", label: "Result of a choice", sub: "A plays A₂, B plays B₁" },
              { value: "aBest", label: "A's best reply" },
              { value: "bBest", label: "B's best reply" },
              { value: "guarantee", label: "Guaranteed minimum", sub: "At Level 3: at least a number" },
            ],
          },
          {
            key: "bdSituation",
            label: "Situation",
            info: "The kind of question. A shared total has to be turned into a zero-sum game before the matrix can be written, a cycle of moves needs the rules of who beats whom, and the other player's table is found by negating and turning a table over.",
            forSubTools: ["gtBuild"],
            multi: true,
            defaultFor: (lv: number) => (lv === 1 ? "number,share,other" : "number,share,cyclic,other"),
            choices: [
              { value: "number", label: "A number game" },
              { value: "share", label: "A shared total" },
              { value: "cyclic", label: "A cycle of moves", forLevels: [2] },
              { value: "other", label: "The other player's table" },
            ],
          },
          {
            key: "bdBoth",
            label: "Table Given",
            info: "Whether a shared total shows the second player's shares as well. They always add up to the total, so they add nothing new but show how the game is constructed.",
            forSubTools: ["gtBuild"],
            forLevels: [2],
            defaultFor: () => "mine",
            choices: [
              { value: "mine", label: "A's share only" },
              { value: "both", label: "Both players' shares" },
            ],
          },
          {
            key: "otLayout",
            label: "Other Player's Table",
            info: "For the other player's table, whether the table given is A's pay-offs (write B's) or B's pay-offs (write A's).",
            forSubTools: ["gtBuild"],
            defaultFor: () => "a",
            choices: [
              { value: "a", label: "A's pay-offs" },
              { value: "b", label: "B's pay-offs" },
            ],
          },
        ],
      },
};

export default function App() {
  return <DecisionShell {...gamePayoffsProps} />;
}

export const __seed = { generate: generateRaw, subTools: SUB_TOOLS };
