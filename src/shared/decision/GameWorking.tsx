import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import MixedGraph from "./representations/MixedGraph";
import NumberLines from "./representations/NumberLines";
import PayoffView from "./representations/PayoffView";
import { SxTabFit } from "./SxWorking";
import type { GameViewState } from "./gameTypes";
import type { DecisionProblem, SolveStep } from "./types";
import { useInStudio } from "../studio/studioContext";
import PanelStrip from "../studio/PanelStrip";

// The picture of a Game Theory question: the pay-off table (and, for a build or an "other" question, the table being written), the short setting
// above it and the working lines below, the newest step's lines in blue. The page never scrolls: it shrinks to the panel it sits in.

const INK = "#0f172a";
const NEW = "var(--new-ink, #1d4ed8)";   // the Studio working pop-up sets --new-ink to the ordinary ink: no blue "current line"
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const label: CSSProperties = { fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#64748b", marginBottom: 4 };

function Tex({ t }: { t: string }) {
  let html: string;
  try { html = katex.renderToString(t, { throwOnError: false, output: "html" }); } catch { html = t; }
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
/** plain text with maths between $…$ */
function Prose({ text }: { text: string }) {
  return <>{text.split(/(\$[^$]+\$)/g).map((part, i) => (i % 2 === 1 ? <Tex key={i} t={part.slice(1, -1)} /> : <span key={i}>{part}</span>))}</>;
}

/** the tables and the working of one beat (or of the question, when `v` is undefined) */
export function Page({ p, v }: { p: DecisionProblem; v: GameViewState | undefined }) {
  const d = p.game!;
  const main = v?.main === "work" && d.work ? d.work : v?.main === "reduced" && d.reduced ? d.reduced : d.table;
  const showMain = d.kind !== "build" || d.showGiven;
  const writing = d.answerTable && (d.kind === "build" || d.kind === "other");
  const answerRows = v?.answer?.rows ?? 0;
  const answerTable = v?.answer?.table ?? d.answerTable;
  const tab = v?.tab ?? d.tab;
  return (
    <div>
      {d.context && <div style={{ maxWidth: "34em", fontSize: "0.62em", lineHeight: 1.4, color: "#334155", marginBottom: "0.9em" }}><Prose text={d.context} /></div>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.2em 2.2em", alignItems: "flex-start" }}>
        {showMain && (
          <div>
            <div style={label}>{main.heading ?? `${main.rowOwner}'s pay-offs`}</div>
            <PayoffView table={main} view={v} />
          </div>
        )}
        {d.second && (
          <div>
            <div style={label}>{d.second.heading}</div>
            <PayoffView table={d.second} />
          </div>
        )}
        {v?.graph && (
          <div>
            <div style={label}>Expected pay-offs for {d.players.a === "A" ? "A" : d.players.a}</div>
            <MixedGraph g={v.graph} />
          </div>
        )}
        {writing && answerTable && (
          <div>
            <div style={label}>{v ? `${answerTable.rowOwner}'s pay-off matrix` : "Your table"}</div>
            <PayoffView table={answerTable} rowsShown={v?.answer ? answerRows : 0} blank={!v?.answer} view={v?.answer ? { hiRow: answerRows - 1 } : undefined} />
          </div>
        )}
      </div>
      {tab && <div style={{ marginTop: "1em", fontSize: "0.7em", width: "min(100%, 34em)" }}><SxTabFit b={tab} fresh={!!v?.tab} /></div>}
      {v && v.lines.length > 0 && (
        <div style={{ marginTop: "1em", fontSize: "0.62em", color: NEW, display: "flex", flexDirection: "column", gap: "0.3em" }}>
          {v.lines.map((l, i) => <div key={i}><Prose text={l} /></div>)}
        </div>
      )}
      {v?.bars && v.bars.length > 0 && (
        <div style={{ marginTop: "0.9em" }}>
          <div style={label}>Where x can be</div>
          <div style={{ display: "inline-block", maxWidth: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "0.7em", padding: "0.5em 0.7em", boxShadow: "0 1px 2px rgba(15,23,42,0.05)" }}>
            <NumberLines bars={v.bars} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function GameCanvas({ p, step }: { p: DecisionProblem; step: SolveStep | undefined }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const v = step?.gameView;
  const studio = useInStudio();
  // shrink the page to fit the panel (never scroll): measure the natural size, then scale to the room there is
  useIso(() => {
    const b = box.current, i = inner.current;
    if (!b || !i || typeof ResizeObserver === "undefined") return;
    const fit = () => {
      const w = i.offsetWidth, h = i.offsetHeight;
      if (w > 0 && h > 0) setScale(Math.max(0.3, Math.min(1.4, (b.clientWidth - 8) / w, (b.clientHeight - 8) / h)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    return () => ro.disconnect();
  }, [p, v]);
  if (!p.game) return null;
  // Studio: the pay-off table and the graph are two pages to swipe between, not one crowded picture; the strip turns to the graph while it is being drawn
  if (studio && step && v?.graph) {
    return (
      <div style={{ position: "absolute", inset: 0, background: "#fff", overflow: "hidden" }}>
        <PanelStrip active="graph" activeToken={`${step.phase}|${step.caption}`} panels={[
          { key: "table", title: "Pay-off table", body: <div className="relative h-full w-full"><GameCanvas p={p} step={{ ...step, gameView: { ...v, graph: undefined } }} /></div> },
          { key: "graph", title: `Expected pay-offs for ${p.game.players.a}`, body: <div className="h-full w-full p-1 [&_svg]:h-full [&_svg]:max-h-full [&_svg]:w-full"><MixedGraph g={v.graph} /></div> },
        ]} />
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", inset: 0, background: "#fff", overflow: "hidden" }}>
      <div ref={box} style={{ position: "absolute", inset: 10, display: "flex", alignItems: "flex-start", justifyContent: "center", overflow: "hidden" }}>
        <div ref={inner} style={{ width: "max-content", transformOrigin: "top center", transform: `scale(${scale})`, fontSize: 28, color: INK }}>
          <Page p={p} v={v} />
        </div>
      </div>
    </div>
  );
}


/** the question's own tables, flowing under the question in the large question popup (the pay-off table the question is about) */
export function GameStageFigure({ p }: { p: DecisionProblem }) {
  if (!p.game) return null;
  return <div style={{ fontSize: 22, color: INK, display: "flex", justifyContent: "center" }}><Page p={p} v={undefined} /></div>;
}
