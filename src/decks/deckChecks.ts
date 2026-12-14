import {validRegion} from "../shared/grapher/region";
import {validQuadratic} from "../shared/grapher/quadratic";
import {validTriangle} from "../shared/geometry/angles";
import {validShift} from "../shared/placeShift";
import { classifyQuestion, isCuratedQuestion } from "../../api/_questions";
import { rectilinearQuestion } from "./rectilinear";
import { textbookProblems } from "./textbookSheet";
import { bookSheetProblems } from "./bookSheet";
import { vennSheetProblems } from "./vennSheet";
import { pictureSheetProblems } from "./pictureSheet";
// What must be true of a deck before Harry sees it: the maths renders, authored answers match their working, practice
// sets are long enough, Depth cards ask something new, generators exist and run at their level, and text fits its box.
// Pure functions over a deck; used by the CLI (`npm run deck -- check <id>`) and by the tests. House rules: docs/design/LESSON_STYLE.md.
import { SIEVE_PRIMES } from "../shared/numberGrid";
import { regionsOf, tileProblems } from "./vennLayout";
import { treeProblems } from "../shared/factorTree";
import { areaProblems } from "../shared/areaModel";
import { numberLineProblems } from "../shared/numberLine";
import { isTimerMinutes } from "./timerMath";
import katex from "katex";
import { barProblems } from "../shared/barModel";
import { GENERATOR_TOOLS, generateFrom, generateSet, loadDepthItems } from "./generators";
import { fromDepth, isDepthQuestion, readyProblems } from "./questions";
import { MIN_TEXT, type CuratedQuestion, type DeckDef, type DeckElement, type Slide } from "./types";

interface DeckReport { problems: string[]; warnings: string[] }

const MATHS = /\$([^$]+)\$/g;
const significant = (n: string) => n.replace(".", "").replace(/^0+/, "").replace(/0+$/, "").length >= 2;
/** Numbers with two or more significant figures (single figures are everywhere and prove nothing). */
const numbersIn = (text: string) => (text.match(/\d+(?:\.\d+)?/g) ?? []).filter(significant);
const plain = (s: string) => s.replace(/\\[a-zA-Z]+/g, " ").replace(/[{}$]/g, "");
const normalise = (s: string) => s.replace(/\{,\}|,|\s|\\,/g, "").replace(/^\$|\$$/g, "");

function questionStrings(q: CuratedQuestion): string[] {
  return [q.title, ...q.question, ...q.answer, ...q.explanation, ...(q.format === "choice" || q.format === "claims" ? q.options.flatMap((o) => [o.text, o.reasoning]) : []), ...(q.format === "claims" ? q.claims.map((c) => c.text) : [])];
}
const questionsOf = (el: DeckElement): CuratedQuestion[] => (el.kind === "questions" || (el.kind === "grid" && el.items) ? (el.items ?? []) : []);

/** How many lines a text box needs, estimated from its characters (the browser audit measures for real). */
function textFit(el: Extract<DeckElement, { kind: "text" }>) {
  const lines = el.text.split("\n").map((line) => {
    const chars = plain(line).length;
    return Math.max(1, Math.ceil((chars * el.size * (el.bold ? 0.54 : 0.5)) / el.w));
  });
  const fractions = (el.text.match(/\\dfrac|\\frac/g) ?? []).length;
  return { lines: lines.reduce((a, b) => a + b, 0), height: lines.reduce((a, b) => a + b, 0) * el.size * 1.2 + (fractions ? el.size * 0.9 : 0) };
}

