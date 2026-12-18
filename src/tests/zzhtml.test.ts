import { it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync, writeFileSync } from "fs";
import { __seed } from "../tools/Decision/SimplexAlgorithm";
import { SxPrintFigure, SxPrintWorking } from "../shared/decision/SxWorking";
import { solveSimplex } from "../shared/decision/lpSimplexSolve";
import { skillSheetHtml } from "../shared/decision/printExam";
it("w", () => {
  const qs = [2, 2, 2].map((level) => {
    const p = __seed.generate(level, { subTool: "solve", options: { sxWork: "one" } } as never);
    return { prompt: p.prompt, answer: p.answer?.text ?? "", figure: renderToStaticMarkup(createElement(SxPrintFigure, { p })), working: renderToStaticMarkup(createElement(SxPrintWorking, { steps: solveSimplex(p) })) };
  });
  const css = readFileSync("node_modules/katex/dist/katex.min.css", "utf8").replace(/url\(fonts\//g, "url(file:///home/user/Maths-Tools/node_modules/katex/dist/fonts/");
  writeFileSync("/tmp/claude-0/s/825273497591/scratchpad/skill-new.html", skillSheetHtml("Simplex", qs, { papers: true, schemes: true, subtitle: "Solve · Level 2" }).replace("</head>", "<style>" + css + "</style></head>"));
});
