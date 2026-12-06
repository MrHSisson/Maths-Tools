import { useEffect, useMemo, useState } from "react";
import { Info, Printer, RefreshCw, Settings, Check, X, LayoutGrid, SkipForward, KeyRound } from "lucide-react";
import { InfoModal, InlineMath, MathRenderer, type InfoSection } from "../../shared";
import { useLayoutMode } from "../../shared/layoutMode";
import { PAGE_BG } from "../../shared/colors";
import {
  BINGO_SETS, WIN_MODES, QUESTIONS, questionsInSet, callOrder, shuffle, mulberry32, checkClaim,
  type BingoQuestion, type WinMode,
} from "./ALevelBingoData";

const INFO_SECTIONS: InfoSection[] = [
  {
    title: "How to play", icon: "🎯",
    content: [
      { label: "The board", detail: "All 25 answers in the set are shown full screen. Students choose 9 and write them in a 3×3 grid." },
      { label: "Calling", detail: "Start collapses the board to leave just the question. Students work it out and cross off the answer if they chose it. Reveal answer shows it." },
      { label: "Winning", detail: "The first student to complete the chosen pattern shouts bingo. Check bingo verifies the answers they claim." },
    ],
  },
  {
    title: "The sets", icon: "📚",
    content: [
      { label: "Set 1: AS Pure", detail: "Quadratics, logs and exponentials, coordinates and circles, trigonometry, differentiation and integration, vectors." },
      { label: "Set 2: A2 Pure", detail: "Proof, functions, transformations, sequences and series, partial fractions and algebraic division, the general binomial expansion, radians, e^x and ln x, the product, quotient and chain rules, implicit differentiation, integration by parts and substitution." },
      { label: "Set 3: Statistics & Mechanics", detail: "AS statistics (data, probability, binomial, hypothesis test) and A2 mechanics (projectiles, variable acceleration, moments, friction, forces). g = 9.8." },
    ],
  },
  {
    title: "Fair play", icon: "⚖️",
    content: [
      { label: "No ambiguous boards", detail: "Every answer in a set is different, and every question has just one answer, so a student can never claim an answer that was not asked." },
      { label: "Answer key", detail: "Opens every question with its answer so you can check any working before you play." },
    ],
  },
];

const TIMERS = [0, 30, 60, 90];

const readParams = () => {
  const q = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const set = Number(q.get("set"));
  const win = WIN_MODES.find(w => w.id === q.get("win"))?.id ?? "line";
  const seed = Number(q.get("seed"));
  const timer = Number(q.get("timer"));
  return {
    set: (set === 2 || set === 3 ? set : 1) as 1 | 2 | 3,
    win: win as WinMode,
    timer: TIMERS.includes(timer) ? timer : 0,
    seed: Number.isFinite(seed) && seed > 0 ? seed : 0,
  };
};

const CSS = `
@keyframes ab-pop{0%{opacity:0;transform:scale(.6) translateY(14px)}70%{transform:scale(1.04)}100%{opacity:1;transform:none}}
@keyframes ab-out{0%{opacity:1;transform:none}100%{opacity:0;transform:scale(.3) translateY(60px)}}
@keyframes ab-in{0%{opacity:0;transform:translateY(24px) scale(.92)}100%{opacity:1;transform:none}}
@keyframes ab-flip{0%{opacity:0;transform:perspective(500px) rotateX(-90deg)}100%{opacity:1;transform:perspective(500px) rotateX(0)}}
@keyframes ab-ring{from{stroke-dashoffset:0}to{stroke-dashoffset:176}}
@keyframes ab-fall{0%{transform:translateY(-10vh) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(720deg);opacity:.9}}
.ab-pop{animation:ab-pop .45s both}.ab-out{animation:ab-out .45s both}.ab-in{animation:ab-in .4s both}.ab-flip{animation:ab-flip .5s both}
`;

type Phase = "setup" | "board" | "play" | "key";

