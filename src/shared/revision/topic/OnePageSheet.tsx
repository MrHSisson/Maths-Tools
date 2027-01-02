// The printable sheet: a topic on one A4 landscape page. It measures its own text and sizes the nine
// areas so that one text size, as large as will fit, serves them all.
import { useLayoutEffect, useRef, useState } from "react";
import "@fontsource/nunito/latin-400.css";
import "@fontsource/nunito/latin-700.css";
import { loadKaTeX } from "../../katex";
import type { Topic, TopicArea } from "./types";

export const SHEET_W = 1123, SHEET_H = 794;   // A4 landscape at 96 dpi
const CLOUD_GAP = 212;

const CSS = `
.op-sheet{position:relative;width:${SHEET_W}px;height:${SHEET_H}px;overflow:hidden;background:#fff;color:#1f2328;font-family:Nunito,sans-serif;text-align:left}
.op-sheet svg.op-art{position:absolute;inset:0}
.op-sheet[data-ready="false"]>svg,.op-sheet[data-ready="false"]>section{visibility:hidden}
.op-sheet .op-wait{position:absolute;inset:0;display:grid;place-items:center;font-size:22px;text-indent:0;color:#64748b}
.op-sheet section{position:absolute;padding:10px 14px}
.op-sheet h2{display:table;font-size:21px;font-weight:700;line-height:1.05;margin:0 0 6px;border-bottom:3px solid #d5d9e0;padding-bottom:1px;border-radius:2px}
.op-sheet h3{font-size:1em;font-weight:700;margin:.55em 0 .1em}
.op-sheet p{margin:.16em 0;padding-left:.65em;text-indent:-.65em}
.op-sheet .op-cols{display:grid;gap:18px}
.op-sheet .op-sub{padding-left:1.9em;text-indent:-1em}
.op-sheet .op-num{padding-left:1.1em;text-indent:-1.1em}
.op-sheet .op-mark{display:flex;gap:.3em;padding:2px 7px;text-indent:0;margin-top:.35em;background:#f0f1f4;border-radius:8px}
.op-sheet .op-mark svg{width:1.15em;height:1.15em;flex:none;margin-top:.08em;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}
.op-sheet table{width:100%;border-collapse:collapse;margin-top:2px}
.op-sheet th,.op-sheet td{padding:.3em .45em;text-align:left;vertical-align:top;border-bottom:1px solid #d5d9e0;font-weight:400}
.op-sheet tr:first-child th,.op-sheet tr th:first-child{font-weight:700}
.op-sheet tr:first-child th{border-bottom:1.5px solid #6b7280}
.op-sheet td{width:28%}
.op-sheet table.op-two td{width:auto}
.op-sheet table.op-two tr>:first-child{width:52%}
.op-sheet .op-ask{padding:0;text-indent:0;margin-top:.6em}
.op-sheet .katex{font-size:1.02em}
.op-sheet .katex .text,.op-sheet .katex .text *{font-family:Nunito,sans-serif}
`;

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** sheet text with its $…$ parts set by KaTeX */
function rich(text: string): string {
  const katex = (window as unknown as { katex: { renderToString: (t: string, o: object) => string } }).katex;
  return text.split("$").map((part, i) => i % 2 ? katex.renderToString(part, { throwOnError: false, displayMode: false }) : escape(part)).join("");
}

const Rich = ({ as: Tag = "span", text, className }: { as?: "span" | "p" | "h3" | "th" | "td"; text: string; className?: string }) =>
  <Tag className={className} dangerouslySetInnerHTML={{ __html: rich(text) }} />;

function Line({ line }: { line: string }) {
  const kind = line[0], text = line.slice(2);
  if (kind === "#") return <Rich as="h3" text={text} />;
  if (kind === "+" || kind === "!") return (
    <p className="op-mark"><svg viewBox="0 0 20 20" aria-hidden><path d={kind === "+" ? "M4 11l4 4 8-10" : "M5 5l10 10M15 5L5 15"} /></svg><Rich text={text} /></p>
  );
  return <Rich as="p" className={kind === ">" ? "op-sub" : kind === "=" ? "op-num" : undefined} text={kind === ">" ? `– ${text}` : kind === "=" ? text : `· ${text}`} />;
}

