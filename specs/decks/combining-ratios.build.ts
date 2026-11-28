// Build script for the "Combining ratios" deck (plan: specs/decks/combining-ratios.md; tool: specs/ratio-manipulation-combining.md; every question and its
// checks: specs/decks/combining-ratios-sets.ts and src/tests/combiningRatiosSets.test.ts).
//   npm run deck -- looks specs/decks/combining-ratios.build.ts      the look card (one slide of each kind, every state; the repo is untouched)
//   npm run deck -- build specs/decks/combining-ratios.build.ts --replace
//   npm run deck -- review combining-ratios                          contact sheets of every slide: LOOK at them before showing the deck
import { Q, S } from "/src/decks/builder";
import { SET1, SET2, SET3, BOOK1, BOOK2, type SetQ } from "/specs/decks/combining-ratios-sets";
import type { CuratedQuestion, RatioTableSpec } from "/src/decks/types";

const ID = "combining-ratios";
const T = "ratio-manipulation";
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
const items = (qs: SetQ[], short = false): CuratedQuestion[] => qs.map((q) => Q.ratioCombine(q.id, q.level, q.input, { short }));

// ---------- the three worked boards: the given ratios first, then the scaled rows (an arrow from each given row to its own scaled row), then the answer ----------
// A single space in a cell is left empty (the part a ratio does not mention). The class sees the rows come in one click at a time.
const BOARD_MATCH: RatioTableSpec = {   // red : blue = 2 : 3 and blue : green = 3 : 5: nothing to scale
  headers: ["Red", "Blue", "Green"], given: 1,
  rows: [["2", "3", " "], [" ", "3", "5"], ["2", "3", "5"]],
  operations: [], spans: [], emphasis: [2], marks: [[0, 1], [1, 1]],
};
const BOARD_ONE: RatioTableSpec = {     // A : B = 5 : 2 and B : C = 4 : 5: scale the first by 2
  headers: ["A", "B", "C"], given: 1,
  rows: [["5", "2", " "], [" ", "4", "5"], ["10", "4", " "], ["10", "4", "5"]],
  operations: ["\\times 2"], spans: [[0, 2]], sides: ["left"], emphasis: [3], marks: [[1, 1], [2, 1]],
};
const BOARD_BOTH: RatioTableSpec = {    // A : B = 2 : 5 and B : C = 3 : 4: scale both, to 15
  headers: ["A", "B", "C"], given: 1,
  rows: [["2", "5", " "], [" ", "3", "4"], ["6", "15", " "], [" ", "15", "20"], ["6", "15", "20"]],
  operations: ["\\times 3", "\\times 5"], spans: [[0, 2], [1, 3]], sides: ["left", "right"], emphasis: [4], marks: [[2, 1], [3, 1]],
};
// the boards must say what the tool would say (the same joined ratio)
must(BOARD_ONE.rows[3].join(",") === "10,4,5" && BOARD_BOTH.rows[4].join(",") === "6,15,20" && BOARD_MATCH.rows[2].join(",") === "2,3,5", "the boards' answer rows");

const BRIEF = {
  set1: "Joining ratios whose shared part already matches: the shared part is the letter in both ratios, written once; a ratio written the other way round, the answer asked in another order; and a stretch of three ratios.",
  set2: "Scaling one ratio so the shared part matches, then joining (and simplifying when the joined ratio has a common factor). Which ratio to scale varies, as does the order the ratios are written; the stretch has three ratios.",
  set3: "Scaling both ratios to a common multiple of the shared parts, which have no common factor. Mixed orders as before; the stretch joins three ratios in a chain, where scaling one link changes the next.",
  book1: "Twelve to copy into books: one ratio scaled, with joining and simplifying mixed in; the last question has three ratios.",
  book2: "Twelve to copy into books: both ratios scaled, with the earlier kinds mixed in; the last question has three ratios in a chain.",
};

