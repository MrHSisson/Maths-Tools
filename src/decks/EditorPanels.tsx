import {RegionControls} from "../shared/grapher/RegionGraph";
import {QuadraticControls} from "../shared/grapher/QuadraticGraph";
import {TriangleControls} from "../shared/geometry/TriangleModel";
import {PlaceControls} from "../shared/representations/PlaceGrid";
import { useState, type ReactNode } from "react";
import { Minus, Plus, X } from "lucide-react";
import { CANVAS_H, CANVAS_W, type DeckElement, type FillMode, type Slide } from "./types";
import { AREA_STAGES, DEFAULT_AREA_STAGES, MAX_AREA_PARTS, areaProblems, type AreaStage } from "../shared/areaModel";
import { MAX_JUMPS, numberLineProblems, repeatedJumps } from "../shared/numberLine";
import { TREE_REVEALS, autoTree, factorPairs, splitOf, splittable, treeProblems, withSplit, type TreeReveal } from "../shared/factorTree";
import { splitPrimes } from "../shared/venn";
import { tileProblems } from "./vennLayout";
import type { VennCard, VennLine, VennRegion } from "./types";
import { BAR_TONES, barProblems, barUnits } from "../shared/barModel";

// The slide editor's panels: small controls, the question editor and the properties of the integrated elements
// (practice question, board). The editor itself is Editor.tsx.

export const SNAP = 10;
const SWATCHES = ["#0f172a", "#475569", "#94a3b8", "#ffffff", "#1e3a8a", "#0369a1", "#7c3aed", "#be185d", "#dbeafe", "#ede9fe", "#f1f5f9", "#fef3c7"];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const w = () => window as any;

export const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
export const snap = (v: number, free: boolean) => (free ? Math.round(v) : Math.round(v / SNAP) * SNAP);
export const reId = (el: DeckElement, slideId: string): DeckElement => ({ ...el, id: uid(slideId) });
export const reIdSlide = (s: Slide): Slide => { const id = uid("slide"); return { ...s, id, els: s.els.map((e) => reId(e, id)) }; };

/** A KaTeX string's error, or null when it renders (KaTeX is loaded by the page). */
const texError = (latex: string): string | null => {
  const k = w().katex;
  if (!k) return null;
  try { k.renderToString(latex, { throwOnError: true }); return null; } catch (e) { return String((e as Error).message ?? e).replace(/^KaTeX parse error: /, ""); }
};
export const inlineErrors = (s: string) => [...s.matchAll(/\$([^$]+)\$/g)].map((m) => texError(m[1])).filter(Boolean) as string[];

/** Reads an image file into a data URL no larger than the canvas (big photos are scaled down and saved as JPEG). */
export const readImage = (file: File): Promise<{ src: string; w: number; h: number }> => new Promise((resolve, reject) => {
  const fr = new FileReader();
  fr.onerror = () => reject(fr.error);
  fr.onload = () => {
    const img = new Image();
    img.onerror = () => reject(new Error("Not an image"));
    img.onload = () => {
      const k = Math.min(1, CANVAS_W / img.width, CANVAS_H / img.height);
      const W = Math.round(img.width * k), H = Math.round(img.height * k);
      if (k === 1 && file.size < 400_000) { resolve({ src: String(fr.result), w: W, h: H }); return; }
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const ctx = c.getContext("2d"); if (!ctx) { reject(new Error("No canvas")); return; }
      ctx.fillStyle = "white"; ctx.fillRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H);
      resolve({ src: c.toDataURL("image/jpeg", 0.85), w: W, h: H });
    };
    img.src = String(fr.result);
  };
  fr.readAsDataURL(file);
});

// ── Small controls ──────────────────────────────────────────────────────────

export const Label = ({ children }: { children: ReactNode }) => <div className="mb-1 mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{children}</div>;
export const input = "w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none";
export const small = "inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40";
export const toolBtn = "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40";

export function Swatches({ value, onChange, none }: { value?: string; onChange: (c: string | undefined) => void; none?: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {none && <button onClick={() => onChange(undefined)} title="None" className={`h-6 w-6 rounded-md border bg-white text-[10px] text-slate-400 ${!value ? "ring-2 ring-blue-500" : "border-slate-300"}`}>✕</button>}
      {SWATCHES.map((c) => <button key={c} onClick={() => onChange(c)} title={c} className={`h-6 w-6 rounded-md border border-slate-300 ${value === c ? "ring-2 ring-blue-500" : ""}`} style={{ background: c }} />)}
    </div>
  );
}

