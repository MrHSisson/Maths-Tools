import { splitQuestion, splitRelation } from "./QuestionText";
import katex from "katex";
import katexCss from "katex/dist/katex.min.css?inline";   // the stylesheet is part of the page and its fonts come from the site itself: a printed paper needs no connection
import type { ExamData } from "./types";
import { FRAME_CSS, esc } from "./printFrame";
import { kindClass, kindCss, type PrintKind } from "./printKinds";

// ═══════════════════════════════════════════════════════════════════════════
// Print an exam-style question as a PDF (the browser's print dialog → Save as PDF). Two sheets:
//   1. the question paper: the context, the network, each part with its marks and room to answer — a blank copy of the network under any part
//      whose answer is drawn on it (potentials, a supersource…), and a table for flow augmentation;
//   2. the mark scheme: each part's answer (the filled-in network where it is drawn on it) and its marks, B1 / M1 / A1 / E1 / R1.
// The pictures are rendered by the shell (it owns the network renderer) and handed in as SVG markup.
// ═══════════════════════════════════════════════════════════════════════════

interface ExamPrintInput {
  /** what the sheet is, for the header ("State the dimensions, then find the powers · Level 1") */
  subtitle?: string;
  /** where the picture would be, a blank box headed "Working" (a written-working question draws no picture: the student writes their own) */
  workingBox?: boolean;
  title: string;           // the tool's name
  exam: ExamData;
  questionFigure: string;  // the network as the question gives it
  answerFigures: Array<string | null>;  // per part: the network with that part's answer on it (null: no picture)
  /** per part, where the student draws on the network (potentials, flow augmentation): the network with nothing on it, no capacities and no flows — the question's own picture above has them */
  blankFigures?: Array<string | null>;
  /** per part: the second figure the part is about, when the question gives two (drawn above the part) */
  partFigures?: Array<string | null>;
}

/** one formula as HTML (rendered here, so the printed page needs no script and no connection; a formula KaTeX cannot read is shown as its text) */
const texHtml = (tex: string): string => { try { return katex.renderToString(tex, { throwOnError: false, output: "html" }); } catch { return esc(tex); } };
/** text with maths between $…$ as HTML: the prose escaped, each formula typeset */
const mathHtml = (s: string): string => s.split(/(\$[^$]+\$)/g).map((part, i) => (i % 2 === 1 ? texHtml(part.slice(1, -1)) : esc(part))).join("");
/** maths-and-words text with its own line breaks kept */
const linesHtml = (s: string): string => s.split("\n").map(mathHtml).join("<br>");