/** An answer: KaTeX at the size of its parent (MathRenderer would otherwise shrink non-fractions to 0.826em). */
const Ans = ({ a }: { a: string }) => <MathRenderer latex={a} style={{ fontSize: "1em" }} />;

export default function ALevelBingo() {
  const init = useMemo(readParams, []);
  const { phone } = useLayoutMode();

  const [set, setSet] = useState<1 | 2 | 3>(init.set);
  const [win, setWin] = useState<WinMode>(init.win);
  const [timer, setTimer] = useState(init.timer);

  const [phase, setPhase] = useState<Phase>("setup");
  const [keyFrom, setKeyFrom] = useState<Phase>("setup");
  const [seed, setSeed] = useState(0);
  const [board, setBoard] = useState<BingoQuestion[]>([]);
  const [collapsing, setCollapsing] = useState(false);
  const [order, setOrder] = useState<BingoQuestion[]>([]);
  const [calls, setCalls] = useState<string[]>([]);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showBoard, setShowBoard] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [info, setInfo] = useState(false);

  const current = calls.length > 0 ? order.find(q => q.id === calls[calls.length - 1]) ?? null : null;
  const called = useMemo(() => new Set(calls), [calls]);
  const isRevealed = !!current && revealed.includes(current.id);
  const need = WIN_MODES.find(m => m.id === win)!;

  // Thinking-time timer: reveal the answer when it runs out.
  useEffect(() => {
    if (phase !== "play" || !timer || !current || drawing || isRevealed || finished) return;
    const t = window.setTimeout(() => setRevealed(r => (r.includes(current.id) ? r : [...r, current.id])), timer * 1000);
    return () => window.clearTimeout(t);
  }, [phase, timer, current, drawing, isRevealed, finished]);

  const writeUrl = (s: number) => {
    const q = new URLSearchParams({ set: String(set), win, timer: String(timer), seed: String(s) });
    window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
  };

  const buildNew = (withSeed = 0) => {
    const s = withSeed || Math.floor(Math.random() * 900000) + 100000;
    setSeed(s); setBoard(shuffle(questionsInSet(set), mulberry32(s))); setPhase("board"); setCollapsing(false);
    writeUrl(s);
  };

  const callQuestion = (q: BingoQuestion, prev: string[]) => {
    setDrawing(true);
    window.setTimeout(() => setDrawing(false), 450);
    setCalls([...prev, q.id]);
  };

  const beginRound = (fresh: boolean) => {
    const ord = callOrder(set, mulberry32((seed || 1) + (fresh ? Math.floor(Math.random() * 1e6) : 1)));
    setOrder(ord); setRevealed([]); setFinished(false); setClaiming(false); setShowBoard(false);
    setPhase("play");
    callQuestion(ord[0], []);
  };

  const startCalling = () => {
    setCollapsing(true);
    window.setTimeout(() => { setCollapsing(false); beginRound(false); }, 600);
  };

  const next = () => {
    if (!current) return;
    setRevealed(r => (r.includes(current.id) ? r : [...r, current.id]));
    if (calls.length < order.length) callQuestion(order[calls.length], calls);
    else setFinished(true);
  };

  const reveal = () => { if (current && !isRevealed) setRevealed([...revealed, current.id]); };

  // "Skip for now": this question goes later in the deck.
  const skip = () => {
    if (!current || calls.length >= order.length) return;
    const rest = order.length - calls.length;                     // questions not yet asked
    const at = calls.length + Math.floor(Math.random() * rest);
    const ord = order.filter(q => q.id !== current.id);
    ord.splice(Math.min(at, ord.length), 0, current);
    const before = calls.slice(0, -1);
    setOrder(ord);
    callQuestion(ord[before.length], before);
  };

  const openKey = (from: Phase) => { setKeyFrom(from); setPhase("key"); };

  const printSheet = () => {
    const w2 = window.open("", "_blank");
    if (!w2) return;
    const items = board.map(q => `<li>${renderKatex(q.a)}</li>`).join("");
    const cells = Array.from({ length: 9 }, () => "<div class='c'></div>").join("");
    w2.document.write(`<!doctype html><html><head><title>A-Level Bingo</title>${pageStyles()}<style>
      body{font-family:system-ui,sans-serif;margin:20mm 16mm}
      h1{font-size:22pt;margin:0 0 3mm}p{margin:0 0 6mm;color:#475569}
      ul{columns:5;list-style:none;padding:0;margin:0 0 10mm;font-size:13pt}li{margin:0 0 5mm}
      .g{display:grid;grid-template-columns:repeat(3,1fr);border:2px solid #1e3a8a;width:150mm;margin:0 auto}
      .c{height:42mm;border:1px solid #1e3a8a}
    </style></head><body><h1>A-Level Bingo</h1>
    <p>Choose 9 of these answers and write them in the grid. Cross one off when you work out its question.</p>
    <ul>${items}</ul><div class="g">${cells}</div></body></html>`);
    w2.document.close(); w2.focus(); window.setTimeout(() => w2.print(), 400);
  };

  const topBtn = "flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-slate-600 hover:bg-white";
  const chip = (on: boolean) => `text-left rounded-xl border p-4 transition-colors ${on ? "border-blue-900 bg-blue-50" : "border-slate-300 bg-white hover:border-sky-400"}`;

  // ── Setup ──────────────────────────────────────────────────────────────────
  if (phase === "setup") {
    return (
      <div className="min-h-screen" style={{ background: PAGE_BG }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-6 pb-24">
          <div className="flex items-center justify-between mb-4">
            <a href="/" className={topBtn}>← Home</a>
            <div className="flex items-center gap-1">
              <button onClick={() => openKey("setup")} className={topBtn}><KeyRound size={18} />Answer key</button>
              <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl text-slate-500 hover:bg-white"><Info size={20} /></button>
            </div>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">A-Level Bingo</h1>
          <p className="text-slate-500 mt-1 mb-6">Choose 9 answers from the board. Work out the questions.</p>

          <h2 className="font-semibold text-slate-900 mb-3">Set</h2>
          <div className="grid gap-3">
            {BINGO_SETS.map(s => (
              <button key={s.id} className={chip(set === s.id)} onClick={() => setSet(s.id)}>
                <div className="font-semibold text-slate-900">{s.name}</div>
                <div className="text-sm text-slate-500">{s.blurb}</div>
              </button>
            ))}
          </div>

          <h2 className="font-semibold text-slate-900 mt-6 mb-3">Bingo is…</h2>
          <div className="grid gap-3">
            {WIN_MODES.map(m => (
              <button key={m.id} className={chip(win === m.id)} onClick={() => setWin(m.id)}>
                <div className="font-semibold text-slate-900">{m.name}</div>
                <div className="text-sm text-slate-500">{m.blurb}</div>
              </button>
            ))}
          </div>

          <h2 className="font-semibold text-slate-900 mt-6 mb-3">Thinking time per question</h2>
          <div className="grid grid-cols-4 gap-2">
            {TIMERS.map(t => (
              <button key={t} className={`${chip(timer === t)} !p-3 text-center font-semibold text-slate-900`} onClick={() => setTimer(t)}>
                {t === 0 ? "Off" : `${t}s`}
              </button>
            ))}
          </div>

          <button onClick={() => buildNew(init.seed && !seed ? init.seed : 0)}
            className="mt-8 w-full rounded-2xl bg-blue-900 text-white font-semibold py-4 text-xl shadow-lift">
            Show the 25 answers
          </button>
        </div>
        {info && <InfoModal infoSections={INFO_SECTIONS} onClose={() => setInfo(false)} />}
      </div>
    );
  }

  // ── Answer key: every question of the chosen set with its answer ───────────
  if (phase === "key") {
    return (
      <div className="min-h-screen" style={{ background: PAGE_BG }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-8 pt-4 pb-12">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setPhase(keyFrom)} className={topBtn}><X size={18} />Close</button>
            <div className="flex gap-1">
              {BINGO_SETS.map(s => (
                <button key={s.id} onClick={() => setSet(s.id)}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-semibold ${set === s.id ? "border-sky-500 bg-sky-50 text-sky-900" : "border-slate-300 bg-white text-slate-500"}`}>
                  Set {s.id}
                </button>
              ))}
            </div>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 mb-4">{BINGO_SETS.find(s => s.id === set)!.name}: answer key</h1>
          <div className="grid gap-3">
            {questionsInSet(set).map((q, i) => (
              <div key={q.id} className="rounded-2xl border border-slate-300 shadow-card bg-white p-4 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <span className="text-slate-400 font-semibold tabular-nums w-6">{i + 1}</span>
                <div className="flex-1 min-w-[16rem]">
                  <div className="text-xs text-slate-400 mb-0.5">{q.topic}</div>
                  <div className="text-slate-900"><InlineMath text={q.q} /></div>
                </div>
                <div className="text-xl font-semibold text-emerald-700"><Ans a={q.a} /></div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4">{QUESTIONS.length} questions across three sets. Every answer in a set is different.</p>
        </div>
      </div>
    );
  }

  // ── Board: all 25 answers, full screen ─────────────────────────────────────
  const boardGrid = (
    <div className={`flex-1 min-h-0 grid gap-2 sm:gap-3 ${phone ? "grid-cols-3 overflow-auto content-start" : "grid-cols-5 grid-rows-5"}`}>
      {board.map((q, i) => {
        const done = revealed.includes(q.id);
        return (
          <div key={q.id}
            className={`relative rounded-2xl border shadow-card flex items-center justify-center text-center font-semibold leading-tight px-2
              ${collapsing ? "ab-out" : "ab-pop"}
              ${done ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-300 bg-white text-slate-800"}`}
            style={{
              animationDelay: collapsing ? `${(i % 5) * 30 + Math.floor(i / 5) * 20}ms` : `${i * 22}ms`,
              fontSize: phone ? "1.1rem" : "clamp(1.1rem, 2.2vw, 2.3rem)",
              minHeight: phone ? 64 : undefined,
            }}>
            <Ans a={q.a} />
            {done && <Check size={18} className="absolute top-2 right-2" />}
          </div>
        );
      })}
    </div>
  );

  if (phase === "board") {
    return (
      <div className="fixed inset-0 z-30 flex flex-col p-3 sm:p-5 gap-3" style={{ background: PAGE_BG }}>
        <style>{CSS}</style>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-lg sm:text-3xl font-semibold text-slate-900 leading-tight">Choose 9 answers</h1>
            <p className="text-sm sm:text-base text-slate-500 truncate">{phone ? `Set ${set}` : `${BINGO_SETS.find(s => s.id === set)!.name}. Write your 9 in a 3×3 grid.`}</p>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={printSheet} data-trusted-click title="Print sheet" className={topBtn}><Printer size={18} />{!phone && "Print"}</button>
            <button onClick={() => openKey("board")} className={topBtn}><KeyRound size={18} />{!phone && "Answer key"}</button>
            <button onClick={() => buildNew(0)} className={topBtn}><RefreshCw size={18} />{!phone && "Reshuffle"}</button>
            <button onClick={() => setPhase("setup")} className={topBtn}><Settings size={18} />{!phone && "Setup"}</button>
            <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl text-slate-500 hover:bg-white"><Info size={20} /></button>
          </div>
        </div>
        {boardGrid}
        <button onClick={startCalling} disabled={collapsing}
          className="rounded-2xl bg-blue-900 text-white font-semibold py-3 sm:py-4 text-xl shadow-lift disabled:opacity-60">
          Start calling
        </button>
        {info && <InfoModal infoSections={INFO_SECTIONS} onClose={() => setInfo(false)} />}
      </div>
    );
  }

  // ── Play: just the question ────────────────────────────────────────────────
  const btn = "flex-1 rounded-2xl font-semibold py-3 sm:py-4 text-lg sm:text-xl";
  const sub = "flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-semibold text-slate-700 border border-slate-300 bg-white hover:bg-slate-50";

  return (
    <div className="fixed inset-0 z-30 flex flex-col p-3 sm:p-6 gap-3" style={{ background: PAGE_BG }}>
      <style>{CSS}</style>
      <div className="flex items-center justify-between">
        <button onClick={() => setPhase("board")} className={topBtn}><Settings size={18} />Board</button>
        <div className="text-slate-500 font-semibold">Bingo: {need.name.toLowerCase()}</div>
        <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl text-slate-500 hover:bg-white"><Info size={20} /></button>
      </div>

      <div className="relative flex-1 min-h-0 rounded-3xl border border-slate-300 shadow-card bg-white flex flex-col p-4 sm:p-6 overflow-hidden">
        {current && !finished && !drawing && (
          <div className="absolute top-4 left-5 text-sm font-semibold text-slate-400">{current.topic}</div>
        )}
        <div className="flex-1 min-h-0 flex items-center justify-center text-center px-2 sm:px-10">
          {finished ? (
            <div className="ab-in">
              <div className="text-3xl sm:text-5xl font-semibold text-slate-900">All {order.length} questions asked</div>
              <div className="mt-6 flex gap-3 justify-center flex-wrap">
                <button onClick={() => beginRound(true)} className="rounded-xl bg-blue-900 text-white font-semibold px-5 py-3">Play again, same board</button>
                <button onClick={() => buildNew(0)} className="rounded-xl border border-slate-300 font-semibold px-5 py-3">Reshuffle</button>
              </div>
            </div>
          ) : drawing ? (
            <div className="text-slate-300 text-3xl font-semibold" aria-label="Drawing the next question">…</div>
          ) : current ? (
            <div key={calls.length} className="ab-in font-semibold text-slate-900 leading-snug"
              style={{ fontSize: phone ? "1.6rem" : "clamp(1.8rem, 3.4vw, 3.6rem)" }}>
              <InlineMath text={current.q} />
            </div>
          ) : null}
        </div>

        {/* The answer has its own reserved row, so revealing it never moves the question. */}
        <div className="shrink-0 flex items-center justify-center" style={{ height: phone ? "4rem" : "6rem" }}>
          {isRevealed && current && !finished && (
            <div key={current.id} className="ab-flip font-semibold text-emerald-700" style={{ fontSize: phone ? "2rem" : "clamp(2.2rem, 4.4vw, 4rem)" }}>
              <Ans a={current.a} />
            </div>
          )}
        </div>

        {timer > 0 && !drawing && !finished && current && !isRevealed && (
          <svg key={`ring-${calls.length}`} className="absolute top-4 right-4" width={64} height={64} viewBox="0 0 64 64">
            <circle cx={32} cy={32} r={28} fill="none" stroke="#e2e8f0" strokeWidth={6} />
            <circle cx={32} cy={32} r={28} fill="none" stroke="#0ea5e9" strokeWidth={6} strokeLinecap="round"
              strokeDasharray={176} transform="rotate(-90 32 32)"
              style={{ animation: `ab-ring ${timer}s linear forwards` }} />
          </svg>
        )}

        <div className="shrink-0 text-center text-xl sm:text-2xl font-semibold text-slate-400 tabular-nums">
          {Math.min(calls.length, order.length)}/{order.length}
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={next} disabled={finished || drawing} className={`${btn} bg-blue-900 text-white disabled:opacity-40`}>
          {calls.length >= order.length ? "Finish" : "Next question"}
        </button>
        <button onClick={reveal} disabled={isRevealed || finished || drawing} className={`${btn} border border-slate-300 bg-white text-slate-800 disabled:opacity-40`}>
          Reveal answer
        </button>
      </div>
      <div className="flex gap-2 justify-center flex-wrap">
        <button onClick={skip} disabled={finished || drawing || calls.length >= order.length} className={`${sub} disabled:opacity-40`}><SkipForward size={18} />Skip for now</button>
        <button onClick={() => setShowBoard(true)} className={sub}><LayoutGrid size={18} />Show board</button>
        <button onClick={() => setClaiming(true)} className={`${sub} !border-emerald-600 !bg-emerald-50 !text-emerald-800`}><Check size={18} />Check bingo</button>
      </div>

      {showBoard && (
        <div className="fixed inset-0 z-40 flex flex-col p-3 sm:p-5 gap-3" style={{ background: PAGE_BG }}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-3xl font-semibold text-slate-900">The 25 answers</h2>
            <button onClick={() => setShowBoard(false)} aria-label="Close" className="p-2 rounded-xl text-slate-500 hover:bg-white"><X size={24} /></button>
          </div>
          {boardGrid}
        </div>
      )}
      {claiming && <Claim board={board} called={called} need={need.count} label={need.name} onClose={() => setClaiming(false)} />}
      {info && <InfoModal infoSections={INFO_SECTIONS} onClose={() => setInfo(false)} />}
    </div>
  );
}

// ── Print helper: KaTeX to HTML for the print window ─────────────────────────

/** The page's own stylesheets (KaTeX's is bundled with them), as absolute links the print window can load. */
const pageStyles = (): string =>
  Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel=stylesheet]")).map(l => `<link rel="stylesheet" href="${l.href}">`).join("");

const renderKatex = (latex: string): string => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const k = (window as any).katex;
  try { return k ? k.renderToString(latex, { displayMode: false, throwOnError: false }) : latex; } catch { return latex; }
};