export function Num({ label, value, onChange, min }: { label: string; value: number; onChange: (n: number) => void; min?: number }) {
  return (
    <label className="flex items-center gap-1 text-xs text-slate-500">{label}
      <input type="number" value={Math.round(value)} min={min} onChange={(e) => { const n = Number(e.target.value); if (Number.isFinite(n)) onChange(n); }} className={`${input.replace("w-full ", "")} w-[4.5rem]`} />
    </label>
  );
}

type ElOf<K extends DeckElement["kind"]> = Extract<DeckElement, { kind: K }>;

export function BoardProps({ el, set }: { el: ElOf<"board">; set: (p: Partial<ElOf<"board">>) => void }) {
  const g = el.grid;
  const setGrid = (p: Partial<typeof g>) => set({ grid: { ...g, ...p } });
  const cols = g.head.length;
  return (
    <>
      <Label>Starts as</Label>
      <div className="flex gap-1">{(["filled", "structure", "blank"] as FillMode[]).map((m) => (
        <button key={m} onClick={() => set({ fill: m })} className={`${small} ${(el.fill ?? "filled") === m ? "!bg-slate-800 !text-white" : ""}`}>{m === "filled" ? "Filled in" : m === "structure" ? "Structure only" : "Blank"}</button>))}</div>
      <div className="mt-2 flex gap-3"><Num label="Columns given" value={g.given ?? 1} min={0} onChange={(given) => setGrid({ given })} /></div>
      <Label>Cells ($…$ for maths)</Label>
      <div className="overflow-auto">
        <table className="text-xs">
          <tbody>
            <tr>{g.head.map((h, c) => <td key={c} className="p-0.5"><input value={h} onChange={(e) => setGrid({ head: g.head.map((x, j) => (j === c ? e.target.value : x)) })} className={`${input} font-semibold`} /></td>)}</tr>
            {g.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => <td key={c} className="p-0.5"><input value={cell} spellCheck={false} onChange={(e) => setGrid({ rows: g.rows.map((rr, i) => (i === r ? rr.map((x, j) => (j === c ? e.target.value : x)) : rr)) })} className={`${input} font-mono ${inlineErrors(cell).length ? "border-red-400" : ""}`} /></td>)}
                <td><button className={small} onClick={() => setGrid({ rows: g.rows.filter((_, i) => i !== r) })} disabled={g.rows.length < 2} aria-label="Remove row"><X size={12} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        <button className={small} onClick={() => setGrid({ rows: [...g.rows, Array(cols).fill("")] })}><Plus size={12} />Row</button>
        <button className={small} onClick={() => setGrid({ head: [...g.head, ""], rows: g.rows.map((r) => [...r, ""]) })}><Plus size={12} />Column</button>
        <button className={small} disabled={cols < 2} onClick={() => setGrid({ head: g.head.slice(0, -1), rows: g.rows.map((r) => r.slice(0, -1)) })}><Minus size={12} />Column</button>
      </div>
    </>
  );
}


const FILL_NAMES: [FillMode, string][] = [["filled", "Filled in"], ["structure", "Structure only"], ["blank", "Blank"]];
const FillButtons = ({ value, onChange }: { value: FillMode; onChange: (m: FillMode) => void }) => (
  <div className="flex gap-1">{FILL_NAMES.map(([m, label]) => <button key={m} onClick={() => onChange(m)} className={`${small} ${value === m ? "!bg-slate-800 !text-white" : ""}`}>{label}</button>)}</div>
);
const Check = ({ checked, onChange, children }: { checked: boolean; onChange: (b: boolean) => void; children: ReactNode }) => (
  <label className="mt-2 flex min-h-8 items-center gap-2 text-sm text-slate-700"><input type="checkbox" className="h-4 w-4 accent-blue-900" checked={checked} onChange={(e) => onChange(e.target.checked)} />{children}</label>
);

/** The 1 to 100 number grid: how it starts, and whether the sieve builds a click at a time. */
export function NumberGridProps({ el, set }: { el: ElOf<"numberGrid">; set: (p: Partial<ElOf<"numberGrid">>) => void }) {
  const stages = el.stages ?? [2, 3, 5, 7];
  return (
    <>
      <Label>Starts as</Label>
      <FillButtons value={el.fill ?? "structure"} onChange={(fill) => set({ fill })} />
      <p className="mt-1 text-xs text-slate-500">Structure only: tap numbers to scribble, then finish a times table in one click. Filled in: the finished sieve.</p>
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>Sieve one click at a time (needs Filled in)</Check>
      <Label>Primes in the sieve</Label>
      <div className="flex gap-3">{[2, 3, 5, 7].map((p) => <label key={p} className="flex items-center gap-1 text-sm"><input type="checkbox" className="h-4 w-4 accent-blue-900" checked={stages.includes(p)} onChange={(e) => set({ stages: [2, 3, 5, 7].filter((q) => (q === p ? e.target.checked : stages.includes(q))) })} />{p}</label>)}</div>
    </>
  );
}

