// LESSON BRIEF -> DECK. Reads a brief written to docs/design/templates/TEXTBOOK_LESSON_SPEC_TEMPLATE.md and returns the DeckDef, using the shared kit
// (specs/decks/textbookLesson.ts) and choosing every size itself. No hand-written build script.
//   npm run deck -- build specs/decks/<id>.brief.md --replace      (pictures in specs/decks/<id>/ as PNG, named as the brief names them)
// What it decides: Worked Example -> working a line per click; Board Work -> the question only (unless "Show working: yes"); Starter / Goal -> answers a part per click; a Picture -> the diagram pair;
// parts -> one slide per part unless "Keep as one slide: yes"; sizes -> the largest the estimates say fit (then `check --layout` confirms with real text).
import { existsSync, readFileSync } from "node:fs";
import { S } from "../../src/decks/builder";
import type { DeckDef, Slide } from "../../src/decks/types";
import * as K from "./textbookLesson";

type BPart = { ask: string; steps: string[]; answer?: string };
type Tag = "Mandatory" | "Support";
export type BSlide = {
  n: number; kind: string; type: string; title: string; tag?: Tag; tests: string; question: string; stem: string; parts: BPart[]; steps: string[];
  picture?: string; keepOne: boolean; showWorking: boolean; statement: string; sentence: string; questions: string; stretch: string; subtitle: string; notes: string;
};
export type Brief = { status: string; id: string; title: string; chapter: string; level: string; summary: string; slides: BSlide[] };

/** KaTeX tidy-ups the deck needs: \frac -> \dfrac, a degree sign after a thin space needs an empty base. */
/** Keep the last two words of a question together so a card never ends on a lone "d." */
/** One sentence a line, as on the PowerPoint question cards (a full stop outside any $...$ followed by a capital). */
const sentences = (t: string) => t.replace(/([.?!])\s+(?=[A-Z])/g, (m, p, off) => ((t.slice(0, off).match(/\$/g) ?? []).length % 2 ? m : `${p}\n`));
const bindEnd = (t: string) => {
  const m = t.match(/\s(\S{1,14})$/);
  if (!m || m.index === undefined || (t.slice(0, m.index).match(/\$/g) ?? []).length % 2) return t; // never inside a $...$
  return `${t.slice(0, m.index)}\u00a0${m[1]}`;
};
const fix = (t: string) => t.replace(/\\frac/g, "\\dfrac").replace(/\\,\^\\circ/g, "\\,{}^\\circ").replace(/−/g, "-").trim();

const kindOf = (type: string) => {
  const t = type.toLowerCase();
  return t.startsWith("title") ? "title" : t.startsWith("starter") || t.startsWith("retrieval") ? "starter" : t.startsWith("key") ? "keypoint" : t.startsWith("worked") ? "worked"
    : t.startsWith("board") ? "board" : t.startsWith("goal") ? "goal" : t.startsWith("homework") ? "homework" : t.startsWith("exercise") ? "exercise" : t.startsWith("plenary") ? "plenary" : "other";
};

