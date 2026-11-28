// Build script for the "Combining ratios" deck (plan: specs/decks/combining-ratios.md; tool: specs/ratio-manipulation-combining.md; every question and its
// checks: specs/decks/combining-ratios-sets.ts and src/tests/combiningRatiosSets.test.ts).
//   npm run deck -- looks specs/decks/combining-ratios.build.ts      the look card (one slide of each kind, every state; the repo is untouched)
//   npm run deck -- build specs/decks/combining-ratios.build.ts --replace
//   npm run deck -- review combining-ratios                          contact sheets of every slide: LOOK at them before showing the deck
// Questions are about things (counters, fruit, pets, songs, books), not bare letters. The two worksheets are printed on A4 (File > Worksheets); their
// slides show the answers (the worksheet slide on a click, then a slide of answers of its own).
import { Q, S } from "/src/decks/builder";
import { pinnedSheetSlide } from "/src/decks/layouts";
import { SET1, SET2, SET3, WS1, WS2, type SetQ } from "/specs/decks/combining-ratios-sets";
import { combineQuestion, solve, specFromInput, tableFor, type CombineInput } from "/src/tools/Proportion/ratioCombining";
import type { CuratedQuestion, DeckElement, RatioTableSpec, Slide } from "/src/decks/types";

const ID = "combining-ratios";
const T = "ratio-manipulation";
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
const items = (qs: SetQ[]): CuratedQuestion[] => qs.map((q) => Q.ratioCombine(q.id, q.level, q.input));

// ---------- the worked boards are the tool's own table (the given ratios first, then the scaled rows with their arrows, then the joined row) ----------
// Made by the tool's `tableFor`, so a board and a question can never disagree. A single space in a cell is left empty (the part a ratio does not mention).
const board = (input: CombineInput): RatioTableSpec => {
  const spec = specFromInput(input), sol = solve(spec), t = tableFor(spec, sol), o = t.opts;
  return { headers: t.headers, rows: t.rows, operations: t.ops, given: spec.givens.length, spans: o.spans, sides: o.sides, lanes: o.lanes, emphasis: o.emphasis, marks: o.marks } as RatioTableSpec;
};
const BOARD_MATCH = board({ names: ["red", "blue", "green"], givens: [["red", "blue", 2, 3], ["blue", "green", 3, 5]] });
const BOARD_ONE = board({ names: ["cats", "dogs", "rabbits"], givens: [["cats", "dogs", 5, 2], ["dogs", "rabbits", 4, 5]] });
const BOARD_BOTH = board({ names: ["pop", "rock", "jazz"], givens: [["pop", "rock", 2, 5], ["rock", "jazz", 3, 4]] });
const BOARD_SOME = board({ names: ["pop", "rock", "jazz"], givens: [["pop", "rock", 2, 5], ["rock", "jazz", 3, 4]], ask: ["pop", "jazz"] });
must(BOARD_ONE.rows[BOARD_ONE.rows.length - 1].join(",") === "10,4,5" && BOARD_BOTH.rows[BOARD_BOTH.rows.length - 1].join(",") === "6,15,20", "the boards' answer rows");
must(BOARD_SOME.headers.join(",") === "Pop,Jazz,Rock" && BOARD_SOME.rows[BOARD_SOME.rows.length - 1].join(",") === "3,10, ", "the leave-one-out board: pop : jazz = 6 : 20, divided by 2 to 3 : 10");