/** "10, 15" to [10, 15]: whole numbers at least `min`, an empty box giving no list (the field is cleared, not left as []). */
const parseNumbers = (t: string, min: number): number[] | undefined => {
  const xs = t.split(/[^0-9]+/).filter(Boolean).map(Number).filter((n) => Number.isInteger(n) && n >= min).slice(0, 8);
  return xs.length ? xs : undefined;
};
/** A comma-separated list of numbers, typed freely and applied when the box is left. */
function NumbersField({ value, min, onCommit, placeholder, label }: { value?: number[]; min: number; onCommit: (v: number[] | undefined) => void; placeholder: string; label: string }) {
  const [t, setT] = useState((value ?? []).join(", "));
  return <input className={input} value={t} onChange={(e) => setT(e.target.value)} onBlur={() => { const v = parseNumbers(t, min); setT((v ?? []).join(", ")); onCommit(v); }} placeholder={placeholder} aria-label={label} />;
}
const VENN_REGIONS: [VennRegion | "", string][] = [["", "Scattered outside"], ["left", "Left only"], ["middle", "Middle"], ["right", "Right only"]];

/** The Venn diagram: its labels, the cards (text, tile or not, where each sits), one card per click, the answer lines, and a quick way to
 *  make the prime tiles of two numbers (placed, or scattered for the class to drag). */