const CSS = `
  ${FRAME_CSS}
  .intro { font-weight: 600; margin-bottom: 4mm; }
  .fig { width: 100%; height: 88mm; border: 0.3mm solid #cbd5e1; border-radius: 2mm; margin-bottom: 5mm; }
  .fig.small { height: 78mm; margin: 2mm 0 1mm; }
  .fig.tall { height: 150mm; margin: 2mm 0 1mm; }
  .fig.tiny { height: 52mm; margin: 2mm 0 1mm; }
  .fig > div, .fig svg { width: 100%; height: 100%; }
  .workbox { position: relative; width: 100%; height: 70mm; border: 0.3mm solid #cbd5e1; border-radius: 2mm; margin-bottom: 5mm; }
  .workbox span { position: absolute; top: 2mm; left: 3mm; font-size: 8.5pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #6b7280; }
  .skillq { display: grid; grid-template-columns: 9mm 1fr; break-inside: avoid; margin-bottom: 6mm; }
  .skillq .n { font-weight: 700; }
  .skillq .box { grid-column: 2; border: 0.3mm solid #cbd5e1; border-radius: 2mm; margin-top: 2mm; }
  .skillq .box.s { height: 26mm; } .skillq .box.m { height: 36mm; } .skillq .box.l { height: 48mm; }
  .skillq .box.lines { background: repeating-linear-gradient(to bottom, #fff 0, #fff 7.6mm, #9ca3af 7.6mm, #9ca3af 7.85mm); border-color: #cbd5e1; }
  .skillq .box.grid { background-color: #fff; background-image: linear-gradient(#e5e7eb 0.2mm, transparent 0.2mm), linear-gradient(90deg, #e5e7eb 0.2mm, transparent 0.2mm); background-size: 5mm 5mm; }
  .skillq .box.dots { background-color: #fff; background-image: radial-gradient(circle, #6b7280 0.28mm, transparent 0.34mm); background-size: 5mm 5mm; background-position: 2.5mm 2.5mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .skillq .skillfig { display: flex; justify-content: center; }
  .skillq.single { break-after: page; align-content: start; }
  .skillq.single .box.s { height: 90mm; } .skillq.single .box.m { height: 130mm; } .skillq.single .box.l { height: 170mm; }
  .skillq .skillfig { grid-column: 2; margin-top: 3mm; font-size: 14pt; }
  .skillq.fill { display: block; position: relative; height: 270mm; margin-bottom: 0; break-inside: avoid; break-after: page; border: 0.3mm solid #cbd5e1; border-radius: 2mm; background-color: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .skillq.fill:first-of-type { height: 252mm; }
  .skillq.fill.dots { background-image: radial-gradient(circle, #6b7280 0.28mm, transparent 0.34mm); background-size: 5mm 5mm; background-position: 2.5mm 2.5mm; }
  .skillq.fill.grid { background-image: linear-gradient(#e5e7eb 0.2mm, transparent 0.2mm), linear-gradient(90deg, #e5e7eb 0.2mm, transparent 0.2mm); background-size: 5mm 5mm; }
  .skillq.fill.lines { background-image: repeating-linear-gradient(to bottom, #fff 0, #fff 7.6mm, #9ca3af 7.6mm, #9ca3af 7.85mm); }
  .skillq.fill .qcard { display: grid; grid-template-columns: 9mm 1fr; margin: 4mm; padding: 4mm 5mm; background: #fff; border: 0.3mm solid #94a3b8; border-radius: 2mm; }
  .skillq.fill .words { font-size: 12.5pt; line-height: 1.4; } .skillq.fill .words p { margin: 0 0 2mm; } .skillq.fill .words p.task { font-weight: 700; margin: 3mm 0 0; }
  .skillq.fill .lp { background: #f1f5f9; border: 0.3mm solid #cbd5e1; border-radius: 2mm; padding: 2.5mm 4mm; margin: 0 0 3mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .skillq.fill .lprow { display: flex; align-items: baseline; gap: 4mm; } .skillq.fill .lprow + .lprow { margin-top: 1.5mm; }
  .skillq.fill .lpl { flex: 0 0 24mm; font-size: 10pt; font-weight: 700; color: #64748b; }
  .skillq.fill .lpgrid { display: grid; grid-template-columns: auto auto auto; column-gap: 3mm; row-gap: 1mm; align-items: baseline; }
  .skillq.fill .lpgrid .l { text-align: right; } .skillq.fill .lpgrid .wide { grid-column: 1 / -1; } .skillq.fill .lpgrid .dim { color: #64748b; }
  .skillq.fill .qcard .skillfig { grid-column: 2; margin-top: 3mm; font-size: 12pt; }
  .answers { columns: 2; column-gap: 10mm; }
  .answers.wide { columns: auto; }   /* not "columns: 1": that is still a multi-column box, and splitting a long working across its pages made a 30-question answers page take 20 s to print */
  .answers.perpage { columns: auto; } .answers.perpage .a { break-after: page; break-inside: auto; } .answers.perpage .a:last-child { break-after: auto; }
  .answers .working { margin-top: 2mm; font-size: 10.5pt; }
  .answers.wide .a { break-inside: auto; margin-bottom: 6mm; }
  .answers .a { break-inside: avoid; margin-bottom: 3mm; display: grid; grid-template-columns: 9mm 1fr; }
  .answers .a b { color: #1e3a8a; }
  .part { break-inside: avoid; margin-bottom: 6mm; }
  .prompt { display: grid; grid-template-columns: 9mm 1fr auto; gap: 2mm; align-items: baseline; }
  .prompt em { font-style: normal; font-weight: 700; color: #4b5563; white-space: nowrap; }
  .rule { border-bottom: 0.25mm solid #9ca3af; height: 8mm; margin-left: 9mm; }
  .cap { font-size: 9.5pt; font-weight: 700; color: #1e3a8a; margin: 3mm 0 0 9mm; }
  .note { font-size: 9pt; color: #6b7280; margin-left: 9mm; }
  table.aug { margin: 3mm 0 1mm 9mm; border-collapse: collapse; width: calc(100% - 9mm); }
  table.aug th, table.aug td { border: 0.3mm solid #6b7280; padding: 1mm 2mm; height: 8mm; text-align: left; font-size: 10pt; }
  .paper + .paper { break-before: page; }
  .markscheme { break-before: page; }
  body > .markscheme:first-child { break-before: auto; }
  /* ── the exam paper and its mark scheme: Exampro's layout (specs/mockups/exam-paper-mockup.html) ──
     One family; four sizes: body, small (marks, table), label (header, footer), number. Maths is sized to the text. */
  /*KINDS*/
  @page xp { size: A4; margin: 20mm 22mm 22mm; @bottom-left { content: "Maths Tools"; font: 8.5pt Arial, Helvetica, sans-serif; color: #6b7280; } @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8.5pt Arial, Helvetica, sans-serif; color: #6b7280; } }
  .xp { page: xp; --body: 10.5pt; --small: 9.5pt; --label: 8.5pt; --num: 13pt; --col: 11mm; --soft: #6b7280; font-family: Arial, Helvetica, "Liberation Sans", sans-serif; font-size: var(--body); line-height: 1.45; color: #111; }
  .xp .katex { font-size: 1.1em; }
  .xp .xhead { display: flex; justify-content: space-between; gap: 6mm; font-size: var(--label); color: var(--soft); margin: 0 0 9mm; }
  .xp .xq { display: grid; grid-template-columns: var(--col) 1fr; align-items: baseline; margin-bottom: 4mm; }
  .xp .xq .n, .xp h3.xn { font-size: var(--num); font-weight: 700; margin: 0; }
  .xp h3.xn { margin-bottom: 4mm; }
  .xp .stem p { margin: 0 0 2.5mm; } .xp .stem p.disp { padding-left: 8mm; }
  .xp .fig { border: none; border-radius: 0; height: auto; margin: 3mm 0 3mm var(--col); }
  .xp .fig.small, .xp .fig.tall, .xp .fig.tiny { height: auto; }
  .xp .fig > div, .xp .fig svg { height: auto; }
  .xp .cap { font-size: var(--small); font-weight: 700; color: #111; margin: 3mm 0 0 var(--col); }
  .xp .note { font-size: var(--small); color: var(--soft); margin-left: var(--col); }
  .xp .part { break-inside: avoid; margin: 0 0 7mm; }
  .xp .prompt { display: grid; grid-template-columns: var(--col) 1fr; gap: 0; align-items: baseline; }
  .xp .prompt b { font-weight: 400; }
  .xp .rule { margin-left: var(--col); height: 8mm; border-bottom: 0.2mm solid #9ca3af; }
  .xp .pm, .xp .tot { text-align: right; font-size: var(--small); font-weight: 700; margin-top: 2mm; }
  .xp .tot { margin-top: 1mm; }
  .xp table.aug { margin-left: var(--col); width: calc(100% - var(--col)); }
  .xp .workbox { margin-left: var(--col); width: calc(100% - var(--col)); border-radius: 0; border-color: #9ca3af; }
  .xp table.ms { width: 100%; border-collapse: collapse; font-size: var(--small); }
  .xp .ms th, .xp .ms td { border: 0.25mm solid #111; padding: 1.6mm 2.2mm; text-align: left; vertical-align: top; }
  .xp .ms th { background: #e5e7eb; font-weight: 700; }
  .xp .ms th:nth-child(1) { width: 50%; } .xp .ms th:nth-child(2) { width: 10%; }
  .xp .ms .c { text-align: center; }
  .xp .ms .pl td { background: #f3f4f6; font-weight: 700; }
  .xp .ms .tt td { text-align: right; font-weight: 700; }
  .xp .ms tr { break-inside: avoid; }
  .xp .ms .fig { margin: 0; }
  .xp .ms .fig.tiny { max-height: 45mm; }
  .xp .stmt { margin: 1mm 0 3mm 8mm; font-size: 12pt; }
  /* a table of data is sized to fit the text width at a readable size (the screen sizes it from the window, which on paper is the page) */
  .xp .fig.k-table > div { font-size: 11.5pt !important; min-height: 0 !important; }
  .xp .stmt .katex-display, .xp .stmt .katex { text-align: left; }
  .xp .ms .see { color: var(--soft); font-style: italic; }
  .xp .ms .fr .fig { margin: 2mm auto; font-size: 16pt; width: 100%; }
  /* practice worksheets and their answers: the same page, type and indent as an exam question */
  .xp .skillq { grid-template-columns: var(--col) 1fr; margin-bottom: 7mm; }
  .xp .skillq .n { font-size: var(--num); font-weight: 700; line-height: 1.2; }
  .xp .skillq .intro { font-weight: 400; margin: 0; }
  .xp .skillq .box { border: none; border-radius: 0; }
  .xp .skillq .box.lines, .xp .skillq .box.grid, .xp .skillq .box.dots { border: none; }
  .xp .skillq .skillfig { font-size: 14pt; justify-content: flex-start; margin-top: 3mm; }   /* a tableau or table is sized to be read and worked on, not set in the text scale */
  .xp .answers { column-gap: 12mm; }
  .xp .answers .a { grid-template-columns: var(--col) 1fr; margin-bottom: 4mm; }
  .xp .answers .a b { color: #111; font-weight: 700; }
  .xp .answers .working { font-size: 11.5pt; margin-top: 2mm; }
  /* pagination rules (checked over every generator by src/tests/examPagination.test.ts and scripts/checkExamPagination.mjs):
     1. a part (its figure, its prompt, its space and its mark) never splits across pages;
     2. the header, the question number and the stem stay with the figure and the first part: a question never starts a page's last lines;
     3. (Total n marks) stays with the last part;
     4. in the mark scheme a part's rows never split, its name never ends a page, the header row repeats, and the total stays with the last part. */
  .xp .xhead { break-after: avoid; }
  .xp .xq, .xp .stem p, .xp .cap { break-after: avoid; }
  .xp .fig { break-inside: avoid; }
  .xp > .fig { break-after: avoid; }
  .xp .part:last-of-type { break-after: avoid; }
  .xp .tot { break-before: avoid; }
  .xp h3.xn { break-after: avoid; }
  .xp .ms thead { display: table-header-group; }
  .xp .ms tbody.pt { break-inside: avoid; }
  .xp .ms tbody.tt { break-before: avoid; }
  .xp .ms .pl { break-after: avoid; }
  `;

