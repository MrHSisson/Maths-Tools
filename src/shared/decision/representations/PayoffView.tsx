import type { CSSProperties } from "react";
import { analysePure } from "../game";
import type { GameTable, GameViewState } from "../gameTypes";

// The pay-off table (specs/game-theory.md §3.2): the one picture every Game Theory tool draws. A banner for the column player on top, one for the
// row player down the side, the strategy labels, the pay-offs; optionally a Row minimum column and a Column maximum row with the maximin and the
// minimax ringed, and the saddle cell(s) filled. The size is the font size of the parent (1em = a pay-off), so the page scales it to fit.
// A table that is being written (a build or "other" question) shows only some rows; the rest stay blank so nothing moves.

const GRID = "#94a3b8";
const BANNER = "#e2e8f0";
const LABEL = "#f1f5f9";
const INK = "#0f172a";
const minus = (x: number): string => (x < 0 ? "−" + Math.abs(x) : String(x));

type CellView = Pick<GameViewState, "hiRow" | "hiCol" | "hiCell" | "rowMins" | "colMaxs" | "markMax" | "markMin" | "saddle" | "struck" | "domOn" | "domBy">;

export default function PayoffView({ table, view = {}, rowsShown, blank }: { table: GameTable; view?: CellView; rowsShown?: number; blank?: boolean }) {
  const { M, rowNames, colNames } = table;
  const m = M.length, n = M[0].length;
  const a = analysePure(M);
  const shown = (i: number) => !blank && (rowsShown === undefined || i < rowsShown);
  const border = `1.5px solid ${GRID}`;
  const base: CSSProperties = { border, padding: "0.18em 0.6em", textAlign: "center", minWidth: "2.1em", background: "#fff", color: INK, fontVariantNumeric: "tabular-nums" };
  const lab: CSSProperties = { ...base, background: LABEL, fontWeight: 700 };
  const ban: CSSProperties = { ...base, background: BANNER, fontWeight: 700, color: "#334155" };
  const struckRow = (i: number) => !!view.struck?.rows.includes(i);
  const struckCol = (j: number) => !!view.struck?.cols.includes(j);
  const roleRow = (i: number) => (view.domOn?.axis === "row" && view.domOn.index === i ? "on" : view.domBy?.axis === "row" && view.domBy.index === i ? "by" : "");
  const roleCol = (j: number) => (view.domOn?.axis === "col" && view.domOn.index === j ? "on" : view.domBy?.axis === "col" && view.domBy.index === j ? "by" : "");
  const tint = (role: string): string | undefined => (role === "on" ? "#fecaca" : role === "by" ? "#bbf7d0" : undefined);
  const mark = (role: string): string => (role === "on" ? " ✗" : role === "by" ? " ✓" : "");
  const cellStyle = (i: number, j: number): CSSProperties => {
    const s: CSSProperties = { ...base };
    const role = roleRow(i) || roleCol(j);
    if (role) s.background = tint(role)!;
    if (struckRow(i) || struckCol(j)) { s.background = "#f1f5f9"; s.color = "#94a3b8"; s.textDecoration = "line-through"; }
    if (view.hiRow === i || view.hiCol === j) s.background = "#dbeafe";
    if (view.hiCell && view.hiCell[0] === i && view.hiCell[1] === j) { s.background = "#fde68a"; s.fontWeight = 700; }
    if (view.saddle && a.saddleCells.some(([r, c]) => r === i && c === j)) { s.background = "#bbf7d0"; s.fontWeight = 700; }
    return s;
  };
  const emptyCorner: CSSProperties = { border: "none", background: "transparent" };
  // the helper row and column sit outside the grid: no borders, a small muted label, plain numbers set a little apart; the maximin and the minimax
  // are a bold coloured number on a soft rounded tint (a tint never changes the size of the table)
  const free: CSSProperties = { border: "none", background: "transparent", color: INK, textAlign: "center", fontVariantNumeric: "tabular-nums", padding: "0.18em 0.6em", minWidth: "2.1em" };
  const helper: CSSProperties = { ...free, fontSize: "0.72em", fontWeight: 600, color: "#64748b", whiteSpace: "nowrap" };
  const pill = (c: string, bg: string): CSSProperties => ({ display: "inline-block", minWidth: "1.7em", padding: "0.02em 0.3em", borderRadius: "0.5em", fontWeight: 700, color: c, background: bg });
  const maximin = pill("#1d4ed8", "#dbeafe");
  const minimax = pill("#be123c", "#ffe4e6");
  const owner = (who: string) => <span>{who}</span>;
  return (
    <table style={{ borderCollapse: "collapse", fontFamily: "'Segoe UI', Arial, sans-serif", fontSize: "1em" }}>
      <thead>
        <tr>
          <th colSpan={2} rowSpan={2} style={emptyCorner} />
          <th colSpan={n} style={ban}>{owner(table.colOwner)}</th>
          {view.rowMins && <th style={emptyCorner} />}
        </tr>
        <tr>
          {colNames.map((c, j) => <th key={j} style={{ ...lab, ...(roleCol(j) ? { background: tint(roleCol(j)) } : {}), ...(struckCol(j) ? { color: "#94a3b8", textDecoration: "line-through" } : {}) }}>{c}{mark(roleCol(j))}</th>)}
          {view.rowMins && <th style={{ ...helper, paddingLeft: "1em" }}>Row min</th>}
        </tr>
      </thead>
      <tbody>
        {M.map((row, i) => (
          <tr key={i}>
            {i === 0 && <th rowSpan={m} style={ban}>{owner(table.rowOwner)}</th>}
            <th style={{ ...lab, ...(roleRow(i) ? { background: tint(roleRow(i)) } : {}), ...(struckRow(i) ? { color: "#94a3b8", textDecoration: "line-through" } : {}) }}>{rowNames[i]}{mark(roleRow(i))}</th>
            {row.map((v, j) => <td key={j} style={cellStyle(i, j)}>{shown(i) ? (table.cells ? table.cells[i][j] : minus(v)) : "\u00a0"}</td>)}
            {view.rowMins && <td style={{ ...free, paddingLeft: "1em" }}><span style={view.markMax && a.aPlaySafe.includes(i) ? maximin : undefined}>{minus(a.rowMins[i])}</span></td>}
          </tr>
        ))}
        {view.colMaxs && (
          <tr>
            <td style={emptyCorner} />
            <th style={{ ...helper, paddingTop: "0.6em" }}>Col max</th>
            {a.colMaxs.map((v, j) => <td key={j} style={{ ...free, paddingTop: "0.6em" }}><span style={view.markMin && a.bPlaySafe.includes(j) ? minimax : undefined}>{minus(v)}</span></td>)}
            {view.rowMins && <td style={emptyCorner} />}
          </tr>
        )}
      </tbody>
    </table>
  );
}