function Area({ area }: { area: TopicArea }) {
  return (
    <section>
      <div>
        <h2>{area.title}</h2>
        {area.table && (
          <>
            <table className={area.table[0].length === 2 ? "op-two" : undefined}><tbody>{area.table.map((row, i) => <tr key={i}>{row.map((cell, j) => <Rich key={j} as={i === 0 || j === 0 ? "th" : "td"} text={cell} />)}</tr>)}</tbody></table>
            {area.ask && <p className="op-ask"><b>Ask yourself:</b> {area.ask}</p>}
          </>
        )}
        {area.cols.length > 0 && (
          <div className="op-cols" style={{ gridTemplateColumns: `repeat(${area.cols.length},1fr)` }}>
            {area.cols.map((col, i) => <div key={i}>{col.split("\n").map((line, j) => <Line key={j} line={line} />)}</div>)}
          </div>
        )}
      </div>
    </section>
  );
}

/** a scalloped outline round the centre */
export function cloud(cx: number, cy: number, rx: number, ry: number): string {
  const points = Array.from({ length: 21 }, (_, i) => [cx + rx * Math.cos(2 * Math.PI * i / 20), cy + ry * Math.sin(2 * Math.PI * i / 20)]);
  return points.slice(1).reduce((d, b, i) => {
    const r = Math.hypot(b[0] - points[i][0], b[1] - points[i][1]) * 0.62;
    return `${d}A${r.toFixed(0)} ${r.toFixed(0)} 0 0 1 ${b[0].toFixed(0)} ${b[1].toFixed(0)}`;
  }, `M${points[0][0].toFixed(0)} ${points[0][1].toFixed(0)}`) + "z";
}

