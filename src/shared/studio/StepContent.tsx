import type { CSSProperties } from "react";
import type { LpRow, SolveStep } from "../decision/types";
import { Row } from "../decision/LpWorking";
import { SxSolution } from "../decision/SxWorking";

// ONE place that draws what a solve step shows (its written working), the same way for every tool. A tool only supplies the content on its step (`sxView` tableaus,
// `lpView` / `gxView` maths rows, and later any other written view): to draw a new kind of working, add ONE branch here, never a renderer with its own sizes or colours.
// `page` is the open page of the phone pop-up (every step so far open, plain ink, one reading size); `roomy` and `small` are the older stepped sizes.

/** the sizes of the open page, shared by every tool: the words of a step, and the base the written working is drawn from (equations at 1em, a tableau at 0.85em, words 0.85em, notes 0.72em) */
export const PAGE = { caption: 14, base: 18 } as const;

export type StepSize = "page" | "roomy" | "small";

export const rowsOf = (st: SolveStep): LpRow[] => {
  const v = st.lpView ?? st.gxView;
  return v && v.fresh ? v.rows.slice(v.rows.length - v.fresh) : [];
};

export default function StepContent({ st, size, fresh }: { st: SolveStep; size: StepSize; fresh: boolean }) {
  if (st.sxView) {
    const style: CSSProperties | undefined = size === "page" ? undefined : { zoom: size === "roomy" ? 1 : 0.8 };
    return <div style={style}><SxSolution steps={[{ ...st, caption: "" }]} base={size === "page" ? PAGE.base : undefined} /></div>;
  }
  const rows = rowsOf(st);
  if (!rows.length) return null;
  return (
    <div className="flex flex-col items-start gap-1" style={{ fontSize: size === "small" ? 14 : PAGE.base }}>
      {rows.map((r, j) => <Row key={j} r={r} fresh={fresh && size !== "page"} big={false} />)}
    </div>
  );
}
