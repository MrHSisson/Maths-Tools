import OpenSolution from "../../shared/decision/OpenSolution";
import { DecisionShell, type DecisionShellProps, type DecisionProblem, type GenerateContext, type SolveStep } from "../../shared/decision";
import GameCanvas, { GameStageFigure } from "../../shared/decision/GameWorking";
import { genLpFormulate, genLpRead, genLpShift, genLpTableau } from "../../shared/decision/gameLpGenerate";
import type { GameQuestion } from "../../shared/decision/gameGenerate";
import { solveGame } from "../../shared/decision/gameSolve";
import { mathProblem } from "../../shared/decision/gameSteps";

// ═════════════════════════════════════════════════════════════════════════════════════════════
// Games as Linear Programmes — Decision Maths (AQA 7367 DF6, A-level), built on DecisionShell with the pay-off table and the simplex tableau (specs/game-lp.md).
//   Add a constant       — make every pay-off non-negative, and take the constant off the value again;
//   Formulate            — the objective and the constraints for a player's optimal mixed strategy;
//   Slack equations and tableau — add the slack variables, set up the initial tableau, count its rows and columns;
//   Read a final tableau — the value of the game and the two players' mixes.
// The maths is in shared/decision/gameLp.ts (the exact simplex of the Simplex Algorithm tool, checked by a certificate in gameReference.ts), the generators in
// gameLpGenerate.ts and the working in gameLpSolve.ts. Solving to the optimum is the Simplex tool's job, as the textbook leaves it to a computer package.
// ═════════════════════════════════════════════════════════════════════════════════════════════

const SUB_TOOLS = [
  { key: "gtLpShift", label: "Add a constant", levels: 2, blurb: "Make every pay-off non-negative" },
  { key: "gtLpFormulate", label: "Formulate", levels: 2, blurb: "The objective and the constraints" },
  { key: "gtLpTableau", label: "Slack equations and tableau", levels: 2, blurb: "Slack variables, then the initial tableau" },
  { key: "gtLpRead", label: "Read a final tableau", levels: 2, blurb: "The value and the mixes" },
];

function generateRaw(level: number, ctx?: GenerateContext): DecisionProblem {
  const sub = ctx?.subTool ?? "gtLpShift";
  const o = ctx?.options ?? {};
  const named = o.lpNamed === "named";
  const who = o.lpWho ?? "either";
  let q: GameQuestion;
  if (sub === "gtLpFormulate") q = genLpFormulate(level, { who, sizes: o.lpSize ?? "", named });
  else if (sub === "gtLpTableau") q = genLpTableau(level, { who, ask: o.lpTab ?? "tableau", named });
  else if (sub === "gtLpRead") q = genLpRead(level, { who, ask: o.lpRead ?? "", named });
  else q = genLpShift(level, { who, named });
  return { kind: q.data.kind, level, game: q.data, prompt: q.prompt, answer: { text: q.answerText }, matrixMode: "off" } as unknown as DecisionProblem;
}

const generate = (level: number, ctx?: GenerateContext): DecisionProblem => mathProblem(generateRaw(level, ctx));
const solve = (p: DecisionProblem): SolveStep[] => solveGame(p);
const renderCanvas = (p: DecisionProblem, step: SolveStep | undefined) => <GameCanvas p={p} step={step} />;
const renderSolution = (p: DecisionProblem, steps: SolveStep[]) => <OpenSolution problem={p} steps={steps} />;

const ALL_SUBS = ["gtLpShift", "gtLpFormulate", "gtLpTableau", "gtLpRead"];

/** the tool's whole definition, so the same tool can be shown in another page design (src/tools/TeacherTools/StudioLp.tsx) */
export const gameLpProps: DecisionShellProps = {
      generate, solve, renderCanvas, renderSolution,
      config: {
        pageTitle: "Games as Linear Programmes",
        purpose: "Turn a game with three or more strategies into a linear programme: add a constant so every pay-off is non-negative, formulate the problem, set up the initial simplex tableau, and read the value and the two optimal mixed strategies from a final tableau.",
        instruction: "Question",
        levels: 2,
        levelInfo: true,
        hideMatrix: true,
        noSandbox: true,
        questionStage: { hasFigure: (p) => !!p.game, figure: (p) => <GameStageFigure p={p} /> },
        levelLabels: {
          gtLpShift: [
            "Add the smallest constant that makes every pay-off non-negative, and write the new table",
            "Take the constant off the value of the new game, for A or for B",
          ],
          gtLpFormulate: [
            "A's linear programme for a 3×3 game",
            "A's or B's linear programme, in a 3×3, 3×4 or 4×3 game",
          ],
          gtLpTableau: [
            "Add slack variables to a linear programme that is given",
            "Set up the initial tableau from the pay-off table, or count its rows and columns",
          ],
          gtLpRead: [
            "The value and A's optimal mixed strategy from the final tableau",
            "The value and either player's optimal mixed strategy, including the other player's from the objective row",
          ],
        },
        subTools: SUB_TOOLS,
        options: [
          {
            key: "lpWho",
            label: "Who Mixes",
            info: "Whether the linear programme is for A, the player on rows, or for B, the player on columns, whose pay-offs are A's negated with the table turned over.",
            forSubTools: ALL_SUBS,
            forLevels: [2],
            defaultFor: () => "either",
            choices: [
              { value: "either", label: "A or B" },
              { value: "A", label: "A" },
              { value: "B", label: "B" },
            ],
          },
          {
            key: "lpSize",
            label: "Table Size",
            info: "How many strategies each player has. A 3×4 table gives a linear programme with three probabilities and four column constraints.",
            forSubTools: ["gtLpFormulate"],
            forLevels: [2],
            multi: true,
            defaultFor: () => "3x3,3x4,4x3",
            choices: [
              { value: "3x3", label: "3×3" },
              { value: "3x4", label: "3×4" },
              { value: "4x3", label: "4×3" },
            ],
          },
          {
            key: "lpTab",
            label: "Ask for",
            info: "Whether the student writes the initial tableau, or only says how many rows and columns it has.",
            forSubTools: ["gtLpTableau"],
            forLevels: [2],
            defaultFor: () => "tableau",
            choices: [
              { value: "tableau", label: "The tableau" },
              { value: "count", label: "Rows and columns" },
            ],
          },
          {
            key: "lpRead",
            label: "Ask for",
            info: "What the student reads from the final tableau. The other player's mix is found in the objective row, under the slack variables, so it is only asked at Level 2.",
            forSubTools: ["gtLpRead"],
            defaultFor: (lv: number) => (lv === 1 ? "both" : "other"),
            choices: [
              { value: "both", label: "Mix and value" },
              { value: "mix", label: "The mix" },
              { value: "value", label: "The value" },
              { value: "other", label: "The other player's mix", forLevels: [2] },
            ],
          },
          {
            key: "lpNamed",
            label: "Players",
            info: "Whether the players are A and B, or two named people whose strategies are labelled by their initials.",
            tab: "display",
            forLevels: [2],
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
  return <DecisionShell {...gameLpProps} />;
}

export const __seed = { generate: generateRaw, subTools: SUB_TOOLS };