export function parseBrief(text: string): Brief {
  const b: Brief = { status: "", id: "", title: "", chapter: "", level: "", summary: "", slides: [] };
  let cur: BSlide | null = null, part: BPart | null = null;
  const blank = (n: number, type: string, title: string, tag?: Tag): BSlide => ({ n, kind: kindOf(type), type, title, tag, tests: "", question: "", stem: "", parts: [], steps: [], keepOne: false, showWorking: false, statement: "", sentence: "", questions: "", stretch: "", subtitle: "", notes: "" });
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/\s+$/, "");
    const h = line.match(/^## Slide (\d+)\s*[—–-]\s*(.+)$/);
    if (h) {
      let rest = h[2], tag: Tag | undefined;
      const t = rest.match(/\[(Mandatory|Support)\]\s*$/);
      if (t) { tag = t[1] as Tag; rest = rest.replace(t[0], "").trim(); }
      const i = rest.indexOf(": ");
      const type = i < 0 ? rest : rest.slice(0, i), title = (i < 0 ? rest : rest.slice(i + 2)).replace(/\s*\((graph|diagram)\)\s*$/i, "").trim();
      cur = blank(+h[1], type.trim(), title, tag); b.slides.push(cur); part = null; continue;
    }
    if (!cur) {
      const m = line.match(/^(Status|Deck id|Summary):\s*(.*)$/);
      if (m) { const v = m[2].trim(); if (m[1] === "Status") b.status = v.split(/\s+/)[0].toLowerCase(); else if (m[1] === "Deck id") b.id = v; else b.summary = v; }
      const tt = line.match(/^Title:\s*(.*?)(?:\s{2,}Chapter\/Section:\s*(.*?))?(?:\s{2,}Level:\s*(.*))?$/);
      if (tt) { b.title = tt[1].trim(); b.chapter = (tt[2] ?? "").trim(); b.level = (tt[3] ?? "").trim(); }
      continue;
    }
    const f = line.match(/^(Tests|Questions|Question|Subtitle|Sentence|Stretch|Notes|Picture|Keep as one slide|Show working|Statement)[^:]*:\s*(.*)$/);
    if (f) {
      const v = f[2].trim();
      switch (f[1]) {
        case "Tests": cur.tests = v; break;
        case "Question": cur.question = v; break;
        case "Subtitle": cur.subtitle = v; break;
        case "Sentence": cur.sentence = v; break;
        case "Questions": cur.questions = v; break;
        case "Stretch": cur.stretch = v; break;
        case "Notes": cur.notes = v; break;
        case "Statement": cur.statement = v; break;
        case "Picture": cur.picture = v.split(/\s+[—–]\s+/)[0].trim().replace(/\.png$/i, ""); break;
        case "Keep as one slide": cur.keepOne = /^yes/i.test(v); break;
        case "Show working": cur.showWorking = /^yes/i.test(v); break;
      }
      continue;
    }
    const p = line.match(/^\(([a-h])\)\s+(.*)$/);
    if (p) { part = { ask: p[2].trim(), steps: [] }; cur.parts.push(part); continue; }
    const a = line.match(/^\s+Answer:\s*(.*)$/);
    if (a) { (part ?? { answer: "" }).answer = a[1].trim(); if (!part) cur.steps.push("\u0000"); continue; }
    const w = line.match(/^\s+-\s+(.*)$/);
    if (w) { (part ? part.steps : cur.steps).push(w[1].trim()); continue; }
    if (/^(Mandatory|Support)$/.test(line.trim()) && !cur.tag) cur.tag = line.trim() as Tag;
  }
  for (const s of b.slides) {
    s.steps = s.steps.filter((x) => x !== "\u0000");
    // the asks written inline in the Question ("... (a) one (b) two") are the parts' asks; the labels listed below them are only names
    const at = s.question.search(/\s\(a\)\s/);
    if (at >= 0) {
      const asks = s.question.slice(at).trim().split(/\s(?=\([b-h]\)\s)/).map((x) => x.replace(/^\([a-h]\)\s*/, "").trim());
      if (asks.length > 1 || s.parts.length) { s.stem = s.question.slice(0, at).trim(); s.parts = asks.map((ask, i) => ({ ask, steps: s.parts[i]?.steps ?? [], answer: s.parts[i]?.answer })); }
    } else if (s.parts.length) s.stem = s.question;
    for (const k of ["question", "stem", "statement", "sentence", "questions", "stretch", "title"] as const) s[k] = fix(s[k]);
    for (const k of ["question", "stem"] as const) s[k] = bindEnd(sentences(s[k]));
    s.parts = s.parts.map((q) => ({ ask: bindEnd(sentences(fix(q.ask))), steps: q.steps.map(fix), answer: q.answer ? fix(q.answer) : undefined }));
    s.steps = s.steps.map(fix);
  }
  return b;
}

