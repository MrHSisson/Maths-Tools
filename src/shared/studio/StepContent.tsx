import type { CSSProperties } from "react";
import type { LpRow, SolveStep } from "../decision/types";
import { Row } from "../decision/LpWorking";
import { SxSolution } from "../decision/SxWorking";
import { DimRows, dimAdded } from "../decision/DimWorking";

// ONE place that draws what a solve step shows (its written working), the same way for every tool in Decision and Mechanics. A tool only supplies the content on its step
// (`sxView` tableaus, `lpView` / `gxView` / `mechView` / `gameView` rows, `dimView` lines): to draw a new kind of working, add ONE branch here, never a renderer with its own sizes or colours.
// `page` is the open page (the phone, and the Studio pop-up): every step so far open, plain ink, one reading size. `roomy` and `small` are the older stepped sizes.

/** the sizes of the open page, shared by every tool: the words of a step, and the base the written working is drawn from (equations at 1em, a tableau at 0.85em, words 0.85em, notes 0.72em) */
export const PAGE = { caption: 14, base: 18 } as const;

export type StepSize = "page" | "roomy" | "small";

/** a step whose working was written into its caption on later lines (Network flows: "Arcs leaving S" then one line per arc): the first line is the reason, the others are its working rows */
export const captionHead = (st: SolveStep): string => st.caption.split("\n")[0];
const captionRows = (st: SolveStep): LpRow[] => st.caption.split("\n").slice(1).map((t) => t.trim()).filter(Boolean).map((t): LpRow => ({ k: "words", t }));

/** the rows a step adds, whichever tool wrote them: a maths row, a heading (`#…`, mechanics), or a line of words (game theory) */
export const rowsOf = (st: SolveStep): LpRow[] => {
  const v = st.lpView ?? st.gxView;
  if (v) return v.fresh ? v.rows.slice(v.rows.length - v.fresh) : [];
  const m = st.mechView;
  if (m) return (m.fresh ? m.lines.slice(m.lines.length - m.fresh) : []).map((t): LpRow => (t.startsWith("#") ? { k: "head", t: t.slice(1) } : { k: "tex", t }));
  const g = st.gameView;
  if (g) return g.lines.map((t): LpRow => ({ k: "words", t }));
  return captionRows(st);
};

export default function StepContent({ st, size, fresh }: { st: SolveStep; size: StepSize; fresh: boolean }) {
  if (st.sxView) {
    const style: CSSProperties | undefined = size === "page" ? undefined : { zoom: size === "roomy" ? 1 : 0.8 };
    return <div style={style}><SxSolution steps={[{ ...st, caption: "" }]} base={size === "page" ? PAGE.base : undefined} /></div>;
  }
  if (st.dimView) {
    const rows = dimAdded(st);
    return rows.length ? <DimRows rows={rows} base={size === "small" ? 14 : PAGE.base} /> : null;
  }
  const rows = rowsOf(st);
  if (!rows.length) return null;
  return (
    <div className="flex flex-col items-start gap-1" style={{ fontSize: size === "small" ? 14 : PAGE.base }}>
      {rows.map((r, j) => <Row key={j} r={r} fresh={fresh && size !== "page"} big={false} />)}
    </div>
  );
}