const CONFETTI = Array.from({ length: 48 }, (_, i) => ({
  left: (i * 37) % 100, delay: ((i * 53) % 100) / 100, dur: 1.8 + ((i * 29) % 15) / 10, hue: (i * 47) % 360,
}));

function Claim({ board, called, need, label, onClose }: {
  board: BingoQuestion[]; called: Set<string>; need: number; label: string; onClose: () => void;
}) {
  const [picked, setPicked] = useState<string[]>([]);
  const result = picked.length === need ? checkClaim(picked, called) : null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3" onClick={onClose}>
      {result?.ok && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
          {CONFETTI.map((c, i) => (
            <span key={i} className="absolute top-0 block w-3 h-5 rounded-sm"
              style={{ left: `${c.left}%`, background: `hsl(${c.hue} 80% 55%)`, animation: `ab-fall ${c.dur}s ${c.delay}s linear both` }} />
          ))}
        </div>
      )}
      <div className="bg-white rounded-2xl shadow-lift w-full max-w-3xl max-h-[92vh] overflow-y-auto p-5" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Check bingo: {label.toLowerCase()}</h2>
            <p className="text-sm text-slate-500">Tick the {need} answers the student is claiming ({picked.length} of {need}).</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {board.map(q => {
            const on = picked.includes(q.id);
            return (
              <button key={q.id}
                onClick={() => setPicked(on ? picked.filter(x => x !== q.id) : picked.length < need ? [...picked, q.id] : picked)}
                className={`rounded-xl border px-2 font-semibold leading-tight ${on ? "border-sky-500 bg-sky-50 text-sky-900" : "border-slate-300 bg-white text-slate-800"}`}
                style={{ minHeight: 52 }}>
                <Ans a={q.a} />
              </button>
            );
          })}
        </div>
        {result && (
          <div className={`mt-4 rounded-xl p-4 flex items-start gap-3 ${result.ok ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
            {result.ok ? <Check size={22} className="mt-0.5" /> : <X size={22} className="mt-0.5" />}
            <div className="font-semibold">
              {result.ok ? "BINGO! Every one of those answers has been asked."
                : `Not yet. Not asked: ${result.missing.length} of those answers.`}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
