// Games-as-linear-programmes question generators (specs/game-lp.md §3): add a constant, formulate, slack equations and the initial tableau, and read a
// final tableau. Everything is drawn through Math.random and nothing is remembered between calls (R45); a generator that cannot find a question throws
// (R12). Tables are 3×3 (3×4 or 4×3 on Formulate) with at least one negative pay-off, no saddle point and, where the working reaches a solution, one
// optimal mix for each player and small fractions throughout.

import { analysePure, type GameMatrix } from "./game";
import { aName, bName, makePlayers, pick, randInt, tableOf, type GameQuestion } from "./gameGenerate";
import { lpOf, solveLp, tableauSize, type GameLp } from "./gameLp";
import { frameTables, lpSentence, slackTex, tabView, withFrames } from "./gameLpSolve";
import { ratPlain } from "./gameMixed";
import type { GameProblemData, GamePlayers, GameTable, LpData } from "./gameTypes";

const randMatrix = (m: number, n: number, lo: number, hi: number): GameMatrix => Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(lo, hi)));

/** a game with a negative pay-off (so a constant is needed) and no saddle point */
function table(rows: number, cols: number): GameMatrix {
  for (let tries = 0; tries < 20000; tries++) {
    const M = randMatrix(rows, cols, -5, 9);
    if (Math.min(...M.flat()) >= 0 || Math.min(...M.flat()) < -5) continue;
    if (analysePure(M).stable) continue;
    return M;
  }
  throw new Error("no linear-programme game found");
}

/** the whole solution is tidy: one optimum for each player, the value above the smallest pay-off, and small fractions in every tableau */
function neat(g: GameLp, maxDen: number): boolean {
  let s;
  try { s = solveLp(g); } catch { return false; }
  if (!s.unique || s.vShift.n <= 0) return false;
  if (s.p.some((x) => x.n <= 0) || s.q.some((x) => x.n <= 0)) return false;
  if ([s.vShift, ...s.p, ...s.q].some((x) => x.d > maxDen)) return false;
  return s.run.tabs.every((t) => t.rows.every((r) => r.every((x) => x[1] <= 30 && Math.abs(x[0]) <= 400)));
}

const mixerOf = (level: number, who: string | undefined): "A" | "B" => (level === 1 || (who !== "A" && who !== "B") ? (level === 1 ? "A" : pick(["A", "B"] as const)) : who);

const rowsText = (T: GameTable): string => T.M.map((r, i) => `${T.rowNames[i]}: ${r.join(", ")}`).join("; ").replace(/-/g, "−");

interface Common { players: GamePlayers; table: GameTable; mixer: "A" | "B"; g: GameLp; M: GameMatrix }
function common(M: GameMatrix, mixer: "A" | "B", named: boolean): Common {
  const players = makePlayers(named);
  return { players, table: tableOf(M, players), mixer, g: lpOf(M, mixer), M };
}
const mixerWho = (c: Common): string => (c.mixer === "A" ? aName(c.players) : bName(c.players));
const otherWho = (c: Common): string => (c.mixer === "A" ? bName(c.players) : aName(c.players));

const build = (c: Common, kind: GameProblemData["kind"], lp: LpData, extra: Partial<GameProblemData>): GameProblemData =>
  withFrames({ kind, players: c.players, table: c.table, lp, ...extra });

// ── Add a constant ──────────────────────────────────────────────────────────────────────────

interface LpShiftOptions { who: string; named: boolean }
export function genLpShift(level: number, o: LpShiftOptions): GameQuestion {
  const mixer = mixerOf(level, o.who);
  for (let tries = 0; tries < 20000; tries++) {
    const M = table(3, 3);
    const c = common(M, mixer, o.named && level > 1);
    const { shifted } = frameTables(c.table, mixer, c.g.k);
    const A = mixerWho(c);
    if (level === 1) {
      const text = `Add ${c.g.k}. ${rowsText(shifted)}.`;
      const prompt = mixer === "A"
        ? `${A} uses linear programming to find their optimal mixed strategy. Add the smallest constant to every pay-off so that none is negative, and write down the new table.`
        : `${A} uses linear programming to find their optimal mixed strategy. Write down ${A}'s pay-off matrix, add the smallest constant to every pay-off so that none is negative, and write down the new table.`;
      return { data: build(c, "lpshift", { mixer, ask: "table", k: c.g.k }, {}), prompt, answerText: (mixer === "B" ? `${A}'s table plus ${c.g.k}: ` : "") + text };
    }
    // Level 2: the value of the shifted game is given, and the value of the original game is asked
    let s;
    try { s = solveLp(c.g); } catch { continue; }
    if (s.vShift.n <= 0 || s.vShift.d > 8 || s.valueA.d > 8) continue;
    const vs: [number, number] = [s.vShift.n, s.vShift.d];
    const prompt = `${A} finds an optimal mixed strategy by linear programming, after adding the smallest constant that makes every pay-off in ${mixer === "A" ? "the matrix" : `${A}'s matrix`} non-negative. The value of the new game is ${ratPlain(s.vShift)}. Find the value of the original game.`;
    const answerText = mixer === "A"
      ? `The constant is ${c.g.k}, so the value of the game is ${ratPlain(s.vShift)} − ${c.g.k} = ${ratPlain(s.valueA)}.`
      : `The constant is ${c.g.k}, so the value to ${A} is ${ratPlain(s.vShift)} − ${c.g.k} = ${ratPlain(s.vMixer)}, and the value of the game is ${ratPlain(s.valueA)}.`;
    return { data: build(c, "lpshift", { mixer, ask: "value", k: c.g.k, vShift: vs }, {}), prompt, answerText };
  }
  throw new Error("no add-a-constant question found");
}