const slides = [
  S.title("cr-title", "Combining ratios", "Make the shared part the same"),
  S.objective("cr-objective", "Combine ratios that share a part into one ratio.", [
    "Find the shared part: the letter that is in both ratios",
    "Scale the ratios so the shared part is the same number in each",
    "Write the combined ratio in its simplest form",
  ]),

  // ── Section 1: joining ──
  S.divider("cr-d-join", "Joining ratios", "The shared part already matches"),
  S.discuss("cr-disc-join",
    "Red : blue $= 2 : 3$ and blue : green $= 3 : 5$. Is there a ratio of red : blue : green? How do you know?",
    "Blue is $3$ in both ratios, so the ratios agree about blue. The shared part is the part that is in both ratios.",
    "Write red : blue : green.", "2 : 3 : 5"),
  S.definition("cr-def", "Combining ratios",
    "To combine ratios, find the part that is in both of them, the shared part. Make the shared part the same number in each ratio, then write the ratios as one. Give the answer in its simplest form."),
  S.ratioTable("cr-board-join", "Join the ratios", "Blue is in both. It is $3$ in both, so write it once.", BOARD_MATCH, "filled", true),
  { ...S.deliberate("cr-set-1", "Join the ratios", items(SET1)), brief: BRIEF.set1 },
  S.general("cr-gen-1", "Whiteboards: join the ratios", T, { sub: "combiningRatios", level: "level1" }, 11, "The tool at Level 1, Any Order: the shared part already matches, with ratios written either way round and answers asked in any order."),

  // ── Section 2: scaling one ratio ──
  S.divider("cr-d-one", "Scaling one ratio", "The shared part is not the same, but one gets to the other"),
  S.discuss("cr-disc-one",
    "$A : B = 2 : 3$ and $B : C = 6 : 5$. $B$ is $3$ in one ratio and $6$ in the other. Can we still join them?",
    "$B$ has to be the same number in both ratios. $3 \\times 2 = 6$, so multiply every part of $A : B$ by $2$.",
    "Write $A : B : C$.", "4 : 6 : 5"),
  S.ratioTable("cr-board-one", "Scale one ratio", "Make $B$ the same in both ratios, then join them.", BOARD_ONE, "filled", true),
  S.discuss("cr-disc-which",
    "$A : B = 3 : 4$ and $B : C = 2 : 7$. Which ratio do we scale, and why?",
    "Scale the ratio whose shared part is smaller, so that it reaches the other one. Here $2 \\times 2 = 4$, so scale $B : C$.",
    "Write $A : B : C$.", "3 : 4 : 14"),
  { ...S.deliberate("cr-set-2", "Scale one ratio", items(SET2)), brief: BRIEF.set2 },
  S.general("cr-gen-2", "Whiteboards: scale one ratio", T, { sub: "combiningRatios", level: "level2" }, 12, "The tool at Level 2, Any Order: one or two ratios scaled to a value the other already has; some ratios are not in simplest form."),
  S.bookWork("cr-book-1", items(BOOK1, true), 3, "Copy into books and combine. Give each answer in its simplest form."),
  S.depth("cr-depth-1", T, "cr-add-gap", "Make B match"),
  S.depth("cr-depth-2", T, "cr-reorder", "Move the letters"),

  // ── Section 3: scaling both ──
  S.divider("cr-d-both", "Scaling both ratios", "No whole number gets from one shared part to the other"),
  S.discuss("cr-disc-both",
    "$A : B = 5 : 3$ and $B : C = 4 : 7$. $B$ is $3$ in one ratio and $4$ in the other. No whole number takes $3$ to $4$. What could $B$ be in both?",
    "$B$ can be any number that both $3$ and $4$ go into. The multiples of $3$ are $3, 6, 9, 12$ and the multiples of $4$ are $4, 8, 12$. The smallest in both lists is $12$.",
    "Write $A : B : C$.", "20 : 12 : 21"),
  S.ratioTable("cr-board-both", "Scale both ratios", "Make $B$ the same in both ratios, then join them.", BOARD_BOTH, "filled", true),
  { ...S.deliberate("cr-set-3", "Scale both ratios", items(SET3)), brief: BRIEF.set3 },
  S.general("cr-gen-3", "Whiteboards: scale both ratios", T, { sub: "combiningRatios", level: "level3" }, 13, "The tool at Level 3, Any Order: every ratio scaled to a common multiple of shared parts that have no common factor."),
  S.bookWork("cr-book-2", items(BOOK2, true), 3, "Copy into books and combine. Give each answer in its simplest form."),
  S.depth("cr-depth-3", T, "cr-own-factor", "What goes wrong?"),
  S.depth("cr-depth-4", T, "cr-two-ways", "Whose way works?"),

  S.summary("cr-summary", "Summary", [
    "Find the shared part: the letter that is in both ratios.",
    "Scale every part of a ratio by the same number, so the shared part is the same in each.",
    "Write the ratios as one, and give the answer in its simplest form.",
  ]),
];

must(new Set(slides.map((s) => s.id)).size === slides.length, "every slide id is different");
for (const [name, qs] of Object.entries({ SET1, SET2, SET3, BOOK1, BOOK2 })) must(new Set(qs.map((q) => q.id)).size === qs.length, `${name}: question ids are different`);
must(BOOK1.length === 12 && BOOK2.length === 12, "book work is twelve, 3 x 4");
must([SET1, SET2, SET3].every((s) => s.length >= 5), "each set is at least five (R42)");
// never three Depth slides in a row (R44)
slides.forEach((s, i) => must(!(s.family === "depth" && slides[i + 1]?.family === "depth" && slides[i + 2]?.family === "depth"), `three Depth slides in a row at ${s.id}`));

export default () => ({
  id: ID, title: "Combining ratios", strand: "Ratio & Proportion", tool: T, questionVersion: 2,
  summary: "Combine ratios that share a part into one ratio, written as A : B : C. The shared part is the letter in both ratios; scale so it is the same number in each, join, and give the answer in simplest form. Joining first, then scaling one ratio, then scaling both, with order mixed in from the start and three ratios as the stretch in each set.",
  slides,
});
