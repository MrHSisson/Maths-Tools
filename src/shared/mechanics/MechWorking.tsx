// The picture of a Further Mechanics question in a DecisionShell tool: the diagram on top (given, built up as the working goes on, or absent) and the written
// working under it, a line at a time, the newest in blue. Rows are KaTeX rendered to strings and the layout is inline styles, so it prints.
import { useEffect, useMemo, useState, type CSSProperties, type ReactElement } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import MechDiagram, { MechPicture } from "./MechDiagram";
import type { MechProblemData, MechViewState } from "./problem";

const INK = "#0f172a";
const NEW = "var(--new-ink, #1d4ed8)";   // the Studio working pop-up sets --new-ink to the ordinary ink: no blue "current line"
const GIVEN = "#475569";

const tex = (s: string): string => {
  try { return katex.renderToString(s, { throwOnError: false, displayMode: false }); } catch { return s; }
};

function Row({ row, fresh, base }: { row: string; fresh: boolean; base: string }): ReactElement {
  if (row === "") return <div style={{ height: 6 }} />;
  if (row.startsWith("#")) return <div style={{ fontSize: 12, fontWeight: 600, color: GIVEN, marginTop: 4 }}>{row.slice(1)}</div>;
  return <div style={{ color: fresh ? NEW : base, fontSize: 19, lineHeight: 1.5 }} dangerouslySetInnerHTML={{ __html: tex(row) }} />;
}

type RevealMode = "pending" | "full" | "build";
// what was pressed on a blurred diagram (Reveal Full or Build Diagram), kept for the question so the working can follow it: Build Diagram draws the picture up as the working goes on
const CHOSEN = new WeakMap<object, RevealMode>();
export const buildChosen = (data: object): boolean => CHOSEN.get(data) === "build";

const pill: CSSProperties = { padding: "10px 18px", minHeight: 44, borderRadius: 12, border: "1px solid #cbd5e1", background: "#fff", color: INK, fontWeight: 600, fontSize: 15, boxShadow: "0 2px 8px rgba(15,23,42,.15)", cursor: "pointer" };
const BLUR: CSSProperties = { filter: "blur(10px)", opacity: 0.8, pointerEvents: "none", userSelect: "none" };

/** `step` is undefined at the question. A blurred question (the default) hides the picture and the givens until the student chooses: Reveal Full shows the whole picture,
 *  Build Diagram shows the givens and draws the picture up as the working goes on. Starting the working without choosing counts as Reveal Full. A new question blurs again. */