// ── Formulate ───────────────────────────────────────────────────────────────────────────────

interface LpFormulateOptions { who: string; sizes: string; named: boolean }

export function genLpFormulate(level: number, o: LpFormulateOptions): GameQuestion {
  const mixer = mixerOf(level, o.who);
  const sizes = (o.sizes || "3x3,3x4,4x3").split(",").filter(Boolean);
  const [rows, cols] = (level === 1 ? "3x3" : pick(sizes)).split("x").map(Number);
  const M = table(rows, cols);
  const c = common(M, mixer, o.named && level > 1);
  const A = mixerWho(c);
  const prompt = `Formulate the problem of finding ${A}'s optimal mixed strategy as a linear programming problem. Add a constant first, so that every pay-off is non-negative.`;
  return { data: build(c, "lpformulate", { mixer, ask: "lp", k: c.g.k }, {}), prompt, answerText: `Add ${c.g.k} to every pay-off. ${lpSentence(c.g)}` };
}

// ── Slack equations and the tableau ─────────────────────────────────────────────────────────

interface LpTableauOptions { who: string; ask: string; named: boolean }
export function genLpTableau(level: number, o: LpTableauOptions): GameQuestion {
  const mixer = mixerOf(level, o.who);
  const M = table(3, 3);
  const c = common(M, mixer, o.named && level > 1);
  const A = mixerWho(c);
  if (level === 1) {
    const eqs = [...slackTex(c.g), "P-V=0"].map((e) => `$${e}$`).join(", ");
    return {
      data: build(c, "lptableau", { mixer, ask: "slack", k: c.g.k }, { context: `${A}'s problem is the linear programme: ${lpSentence(c.g)}`, showGiven: false }),
      prompt: "Add slack variables to write each constraint as an equation, and write the objective as an equation.",
      answerText: `${eqs}.`,
    };
  }
  if (o.ask === "count") {
    const { rows, cols } = tableauSize(c.g.m, c.g.n);
    return {
      data: build(c, "lptableau", { mixer, ask: "count", k: c.g.k }, {}),
      prompt: `The problem of finding ${A}'s optimal mixed strategy is set up as an initial simplex tableau, after a constant has been added. How many rows and how many columns does the tableau have?`,
      answerText: `${rows} rows and ${cols} columns.`,
    };
  }
  const t0 = solveLp(c.g).run.tabs[0];
  const rowTxt = t0.rows.map((r) => r.map((x) => (x[1] === 1 ? String(x[0]) : `${x[0]}/${x[1]}`).replace("-", "−")).join(", "));
  const names = ["P", ...c.g.P[0].map((_, j) => `r${j + 1}`), "s"];
  return {
    data: build(c, "lptableau", { mixer, ask: "tableau", k: c.g.k }, {}),
    prompt: `Set up the initial simplex tableau to find the optimal mixed strategy for ${A}.`,
    answerText: `Columns P, V, ${c.g.P.map((_, i) => `${c.g.mixer === "A" ? "p" : "q"}${i + 1}`).join(", ")}, ${c.g.P[0].map((_, j) => `r${j + 1}`).join(", ")}, s, value. ${names.map((nm, i) => `${i === 0 ? "Objective row" : `Row ${nm}`}: ${rowTxt[i]}`).join(". ")}.`,
  };
}

// ── Read a final tableau ────────────────────────────────────────────────────────────────────

interface LpReadOptions { who: string; ask: string; named: boolean }
export function genLpRead(level: number, o: LpReadOptions): GameQuestion {
  const mixer = mixerOf(level, o.who);
  const wanted = ["mix", "value", "both", "other"].includes(o.ask) && !(level === 1 && o.ask === "other") ? (o.ask as LpData["ask"]) : level === 1 ? "both" : "other";
  for (let tries = 0; tries < 30000; tries++) {
    const M = table(3, 3);
    const g = lpOf(M, mixer);
    if (!neat(g, 12)) continue;
    const s = solveLp(g);
    const c = common(M, mixer, o.named && level > 1);
    const A = mixerWho(c), B = otherWho(c);
    const mixS = mixer === "A" ? c.table.rowNames : c.table.colNames;
    const othS = mixer === "A" ? c.table.colNames : c.table.rowNames;
    const mixText = (who: string, names: string[], p: { n: number; d: number }[]): string => `${who} plays ${names.map((nm, i) => `${nm} with probability ${ratPlain(p[i])}`).join(", ").replace(/, ([^,]*)$/, " and $1")}`;
    const ask = wanted;
    const prompts: Record<string, string> = {
      mix: `Find the optimal mixed strategy for ${A}.`,
      value: "Find the value of the game.",
      both: `Find the optimal mixed strategy for ${A} and the value of the game.`,
      other: `Find the optimal mixed strategy for ${B}.`,
    };
    const answers: Record<string, string> = {
      mix: `${mixText(A, mixS, s.p)}.`,
      value: `The value of the game is ${ratPlain(s.valueA)}.`,
      both: `${mixText(A, mixS, s.p)}. The value of the game is ${ratPlain(s.valueA)}.`,
      other: `${mixText(B, othS, s.q)}.`,
    };
    const tab = tabView(g, s.final);
    const context = `${A} finds an optimal mixed strategy by linear programming, after adding ${g.k} to every pay-off${mixer === "B" ? ` in ${A}'s matrix` : ""}. The final simplex tableau is shown.`;
    const data = build(c, "lpread", { mixer, ask, k: g.k }, { tab, context });
    return { data, prompt: prompts[ask], answerText: answers[ask] };
  }
  throw new Error("no final-tableau question found");
}