/** Places the nine areas (3, 2 either side of the title, 4) and returns the divider lines and the title's height. */
function layOut(root: HTMLElement): { lines: string; centre: number } {
  const sections = Array.from(root.querySelectorAll("section"));
  const rows = [sections.slice(0, 3), sections.slice(3, 5), sections.slice(5)];
  const inner = (s: HTMLElement) => s.firstElementChild as HTMLElement;
  const heightAt = (s: HTMLElement, width: number) => { s.style.width = `${width}px`; return inner(s).offsetHeight; };
  const fits = (s: HTMLElement, width: number, height: number) => heightAt(s, width) <= height && inner(s).scrollWidth <= inner(s).clientWidth;
  const narrowest = (s: HTMLElement, height: number) => {
    if (!fits(s, 760, height)) return 1e4;
    let low = 150, high = 760;
    while (high - low > 2) { const mid = (low + high) / 2; if (fits(s, mid, height)) high = mid; else low = mid; }
    return high;
  };
  const solve = (row: HTMLElement[]) => {
    let low = 60, high = 700;
    while (high - low > 1) { const mid = (low + high) / 2; if (row.reduce((a, s) => a + narrowest(s, mid), 0) <= SHEET_W) high = mid; else low = mid; }
    const widths = row.map(s => narrowest(s, high));
    const extra = (SHEET_W - widths.reduce((a, w) => a + w, 0)) / row.length;
    return { height: high + 22, widths: widths.map(w => w + extra) };
  };
  const plan = () => {
    const side = (SHEET_W - CLOUD_GAP) / 2;
    const top = solve(rows[0]), bottom = solve(rows[2]);
    const middle = { widths: [side, side], height: Math.max(...rows[1].map(s => heightAt(s, side))) + 22 };
    top.height = bottom.height = Math.max(top.height, bottom.height);
    return [top, middle, bottom];
  };
  const size = (px: number) => sections.forEach(s => { inner(s).style.fontSize = `${px}px`; inner(s).style.lineHeight = "1.2"; });

  let low = 9, high = 16;
  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    size(mid);
    if (plan().reduce((a, r) => a + r.height, 0) <= SHEET_H) low = mid; else high = mid;
  }
  size(low);
  const best = plan();
  const spare = (SHEET_H - best.reduce((a, r) => a + r.height, 0)) / 3;
  const y = [0];
  const boxes: { x: number; y: number; w: number; h: number }[][] = [];
  best.forEach((row, i) => {
    const height = row.height + spare;
    y.push(y[i] + height);
    let x = 0;
    boxes.push(rows[i].map((s, k) => {
      if (i === 1 && k === 1) x += CLOUD_GAP;
      const box = { x, y: y[i], w: row.widths[k], h: height };
      Object.assign(s.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px` });
      x += box.w;
      return box;
    }));
  });
  // any room left in a box opens up its line spacing
  for (const s of sections) {
    const text = inner(s), tight = () => text.offsetHeight <= s.clientHeight - 20 && text.scrollWidth <= text.clientWidth;
    let lineHeight = 1.2;
    while (lineHeight < 1.4) {
      text.style.lineHeight = String(lineHeight + 0.02);
      if (!tight()) { text.style.lineHeight = String(lineHeight); break; }
      lineHeight += 0.02;
    }
  }
  const path = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}L${x2} ${y2}`;
  let lines = "";
  boxes.forEach((row, i) => row.forEach((b, k) => {
    if (k && i !== 1) lines += path(b.x, y[i] + 14, b.x, y[i + 1] - 14);
    if (i) lines += path(b.x + 14, y[i], b.x + b.w - 14, y[i]);
  }));
  const [left, right] = boxes[1];
  lines += path(left.w, y[1] + 14, left.w, y[2] - 14) + path(right.x, y[1] + 14, right.x, y[2] - 14);
  return { lines, centre: (y[1] + y[2]) / 2 };
}

export default function OnePageSheet({ topic }: { topic: Topic }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [art, setArt] = useState<{ lines: string; centre: number } | null>(null);

  useLayoutEffect(() => {
    let live = true;
    // text is measured, so both the maths and the typeface must be in before laying out
    void loadKaTeX()
      .then(() => Promise.all([400, 700].map(w => document.fonts.load(`${w} 12px Nunito`))))
      .then(() => { if (live) setReady(true); });
    return () => { live = false; };
  }, []);

  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    let live = true;
    // KaTeX's own fonts load only once the maths is on the page
    void document.body.offsetHeight;
    void document.fonts.ready.then(() => { if (live && ref.current) setArt(layOut(ref.current)); });
    return () => { live = false; };
  }, [ready, topic]);

  const cx = SHEET_W / 2, cy = art?.centre ?? SHEET_H / 2;
  return (
    <div ref={ref} className="op-sheet" data-ready={art ? "true" : "false"}>
      <style>{CSS}</style>
      {/* the areas are measured where they land before they are placed, so they stay hidden until the layout is done */}
      {!art && <p className="op-wait">Laying out the page…</p>}
      {ready && <>
        <svg className="op-art" width={SHEET_W} height={SHEET_H} aria-hidden>
          <path d={art?.lines ?? ""} fill="none" stroke="#6b7280" strokeWidth={1.2} strokeLinecap="round" />
          <path d={cloud(cx, cy, 92, 44)} fill="none" stroke="#000" strokeWidth={2.3} strokeLinejoin="round" />
          <text x={cx} y={cy + (topic.more ? 3 : 12)} textAnchor="middle" fontSize={topic.more ? 27 : 32} fontWeight={700} fill="#0f172a">{topic.title}</text>
          {topic.more && <text x={cx} y={cy + 25} textAnchor="middle" fontSize={16} fontWeight={700} fill="#0f172a">{topic.more}</text>}
        </svg>
        {topic.areas.map(a => <Area key={a.id} area={a} />)}
      </>}
    </div>
  );
}