// ---------- a printable worksheet: twelve questions, A4, 3 across and 4 down, pinned to the lesson; the slide is the answer key ----------
// The questions are fixed (made by the tool's own code), so the printed sheet and its answers cannot change if a generator does. The instruction is said once, above the grid.
function worksheet(id: string, title: string, qs: SetQ[], seed: number, brief: string): Slide {
  must(qs.length === 12, `${id}: a worksheet is twelve, 3 x 4`);
  const s = pinnedSheetSlide(id, T, { sub: "combiningRatios", level: qs[0].level }, qs.length, 3, title, seed);
  const sheet = s.els.find((e) => e.kind === "worksheet") as Extract<DeckElement, { kind: "worksheet" }>;
  // the instruction goes once in the printed title: a prompt would be printed in every cell and the sheet would not fit one page
  sheet.pin = { title: `${title}. Combine the ratios; give each answer in its simplest form.`, paper: "A4", layout: "grid", borders: true, fontPx: 19 };
  sheet.prompt = "";
  const sig = JSON.stringify([sheet.tool, sheet.preset, sheet.count, sheet.seed ?? 1]);
  sheet.frozen = { sig, questions: qs.map((q) => ({ ...combineQuestion(specFromInput(q.input), q.level, { short: true }), working: [], key: `${id}-${q.id}` })) };
  return { ...s, brief };
}
/** The answers on a slide of their own, big and numbered: one cell for each question of the worksheet. */
const answers = (id: string, title: string, qs: SetQ[]): Slide =>
  S.plainBook(id, qs.map((q, i) => ({ ...Q.open(`${id}-${q.id}`, T, q.level, `$${q.answer}$`, `$${q.answer}$`), title: `Answer ${String.fromCharCode(97 + i)}` })), 3, title, title);

// a live generator slide on a context, mixing all the parts with some of them
const GEN = { letters: false, context: true, allParts: true, someParts: true };

const BRIEF = {
  set1: "Joining ratios whose shared part already matches: the shared part is the part in both ratios, written once; a ratio written the other way round, the answer asked in another order, or only some of the parts asked for (the first and last, with the middle left out); and a stretch of three ratios.",
  set2: "Scaling one ratio so the shared part matches, then joining (and simplifying when what is asked divides). Which ratio to scale varies, as does the order the ratios are written, and some questions ask for the first and last only; the stretch has three ratios.",
  set3: "Scaling both ratios to a common multiple of shared parts that have no common factor. Mixed orders as before, with the first and last asked for on some (taken from the joined ratio, then divided on their own); the stretch joins three ratios in a chain, where scaling one link changes the next.",
  ws1: "Twelve on an A4 sheet: one ratio scaled, with joining, simplifying and the first-and-last questions mixed in; the last question has three ratios. The slide shows the answers.",
  ws2: "Twelve on an A4 sheet: both ratios scaled, with the earlier kinds mixed in; the last question has three ratios in a chain. The slide shows the answers.",
};

