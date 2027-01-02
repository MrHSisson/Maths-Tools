import { useMemo } from "react";
import type { MatrixCellState, Network, SolveStep } from "../types";

// ═══════════════════════════════════════════════════════════════════════════
// MatrixView — a PURE renderer of a Network's distance/adjacency matrix, with
// per-cell highlight/strike driven by an optional SolveStep. Seeded from the
// NetworkSandbox spike's matrix panel; generates nothing. A step may swap in its
// own `matrix` (e.g. a table of least distances being filled in) — entries marked
// indirect are routes via other vertices and render in italic blue.
// ═══════════════════════════════════════════════════════════════════════════

interface MatrixViewProps {
  network: Network;
  step?: SolveStep;
  directed?: boolean;
  title?: string;
  /** Drop the card chrome (border/shadow/padding) — for a host that wraps it in its own card. */
  bare?: boolean;
  /** What a cell with no edge shows (default blank). */
  missing?: string;
}

const CELL_COLOR: Record<MatrixCellState, { fg: string; bg: string }> = {
  highlight: { fg: "#15803d", bg: "#dcfce7" },
  strike: { fg: "#b91c1c", bg: "#fee2e2" },
  considering: { fg: "#b45309", bg: "#fef3c7" },
  dim: { fg: "#cbd5e1", bg: "#f8fafc" },
};

// The table as an exam paper prints it: ruled in black on white, bold letters, plain numbers, a dash where there is no arc. Colour only ever marks a step of the working.
const INK = "#111827", RULE = "1px solid #475569";
const cellStyle = (head: boolean, state?: MatrixCellState, indirect?: boolean): React.CSSProperties => ({
  border: RULE,
  padding: "4px clamp(3px, 1.4vw, 9px)",
  textAlign: "center",
  minWidth: "clamp(27px, 7.6vw, 34px)",
  height: 30,
  fontSize: "clamp(14px, 4vw, 16px)",
  fontWeight: head ? 700 : 400,
  fontStyle: indirect ? "italic" : undefined,
  color: head ? INK : state ? CELL_COLOR[state].fg : indirect ? "#1d4ed8" : INK,
  background: state ? CELL_COLOR[state].bg : "#ffffff",
  textDecoration: state === "strike" || state === "dim" ? "line-through" : undefined,
  transition: "background 220ms, color 220ms",
  WebkitPrintColorAdjust: "exact",
  printColorAdjust: "exact",
});
/** the cells a question tints: still to be filled in, or an arc still to be drawn */
const TINT = "#fef3c7";
/** "To" across the top and "From" down the side, as a directed table is labelled */
const AXIS: React.CSSProperties = { fontSize: 14, fontWeight: 600, color: INK, textAlign: "center" };

export default function MatrixView({ network, step, directed: oneWay = false, title: given, bare = false, missing: gap = "" }: MatrixViewProps) {
  const directed = oneWay || !!network.directed;
  const title = step?.matrixTitle ?? given;
  const missing = gap || (directed ? "–" : "");
  const blank = useMemo(() => new Set(step?.matrix?.blank ?? []), [step?.matrix]);
  const tint = useMemo(() => new Set(step?.matrix?.tint ?? []), [step?.matrix]);
  const ids = useMemo(() => network.nodes.map((n) => n.id).sort(), [network]);

  const matrix = useMemo(() => {
    if (step?.matrix) return step.matrix.values;
    const m: Record<string, Record<string, number | null>> = {};
    for (const a of ids) {
      m[a] = {};
      for (const b of ids) m[a][b] = null;
    }
    for (const e of network.edges) {
      m[e.from][e.to] = e.weight;
      if (!directed) m[e.to][e.from] = e.weight;
    }
    return m;
  }, [ids, network.edges, directed, step?.matrix]);

  const indirect = useMemo(() => new Set(step?.matrix?.indirect ?? []), [step?.matrix]);

  // cellId → state, from the current beat.
  const cellStates = useMemo(() => {
    const m: Record<string, MatrixCellState> = {};
    for (const c of step?.matrixCells ?? []) m[`${c.r}|${c.c}`] = c.state;
    return m;
  }, [step]);

  const crossed = useMemo(() => new Set(step?.matrixCrossed ?? []), [step?.matrixCrossed]);
  const order = step?.matrixOrder;
  const circled = useMemo(() => new Set(step?.matrixCircled ?? []), [step?.matrixCircled]);
  // Prim on a table is marked as a student marks the paper: a number over each chosen column, a line through each used row, a ring round each chosen entry
  const struck: React.CSSProperties = { background: `linear-gradient(${INK}, ${INK}) center / 100% 1.5px no-repeat #ffffff` };

  return (
    <div
      style={
        bare
          ? { display: "inline-block" }
          : {
              background: "#ffffff",
              borderRadius: 12,
              boxShadow: "0 6px 24px rgba(15,23,42,0.10)",
              border: "1px solid #e2e8f0",
              padding: 14,
              display: "inline-block",
            }
      }
    >
      {title && <div style={{ fontSize: 14, fontWeight: 600, color: INK, marginBottom: 6 }}>{title}</div>}
      {directed && <div style={{ ...AXIS, marginBottom: 3 }}>To</div>}
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      {directed && <div style={{ ...AXIS, writingMode: "vertical-rl", transform: "rotate(180deg)" }}>From</div>}
      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={cellStyle(true)}></th>
            {ids.map((c) => (
              <th key={c} style={cellStyle(true)}>
                {order && (
                  // the number a vertex was chosen at, written over its column (Prim on a matrix)
                  <div style={{ height: 16, fontSize: 12, fontWeight: 800, color: "#15803d", lineHeight: "16px" }}>{order[c] ?? ""}</div>
                )}
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ids.map((r) => (
            <tr key={r}>
              <th style={{ ...cellStyle(true), ...(!crossed.has(r) ? {} : order ? struck : { textDecoration: "line-through", color: "#94a3b8" }) }}>{r}</th>
              {ids.map((c) => {
                const v = matrix[r]?.[c] ?? null;
                const st = cellStates[`${r}|${c}`] ?? (crossed.has(r) && !order ? "dim" : undefined);
                const text = r === c ? "–" : v ?? (blank.has(`${r}|${c}`) ? "" : missing);
                return (
                  <td key={c} style={{ ...cellStyle(false, st, indirect.has(`${r}|${c}`)), ...(!st && tint.has(`${r}|${c}`) ? { background: TINT } : {}), ...(order && crossed.has(r) ? { ...struck, color: INK } : {}) }}>
                    {circled.has(`${r}|${c}`) ? <span style={{ display: "inline-block", minWidth: 24, height: 24, lineHeight: "20px", border: "2px solid #15803d", borderRadius: 999, background: "#ffffff", color: "#15803d", fontWeight: 700 }}>{text}</span> : text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