export function VennProps({ el, set }: { el: ElOf<"venn">; set: (p: Partial<ElOf<"venn">>) => void }) {
  const [pair, setPair] = useState<[number, number]>([12, 18]);
  const lines = el.lines ?? [];
  const setCard = (i: number, p: Partial<VennCard>) => set({ cards: el.cards.map((c, j) => (j === i ? { ...c, ...p } : c)) });
  const tiles = (placed: boolean) => {
    const [a, b] = pair, r = splitPrimes(a, b);
    const mk = (xs: number[], region: VennRegion): VennCard[] => xs.map((n) => ({ text: String(n), tile: true, ...(placed ? { region } : {}) }));
    set({ cards: [...mk(r.left, "left"), ...mk(r.middle, "middle"), ...mk(r.right, "right")], left: String(a), right: String(b) });
  };
  const toggleLine = (k: VennLine, on: boolean) => set({ lines: (["hcf", "lcm"] as VennLine[]).filter((q) => (q === k ? on : lines.includes(q))) });
  const problems = tileProblems(el.cards);
  return (
    <>
      <Label>Box label (optional)</Label>
      <input className={input} value={el.box ?? ""} onChange={(e) => set({ box: e.target.value || undefined })} placeholder="e.g. Numbers 1 to 20" />
      <Label>Circle labels</Label>
      <div className="flex gap-2">
        <input className={input} value={el.left} onChange={(e) => set({ left: e.target.value })} aria-label="Left circle label" />
        <input className={input} value={el.right} onChange={(e) => set({ right: e.target.value })} aria-label="Right circle label" />
      </div>
      <Label>Build mode: numbers listed on the left (as prime tiles)</Label>
      <NumbersField value={el.listing} min={2} onCommit={(v) => set({ listing: v })} placeholder="e.g. 10, 15 (empty: no list)" label="Numbers listed as prime tiles" />
      <Label>Build mode: prime tile buttons along the bottom</Label>
      <NumbersField value={el.palette} min={2} onCommit={(v) => set({ palette: v })} placeholder="e.g. 2, 3, 5, 7, 11 (empty: no buttons)" label="Prime tile buttons" />
      <Label>Cards</Label>
      <div className="flex flex-col gap-1">
        {el.cards.map((c, i) => (
          <div key={i} className="flex items-center gap-1">
            <input className={`${input} w-24`} value={c.text} onChange={(e) => setCard(i, { text: e.target.value })} aria-label={`Card ${i + 1}`} />
            <label className="flex items-center gap-1 text-xs text-slate-600"><input type="checkbox" className="h-4 w-4 accent-blue-900" checked={!!c.tile} onChange={(e) => setCard(i, { tile: e.target.checked || undefined })} />Tile</label>
            <select className={input} value={c.region ?? ""} onChange={(e) => setCard(i, { region: (e.target.value || undefined) as VennRegion | undefined })} aria-label={`Where card ${i + 1} sits`}>
              {VENN_REGIONS.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
            <button className={small} onClick={() => set({ cards: el.cards.filter((_, j) => j !== i) })} aria-label="Remove card"><X size={12} /></button>
          </div>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-1"><button className={small} onClick={() => set({ cards: [...el.cards, { text: "" }] })}><Plus size={12} />Card</button></div>
      <Label>Prime tiles for two numbers</Label>
      <div className="flex items-center gap-2">
        <input type="number" min={2} max={999} className={`${input} w-20`} value={pair[0]} onChange={(e) => setPair([Math.max(2, Math.round(Number(e.target.value)) || 2), pair[1]])} aria-label="First number" />
        <input type="number" min={2} max={999} className={`${input} w-20`} value={pair[1]} onChange={(e) => setPair([pair[0], Math.max(2, Math.round(Number(e.target.value)) || 2)])} aria-label="Second number" />
      </div>
      <div className="mt-1 flex gap-1"><button className={small} onClick={() => tiles(true)}>Place the tiles</button><button className={small} onClick={() => tiles(false)}>Scatter the tiles</button></div>
      <p className="mt-1 text-xs text-slate-500">Scattered cards are dragged by the class and stay where they are dropped; nothing is checked.</p>
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>Cards appear one per click</Check>
      <Label>Then, on later clicks (needs placed tiles)</Label>
      <Check checked={lines.includes("hcf")} onChange={(on) => toggleLine("hcf", on)}>The HCF line</Check>
      <Check checked={lines.includes("lcm")} onChange={(on) => toggleLine("lcm", on)}>The LCM line</Check>
      <Label>Card size</Label>
      <select className={input} value={el.size ?? 1} onChange={(e) => set({ size: Number(e.target.value) === 1 ? undefined : Number(e.target.value) })} aria-label="Card size">
        {[1, 1.25, 1.5, 2].map((v) => <option key={v} value={v}>{Math.round(v * 100)}%</option>)}
      </select>
      {problems.length > 0 && <p className="mt-2 text-xs font-semibold text-red-700">{problems[0]}</p>}
    </>
  );
}

/** The factor tree: the number it starts from (a new tree splits off the smallest prime each time), how it starts, one split per click, the
 *  clicks after the last split, and the two quiet reminders under it. A hand-made tree can be pasted as JSON. */
export function FactorTreeProps({ el, set }: { el: ElOf<"factorTree">; set: (p: Partial<ElOf<"factorTree">>) => void }) {
  const reveal = el.reveal ?? [];
  const names: Record<TreeReveal, string> = { product: "The primes as a product", counts: "A tally of how many of each", index: "The index form" };
  const toggle = (r: TreeReveal, on: boolean) => set({ reveal: TREE_REVEALS.filter((q) => (q === r ? on : reveal.includes(q))) });
  const problems = treeProblems(el.tree);
  return (
    <>
      <Label>Start number</Label>
      <input type="number" min={2} max={999} className={input} value={el.tree.n} onChange={(e) => { const n = Math.round(Number(e.target.value)); if (n >= 2 && n <= 999) set({ tree: autoTree(n) }); }} />
      <Label>How each number splits</Label>
      <div className="flex flex-col gap-1">
        {splittable(el.tree).map(({ path, n, depth }) => (
          <label key={path.join("-") || "root"} className="flex items-center gap-2 text-sm text-slate-700" style={{ paddingLeft: depth * 14 }}>
            <span className="w-10 text-right font-semibold">{n}</span> =
            <select className={input} value={splitOf(el.tree, path)} onChange={(e) => set({ tree: withSplit(el.tree, path, Number(e.target.value)) })} aria-label={`How ${n} splits`}>
              {factorPairs(n).map(([a, b]) => <option key={a} value={a}>{a} × {b}</option>)}
            </select>
          </label>
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-500">Pick any pair: 200 can start 2 × 100, 4 × 50 or 20 × 10. A number you split can be split again below it.</p>
      <Label>Starts as</Label>
      <FillButtons value={el.fill ?? "filled"} onChange={(fill) => set({ fill })} />
      <p className="mt-1 text-xs text-slate-500">Filled in: the whole tree. Structure only: the start number, the numbers marked as given and "?" where the next ones go. Blank: the start number alone.</p>
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>One split per click (needs Filled in)</Check>
      <Label>Then, on later clicks</Label>
      {TREE_REVEALS.map((r) => <Check key={r} checked={reveal.includes(r)} onChange={(on) => toggle(r, on)}>{names[r]}</Check>)}
      <Check checked={!!el.strip} onChange={(strip) => set({ strip })}>Primes to 20 under the tree</Check>
      <Check checked={!!el.rules} onChange={(rules) => set({ rules })}>Divisibility reminder under the tree</Check>
      {problems.length > 0 && <p className="mt-2 text-xs font-semibold text-red-700">{problems[0]}</p>}
    </>
  );
}

/** The area model: the two numbers split into parts (comma-separated, so 12 across is "10, 2"), how it starts, and the clicks. Every box is its row part times its column part. */
export function AreaModelProps({ el, set }: { el: ElOf<"areaModel">; set: (p: Partial<ElOf<"areaModel">>) => void }) {
  const stages: readonly AreaStage[] = el.stages ?? DEFAULT_AREA_STAGES;
  const names: Record<AreaStage, string> = { across: "The number across the top", down: "The number down the side", products: "The multiplication in each box (20 × 10)", values: "The value of each box", total: "The boxes added up", area: "The same as an area" };
  const toggle = (s: AreaStage, on: boolean) => set({ stages: AREA_STAGES.filter((q) => (q === s ? on : stages.includes(q))) });
  const parse = (v: string) => v.split(/[ ,+]+/).filter(Boolean).map(Number).filter((n) => Number.isFinite(n)).slice(0, MAX_AREA_PARTS);
  const problems = areaProblems(el.across, el.down, stages);
  return (
    <>
      <Label>Across the top (the size of each lot)</Label>
      <input className={input} defaultValue={el.across.join(", ")} key={`a${el.across.join()}`} onBlur={(e) => { const p = parse(e.target.value); if (p.length) set({ across: p }); }} aria-label="Parts across the top" />
      <Label>Down the side (the number of lots)</Label>
      <input className={input} defaultValue={el.down.join(", ")} key={`d${el.down.join()}`} onBlur={(e) => { const p = parse(e.target.value); if (p.length) set({ down: p }); }} aria-label="Parts down the side" />
      <p className="mt-1 text-xs text-slate-500">Type the parts with commas: 12 across the top as "10, 2", 21 down the side as "20, 1". a × b is a lots of b, so the side is the lots.</p>
      <Label>Starts as</Label>
      <FillButtons value={el.fill ?? "filled"} onChange={(fill) => set({ fill })} />
      <p className="mt-1 text-xs text-slate-500">Filled in: what each click has reached. Structure only: the numbers split, with empty boxes to fill in. Blank: the empty grid.</p>
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>One step per click (needs Filled in)</Check>
      <Check checked={!!el.proportional} onChange={(proportional) => set({ proportional })}>Draw the boxes to scale</Check>
      <Label>The clicks, in order</Label>
      {AREA_STAGES.map((s) => <Check key={s} checked={stages.includes(s)} onChange={(on) => toggle(s, on)}>{names[s]}</Check>)}
      {problems.length > 0 && <p className="mt-2 text-xs font-semibold text-red-700">{problems[0]}</p>}
    </>
  );
}

/** The number line with jumps: a quick "n jumps of m", how it starts, one jump per click, and a caption on the last click. */
export function QuadraticProps({el,set}:{el:ElOf<"quadratic">;set:(p:Partial<ElOf<"quadratic">>)=>void}) {
  return <><QuadraticControls model={el.model} change={model=>set({model})}/>
    <Check checked={!!el.staged} onChange={staged=>set({staged})}>{el.model.inequality?"Reveal boundary then solution":el.model.transform?"Reveal turning point then curve":el.model.line?"Reveal graphs then intersections":"Reveal points then curve"}</Check>
  </>;
}

export function RegionProps({el,set}:{el:ElOf<"region">;set:(p:Partial<ElOf<"region">>)=>void}) {
  return <><RegionControls model={el.model} change={model=>set({model})}/>
    <Check checked={!!el.staged} onChange={staged=>set({staged})}>Reveal each boundary then the solution</Check>
  </>;
}

export function TriangleProps({el,set}:{el:ElOf<"triangle">;set:(p:Partial<ElOf<"triangle">>)=>void}) {
  return <><TriangleControls model={el.model} change={model=>set({model})}/>
    <Check checked={!!el.staged} onChange={staged=>set({staged})}>Reveal clues then answer</Check>
  </>;
}

export function PlaceProps({el,set}:{el:ElOf<"placeValue">;set:(p:Partial<ElOf<"placeValue">>)=>void}) {
  return <><PlaceControls model={el} change={set}/>
    <FillButtons value={el.fill??"filled"} onChange={fill=>set({fill})}/>
    <Check checked={!!el.staged} onChange={staged=>set({staged})}>Reveal direction then answer</Check>
  </>;
}

export function NumberLineProps({ el, set }: { el: ElOf<"numberLine">; set: (p: Partial<ElOf<"numberLine">>) => void }) {
  const first = el.jumps[0], size = first ? first.to - first.from : 3;
  if(el.signed && first) return <>
    <div className="flex gap-3">
      {(["Start","Change"] as const).map((label,i)=>{
        const limit=i?12:20;
        return <label key={label}>{label}<select className={input} value={i?size:first.from} onChange={e=>{
          const n=Number(e.target.value),from=i?first.from:n;
          set({jumps:[{from,to:from+(i?n:size)}]});
        }}>{Array.from({length:limit*2+1},(_,j)=><option key={j}>{j-limit}</option>)}</select></label>;
      })}
    </div>
    <FillButtons value={el.fill??"filled"} onChange={fill=>set({fill})}/>
    <Check checked={!!el.staged} onChange={staged=>set({staged})}>Reveal jump on click</Check>
  </>;
  const problems = numberLineProblems(el.jumps, el.max);
  return (
    <>
      <div className="flex gap-3">
        <Num label="Jumps" value={el.jumps.length} min={1} onChange={(n) => set({ jumps: repeatedJumps(size, Math.max(1, Math.min(MAX_JUMPS, n))), max: undefined })} />
        <Num label="Size of each" value={size} min={1} onChange={(m) => set({ jumps: repeatedJumps(Math.max(1, m), el.jumps.length), max: undefined })} />
      </div>
      <p className="mt-1 text-xs text-slate-500">This makes equal jumps from 0. Uneven jumps (such as 20 jumps and then one more, in another colour) are set in a deck's build script.</p>
      <Label>Caption on the last click</Label>
      <input className={input} value={el.caption ?? ""} onChange={(e) => set({ caption: e.target.value || undefined })} aria-label="Caption" />
      <Label>Starts as</Label>
      <FillButtons value={el.fill ?? "filled"} onChange={(fill) => set({ fill })} />
      <p className="mt-1 text-xs text-slate-500">Filled in: the jumps. Structure only: the line with its numbers, to draw the jumps on. Blank: the line alone.</p>
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>One jump per click (needs Filled in)</Check>
      {problems.length > 0 && <p className="mt-2 text-xs font-semibold text-red-700">{problems[0]}</p>}
    </>
  );
}

/** The ratio table: quantities across the top, a row per scale step, and the factor between two rows. */
export function RatioTableProps({ el, set }: { el: ElOf<"ratioTable">; set: (p: Partial<ElOf<"ratioTable">>) => void }) {
  const t = el.table, cols = t.headers.length;
  const setTable = (p: Partial<typeof t>) => set({ table: { ...t, ...p } });
  const setCell = (r: number, c: number, v: string) => setTable({ rows: t.rows.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)) });
  const setOp = (i: number, v: string) => setTable({ operations: t.operations.map((x, j) => (j === i ? v : x)) });
  return (
    <>
      <Label>Starts as</Label>
      <FillButtons value={el.fill ?? "filled"} onChange={(fill) => set({ fill })} />
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>One row per click</Check>
      <div className="mt-2 flex gap-3"><Num label="Rows given" value={t.given ?? 1} min={0} onChange={(given) => setTable({ given })} /></div>
      <Label>Cells and factors (maths, no $ needed)</Label>
      <div className="overflow-auto">
        <table className="text-xs">
          <tbody>
            <tr>{t.headers.map((h, c) => <td key={c} className="p-0.5"><input value={h} onChange={(e) => setTable({ headers: t.headers.map((x, j) => (j === c ? e.target.value : x)) })} className={`${input} font-semibold`} aria-label={`Heading ${c + 1}`} /></td>)}<td /></tr>
            {t.rows.flatMap((row, r) => [
              <tr key={`r${r}`}>
                {row.map((cell, c) => <td key={c} className="p-0.5"><input value={cell} spellCheck={false} onChange={(e) => setCell(r, c, e.target.value)} className={`${input} font-mono`} aria-label={`Row ${r + 1}, column ${c + 1}`} /></td>)}
                <td><button className={small} onClick={() => setTable({ rows: t.rows.filter((_, i) => i !== r), operations: t.operations.filter((_, i) => i !== Math.min(r, t.operations.length - 1)) })} disabled={t.rows.length < 2 || !!t.spans} aria-label="Remove row"><X size={12} /></button></td>
              </tr>,
              ...(!t.spans && r < t.rows.length - 1 ? [<tr key={`o${r}`}><td colSpan={cols} className="p-0.5"><input value={t.operations[r] ?? ""} spellCheck={false} onChange={(e) => setOp(r, e.target.value)} placeholder="factor, e.g. \\times 3" className={`${input} font-mono !bg-slate-50 text-slate-500`} aria-label={`Factor between rows ${r + 1} and ${r + 2}`} /></td><td /></tr>] : []),
            ])}
          </tbody>
        </table>
      </div>
      {t.spans && (
        <>
          <Label>Arrows (each runs from one row to a later one)</Label>
          {t.operations.map((op, i) => (
            <div key={i} className="mb-1 flex items-center gap-1 text-xs text-slate-500">
              <span className="w-24 shrink-0">Row {(t.spans?.[i]?.[0] ?? i) + 1} → row {(t.spans?.[i]?.[1] ?? i + 1) + 1}</span>
              <input value={op} spellCheck={false} onChange={(e) => setOp(i, e.target.value)} className={`${input} font-mono`} aria-label={`Factor for arrow ${i + 1}`} />
            </div>
          ))}
        </>
      )}
      <div className="mt-2 flex flex-wrap gap-1">
        <button className={small} disabled={!!t.spans} onClick={() => setTable({ rows: [...t.rows, Array(cols).fill("")], operations: [...t.operations, ""] })}><Plus size={12} />Row</button>
        <button className={small} onClick={() => setTable({ headers: [...t.headers, ""], rows: t.rows.map((r) => [...r, ""]) })}><Plus size={12} />Column</button>
        <button className={small} disabled={cols < 2} onClick={() => setTable({ headers: t.headers.slice(0, -1), rows: t.rows.map((r) => r.slice(0, -1)) })}><Minus size={12} />Column</button>
      </div>
    </>
  );
}

/** The bar model: boxes in coloured parts, with braces above and below. */
export function BarProps({ el, set }: { el: ElOf<"bar">; set: (p: Partial<ElOf<"bar">>) => void }) {
  const b = el.bar, braces = b.braces ?? [];
  const setBar = (p: Partial<typeof b>) => set({ bar: { ...b, ...p } });
  const setPart = (i: number, p: Partial<(typeof b.parts)[number]>) => setBar({ parts: b.parts.map((x, j) => (j === i ? { ...x, ...p } : x)) });
  const setBrace = (i: number, p: Partial<(typeof braces)[number]>) => setBar({ braces: braces.map((x, j) => (j === i ? { ...x, ...p } : x)) });
  const problems = barProblems(b);
  return (
    <>
      <Label>Starts as</Label>
      <FillButtons value={el.fill ?? "filled"} onChange={(fill) => set({ fill })} />
      <Check checked={!!el.staged} onChange={(staged) => set({ staged })}>One part, then one brace, per click</Check>
      <div className="mt-2 flex gap-3">
        <label className="flex items-center gap-1 text-xs text-slate-500">In each box<input value={b.unitLabel ?? ""} spellCheck={false} onChange={(e) => setBar({ unitLabel: e.target.value || undefined })} className={`${input} w-20`} /></label></div>
      <Label>Layout</Label>
      <div className="flex gap-1">
        <button className={`${small} ${b.rows ? "!bg-slate-800 !text-white" : ""}`} onClick={() => !b.rows && setBar({ parts: [], braces: undefined, unitLabel: undefined, rows: b.parts.map((p, i) => ({ name: String.fromCharCode(65 + i), units: p.units })) })} title="One row per quantity, aligned from the left, as in Ratio Sharing">Rows (ratio)</button>
        <button className={`${small} ${!b.rows ? "!bg-slate-800 !text-white" : ""}`} onClick={() => b.rows && setBar({ rows: undefined, sideBrace: undefined, parts: b.rows.map((r, i) => ({ units: r.units, tone: i })) })} title="One bar of coloured parts">Single bar</button>
      </div>
      {b.rows && <>
        <Label>Rows ({barUnits(b)} boxes across)</Label>
        {b.rows.map((r, i) => {
          const setRow = (p: Partial<typeof r>) => setBar({ rows: b.rows!.map((x, j) => (j === i ? { ...x, ...p } : x)) });
          return (
            <div key={i} className="mb-2 rounded-lg border border-slate-200 p-2">
              <div className="flex flex-wrap items-center gap-2">
                <input value={r.name ?? ""} spellCheck={false} onChange={(e) => setRow({ name: e.target.value || undefined })} placeholder="name" className={`${input} w-24`} aria-label={`Row ${i + 1} name`} />
                <Num label="Boxes" value={r.units} min={1} onChange={(units) => setRow({ units })} />
                <button className={small} disabled={b.rows!.length < 2} onClick={() => setBar({ rows: b.rows!.filter((_, j) => j !== i) })} aria-label="Remove row"><X size={12} /></button>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <input value={r.unitLabel ?? ""} spellCheck={false} onChange={(e) => setRow({ unitLabel: e.target.value || undefined })} placeholder="in each box" className={`${input} w-28`} aria-label={`Row ${i + 1} text in each box`} />
                <input value={r.total ?? ""} spellCheck={false} onChange={(e) => setRow({ total: e.target.value || undefined })} placeholder="= total" className={`${input} w-28`} aria-label={`Row ${i + 1} total`} />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <Num label="Extra from box" value={(r.extraFrom ?? -1) + 1} min={0} onChange={(n) => setRow({ extraFrom: n > 0 ? n - 1 : undefined })} />
                <label className="flex items-center gap-1 text-xs text-slate-500"><input type="checkbox" className="h-4 w-4 accent-blue-900" checked={!!r.known} onChange={(e) => setRow({ known: e.target.checked || undefined })} />Known amount</label>
              </div>
            </div>
          );
        })}
        <button className={small} onClick={() => setBar({ rows: [...b.rows!, { name: String.fromCharCode(65 + b.rows!.length), units: 1 }] })}><Plus size={12} />Row</button>
        <Label>Brace across all rows</Label>
        <input value={b.sideBrace?.label ?? ""} spellCheck={false} onChange={(e) => setBar({ sideBrace: e.target.value ? { label: e.target.value } : undefined })} placeholder="e.g. total: 5 parts (blank for none)" className={input} aria-label="Brace label" />
      </>}
      {!b.rows && <>
      <Label>Parts ({barUnits(b)} boxes)</Label>
      {b.parts.map((p, i) => (
        <div key={i} className="mb-1 flex items-center gap-2">
          <Num label={`Part ${i + 1}`} value={p.units} min={1} onChange={(units) => setPart(i, { units })} />
          <div className="flex gap-0.5">{BAR_TONES.map((t, k) => <button key={k} aria-label={`Colour ${k + 1}`} onClick={() => setPart(i, { tone: k })} className={`h-5 w-5 rounded border ${(p.tone ?? i) % BAR_TONES.length === k ? "ring-2 ring-blue-500" : "border-slate-300"}`} style={{ background: t.fill }} />)}</div>
          <button className={small} disabled={b.parts.length < 2} onClick={() => setBar({ parts: b.parts.filter((_, j) => j !== i) })} aria-label="Remove part"><X size={12} /></button>
        </div>
      ))}
      <button className={small} onClick={() => setBar({ parts: [...b.parts, { units: 1, tone: b.parts.length % BAR_TONES.length }] })}><Plus size={12} />Part</button>
      <Label>Braces (boxes from … to …)</Label>
      {braces.map((br, i) => (
        <div key={i} className="mb-2 rounded-lg border border-slate-200 p-2">
          <div className="flex flex-wrap items-center gap-2">
            <Num label="From" value={br.from + 1} min={1} onChange={(n) => setBrace(i, { from: n - 1 })} /><Num label="to" value={br.to} min={1} onChange={(to) => setBrace(i, { to })} />
            <button className={`${small} ${br.below ? "!bg-slate-800 !text-white" : ""}`} onClick={() => setBrace(i, { below: !br.below })}>{br.below ? "Below" : "Above"}</button>
            <button className={small} onClick={() => setBar({ braces: braces.filter((_, j) => j !== i) })} aria-label="Remove brace"><X size={12} /></button>
          </div>
          <input value={br.label} spellCheck={false} onChange={(e) => setBrace(i, { label: e.target.value })} placeholder="label ($…$ for maths)" className={`${input} mt-1`} aria-label={`Brace ${i + 1} label`} />
        </div>
      ))}
      <button className={small} onClick={() => setBar({ braces: [...braces, { from: 0, to: barUnits(b), label: "" }] })}><Plus size={12} />Brace</button>
      </>}
      {problems.length > 0 && <p className="mt-2 text-xs text-red-700" role="alert">{problems.join(". ")}.</p>}
    </>
  );
}

/** Commit each numeric edit once, so Backspace and negative positions work and Undo is one step. */
export function PositionField({ label, value, min, commit, disabled }: {
  label: string; value: number; min?: number; disabled?: boolean; commit: (n: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  return <label className="flex items-center gap-2 text-xs text-slate-600">
    <span className="w-9 shrink-0">{label}</span>
    <input className={input} type="number" disabled={disabled} min={min} value={draft ?? Math.round(value)}
      onFocus={e => e.currentTarget.select()} onChange={e => setDraft(e.target.value)}
      onKeyDown={e => {
        if (e.key === "Enter") e.currentTarget.blur();
        if (e.key === "Escape") { e.preventDefault(); setDraft(null); }
      }}
      onBlur={() => {
        if (draft && Number.isFinite(Number(draft))) {
          const n = Math.max(min ?? -Infinity, Math.round(Number(draft)));
          if (n !== value) commit(n);
        }
        setDraft(null);
      }} />
  </label>;
}