const pngSize = (file: string) => { const buf = readFileSync(file); return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) }; };
const LIMIT = 868;
/** Slides that the real layout check found too tight get a level; each level asks for 40 units more room (set by the build command from the check's report). */
let tight = 0;
const plainText = (t: string) => t.replace(/\\[a-zA-Z]+/g, " ").replace(/[{}$]/g, "");
/** The deck checker's own text-fit estimate (src/decks/deckChecks.ts textFit), so a build never trips "probably does not fit its box". */
const textOk = (e: any) => {
  const slack = 10 - 14 * tight;
  const lines = String(e.text).split("\n").reduce((n, l) => n + Math.max(1, Math.ceil((plainText(l).length * e.size * (e.bold ? 0.54 : 0.5)) / e.w)), 0);
  const fr = (String(e.text).match(/\\dfrac|\\frac/g) ?? []).length;
  return lines * e.size * 1.2 + (fr ? e.size * 0.9 : 0) <= e.h + slack;
};
/** Why a slide does not fit ("" when it does). */
const whyNot = (s: Slide) => {
  const els: any[] = (s as any).els;
  const bottom = Math.max(...els.filter((e) => e.kind !== "image").map((e) => e.y + e.h)); // a picture is sized to end at 880 by design
  if (bottom > LIMIT - 40 * tight) return `${s.id}: runs down to ${Math.round(bottom)}`;
  const bad = els.filter((e) => e.kind === "text").find((e) => !textOk(e));
  if (bad) return `${s.id}: "${plainText(bad.text).slice(0, 30)}" does not fit its box`;
  if (s.id.endsWith("-diagram")) { const im = els.find((e) => e.kind === "image"); if (im && im.h < 420) return `${s.id}: the picture is only ${im.h} tall`; }
  return "";
};
const slideOk = (s: Slide) => !whyNot(s);

/** The first combination (best first) for which every slide fits; else the smallest, with a note. */
function fit<T>(combos: T[], make: (c: T) => Slide[], what: string, notes: string[]): Slide[] {
  for (const c of combos) { const out = make(c); if (out.every(slideOk)) return out; }
  const last = make(combos[combos.length - 1]);
  notes.push(`${what}: does not fit even at the smallest sizes (${last.map(whyNot).filter(Boolean).join("; ")}); split it or shorten the working`);
  return last;
}
const range = (from: number, to: number, step = 2) => { const r: number[] = []; for (let n = from; n >= to; n -= step) r.push(n); return r; };
const pairsOf = (a: number[], q: number[]) => a.flatMap((x) => q.map((y) => ({ a: x, q: y }))).sort((u, v) => v.a + v.q - (u.a + u.q) || v.a - u.a);

/** Short answer for one part of a quickfire set: its `Answer:` line, else the whole working if it is short, else the last line. */
const remark = (t: string) => t.replace(/\s*\((?:[^()]*\s){3,}[^()]*\)\.?$/, "");
const answerOf = (p: BPart, i: number) => {
  const joined = p.steps.join(",  ");
  return `(${K.LABELS[i]}) ${remark(p.answer ?? (K.plainLen(joined) <= 70 ? joined : p.steps[p.steps.length - 1] ?? ""))}`;
};