/** the quiet one-line header of an exam question or a practice worksheet: the tool and what it is on the left, Name and Date (or what the page is) on the right */
const xhead = (title: string, subtitle: string | undefined, right: string): string => `<div class="xhead"><span>${esc(title)}${subtitle ? ` · ${esc(subtitle)}` : ""}</span><span>${right}</span></div>`;
const WHO = "Name ______________________ &nbsp; Date __________";

/** what a part's drawn answer is, for how it sits: a tableau and a graph have their own kinds, every other picture is a diagram */
export const kindOfRole = (role: string | undefined): PrintKind => (role === "tableau" ? "tableau" : role === "graph" ? "graph" : "diagram");

type PartHtml = { paper: string; scheme: string };

/** one question's paper and mark scheme (n of total numbers them when there are several) */
function questionHtml({ title, subtitle, exam, questionFigure, answerFigures, blankFigures = [], partFigures = [], workingBox }: ExamPrintInput, n: number): PartHtml {
  const lines = (n: number) => Array.from({ length: n }, () => `<div class="rule"></div>`).join("");
  // potentials then augmentation: both are worked on the SAME network (the potentials crossed out and updated as the paths are used), so that one
  // copy is given with the potentials part, and the augmentation part only gets a second copy for the maximum flow
  const isPot = (p: ExamData["parts"][number]) => p.role === "potentials";
  const isAug = (p: ExamData["parts"][number]) => p.role === "augment";
  // adding a supersource / supersink comes first, and the same network is then worked on (nothing is given pre-drawn)
  const isSuperAdd = (p: ExamData["parts"][number]) => p.role === "superAdd";
  const shared = exam.parts.some(isAug) && (exam.parts.some(isPot) || exam.parts.some(isSuperAdd));
  const parts = exam.parts.map((p, i) => {
    const augTable = p.role === "augment";
    const drawn = !!p.onDiagram;
    const space = drawn
      ? `<div class="fig ${kindClass(kindOfRole(p.role))} ${p.role === "graph" ? "tall" : "small"}">${blankFigures[i] ?? questionFigure}</div><div class="note">${shared && isPot(p) ? "Use this network for the potentials here and then for your flow augmentations in the next part, crossing out and updating the potentials as you go." : shared && isSuperAdd(p) ? "Add the supersource / supersink to this network, then use it for the potentials and your flow augmentations in the next part, crossing out and updating the potentials as you go." : p.role === "graph" ? "Figure 1: draw your graph on this grid." : p.role === "tableau" ? "Write your tableau here." : "Use this copy of the network for your answer."}</div>`
      : augTable
        ? `<table class="aug"><tr><th>Augmenting path</th><th>Extra flow</th></tr>${Array.from({ length: 5 }, () => "<tr><td></td><td></td></tr>").join("")}</table>${
            blankFigures[i]
              ? shared
                ? `<div class="cap">Show the maximum flow on this network</div><div class="fig small">${blankFigures[i]}</div>`
                : `<div class="cap">Network 1: the potentials and your augmenting paths</div><div class="fig small">${blankFigures[i]}</div><div class="cap">Network 2: show the maximum flow here</div><div class="fig small">${blankFigures[i]}</div>`
              : lines(2)}`
        : lines(Math.min(9, 2 + p.marks * 2));
    const fig2 = partFigures[i] ? `<div class="cap">${esc(p.figure?.label ?? "Figure 2")}</div><div class="fig">${partFigures[i]}</div>` : "";
    return `<section class="part">${fig2}<div class="prompt"><b>${esc(p.label)}</b><span>${mathHtml(p.prompt)}</span></div>${space}<div class="pm">(${p.marks})</div></section>`;
  }).join("");

  // the mark scheme is Exampro's table: Marking instructions | Mark | Typical solution, a row per mark, a row naming each part, the total closing it.
  // The typical solution (the model answer, or the answered picture where the answer is drawn) is one tall cell for the whole part.
  const many = exam.parts.length > 1;
  const body = exam.parts.map((p, i) => {
    // a picture the answer to an earlier part already showed (the final tableau under the parts that read from it) is not drawn again
    const fig = answerFigures[i] && !answerFigures.slice(0, i).includes(answerFigures[i]) ? answerFigures[i] : null;
    // a network or picture is small enough for the last column; a tableau or a graph needs the width of the table, so it gets its own full-width row under the marks
    const wide = !!fig && (p.role === "tableau" || p.role === "graph");
    const typical = wide
      ? `${p.model.map((l) => `<div>${mathHtml(l)}</div>`).join("")}${p.model.length ? "" : `<div class="see">See the ${p.role === "graph" ? "graph" : "tableau"} below</div>`}`
      : p.onDiagram
        ? (fig ? `<div class="fig tiny ${kindClass("diagram")}">${fig}</div>` : "")
        : `${p.model.map((l) => `<div>${mathHtml(l)}</div>`).join("")}${fig ? `<div class="fig tiny ${kindClass("diagram")}">${fig}</div>` : ""}`;
    const marks = p.scheme.map((m, k) => `<tr class="mk"><td>${mathHtml(m.text)}</td><td class="c">${esc(m.code)}</td>${k === 0 ? `<td rowspan="${p.scheme.length}">${typical}</td>` : ""}</tr>`).join("");
    // one tbody a part, so a part is never split across pages and its name never sits alone at the foot of one
    return `<tbody class="pt">${many ? `<tr class="pl"><td colspan="3">${esc(p.label)}</td></tr>` : ""}${marks}${wide ? `<tr class="fr"><td colspan="3"><div class="fig ${kindClass(kindOfRole(p.role))}">${fig}</div></td></tr>` : ""}</tbody>`;
  }).join("");
  const scheme = `<table class="ms"><thead><tr><th>Marking instructions</th><th class="c">Mark</th><th>Typical solution</th></tr></thead>${body}<tbody class="tt"><tr><td colspan="3">Total ${exam.totalMarks} mark${exam.totalMarks > 1 ? "s" : ""}</td></tr></tbody></table>`;

  const head = (right: string) => xhead(title, subtitle, right);
  const paper = `<div class="paper xp">
    ${head(WHO)}
    <div class="xq"><span class="n">${n}.</span><div class="stem">${exam.intro.split("\n").map((ln) => `<p${ln.startsWith("$") ? ' class="disp"' : ""}>${mathHtml(ln)}</p>`).join("")}${exam.statement ? `<div class="stmt ${kindClass("statement")}">${exam.statement.map(texHtml).join("")}</div>` : ""}</div></div>
    ${questionFigure ? `${exam.parts.some((x) => x.figure) ? `<div class="cap">Figure 1</div>` : ""}<div class="fig ${kindClass(exam.figureKind ?? "diagram")}">${questionFigure}</div>` : workingBox ? `<div class="workbox"><span>Working</span></div>` : ""}
    ${parts}
    <div class="tot">(Total ${exam.totalMarks} mark${exam.totalMarks > 1 ? "s" : ""})</div>
  </div>`;
  const markScheme = `<div class="markscheme xp">
    ${head("Mark scheme")}
    <h3 class="xn">${n}.</h3>
    ${scheme}
  </div>`;
  return { paper, scheme: markScheme };
}

