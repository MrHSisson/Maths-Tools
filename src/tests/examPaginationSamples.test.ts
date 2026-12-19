// Writes sample printed exam questions (every Linear Programming, Network Flows and Dimensional Analysis chain) as HTML for scripts/checkExamPagination.mjs.
// It only runs when EXAM_PAGINATION_DIR is set, so the normal suite is not slowed: EXAM_PAGINATION_DIR=/some/dir npx vitest run src/tests/examPaginationSamples.test.ts
import { createElement } from "react";
import { readFileSync, writeFileSync } from "fs";
import { it } from "vitest";
import { generateLpExam, LP_CHAINS } from "../shared/decision/lpExam";
import { generateFlowExam, EXAM_CHAINS } from "../shared/decision/flowExam";
import { generateDimExam, DIM_CHAINS } from "../shared/decision/dimExam";
import { examSetHtml } from "../shared/decision/printExam";
import { examPrintInputs } from "../shared/decision/examPrintInputs";
import LpExamCanvas from "../shared/decision/LpExamCanvas";

const dir = process.env.EXAM_PAGINATION_DIR;
// the test runner drops the site's stylesheet imports, so the maths stylesheet is added here (as the real page has it) for the page breaks to be true
const katexCss = (): string => readFileSync("node_modules/katex/dist/katex.min.css", "utf8").replace(/url\(fonts\//g, `url(file://${process.cwd()}/node_modules/katex/dist/fonts/`);
const box = (h: number): string => `<svg viewBox="0 0 400 ${h}" width="400" height="${h}"><rect width="400" height="${h}" fill="#f1f5f9" stroke="#94a3b8"/></svg>`;   // a network, stood in for by a box of its size

it.skipIf(!dir)("writes the samples", async () => {
  const out = (name: string, html: string) => writeFileSync(`${dir}/${name}.html`, html.replace("</head>", `<style>${katexCss()}</style></head>`));
  for (const ch of LP_CHAINS) for (let i = 0; i < 4; i++) {
    const p = generateLpExam(ch === "lpS2" ? 2 : i % 2 ? 2 : 1, ch);
    out(`lp-${ch}-${i}`, examSetHtml(await examPrintInputs([p], (pr, st) => createElement(LpExamCanvas, { p: pr, step: st }), "Linear Programming", "sample")));
  }
  for (const ch of EXAM_CHAINS) for (let i = 0; i < 4; i++) {
    const e = generateFlowExam(((i % 3) + 1) as 1 | 2 | 3, ch, { course: i % 2 ? "a" : "as" }).exam!;
    out(`flow-${ch}-${i}`, examSetHtml([{ title: "Network Flows", subtitle: "sample", exam: e, questionFigure: box(260), answerFigures: e.parts.map((x) => (x.onDiagram || x.view ? box(200) : null)), blankFigures: e.parts.map((x) => (x.role === "potentials" || x.role === "augment" ? box(250) : null)), partFigures: e.parts.map(() => null) }]));
  }
  for (const ch of DIM_CHAINS) for (let i = 0; i < 3; i++) {
    const e = generateDimExam(1 + (i % 2), ch).exam!;
    out(`dim-${ch}-${i}`, examSetHtml([{ title: "Dimensional Analysis", subtitle: "sample", exam: e, questionFigure: "", workingBox: true, answerFigures: e.parts.map(() => null) }]));
  }
});