const slides: Slide[] = [
  S.title("cr-title", "Combining ratios", "Make the shared part the same"),
  S.objective("cr-objective", "Combine ratios that share a part into one ratio.", [
    "Find the shared part: the part that is in both ratios",
    "Scale the ratios so the shared part is the same number in each",
    "Write the combined ratio, or just the parts asked for, in its simplest form",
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
  S.discuss("cr-disc-some",
    "Red : blue $= 2 : 3$ and blue : green $= 3 : 5$. Someone only wants red : green. What happens to blue?",
    "Join the ratios first. Then leave blue out and write only the parts that are asked for: red : green.",
    "Write red : green.", "2 : 5"),
  { ...S.deliberate("cr-set-1", "Join the ratios", items(SET1)), brief: BRIEF.set1 },
  S.general("cr-gen-1", "Whiteboards: join the ratios", T, { sub: "combiningRatios", level: "level1", multiSelect: GEN }, 11, "The tool at Level 1, in a context, Any Order: the shared part already matches; ratios either way round, answers in any order, and some questions ask for only some of the parts."),

  // ── Section 2: scaling one ratio ──
  S.divider("cr-d-one", "Scaling one ratio", "The shared part is not the same, but one gets to the other"),
  S.discuss("cr-disc-one",
    "Apples : pears $= 2 : 3$ and pears : plums $= 6 : 5$. Pears is $3$ in one ratio and $6$ in the other. Can we still join them?",
    "Pears has to be the same number in both ratios. $3 \\times 2 = 6$, so multiply every part of apples : pears by $2$.",
    "Write apples : pears : plums.", "4 : 6 : 5"),
  S.ratioTable("cr-board-one", "Scale one ratio", "Make dogs the same in both ratios, then join them.", BOARD_ONE, "filled", true),
  S.discuss("cr-disc-which",
    "Science : maths $= 3 : 4$ and maths : English $= 2 : 7$. Which ratio do we scale, and why?",
    "Scale the ratio whose shared part is smaller, so that it reaches the other one. Here $2 \\times 2 = 4$, so scale maths : English.",
    "Write science : maths : English.", "3 : 4 : 14"),
  { ...S.deliberate("cr-set-2", "Scale one ratio", items(SET2)), brief: BRIEF.set2 },
  S.general("cr-gen-2", "Whiteboards: scale one ratio", T, { sub: "combiningRatios", level: "level2", multiSelect: GEN }, 12, "The tool at Level 2, in a context, Any Order: one or two ratios scaled to a value the other already has; some ratios are not in simplest form."),
  worksheet("cr-ws-1", "Worksheet 1: scaling one ratio", WS1, 21, BRIEF.ws1),
  answers("cr-ans-1", "Worksheet 1: answers", WS1),
  S.depth("cr-depth-1", T, "cr-add-gap", "Make B match"),
  S.depth("cr-depth-2", T, "cr-reorder", "Move the letters"),

  // ── Section 3: scaling both ──
  S.divider("cr-d-both", "Scaling both ratios", "No whole number gets from one shared part to the other"),
  S.discuss("cr-disc-both",
    "Red : blue $= 5 : 3$ and blue : green $= 4 : 7$. Blue is $3$ in one ratio and $4$ in the other. No whole number takes $3$ to $4$. What could blue be in both?",
    "Blue can be any number that both $3$ and $4$ go into. The multiples of $3$ are $3, 6, 9, 12$ and the multiples of $4$ are $4, 8, 12$. The smallest in both lists is $12$.",
    "Write red : blue : green.", "20 : 12 : 21"),
  S.ratioTable("cr-board-both", "Scale both ratios", "Make rock the same in both ratios, then join them.", BOARD_BOTH, "filled", true),
  S.ratioTable("cr-board-some", "Only some of the parts", "The same ratios: write pop : jazz. Leave rock out, then simplify.", BOARD_SOME, "filled", true),
  { ...S.deliberate("cr-set-3", "Scale both ratios", items(SET3)), brief: BRIEF.set3 },
  S.general("cr-gen-3", "Whiteboards: scale both ratios", T, { sub: "combiningRatios", level: "level3", multiSelect: GEN }, 13, "The tool at Level 3, in a context, Any Order: every ratio scaled to a common multiple of shared parts that have no common factor; some questions ask for only some of the parts."),
  worksheet("cr-ws-2", "Worksheet 2: scaling both ratios", WS2, 22, BRIEF.ws2),
  answers("cr-ans-2", "Worksheet 2: answers", WS2),
  S.depth("cr-depth-3", T, "cr-own-factor", "What goes wrong?"),
  S.depth("cr-depth-4", T, "cr-leave-out", "Leave one out"),

  S.summary("cr-summary", "Summary", [
    "Find the shared part: the part that is in both ratios.",
    "Scale every part of a ratio by the same number, so the shared part is the same in each.",
    "Write the ratios as one. If only some of the parts are asked for, leave the rest out, then simplify those parts on their own.",
  ]),
];

must(new Set(slides.map((s) => s.id)).size === slides.length, "every slide id is different");
for (const [name, qs] of Object.entries({ SET1, SET2, SET3, WS1, WS2 })) must(new Set(qs.map((q) => q.id)).size === qs.length, `${name}: question ids are different`);
must([SET1, SET2, SET3].every((s) => s.length >= 5), "each set is at least five (R42)");
// never three Depth slides in a row (R44)
slides.forEach((s, i) => must(!(s.family === "depth" && slides[i + 1]?.family === "depth" && slides[i + 2]?.family === "depth"), `three Depth slides in a row at ${s.id}`));
// every question is about things, not bare letters
for (const q of [...SET1, ...SET2, ...SET3, ...WS1, ...WS2]) must(!!q.input.intro && q.input.names.every((n) => n.length > 1), `${q.id}: a question in a context`);

export default () => ({
  id: ID, title: "Combining ratios", strand: "Ratio & Proportion", tool: T, questionVersion: 2,
  summary: "Combine ratios that share a part into one ratio. The shared part is the part in both ratios; scale so it is the same number in each, join, and give the answer in simplest form, or just the parts asked for (the first and last, leaving the middle out). Joining first, then scaling one ratio, then scaling both, in contexts, with order mixed in from the start, three ratios as the stretch in each set, and two printable worksheets whose slides show the answers.",
  slides,
});