export function deckFromBrief(file: string): DeckDef {
  const brief = parseBrief(readFileSync(file, "utf8"));
  if (brief.status !== "ready") throw new Error(`${file}: Status is "${brief.status || "missing"}", not ready. Build only a ready brief.`);
  if (!brief.id || !brief.title) throw new Error(`${file}: the header needs "Deck id:" and "Title:"`);
  K.setPictureDir(`specs/decks/${brief.id}`);
  const notes: string[] = [], out: Slide[] = [];
  let carried: string | undefined;
  const levels: Record<string, number> = JSON.parse(process.env.BRIEF_TIGHT || "{}");

  for (const s of brief.slides) {
    const id = `${brief.id}-s${s.n}`, tag: Tag = s.tag ?? "Mandatory";
    tight = levels[String(s.n)] ?? 0;
    const brf = s.tests.length >= 15 ? s.tests : `${s.title}: ${(s.question || s.statement || s.title).slice(0, 90)}`;
    if (s.tests.length < 15 && s.kind !== "title" && s.kind !== "keypoint" && s.kind !== "homework") notes.push(`slide ${s.n}: no "Tests:" line, so its brief is made from the question`);

    if (s.kind === "title") { out.push(S.title(id, brief.title, s.subtitle || brief.chapter || s.title)); continue; }
    if (s.kind === "keypoint") {
      if (/\s[—–]\s/.test(s.statement) && s.statement.includes(";")) out.push(K.keyRows(id, s.title, s.statement.split(";").map((r) => r.split(/\s[—–]\s/).map((x) => x.trim()) as [string, string]), s.sentence));
      else out.push(K.keyPoint(id, s.title, s.statement, s.sentence));
      continue;
    }
    if (s.kind === "homework" || (s.kind === "exercise" && !s.question && s.questions)) {
      const m = s.questions.match(/^(.*?)\s+(Q\d.*)$/);
      out.push(K.homework(id, s.title || "Homework", m ? m[1] : s.questions, m ? m[2].replace(/\s+to\s+/g, " – ") : "", s.stretch ? `Stretch:  ${remark(s.stretch).replace(/\s+to\s+/g, " – ")}` : ""));
      continue;
    }

    // a question slide
    const parts: BPart[] = s.parts.length ? s.parts : [{ ask: s.question, steps: s.steps }];
    const stem = s.parts.length ? s.stem : "";
    let picName = s.picture;
    if (!s.parts.length && !s.steps.length && picName) { carried = picName; notes.push(`slide ${s.n}: a picture-only slide; its picture (${picName}) goes with the next question instead`); continue; }
    if (!picName && carried) { picName = carried; }
    carried = undefined;
    const title = s.kind === "board" && !/^board work/i.test(s.title) ? `Board Work - ${s.title}` : s.title;
    const single = parts.length === 1 || s.keepOne;
    // keep-as-one: one card with every ask, the working labelled by part
    const oneQuestion = K.fullText(stem, parts);
    const oneSteps = parts.length === 1 ? parts[0].steps : parts.flatMap((p, i) => p.steps.map((t, j) => (j === 0 ? `(${K.LABELS[i]}) ${t}` : t)));
    const isWorked = s.kind === "worked";

    // Board Work is the question only (Harry writes the working live) unless the brief says "Show working: yes"; the working in the brief is for checking
    if (s.kind === "board" && !s.showWorking) {
      const q = K.fullText(stem, parts);
      if (picName) {
        const fileP = `specs/decks/${brief.id}/${picName}.png`;
        if (!existsSync(fileP)) throw new Error(`slide ${s.n}: picture ${fileP} is not there; supply the PNG`);
        const pic: K.Pic = { name: picName, ...pngSize(fileP) };
        const combos = [36, 34, 32, 30].flatMap((qSize) => [680, 600, 520, 440].map((pw) => ({ qSize, pw })));
        out.push(...fit(combos, (c) => [{ ...K.diagramB(pic, id, title, q, [], brf, { ...c, tag }), id }], `slide ${s.n}`, notes));
      } else {
        out.push(...fit(range(40, 30), (size) => [K.board(id, title, tag, q, [], brf, size)], `slide ${s.n}`, notes));
      }
      continue;
    }
    if (picName) {
      const fileP = `specs/decks/${brief.id}/${picName}.png`;
      if (!existsSync(fileP)) throw new Error(`slide ${s.n}: picture ${fileP} is not there; supply the PNG`);
      const sz = pngSize(fileP), pic: K.Pic = { name: picName, w: sz.w, h: sz.h };
      const combos = range(42, 30, 2).flatMap((size) => range(36, 30, 2).flatMap((qSize) => range(38, 30, 2).flatMap((aSize) => [680, 640, 600, 560, 520].map((pw) => ({ size, qSize, aSize, pw })))));
      if (single) {
        out.push(...fit(combos, (c) => K.pair(pic, id, title, oneQuestion, oneSteps, brf, { ...c, tag }), `slide ${s.n}`, notes));
      } else {
        out.push(...fit(combos, (c) => K.pairParts(pic, id, title, stem, parts.map((p) => ({ ask: p.ask, steps: p.steps })), brf, { ...c, tag }), `slide ${s.n}`, notes));
      }
      continue;
    }
    if (isWorked) {
      const combos = pairsOf(range(44, 28), range(40, 30));
      out.push(...fit(combos, (c) => single ? [K.worked(id, title, oneQuestion, oneSteps, brf, { size: c.a, qSize: c.q, tag })] : K.workedParts(id, title, stem, parts.map((p) => ({ ask: p.ask, steps: p.steps })), brf, { size: c.a, qSize: c.q, tag }), `slide ${s.n}`, notes));
    } else {
      const combos = pairsOf(range(40, 30), range(40, 30));
      const answers = parts.length === 1 ? parts[0].steps : parts.map(answerOf);
      out.push(...fit(combos, (c) => single ? [K.board(id, title, tag, oneQuestion, answers, brf, c.q, c.a)] : K.boardParts(id, title, tag, stem, parts.map((p) => ({ ask: p.ask, steps: p.steps })), brf, c.q, c.a), `slide ${s.n}`, notes));
    }
  }
  for (const n of notes) console.log(`brief: ${n}`);
  return { id: brief.id, title: brief.title, summary: brief.summary || `${brief.chapter}${brief.level ? ` (${brief.level})` : ""}`, slides: out } as unknown as DeckDef;
}