const KATEX_HEAD = `<style>${katexCss}</style>`;
/** once the fonts are in, open the print dialog (the page itself has no maths to draw: it is already typeset) */
const PRINT_SCRIPT = `<script>
  window.addEventListener('load', function () {
    if (!document.body.getAttribute('data-autoprint')) return;
    var go = function () { setTimeout(function () { window.print(); }, 200); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  });
  <\/script>`;

/** how a skill worksheet is laid out: several questions to a page or one, and what each has to work in */
interface SkillLayout {
  perPage: boolean;
  /** "auto" gives each kind of question the room it needs; the others make every working area that kind */
  space: "auto" | "s" | "m" | "l" | "lines" | "grid" | "dots" | "none";
  /** one question to a page: the working space is the whole page (grid, dots or blank) and the question sits in a white card over its top */
  fill?: boolean;
}
interface SkillPrintQuestion {
  prompt: string;
  /** the answer, with maths between $…$ */
  answer: string;
  /** how much room to work in: s, m or l */
  space?: "s" | "m" | "l";
  /** answered on the figure itself (a table to fill, a network to add to): no working box under it */
  noBox?: boolean;
  /** what the question shows besides its words (a tableau, a table of data), already typeset as HTML, drawn under the prompt */
  figure?: string;
  /** the model answer's working, already typeset as HTML, drawn under the short answer on the answers page */
  working?: string;
}
/** a question's words laid out as the question card lays them out (QuestionText): an optimise-subject-to box with the signs lined up, short paragraphs, the task last */
function questionWordsHtml(prompt: string): string {
  if (prompt.includes("\n")) return prompt.split("\n").map((l) => `<p>${mathHtml(l)}</p>`).join("");
  const q = splitQuestion(prompt);
  const m = (t: string) => mathHtml(`$${t}$`);
  const lp = q.lp
    ? `<div class="lp"><div class="lprow"><span class="lpl">${esc(q.lp.sense)}</span><span>${m(q.lp.objective)}</span></div><div class="lprow"><span class="lpl">subject to</span><div class="lpgrid">${q.lp.constraints.map((c, i) => {
      const r = splitRelation(c);
      const dim = i === q.lp!.constraints.length - 1 && /^\s*[a-z](\s*,\s*[a-z])*\s*\\ge/.test(c) ? " dim" : "";
      return r ? `<span class="l${dim}">${m(r.left)}</span><span class="${dim.trim()}">${m(r.op)}</span><span class="r${dim}">${m(r.right)}</span>` : `<span class="wide${dim}">${m(c)}</span>`;
    }).join("")}</div></div></div>`
    : "";
  return `${lp}${q.paragraphs.map((p) => `<p>${mathHtml(p.join(" "))}</p>`).join("")}${q.task.length ? `<p class="task">${mathHtml(q.task.join(" "))}</p>` : ""}`;
}
/** the paper and the answers page of a set of skill questions */
function skillParts(title: string, subtitle: string | undefined, questions: SkillPrintQuestion[], layout: SkillLayout = { perPage: false, space: "auto" }): { paper: string; answers: string } {
  const area = (q: SkillPrintQuestion): string => {
    if (layout.space === "none" || q.noBox) return "";
    const size = layout.space === "s" || layout.space === "m" || layout.space === "l" ? layout.space : q.space ?? "m";
    return `<div class="box ${size}${layout.space === "lines" ? " lines" : layout.space === "grid" ? " grid" : layout.space === "dots" ? " dots" : ""}"></div>`;
  };
  return {
    paper: `<div class="paper xp">
    ${xhead(title, subtitle, WHO)}
    ${layout.fill ? questions.map((q, i) => `<section class="skillq fill ${layout.space === "grid" ? "grid" : layout.space === "lines" ? "lines" : layout.space === "none" ? "" : "dots"}"><div class="qcard"><div class="n">${i + 1}.</div><div class="words">${questionWordsHtml(q.prompt)}</div>${q.figure ? `<div class="skillfig">${q.figure}</div>` : ""}</div></section>`).join("\n") : questions.map((q, i) => `<section class="skillq${layout.perPage ? " single" : ""}"><div class="n">${i + 1}.</div><div class="intro" style="margin:0">${linesHtml(q.prompt)}</div>${q.figure ? `<div class="skillfig">${q.figure}</div>` : ""}${area(q)}</section>`).join("\n")}
  </div>`,
    answers: `<div class="markscheme xp">
    ${xhead(title, subtitle, questions.some((q) => q.working) ? "Worked solutions" : "Answers")}
    <div class="answers${questions.some((q) => q.working) ? " wide" : ""}${layout.fill ? " perpage" : ""}">${questions.map((q, i) => `<div class="a"><b>${i + 1}.</b><div>${linesHtml(q.answer)}${q.working ? `<div class="working">${q.working}</div>` : ""}</div></div>`).join("\n")}</div>
  </div>`,
  };
}
const documentHtml = (title: string, papers: string[], schemes: string[], autoPrint?: boolean): string => `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title>${KATEX_HEAD}<style>${CSS.replace("/*KINDS*/", kindCss())}</style></head><body${autoPrint ? ' data-autoprint="1"' : ""}>
  ${papers.join("\n")}
  ${schemes.join("\n")}
  ${PRINT_SCRIPT}
  </body></html>`;
