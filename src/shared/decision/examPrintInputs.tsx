import type { ReactNode } from "react";
import type { DecisionProblem, SolveStep } from "./types";
import type { printSheets } from "./printExam";

type Inputs = Parameters<typeof printSheets>[0];

/** The print input for each exam-style problem: the question's picture, the picture each part's answer draws, and the blank pictures a student draws on. Shared by DecisionShell and the exam
 *  template so a paper prints the same wherever it was made. `renderCanvas` is the tool's own picture. */
export async function examPrintInputs(
  examProblems: DecisionProblem[],
  renderCanvas: ((p: DecisionProblem, step: SolveStep | undefined) => ReactNode) | undefined,
  title: string,
  subtitle?: string,
): Promise<Inputs> {
  const { renderToStaticMarkup } = await import("react-dom/server");
  return examProblems.map((pr) => {
    // a written-working picture (Dimensional Analysis) is drawn to fit a screen panel: on paper the student writes their own, so nothing is drawn
    const draw = (view?: unknown) => pr.dim ? "" : renderToStaticMarkup(<>{renderCanvas ? renderCanvas(pr, view ? { caption: "", edgeStates: {}, flowView: view as SolveStep["flowView"] } : undefined) : null}</>);
    const drawStep = (st: SolveStep) => pr.dim ? "" : renderToStaticMarkup(<>{renderCanvas ? renderCanvas(pr, st) : null}</>);
    const hasAug = pr.exam!.parts.some((x) => x.role === "augment");
    return {
      title, subtitle, exam: pr.exam!, questionFigure: pr.exam!.screenFigureOnly ? "" : draw(), workingBox: !!pr.dim, partFigures: pr.exam!.parts.map((p, k, all) => (p.figure && all[k - 1]?.figure?.label !== p.figure.label ? draw(p.figure.view) : null)), answerFigures: pr.exam!.parts.map((p) => (p.stepView ? drawStep(p.stepView) : p.view ? draw(p.view) : null)),
      // where the student draws (potentials, flow augmentation) they get the network with nothing on it: no capacities, no flows
      blankFigures: pr.exam!.parts.map((p) => {
        if (p.blankStep) return drawStep(p.blankStep);
        if (!p.view || !(p.role === "potentials" || p.role === "augment" || (p.role === "superAdd" && hasAug))) return null;
        // the student ADDS the supersource / supersink, so none of these networks has them: they draw them on the first one and work on it
        const addsSuper = pr.exam!.parts.some((x) => x.role === "superAdd");
        const base = (p.figure?.view ?? pr.flow?.examView ?? {}) as { net?: unknown; labelPos?: unknown };
        const v = (p.role === "superAdd" || (p.role === "augment" && addsSuper) ? base : p.view) as { net?: unknown; labelPos?: unknown };
        return draw({ net: v.net, labelPos: v.labelPos ?? pr.flow?.labelPos, hideBounds: true });
      }),
    };
  });
}