export default function MechCanvas({ data, view }: { data: MechProblemData; view?: MechViewState }): ReactElement {
  const rows = useMemo(() => (view ? view.lines : data.known), [view, data.known]);
  const firstFresh = view ? rows.length - view.fresh : rows.length;
  const [mode, setMode] = useState<RevealMode>(() => CHOSEN.get(data) ?? "pending");   // a copy of the picture (the enlarged question) starts where the other was left
  useEffect(() => { setMode(CHOSEN.get(data) ?? "pending"); }, [data]);
  const blurKind = data.display === "blurred" && !!data.scene;
  const hidden = blurKind && mode === "pending" && !view;
  const picStage = view ? (view.stage === "answer" ? ({ stage: "answer" } as const) : ({ stage: "working", shown: view.shown } as const)) : ({ stage: "question" } as const);
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%", gap: 6, color: INK }}>
      {data.scene && data.display !== "hidden" && (
        <div style={{ flex: "1 1 55%", minHeight: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", height: "100%", maxWidth: "100%", aspectRatio: `${data.scene.w} / ${data.scene.h}` }}>
            <div style={hidden ? BLUR : undefined} aria-hidden={hidden || undefined}>
              {!blurKind
                ? <MechPicture scene={data.scene} display={data.display} view={picStage} size="board" />
                : mode === "build"
                  ? <MechPicture scene={data.scene} display="build" view={picStage} size="board" />
                  : <MechDiagram scene={data.scene} showAnswer={view?.stage === "answer"} size="board" />}
            </div>
            {hidden && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
                <button type="button" onClick={() => { CHOSEN.set(data, "full"); setMode("full"); }} style={pill}>Reveal Full</button>
                <button type="button" onClick={() => { CHOSEN.set(data, "build"); setMode("build"); }} style={pill}>Build Diagram</button>
              </div>
            )}
          </div>
        </div>
      )}
      <div style={{ flex: "1 1 45%", minHeight: 0, overflow: "auto", padding: "2px 10px" }}>
        <div style={hidden ? BLUR : undefined} aria-hidden={hidden || undefined}>
          {!view && rows.length > 0 && <div style={{ fontSize: 12, fontWeight: 600, color: GIVEN }}>Given</div>}
          {/* the givens sit side by side so a question needs one line of them, not a column */}
          <div style={view ? undefined : { display: "flex", flexWrap: "wrap", columnGap: 22 }}>
            {rows.map((r, i) => <Row key={i} row={r} fresh={view ? i >= firstFresh : false} base={view ? INK : GIVEN} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The question stage's picture (the enlarged question) for a Further Mechanics tool: the diagram when it is shown in full (the Full Diagram switch), never a blurred or built one. */
export const MECH_STAGE = {
  // the Studio question card: the diagram alone fills its cell (blurred until the teacher chooses), and the givens are written with the question, never inside the picture cell
  studio: {
    figure: (p: { mech?: MechProblemData }, fill?: boolean): ReactElement | null => (p.mech?.scene && p.mech.display !== "hidden" ? <MechQuestionFigure data={p.mech} fill={fill} /> : null),
    wide: (p: { mech?: MechProblemData }): boolean => !!p.mech?.scene && p.mech.scene.w > p.mech.scene.h * 1.6,
    extra: (p: { mech?: MechProblemData }): ReactElement | null => (p.mech && p.mech.known.length > 0 ? <MechGivens data={p.mech} /> : null),
  },
  // the Studio pages show the tool's own canvas (the blurred diagram with Reveal Full / Build Diagram, and the givens), never just the bare diagram
  figureInStudio: (): boolean => false,
  blankCanvas: (p: { mech?: MechProblemData }): boolean => !!p.mech,
  hasFigure: (p: { mech?: MechProblemData }): boolean => p.mech?.display === "full" && !!p.mech.scene,
  figure: (p: { mech?: MechProblemData }): ReactElement | null => (p.mech?.scene ? <div style={{ maxWidth: 560, margin: "0 auto" }}><MechDiagram scene={p.mech.scene} size="board" /></div> : null),
};

/** the diagram at the top of a Further Mechanics open page (the phone), whatever the Diagram Display: the working has been asked for, so a blurred or built diagram counts as shown in full; "hidden" has none */
export function MechLead({ p }: { p: { mech?: MechProblemData } }): ReactElement | null {
  const m = p.mech;
  return m?.scene && m.display !== "hidden" ? <div style={{ maxWidth: 520, margin: "0 auto", width: "100%" }}><MechDiagram scene={m.scene} size="board" /></div> : null;
}

/** the diagram pinned above the working in the Studio pop-up, at the stage of the step: built up as the working goes on when the question builds it, otherwise whole (a blurred diagram counts as shown, since the working has been asked for); "hidden" has none */
export function MechPinned({ data, view }: { data: MechProblemData; view?: MechViewState }): ReactElement | null {
  if (!data.scene || data.display === "hidden") return null;
  const stage = view ? (view.stage === "answer" ? ({ stage: "answer" } as const) : ({ stage: "working", shown: view.shown } as const)) : ({ stage: "question" } as const);
  return data.display === "blurred"
    ? <MechDiagram scene={data.scene} showAnswer={view?.stage === "answer"} size="board" />
    : <MechPicture scene={data.scene} display={data.display} view={stage} size="board" />;
}

/** the diagram of a Further Mechanics question on its own, sized to its cell: blurred first (when the question blurs it) with Reveal Full / Build Diagram, otherwise drawn as the question gives it */
function MechQuestionFigure({ data, fill }: { data: MechProblemData; fill?: boolean }): ReactElement | null {
  const [mode, setMode] = useState<RevealMode>(() => CHOSEN.get(data) ?? "pending");   // a copy of the picture (the enlarged question) starts where the other was left
  useEffect(() => { setMode(CHOSEN.get(data) ?? "pending"); }, [data]);
  if (!data.scene) return null;
  const blurKind = data.display === "blurred";
  const hidden = blurKind && mode === "pending";
  const picStage = { stage: "question" } as const;
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: fill ? "100%" : "min(40vh, 340px)" }}>
      <div style={fill ? { position: "relative", width: "100%", height: "100%" } : { position: "relative", maxHeight: "100%", maxWidth: "100%", width: "100%", aspectRatio: `${data.scene.w} / ${data.scene.h}` }}>
        <div style={{ ...(hidden ? BLUR : {}), ...(fill ? { height: "100%" } : {}) }} aria-hidden={hidden || undefined}>
          {!blurKind
            ? <MechPicture scene={data.scene} display={data.display} view={picStage} size="board" />
            : mode === "build"
              ? <MechPicture scene={data.scene} display="build" view={picStage} size="board" />
              : <MechDiagram scene={data.scene} size="board" />}
        </div>
        {hidden && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
            <button type="button" onClick={() => { CHOSEN.set(data, "full"); setMode("full"); }} style={pill}>Reveal Full</button>
            <button type="button" onClick={() => { CHOSEN.set(data, "build"); setMode("build"); }} style={pill}>Build Diagram</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** the givens of a Further Mechanics question, written under its words */
function MechGivens({ data }: { data: MechProblemData }): ReactElement {
  return (
    <div style={{ color: GIVEN }}>
      <div style={{ fontSize: 12, fontWeight: 600 }}>Given</div>
      <div style={{ display: "flex", flexWrap: "wrap", columnGap: 22 }}>{data.known.map((r, i) => <Row key={i} row={r} fresh={false} base={GIVEN} />)}</div>
    </div>
  );
}