export async function checkDeckContent(deck: DeckDef): Promise<DeckReport> {
  const problems: string[] = [], warnings: string[] = [];
  const at = (s: Slide, i: number) => `slide ${i + 1} (${s.id})`;
  const renders = (where: string, latex: string) => { try { katex.renderToString(latex, { throwOnError: true, displayMode: false }); } catch (e) { problems.push(`${where}: maths does not render: ${latex} (${(e as Error).message.slice(0, 60)})`); } };
  const checkMaths = (where: string, text: string) => { for (const m of text.matchAll(MATHS)) renders(where, m[1]); };

  if (new Set(deck.slides.map((s) => s.id)).size !== deck.slides.length) problems.push("slide ids are not unique");
  // Never three Depth slides back to back: a run of them is a quiz, not a lesson. Put practice, a discussion or a book activity between them.
  let depthRun = 0;
  for (const [i, slide] of deck.slides.entries()) {
    depthRun = slide.family === "depth" ? depthRun + 1 : 0;
    if (depthRun === 3) problems.push(`${at(slide, i)}: three Depth slides in a row; put something else between them`);
  }
  const questionIds = new Set<string>();
  const used = new Set<string>();             // numbers the deck's own content asks about
  const worked = new Set<string>();           // numbers a slide shows or works through (text, equations, boards)
  const asks: { label: string; nums: string[] }[] = []; // the numbers each question is about (its title)
  const depthCards: { where: string; q: CuratedQuestion }[] = [];

  let prevAsked: string[] = [];
  for (const [i, slide] of deck.slides.entries()) {
    const where = at(slide, i);
    if (slide.timer && !isTimerMinutes(slide.timer.minutes)) problems.push(`${where}: the slide timer must be a whole number of minutes from 1 to 10`);
    if (slide.brief !== undefined && slide.brief.trim().length < 15) problems.push(`${where}: the slide brief is too short to say anything`);
    if (new Set(slide.els.map((e) => e.id)).size !== slide.els.length) problems.push(`${where}: element ids are not unique`);
    // a discussion slide has to ask the class something: its prompt (the first text under DISCUSS) contains a question
    if (slide.family === "discussion") {
      const prompt = slide.els.find((e): e is Extract<DeckElement, { kind: "text" }> => e.kind === "text" && e.text !== "DISCUSS" && (e.step ?? 0) === 0 && e.size >= 40);
      if (prompt && !prompt.text.includes("?")) problems.push(`${where}: the discussion prompt asks no question, so there is nothing to discuss`);
    }
    // the same question on two slides running is a repeat, not practice
    const asked = slide.els.flatMap((e) => (e.kind === "text" && e.size >= 40 && e.size < 60 ? [plain(e.text).replace(/\s+/g, " ").trim().toLowerCase()] : []));
    if (i > 0 && asked.some((t) => t.length > 25 && prevAsked.includes(t))) problems.push(`${where}: asks exactly what the slide before it asks`);
    prevAsked = asked;
    for (const el of slide.els) {
      if (el.kind === "text") {
        checkMaths(where, el.text); numbersIn(el.text.replace(MATHS, " $1 ")).forEach((n) => { used.add(n); worked.add(n); });
        if (el.size < MIN_TEXT) problems.push(`${where}: text is ${el.size} units, under the ${MIN_TEXT} minimum for the back of the room`);
        // an auto-sized box shrinks its text to fit: only text that cannot fit even at the minimum size is a problem
        const probe = el.fixed ? el : { ...el, size: MIN_TEXT };
        const fit = textFit(probe);
        if (fit.height > el.h + 10) problems.push(`${where}: "${plain(el.text).slice(0, 40)}" probably does not fit its box${el.fixed ? "" : ` even at ${MIN_TEXT}`} (about ${fit.lines} line${fit.lines > 1 ? "s" : ""}, ${Math.round(fit.height)} tall in a ${el.h} box): shorten it, widen it or make the box bigger`);
      }
      if (el.kind === "depth") {
        const found = (await loadDepthItems(el.tool)).find((i) => i.id === el.item);
        if (found) depthCards.push({ where, q: fromDepth(el.tool, found) });
        else problems.push(`${where}: Depth card ${el.item} is not in ${el.tool}'s bank`);
      }
      if (el.kind === "maths") renders(where, el.latex);
      if (el.kind === "ratioTable") {
        const t = el.table;
        if (t.rows.some((r) => r.length !== t.headers.length)) problems.push(`${where}: a ratio table row does not match its headings`);
        if (t.spans) {
          const bad = t.operations.length !== t.spans.length || t.spans.some((sp) => sp && !(Number.isInteger(sp[0]) && Number.isInteger(sp[1]) && sp[0] >= 0 && sp[0] < sp[1] && sp[1] < t.rows.length));
          if (bad) problems.push(`${where}: a ratio table with arrows that skip rows needs one factor per arrow, each running from a row to a later row`);
          else if (t.spans.some((sp, i) => i > 0 && sp && t.spans?.[i - 1] && sp[1] < (t.spans[i - 1] as [number, number])[1])) problems.push(`${where}: a ratio table's arrows must be listed in order of the row they end at`);
        } else if (t.operations.length !== Math.max(0, t.rows.length - 1)) problems.push(`${where}: a ratio table needs one factor between each pair of rows`);
        for (const cell of [...t.rows.flat(), ...t.operations].filter(Boolean)) renders(where, cell);
        t.headers.forEach((h) => numbersIn(h).forEach((n) => used.add(n)));
      }
      if (el.kind === "ink") {
        const bad = el.strokes.some((s) => s.p.length < 2 || s.p.length % 2 !== 0 || !/^#[0-9a-f]{3,8}$/i.test(s.c) || !(s.w > 0));
        if (bad) problems.push(`${where}: some writing is malformed (a stroke needs a colour, a thickness and pairs of points)`);
        const points = el.strokes.reduce((n, s) => n + s.p.length / 2, 0);
        if (points > 40000) warnings.push(`${where}: a lot of writing (${points} points) makes the deck heavy to save`);
      }
      if (el.kind === "numberGrid") {
        const stages = el.stages ?? SIEVE_PRIMES;
        if (stages.some((p) => !SIEVE_PRIMES.includes(p))) problems.push(`${where}: the number grid can only sieve with ${SIEVE_PRIMES.join(", ")}`);
        if (el.staged && (el.fill ?? "structure") !== "filled") warnings.push(`${where}: a staged number grid starts as Filled in, or its clicks show nothing`);
      }
      if (el.kind === "venn") {
        if (el.cards.some((c) => !c.text.trim())) problems.push(`${where}: a Venn card has no text`);
        if (el.cards.some((c) => c.tile && !(Number.isInteger(Number(c.text)) && Number(c.text) > 1))) problems.push(`${where}: a prime tile must be a whole number above 1`);
        if (el.cards.filter((c) => !c.region).length > 12) warnings.push(`${where}: more than 12 cards scattered round the outside will not all fit`);
        for (const p of tileProblems(el.cards)) problems.push(`${where}: ${p}`);
        if ((el.lines?.length ?? 0) > 0 && !regionsOf(el.cards)) warnings.push(`${where}: the HCF / LCM line needs every card to be a prime tile placed in a region, or it shows nothing`);
        if (el.cards.length === 0 && !el.palette?.length && slide.family === "teach") warnings.push(`${where}: the Venn has no cards`);
      }
      if (el.kind === "factorTree") {
        for (const p of treeProblems(el.tree)) problems.push(`${where}: ${p}`);
        if (el.staged && (el.fill ?? "filled") !== "filled") warnings.push(`${where}: a staged factor tree starts as Filled in, or its clicks show nothing`);
        if ((el.reveal?.length ?? 0) > 0 && !el.staged) warnings.push(`${where}: the clicks after the last split (${el.reveal!.join(", ")}) only come one at a time when the tree is staged`);
      }
      if (el.kind === "areaModel") {
        for (const p of areaProblems(el.across, el.down, el.stages)) problems.push(`${where}: ${p}`);
        if (el.staged && (el.fill ?? "filled") !== "filled") warnings.push(`${where}: a staged area model starts as Filled in, or its clicks show nothing`);
      }
      if(el.kind==="axes" && (!Number.isInteger(el.line?.slope) || Math.abs(el.line.slope)>5 || !Number.isInteger(el.line.intercept) || Math.abs(el.line.intercept)>4 || (el.line.grid!==undefined && !["grid","axes","sketch"].includes(el.line.grid)))) problems.push(where+": invalid straight line");
      if(el.kind==="quadratic" && !validQuadratic(el.model)) problems.push(where+": invalid quadratic coefficients");
      if(el.kind==="region" && !validRegion(el.model)) problems.push(where+": invalid inequality boundaries");
      if(el.kind==="triangle" && (!el.model || !validTriangle(el.model))) problems.push(where+": invalid triangle angles or rotation");
      if(el.kind==="placeValue" && !validShift(el)) problems.push(where+": invalid place value input or power");
      if (el.kind === "numberLine") {
        for (const p of numberLineProblems(el.jumps, el.max, el.signed)) problems.push(`${where}: ${p}`);
        if (el.caption) checkMaths(where, el.caption);
        if (el.staged && (el.fill ?? "filled") !== "filled") warnings.push(`${where}: a staged number line starts as Filled in, or its clicks show nothing`);
      }
      if (el.kind === "bar") {
        for (const p of barProblems(el.bar)) problems.push(`${where}: ${p}`);
        for (const b of el.bar.braces ?? []) checkMaths(where, b.label);
        for (const r of el.bar.rows ?? []) for (const text of [r.name, r.unitLabel, r.total]) if (text) checkMaths(where, text);
        if (el.bar.sideBrace) checkMaths(where, el.bar.sideBrace.label);
        if (el.bar.unitLabel) checkMaths(where, el.bar.unitLabel);
      }
      if (el.kind === "board") for (const cell of [...el.grid.head, ...el.grid.rows.flat()]) { checkMaths(where, cell); }
      if (el.kind === "board") for (const cell of [...el.grid.head, ...el.grid.rows.map((r) => r[0])]) numbersIn(cell).forEach((n) => used.add(n));
      if (el.kind === "board") for (const cell of el.grid.rows.flat()) numbersIn(cell).forEach((n) => worked.add(n));
      if (el.kind === "maths") numbersIn(el.latex).forEach((n) => worked.add(n));
      const items = questionsOf(el);
      for (const q of items) {
        const label = `${where}, question ${q.id}`;
        if (classifyQuestion(q as unknown) === "unfamiliar") { warnings.push(`${label}: uses something only newer code understands (the shared service keeps it; the site shows "This needs a newer version of the site" until that code is merged)`); continue; }
        if (questionIds.has(q.id)) problems.push(`${label}: question id used twice`); questionIds.add(q.id);
        for (const s of questionStrings(q)) checkMaths(label, s);
        if (q.status === "draft") warnings.push(`${label}: still a draft`);
        else for (const p of readyProblems(q)) problems.push(`${label}: ${p}`);
        // what the shared service checks on a push: a question it would reject stops the build, not the push
        const asSent: unknown = q;           // the guard narrows to `never` when it fails, so look at the id through a plain type
        if (classifyQuestion(asSent) === "invalid") problems.push(`${label}: the shared service would reject this question${/^[a-z0-9-]{1,80}$/.test(q.id) ? "" : ` (its id "${q.id}" must be lowercase letters, digits and hyphens, at most 80)`}`);
        if (isDepthQuestion(q)) { depthCards.push({ where: label, q }); continue; }
        [...q.question, q.title].forEach((s) => numbersIn(s).forEach((n) => used.add(n)));
        asks.push({ label, nums: numbersIn(q.title) });
        // an authored answer must be where its own working ends
        const last = q.explanation[q.explanation.length - 1]?.match(/= (.+?)\$$/)?.[1];
        const given = q.answer[0]?.replace(/^\$\\approx /, "$");
        if (q.purpose === "practice" && q.format === "open" && last && given && /^\$[\d.{},]+\$$/.test(given) && normalise(last) !== normalise(given)) problems.push(`${label}: the answer ${q.answer[0]} is not where the working ends (${last})`);
      }
      if (el.kind === "questions" && slide.family === "practice" && items.length && items.every((q) => q.purpose === "practice")) {
        if (items.length < 5) problems.push(`${where}: a deliberate-practice set has ${items.length} questions; the least is 5`);
        if (items.length > 8) warnings.push(`${where}: ${items.length} questions in one set is a long run`);
      }
      if (el.kind === "worksheet" && el.textbook) {
        for (const p of textbookProblems(el.textbook)) problems.push(`${where}: ${p}`);
        for (const b of el.textbook.blocks) for (const m of [...b.parts, ...b.answers]) renders(where, m);
        continue;
      }
      if (el.kind === "worksheet" && el.bookSheet) {
        for (const p of bookSheetProblems(el.bookSheet)) problems.push(`${where}: ${p}`);
        for (const part of el.bookSheet.parts) for (const t of [part.tip ?? "", ...part.items.flatMap((it) => [it.text, it.answer])]) t.split("$").forEach((seg, i) => { if (i % 2) renders(where, seg); });
        continue;
      }
      if (el.kind === "worksheet" && el.vennSheet) {
        for (const p of vennSheetProblems(el.vennSheet)) problems.push(`${where}: ${p}`);
        continue;
      }
      if (el.kind === "worksheet" && el.pictureSheet) {
        for (const p of pictureSheetProblems(el.pictureSheet)) problems.push(`${where}: ${p}`);
        continue;
      }
      if (el.kind === "worksheet" && el.authored) {
        for (const q of el.authored) {
          if (classifyQuestion(q) === "unfamiliar") { warnings.push(`${where}: a worksheet shape uses something only newer code understands (shown as a placeholder until that code is merged)`); continue; }
          if (!isCuratedQuestion(q) || !q.rectilinear || q.status !== "ready") { problems.push(`${where}: unfinished or invalid worksheet shape`); continue; }
          const expected = rectilinearQuestion(q.rectilinear).answer;
          if (q.rectilinear.task !== "partition" && q.answer.join(" ") !== `$${expected}$ cm²`) problems.push(`${where}: the worksheet answer does not match its shape dimensions`);
        }
        continue;
      }
      if (el.kind === "generator" || el.kind === "worksheet") {
        if (!GENERATOR_TOOLS.some(([id]) => id === el.tool)) { problems.push(`${where}: "${el.tool}" is not a tool a deck can run`); continue; }
        try {
          const set = el.kind === "worksheet" ? await generateSet(el.tool, el.preset, el.count, el.seed ?? 1) : [await generateFrom(el.tool, el.preset, el.seed ?? 1)];
          if (el.kind === "worksheet" && set.length < el.count) problems.push(`${where}: the generator could only make ${set.length} different questions of ${el.count}`);
          if (set.some((g) => g?.difficulty !== el.preset.level)) problems.push(`${where}: the generator did not draw at ${el.preset.level}`);
          const tally = new Map<string, number>(); let total = 0;
          for (let n = 0; n < 200; n++) { const g = await generateFrom(el.tool, el.preset); if (g) { tally.set(g.answer, (tally.get(g.answer) ?? 0) + 1); total++; } }
          const [top, count] = [...tally.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
          if (total && tally.size > 1 && count / total > 0.35) warnings.push(`${where}: ${Math.round((100 * count) / total)}% of generated answers are "${top}"`);
        } catch (e) { problems.push(`${where}: the generator threw: ${(e as Error).message}`); }
      }
    }
  }
  // The same kind of slide has its title in the same place. A title that sits somewhere else on one slide is a layout slip, not a design.
  const titleOf = (slide: Slide) => slide.els.find((e): e is Extract<DeckElement, { kind: "text" }> => e.kind === "text" && !!e.bold && e.size >= 56 && e.y <= 140);
  const titles = new Map<string, { where: string; key: string }[]>();
  for (const [i, slide] of deck.slides.entries()) {
    const t = titleOf(slide);
    if (t) titles.set(slide.family, [...(titles.get(slide.family) ?? []), { where: at(slide, i), key: `${t.x},${t.y},${t.size}` }]);
  }
  for (const [family, list] of titles) {
    if (list.length < 3) continue;
    const counts = new Map<string, number>();
    for (const l of list) counts.set(l.key, (counts.get(l.key) ?? 0) + 1);
    const [usual, n] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    if (n < 2) continue;
    for (const l of list) if (l.key !== usual) warnings.push(`${l.where}: the title sits at (x, y, size) ${l.key}, but the other ${family} slides use ${usual}`);
  }
  // Practice asks fresh numbers: a number a slide already works through is not asked again (the question's title carries the numbers it is about).
  for (const a of asks) { const again = [...new Set(a.nums)].filter((n) => worked.has(n)); if (again.length) warnings.push(`${a.label}: asks about ${again.join(", ")}, which a slide already shows or works through; use fresh numbers`); }
  for (const { where, q } of depthCards) {
    const asked = [...q.question, ...(q.format === "claims" ? q.claims.map((c) => c.text) : []), ...(q.format === "error" ? q.lines : []), ...(q.format === "choice" || q.format === "claims" ? q.options.map((o) => o.text) : [])];
    const clash = [...new Set(asked.flatMap(numbersIn))].filter((n) => used.has(n));
    if (clash.length) problems.push(`${where}: a Depth card should ask something new, but ${clash.join(", ")} also appear${clash.length > 1 ? "" : "s"} in the deck's own questions or slides`);
  }
  return { problems, warnings };
}