/** a worksheet of skill questions: numbered questions each with a blank working box, then (on request) a page of answers (exported so it can be tested without a window) */
export function skillSheetHtml(title: string, questions: SkillPrintQuestion[], opts: { papers?: boolean; schemes?: boolean; autoPrint?: boolean; layout?: SkillLayout; subtitle?: string } = {}): string {
  const s = skillParts(title, opts.subtitle, questions, opts.layout);
  return documentHtml(`${title} — worksheet`, opts.papers === false ? [] : [s.paper], opts.schemes === false ? [] : [s.answers], opts.autoPrint);
}

/** exam papers and skill questions together in one document: every paper first (exam papers, then the skill sheet), then every mark scheme and the answers page */
function sheetsHtml(exams: ExamPrintInput[], skill: { title: string; subtitle?: string; questions: SkillPrintQuestion[]; layout?: SkillLayout } | null, opts: { papers?: boolean; schemes?: boolean; autoPrint?: boolean }): string {
  const items = exams.map((inp, i) => questionHtml(inp, i + 1));
  const s = skill && skill.questions.length ? skillParts(skill.title, skill.subtitle, skill.questions, skill.layout) : null;
  const title = exams[0]?.title ?? skill?.title ?? "";
  return documentHtml(`${title} — worksheet`, opts.papers === false ? [] : [...items.map((x) => x.paper), ...(s ? [s.paper] : [])], opts.schemes === false ? [] : [...items.map((x) => x.scheme), ...(s ? [s.answers] : [])], opts.autoPrint);
}
/** `win` is a window already opened at the click (so slow rendering before it cannot make the browser treat the popup as unrequested) */
export function printSheets(exams: ExamPrintInput[], skill: { title: string; subtitle?: string; questions: SkillPrintQuestion[]; layout?: SkillLayout } | null, opts: { papers?: boolean; schemes?: boolean; win?: Window | null } = {}): void {
  const html = sheetsHtml(exams, skill, { ...opts, autoPrint: true });
  const win = opts.win ?? window.open("", "_blank");
  if (!win) { alert("Please allow popups to use the PDF export."); return; }
  win.document.write(html);
  win.document.close();
}

/** the HTML of a whole print: every question paper first, then every mark scheme (exported so it can be tested without a window) */
export function examSetHtml(inputs: ExamPrintInput[], opts: { papers?: boolean; schemes?: boolean; autoPrint?: boolean } = {}): string {
  const items = inputs.map((inp, i) => questionHtml(inp, i + 1));
  const title = inputs[0]?.title ?? "";
  return documentHtml(`${title} — exam question${inputs.length > 1 ? "s" : ""}`, opts.papers === false ? [] : items.map((x) => x.paper), opts.schemes === false ? [] : items.map((x) => x.scheme), opts.autoPrint);
}

/** a single question (paper and mark scheme) */
export function examPrintHtml(input: ExamPrintInput): string { return examSetHtml([input]); }
