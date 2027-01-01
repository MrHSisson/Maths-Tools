import { useMemo, type CSSProperties, type ReactNode } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import type { DecisionProblem, LpRow, SolveStep, SxBlock, SxTabView } from "./types";
import { questionBlocks, solveSimplex } from "./lpSimplexSolve";
import WorkingPage, { Newest } from "./WorkingPage";

// The picture of a Simplex Algorithm question is the page a student would write: rows of words and lines, and the tableau as a table with the pivot column, the
// pivot row and the pivot highlighted and the row operations written beside the new tableau. On screen it is an open page that grows downward (WorkingPage): every
// step so far, each numbered like the step list beside it, the newest in blue and scrolled into view. Every cell is KaTeX rendered to a string with inline styles,
// so the layout holds on every screen.

const INK = "#0f172a";
const NEW = "var(--new-ink, #1d4ed8)";   // the Studio working pop-up sets --new-ink to the ordinary ink: no blue "current line"
const GIVEN = "#475569";

function Tex({ t }: { t: string }) {
  let html: string;
  try { html = katex.renderToString(t, { throwOnError: false, output: "html", displayMode: false }); } catch { html = t; }
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
/** a column heading that may be plain words ("Row operations") or maths: plain words are set as text, not as italic maths */
function Head({ t }: { t: string }) {
  return /[\\^_{}$]/.test(t) ? <Tex t={t} /> : <span>{t}</span>;
}
function Prose({ text }: { text: string }) {
  return <>{text.split(/(\$[^$]+\$)/g).map((part, i) => (i % 2 === 1 ? <Tex key={i} t={part.slice(1, -1)} /> : <span key={i}>{part}</span>))}</>;
}

function Row({ r, colour }: { r: LpRow; colour: string }) {
  if (r.k === "gap") return <div style={{ height: "0.4em" }} />;
  if (r.k === "head") return <div style={{ fontSize: "0.62em", fontWeight: 700, color: GIVEN, paddingTop: 4 }}><Prose text={r.t} /></div>;
  if (r.k === "words") return <div style={{ color: colour, fontSize: "0.85em", lineHeight: 1.45 }}><Prose text={r.t} /></div>;
  if (r.k === "note") return <div style={{ color: colour === INK ? GIVEN : colour, fontSize: "0.72em", lineHeight: 1.4 }}><Prose text={r.t} /></div>;
  if (r.k === "result") return <div style={{ color: colour, border: `2px solid ${colour}`, borderRadius: 8, padding: "0.25em 0.7em", fontSize: "1.1em", fontWeight: 600 }}><Tex t={r.t} /></div>;
  return <div style={{ color: colour }}><Tex t={r.t} /></div>;
}

/** a cell that takes no room in its row: its content hangs to the right of the table, on the row's own line */
const hung = (tag: "th" | "td", content: ReactNode, style: CSSProperties) => {
  const Cell = tag;
  return <Cell style={{ position: "relative", padding: 0, width: 0, border: "none" }}><span style={{ position: "absolute", top: 0, bottom: 0, left: 0, display: "flex", alignItems: "center", paddingLeft: "1.2em", whiteSpace: "nowrap", ...style }}>{content}</span></Cell>;
};

function Tableau({ b, colour, size = "0.85em", hang = false }: { b: SxTabView; colour: string; size?: string; hang?: boolean }) {
  const cell: CSSProperties = { padding: "0.18em 0.55em", textAlign: "center", whiteSpace: "nowrap", minWidth: "2.1em" };
  const last = b.head.length - 1;
  const ruled = (j: number): boolean => j === last || !!b.rules?.includes(j);
  return (
    <table style={{ borderCollapse: "collapse", fontSize: size, color: colour }}>
      <thead>
        <tr style={{ borderBottom: `2px solid ${colour}` }}>
          {b.label && <th style={{ ...cell, fontSize: "0.7em", color: GIVEN, textAlign: "left" }}>{b.labelHead}</th>}
          {b.head.map((h, j) => <th key={j} style={{ ...cell, fontWeight: 600, borderLeft: ruled(j) ? `2px solid ${colour}` : undefined, background: b.hi === j || b.pivot?.[1] === j ? "#fef9c3" : undefined }}>{h ? <Tex t={h} /> : null}</th>)}
          {b.ops && (hang ? hung("th", b.opsHead ? <Head t={b.opsHead} /> : null, { fontSize: "0.7em", color: GIVEN }) : <th style={{ ...cell, fontSize: "0.7em", color: GIVEN, textAlign: "left", paddingLeft: "1em" }}>{b.opsHead ? <Head t={b.opsHead} /> : null}</th>)}
        </tr>
      </thead>
      <tbody>
        {b.rows.map((r, i) => (
          <tr key={i} style={{ borderBottom: i === 0 && !b.plain ? `2px solid ${colour}` : undefined }}>
            {b.label && <td style={{ ...cell, textAlign: "left", fontWeight: 600 }}>{b.label[i] ? <Tex t={b.label[i]} /> : null}</td>}
            {r.map((v, j) => {
              const isPivot = b.pivot && b.pivot[0] === i && b.pivot[1] === j;
              const tint = b.pivot ? (b.pivot[0] === i || b.pivot[1] === j) : b.hi === j;
              return <td key={j} style={{ ...cell, borderLeft: ruled(j) ? `2px solid ${colour}` : undefined, background: isPivot ? "#fde047" : tint ? "#fef9c3" : undefined, outline: isPivot ? "2px solid #ca8a04" : undefined, fontWeight: isPivot ? 700 : 400 }}><Tex t={v} /></td>;
            })}
            {b.ops && (hang ? hung("td", b.ops[i] ? <Tex t={b.ops[i]} /> : null, { color: colour === INK ? GIVEN : colour, fontSize: "0.85em" }) : <td style={{ ...cell, textAlign: "left", paddingLeft: "1em", color: colour === INK ? GIVEN : colour, fontSize: "0.85em" }}>{b.ops[i] ? <Tex t={b.ops[i]} /> : null}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Block({ b, fresh, size, hang }: { b: SxBlock; fresh: boolean; size?: string; hang?: boolean }) {
  const colour = fresh ? NEW : INK;
  if (b.k === "tab") return <Tableau b={b} colour={colour} size={size} hang={hang} />;
  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.45em" }}>{b.rows.map((r, i) => <Row key={i} r={r} colour={colour} />)}</div>;
}

export default function SxCanvas({ p, step }: { p: DecisionProblem; step: SolveStep | undefined }) {
  // the page of working so far: every step up to this one, each step's new blocks under the last (the step is found among the problem's own steps, which are deterministic)
  const all = useMemo(() => (p.sx ? solveSimplex(p) : []), [p]);
  const idx = useMemo(() => {
    if (!step?.sxView) return -1;
    const key = JSON.stringify([step.caption, step.sxView]);
    return all.findIndex((st) => JSON.stringify([st.caption, st.sxView]) === key);
  }, [all, step]);
  if (!p.sx) return null;
  const shown = step?.sxView ? (idx >= 0 ? all.slice(0, idx + 1) : [step]) : [];
  const given = step ? [] : questionBlocks(p);
  const span = tabSpan([...given, ...all.flatMap((st) => st.sxView?.blocks ?? [])]);   // the same for every step, so nothing shifts as the page grows
  const blocksOf = (st: SolveStep): SxBlock[] => { const v = st.sxView; return v ? v.blocks.slice(v.blocks.length - (v.fresh ?? 0)) : []; };
  return (
    <WorkingPage watch={`${p.prompt}|${shown.length}`} heading={!step && given.length ? "The tableau" : "Your working"} hint={!step && !given.length ? "Your working builds up here, one step at a time." : undefined}>
      {given.map((b, i) => <PageBlock key={`g${i}`} b={b} fresh={false} span={span} />)}
      {shown.map((st, i) => {
        const newest = i === shown.length - 1;
        if (!blocksOf(st).length) return null;   // a step that only says something (the list beside it says it) adds nothing to draw
        const body = (
          <div style={{ display: "flex", gap: "0.7em", alignItems: "flex-start" }}>
            <span className="step-badge" style={{ flex: "0 0 auto", width: "1.5em", height: "1.5em", marginTop: "0.15em", borderRadius: "50%", background: newest ? NEW : "#e2e8f0", color: newest ? "#fff" : GIVEN, fontSize: "0.62em", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.5em" }}>{blocksOf(st).map((b, j) => <PageBlock key={j} b={b} fresh={newest} span={span} />)}</div>
          </div>
        );
        return newest ? <Newest key={i}>{body}</Newest> : <div key={i} style={{ display: "contents" }}>{body}</div>;
      })}
    </WorkingPage>
  );
}

/** how wide the widest tableau of a working is, in the tableau's own em (an estimate from its columns; a little generous): every tableau of a working is sized from it, so they are the
 *  same size and line up with each other, and a wide one is made smaller to fit its column instead of scrolling */
function tabSpan(blocks: SxBlock[]): number {
  // the text a KaTeX string shows, roughly: no commands or braces; a letter is about half an em wide
  const chars = (t: string | undefined): number => (t ? t.replace(/\\[a-zA-Z]+/g, "").replace(/[{}^_]/g, "").length : 0);
  let w = 0;
  for (const b of blocks) {
    if (b.k !== "tab") continue;
    const cols = b.head.map((h, j) => Math.max(3.25, 0.55 * Math.max(chars(h), ...b.rows.map((r) => chars(r[j]))) + 1.3));
    const label = b.label ? Math.max(3, 0.55 * Math.max(chars(b.labelHead), ...b.label.map(chars)) + 1.8) : 0;
    // what hangs to the right of the table (the row operations or θ-values) is reserved on both sides, so the table itself is centred
    const hangW = b.ops ? Math.max(3, 0.5 * Math.max(chars(b.opsHead), ...b.ops.map(chars)) * 0.85 + 2.2) : 0;
    w = Math.max(w, cols.reduce((a, c) => a + c, 0) + label + 2 * hangW);
  }
  return w;
}
/** a tableau that fits the width it is given: its text is the normal size (`base`) unless the column is too narrow, when it shrinks so that the whole tableau shows. Never scrolls. */
function FitTab({ b, fresh, span, base = 0.85 }: { b: SxTabView; fresh: boolean; span: number; base?: number }) {
  return (
    <div style={{ alignSelf: "stretch", width: "100%", containerType: "inline-size" }}>
      {/* the table is centred on its own width; the row operations hang outside it, so every tableau of a working is centred and lines up with the others */}
      <div style={{ margin: "var(--fig-margin, 0 auto)", fontSize: `min(${base}em, calc(100cqw / ${span}))`, width: "fit-content", maxWidth: "100%" }}><Block b={b} fresh={fresh} size="1em" hang /></div>
    </div>
  );
}
/** a block on the open page: a tableau fits the column (centred, the same size and left edge as every other tableau), a run of lines is left-aligned */
function PageBlock({ b, fresh, span }: { b: SxBlock; fresh: boolean; span: number }) {
  return b.k === "tab" ? <FitTab b={b} fresh={fresh} span={span} /> : <Block b={b} fresh={fresh} />;
}

/** blocks drawn on their own, centred, at the size of the widest tableau, with none of the working page's heading or numbered steps (an exam answer drawn on the figure, or the blank tableau a paper gives) */
export function SxBlocksOnly({ blocks, grow = false }: { blocks: SxBlock[]; /** the developing picture of the Studio: drawn larger, to fill its card */ grow?: boolean }) {
  const span = tabSpan(blocks);
  return (
    <div style={{ containerType: "inline-size", height: "100%", display: "flex", alignItems: "center" }}>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.9em", padding: 12, fontSize: grow ? "clamp(20px, 4.6cqw, 44px)" : "clamp(16px, 2.6cqw, 26px)", color: INK }}>{blocks.map((b, i) => <PageBlock key={i} b={b} fresh={false} span={span} />)}</div>
    </div>
  );
}

/** one tableau on its own, sized to the width it is given (a game question's tableau, drawn under its pay-off table) */
export function SxTabFit({ b, fresh }: { b: SxTabView; fresh: boolean }) {
  return <FitTab b={b} fresh={fresh} span={tabSpan([b])} />;
}

/** the tableau (or table of data) a question gives, for the question stage: flowing content sized to fit, never a scrolling box */
export function SxStageFigure({ p }: { p: DecisionProblem }) {
  const blocks = questionBlocks(p);
  const span = tabSpan(blocks);
  return <div style={{ width: "100%", containerType: "inline-size" }}><div style={{ display: "flex", flexDirection: "column", gap: "0.8em", fontSize: "clamp(16px, 2.6cqw, 28px)", color: INK }}>{blocks.map((b, i) => <PageBlock key={i} b={b} fresh={false} span={span} />)}</div></div>;
}

// ── the phone: the whole solution as one open page ──────────────────────────────────────────
export function SxSolution({ steps, base = 15 }: { steps: SolveStep[]; base?: number }) {
  const span = tabSpan(steps.flatMap((st) => st.sxView?.blocks ?? []));
  return (
    <div className="flex flex-col gap-5">
      {steps.map((st, i) => {
        const v = st.sxView;
        const added = v ? v.blocks.slice(v.blocks.length - (v.fresh ?? 0)) : [];
        return (
          <div key={i}>
            <div style={{ fontSize: 14, color: "#475569", lineHeight: 1.45, marginBottom: 4 }}><Prose text={st.caption} /></div>
            <div className="flex flex-col gap-2 items-start" style={{ fontSize: base, color: INK, maxWidth: "100%" }}>
              {added.map((b, j) => <PageBlock key={j} b={b} fresh={false} span={span} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── on paper: the question's own tableau or table, and the whole model working as one page ────────────────
// Used by the print of saved questions (config.skillPrint): flow layout, inline styles only, so it holds in a print window.
export function SxPrintFigure({ p }: { p: DecisionProblem }) {
  const blocks = questionBlocks(p);
  if (!blocks.length) return null;
  return <div style={{ display: "flex", flexDirection: "column", alignItems: "var(--fig-justify, center)", gap: "0.6em", color: INK }}>{blocks.map((b, i) => <Block key={i} b={b} fresh={false} size="1em" />)}</div>;
}
export function SxPrintWorking({ steps }: { steps: SolveStep[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "3mm" }}>
      {steps.map((st, i) => {
        const v = st.sxView;
        const added = v ? v.blocks.slice(v.blocks.length - (v.fresh ?? 0)) : [];
        return (
          <div key={i} style={{ breakInside: "avoid" }}>
            <div style={{ fontSize: "0.9em", color: INK, lineHeight: 1.4, marginBottom: 2 }}><Prose text={st.caption} /></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4em", alignItems: "flex-start", color: INK }}>{added.map((b, j) => <div key={j} style={b.k === "tab" ? { alignSelf: "stretch", display: "flex", justifyContent: "var(--fig-justify, center)" } : undefined}><Block b={b} fresh={false} size="1em" hang /></div>)}</div>
          </div>
        );
      })}
    </div>
  );
}
