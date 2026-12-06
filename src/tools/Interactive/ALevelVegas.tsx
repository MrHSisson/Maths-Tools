import { useMemo, useState } from "react";
import { Info, Settings, Check, X, Minus, Plus, Trophy, RotateCcw } from "lucide-react";
import { InfoModal, InlineMath, MathRenderer, type InfoSection } from "../../shared";
import { useLayoutMode } from "../../shared/layoutMode";
import {
  VEGAS_SETS, DEFAULT_RULES, buildGame, mulberry32, stakeCap, clampStake, settle, standings,
  type VegasQuestion, type Rules,
} from "./ALevelVegasData";

const INFO_SECTIONS: InfoSection[] = [
  {
    title: "How to play", icon: "🎰",
    content: [
      { label: "The pot", detail: "Every group starts with the same pot of play money." },
      { label: "Stake first", detail: "A round starts with just the topic. Each group decides how much to stake on it, from the minimum up to the maximum (or its whole pot if that is smaller), before seeing the question." },
      { label: "Right or wrong", detail: "Show the question and let the groups work. Reveal the answer, then mark each group right or wrong. Right adds the stake to the pot, wrong loses it." },
      { label: "Final round", detail: "The last question can be all-in: groups may stake their whole pot. The richest group at the end wins." },
    ],
  },
  {
    title: "The sets", icon: "📚",
    content: [
      { label: "Set 1: AS Pure", detail: "Quadratics, logs and exponentials, coordinates and circles, trigonometry, differentiation and integration, vectors." },
      { label: "Set 2: A2 Pure", detail: "Proof, functions, transformations, sequences and series, partial fractions and algebraic division, the general binomial expansion, radians, e^x and ln x, the product, quotient and chain rules, implicit differentiation, integration by parts and substitution." },
      { label: "Set 3: Statistics & Mechanics", detail: "AS statistics (data, probability, binomial) and A2 mechanics (projectiles, variable acceleration, moments, friction, forces). g = 9.8." },
      { label: "Mixed", detail: "A random mix of all 75 questions." },
    ],
  },
  {
    title: "Tips", icon: "💡",
    content: [
      { label: "Playing it safe", detail: "A group that always stakes the minimum can't lose much, but it can't win much either. Bet big on topics you are sure of." },
      { label: "Out of money", detail: "A group with an empty pot can still work on the questions but has nothing left to stake." },
    ],
  },
];

const COUNTS = [8, 12, 16, 20];
const GROUP_COUNTS = [2, 3, 4, 5, 6, 7, 8];
const STARTS = [20, 50, 100];
const MINS = [1, 2, 5];
const MAXS = [10, 20, 50];
const LETTERS = "ABCDEFGH";
const DOTS = ["#2563eb", "#dc2626", "#16a34a", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#475569"];

type SetChoice = 0 | 1 | 2 | 3;
const readParams = () => {
  const q = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const num = (k: string) => Number(q.get(k));
  const pick = <T extends number>(k: string, ok: readonly T[], d: T): T => (ok.includes(num(k) as T) ? (num(k) as T) : d);
  const seed = num("seed");
  return {
    set: pick<SetChoice>("set", [0, 1, 2, 3], 0),
    count: pick("n", COUNTS, 12),
    groups: pick("groups", GROUP_COUNTS, 4),
    start: pick("start", STARTS, DEFAULT_RULES.start),
    min: pick("min", MINS, DEFAULT_RULES.min),
    max: pick("max", MAXS, DEFAULT_RULES.max),
    allIn: q.get("allin") !== "0",
    seed: Number.isFinite(seed) && seed > 0 ? seed : 0,
  };
};

const CSS = `
/* Black casino screen: neon yellow titles, gold frames, white text (after the Maths Vegas slides). */
.av-root{background:radial-gradient(ellipse at 50% -15%,#3a2400 0%,#0a0600 45%,#000 75%);color:#fff}
.av-neon{color:#ffff00;text-shadow:0 0 6px rgba(255,255,0,.55),0 0 18px rgba(255,192,0,.5),0 0 38px rgba(255,140,0,.35)}
.av-gold{color:#ffc000}
.av-title{background:linear-gradient(180deg,#ffff66 0%,#ffc000 55%,#ff9d00 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 14px rgba(255,170,0,.55))}
.av-card{background:#000;border:1px solid rgba(255,192,0,.5);border-radius:1.25rem;box-shadow:0 0 0 1px rgba(255,192,0,.12),0 0 26px rgba(255,160,0,.16)}
.av-marquee{position:relative}
.av-marquee::before,.av-marquee::after{content:"";position:absolute;inset:7px;border-radius:inherit;pointer-events:none;border:5px dotted #ffc000}
.av-marquee::before{animation:av-bulbs 1.4s ease-in-out infinite alternate}
.av-marquee::after{inset:7px;border-color:#fff2a8;opacity:.0;animation:av-bulbs 1.4s ease-in-out infinite alternate-reverse}
.av-btn{background:linear-gradient(180deg,#ffe066,#ffc000);color:#1a1000;font-weight:700;box-shadow:0 0 18px rgba(255,192,0,.45)}
.av-btn:disabled{background:#2a2412;color:#8a7a45;box-shadow:none}
.av-ghost{background:#000;border:1px solid rgba(255,192,0,.55);color:#ffc000;font-weight:600}
.av-ghost:hover{background:rgba(255,192,0,.1)}
.av-ghost:disabled{opacity:.3}
.av-opt{border:1px solid rgba(255,192,0,.3);background:#0b0b0b;border-radius:.75rem;color:#fff;transition:all .15s}
.av-opt:hover{border-color:rgba(255,192,0,.8)}
.av-opt.on{border-color:#ffff00;background:rgba(255,192,0,.14);box-shadow:0 0 14px rgba(255,192,0,.4)}
.av-sub{color:#b8a878}
.av-input{background:#0b0b0b;border:1px solid rgba(255,192,0,.3);border-radius:.75rem}
.av-chip{width:3.6rem;height:3.6rem;border-radius:9999px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.15rem;color:#fff;position:relative;box-shadow:0 3px 0 rgba(0,0,0,.6),0 0 14px var(--c)}
.av-chip::before{content:"";position:absolute;inset:.28rem;border-radius:9999px;border:2px dashed rgba(255,255,255,.85)}
.av-tile{background:#050505;border:1px solid rgba(255,192,0,.4);border-radius:1rem;box-shadow:0 0 16px rgba(255,160,0,.1)}
.av-tile.right{border-color:#22c55e;background:rgba(34,197,94,.12);box-shadow:0 0 16px rgba(34,197,94,.35)}
.av-tile.wrong{border-color:#ef4444;background:rgba(239,68,68,.12);box-shadow:0 0 16px rgba(239,68,68,.35)}
@keyframes av-bulbs{0%{opacity:.25}100%{opacity:1}}
@keyframes av-in{0%{opacity:0;transform:translateY(24px) scale(.94)}100%{opacity:1;transform:none}}
@keyframes av-flip{0%{opacity:0;transform:perspective(500px) rotateX(-90deg)}100%{opacity:1;transform:perspective(500px) rotateX(0)}}
@keyframes av-fall{0%{transform:translateY(-10vh) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(720deg);opacity:.9}}
.av-in{animation:av-in .4s both}.av-flip{animation:av-flip .5s both}
@media (prefers-reduced-motion:reduce){.av-marquee::before,.av-marquee::after,.av-in,.av-flip{animation:none}.av-marquee::after{display:none}}
`;

const CONFETTI = Array.from({ length: 48 }, (_, i) => ({
  left: (i * 37) % 100, delay: ((i * 53) % 100) / 100, dur: 1.8 + ((i * 29) % 15) / 10, hue: (i * 47) % 360,
}));

/** An answer: KaTeX at the size of its parent (MathRenderer would otherwise shrink non-fractions to 0.826em). */
const Ans = ({ a }: { a: string }) => <MathRenderer latex={a} style={{ fontSize: "1em" }} />;
const money = (n: number) => (n < 0 ? `−£${-n}` : `£${n}`);

type Phase = "setup" | "play" | "end";
type Step = "stake" | "question" | "answer";

export default function ALevelVegas() {
  const init = useMemo(readParams, []);
  const { phone } = useLayoutMode();

  const [set, setSet] = useState<SetChoice>(init.set);
  const [count, setCount] = useState(init.count);
  const [groupCount, setGroupCount] = useState(init.groups);
  const [names, setNames] = useState<string[]>(() => Array.from({ length: 8 }, (_, i) => `Group ${LETTERS[i]}`));
  const [rules, setRules] = useState<Rules>({ start: init.start, min: init.min, max: init.max, allInFinal: init.allIn });

  const [phase, setPhase] = useState<Phase>("setup");
  const [step, setStep] = useState<Step>("stake");
  const [seed, setSeed] = useState(0);
  const [qs, setQs] = useState<VegasQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [pots, setPots] = useState<number[]>([]);
  const [stakes, setStakes] = useState<number[]>([]);
  const [marks, setMarks] = useState<(boolean | null)[]>([]);
  const [info, setInfo] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);

  const groupNames = names.slice(0, groupCount).map((n, i) => n.trim() || `Group ${LETTERS[i]}`);
  const q = qs[idx];
  const isFinal = idx === qs.length - 1;

  const writeUrl = (s: number) => {
    const p = new URLSearchParams({
      set: String(set), n: String(count), groups: String(groupCount), start: String(rules.start),
      min: String(rules.min), max: String(rules.max), allin: rules.allInFinal ? "1" : "0", seed: String(s),
    });
    window.history.replaceState(null, "", `${window.location.pathname}?${p}`);
  };

  const startGame = (withSeed = 0) => {
    const s = withSeed || Math.floor(Math.random() * 900000) + 100000;
    const list = buildGame(set, count, mulberry32(s));
    const p = Array(groupCount).fill(rules.start);
    setSeed(s); setQs(list); setIdx(0); setPots(p);
    setStakes(p.map(pot => clampStake(5, pot, rules, list.length === 1)));   // start at £5 (never below the minimum)
    setMarks(Array(groupCount).fill(null));
    setStep("stake"); setPhase("play"); setConfirmEnd(false);
    writeUrl(s);
  };

  const setStake = (i: number, v: number) =>
    setStakes(stakes.map((s, k) => (k === i ? clampStake(v, pots[i], rules, isFinal) : s)));
  const mark = (i: number, v: boolean) => setMarks(marks.map((m, k) => (k === i ? (m === v ? null : v) : m)));

  const allMarked = marks.every((m, i) => stakes[i] === 0 || m !== null);

  const finishQuestion = () => {
    const newPots = settle(pots, stakes.map((s, i) => (marks[i] === null ? 0 : s)), marks);
    setPots(newPots);
    if (isFinal) { setPhase("end"); return; }
    const nextFinal = idx + 1 === qs.length - 1;
    setStakes(newPots.map((p, i) => clampStake(stakes[i], p, rules, nextFinal)));
    setMarks(Array(groupCount).fill(null));
    setIdx(idx + 1); setStep("stake");
  };

  const topBtn = "flex items-center gap-2 px-3 py-2 rounded-xl font-semibold av-gold hover:bg-white/10";
  const chip = (on: boolean) => `av-opt text-left p-3 ${on ? "on" : ""}`;
  const small = (on: boolean) => `${chip(on)} !text-center font-semibold text-white`;

  // ── Setup ──────────────────────────────────────────────────────────────────
  if (phase === "setup") {
    const heading = (t: string) => <h2 className="av-neon text-lg font-semibold mt-7 mb-3">{t}</h2>;
    const smallestStake = money(rules.min);
    return (
      <div className="min-h-screen av-root">
        <style>{CSS}</style>
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-6 pb-24">
          <div className="flex items-center justify-between mb-4">
            <a href="/" className={topBtn}>← Home</a>
            <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl av-gold hover:bg-white/10"><Info size={20} /></button>
          </div>

          <div className="av-card av-marquee text-center px-6 py-10 sm:py-12">
            <h1 className="av-title text-5xl sm:text-7xl font-extrabold tracking-tight">A-Level Vegas</h1>
            <p className="text-white/90 mt-5 text-base sm:text-lg leading-relaxed">
              Groups of 2 to {GROUP_COUNTS[GROUP_COUNTS.length - 1]}<br />
              Each group starts with {money(rules.start)}<br />
              Each question you must decide your stake<br />
              (Min {smallestStake}, Max {money(rules.max)})<br />
              Then answer the question.<br />
              Get it right, we add your stake to your pot.<br />
              Get it wrong, you lose your stake.
            </p>
          </div>

          {heading("Questions from")}
          <div className="grid gap-2 sm:grid-cols-2">
            {([0, 1, 2, 3] as const).map(v => (
              <button key={v} className={chip(set === v)} onClick={() => setSet(v)}>
                <div className="font-semibold text-white">{v === 0 ? "Mixed: all three sets" : VEGAS_SETS[v - 1].name}</div>
                <div className="text-sm av-sub">{v === 0 ? "A random mix of all 75 questions" : VEGAS_SETS[v - 1].blurb}</div>
              </button>
            ))}
          </div>

          {heading("Number of questions")}
          <div className="grid grid-cols-4 gap-2">
            {COUNTS.map(c => <button key={c} className={small(count === c)} onClick={() => setCount(c)}>{c}</button>)}
          </div>

          {heading("Groups")}
          <div className="grid grid-cols-7 gap-2">
            {GROUP_COUNTS.map(c => <button key={c} className={small(groupCount === c)} onClick={() => setGroupCount(c)}>{c}</button>)}
          </div>
          <div className="grid gap-2 sm:grid-cols-2 mt-3">
            {Array.from({ length: groupCount }, (_, i) => (
              <label key={i} className="flex items-center gap-2 av-input px-3 py-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: DOTS[i], boxShadow: `0 0 8px ${DOTS[i]}` }} />
                <input value={names[i]} maxLength={20} onChange={e => setNames(names.map((n, k) => (k === i ? e.target.value : n)))}
                  aria-label={`Name of group ${i + 1}`} className="outline-none w-full bg-transparent font-semibold text-white" />
              </label>
            ))}
          </div>

          {heading("Starting pot")}
          <div className="grid grid-cols-3 gap-2">
            {STARTS.map(v => <button key={v} className={small(rules.start === v)} onClick={() => setRules({ ...rules, start: v })}>£{v}</button>)}
          </div>
          {heading("Smallest stake")}
          <div className="grid grid-cols-3 gap-2">
            {MINS.map(v => <button key={v} className={small(rules.min === v)} onClick={() => setRules({ ...rules, min: v })}>£{v}</button>)}
          </div>
          {heading("Biggest stake")}
          <div className="grid grid-cols-3 gap-2">
            {MAXS.map(v => <button key={v} className={small(rules.max === v)} onClick={() => setRules({ ...rules, max: v })}>£{v}</button>)}
          </div>
          {heading("Final round")}
          <div className="grid gap-2 sm:grid-cols-2">
            <button className={chip(rules.allInFinal)} onClick={() => setRules({ ...rules, allInFinal: true })}>
              <div className="font-semibold text-white">All in</div><div className="text-sm av-sub">Groups may stake their whole pot</div>
            </button>
            <button className={chip(!rules.allInFinal)} onClick={() => setRules({ ...rules, allInFinal: false })}>
              <div className="font-semibold text-white">Normal stakes</div><div className="text-sm av-sub">The same limits as every other round</div>
            </button>
          </div>

          <button onClick={() => startGame(init.seed && !seed ? init.seed : 0)}
            className="av-btn mt-9 w-full rounded-2xl py-4 text-xl sm:text-2xl">
            Deal the first round
          </button>
        </div>
        {info && <InfoModal infoSections={INFO_SECTIONS} onClose={() => setInfo(false)} />}
      </div>
    );
  }

  // ── End: the final standings ───────────────────────────────────────────────
  if (phase === "end") {
    const table = standings(groupNames, pots, rules.start);
    const top = table[0].pot;
    const winners = table.filter(t => t.pot === top);
    return (
      <div className="min-h-screen av-root">
        <style>{CSS}</style>
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
          {CONFETTI.map((c, i) => (
            <span key={i} className="absolute top-0 block w-3 h-5 rounded-sm"
              style={{ left: `${c.left}%`, background: `hsl(${c.hue % 70 + 20} 100% 55%)`, animation: `av-fall ${c.dur}s ${c.delay}s linear both` }} />
          ))}
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-8 pt-10 pb-16">
          <div className="text-center av-in">
            <Trophy size={64} className="mx-auto" style={{ color: "#ffc000", filter: "drop-shadow(0 0 14px rgba(255,170,0,.8))" }} />
            <h1 className="av-neon text-3xl sm:text-5xl font-extrabold mt-3">
              {winners.length === 1 ? `${winners[0].name} wins!` : `${winners.map(w => w.name).join(" and ")} tie!`}
            </h1>
            <p className="av-sub mt-2">after {qs.length} questions</p>
          </div>
          <div className="grid gap-3 mt-8">
            {table.map((t, rank) => (
              <div key={t.index} className="av-in av-card p-4 flex items-center gap-4" style={{ animationDelay: `${rank * 80}ms` }}>
                <span className="text-2xl font-extrabold av-gold w-8 tabular-nums">{rank + 1}</span>
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: DOTS[t.index], boxShadow: `0 0 8px ${DOTS[t.index]}` }} />
                <span className="flex-1 font-semibold text-white text-lg">{t.name}</span>
                <span className={`text-sm font-semibold ${t.winnings >= 0 ? "text-emerald-400" : "text-rose-400"}`}>{t.winnings >= 0 ? "+" : ""}{money(t.winnings)}</span>
                <span className="av-neon text-2xl font-extrabold tabular-nums">{money(t.pot)}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3 justify-center flex-wrap">
            <button onClick={() => startGame(0)} className="av-btn flex items-center gap-2 rounded-xl px-5 py-3"><RotateCcw size={18} />Play again</button>
            <button onClick={() => setPhase("setup")} className="av-ghost flex items-center gap-2 rounded-xl px-5 py-3"><Settings size={18} />Setup</button>
          </div>
        </div>
      </div>
    );
  }

  // ── Play ───────────────────────────────────────────────────────────────────
  const btn = "flex-1 rounded-2xl font-semibold py-3 sm:py-4 text-lg sm:text-xl";
  const stepper = "w-11 h-11 rounded-full av-ghost flex items-center justify-center active:scale-95";

  return (
    <div className="fixed inset-0 z-30 flex flex-col p-3 sm:p-5 gap-3 av-root">
      <style>{CSS}</style>
      <div className="flex items-center justify-between">
        <button onClick={() => setConfirmEnd(true)} className={topBtn}><Settings size={18} />{!phone && "End game"}</button>
        <div className="font-semibold">
          {isFinal ? <span className="av-neon">Final round</span> : <span className="av-sub">Question {idx + 1} of {qs.length}</span>}
        </div>
        <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl av-gold hover:bg-white/10"><Info size={20} /></button>
      </div>

      <div className="av-card av-marquee relative flex-1 min-h-0 flex flex-col items-center justify-center text-center px-6 py-6 sm:px-10 overflow-auto">
        {step === "stake" && (
          <div key={`t${idx}`} className="av-in">
            <div className="av-neon font-extrabold" style={{ fontSize: phone ? "2.2rem" : "clamp(2.6rem, 6vw, 5.5rem)" }}>{q.topic}</div>
            <p className="text-white/80 mt-4 text-base sm:text-xl">
              {isFinal && rules.allInFinal ? "Final round: stake as much as your whole pot." : `Decide your stake: min ${money(rules.min)}, max ${money(rules.max)}.`}
            </p>
          </div>
        )}
        {step !== "stake" && (
          <>
            <div className="av-neon font-extrabold mb-3" style={{ fontSize: phone ? "1.2rem" : "clamp(1.3rem, 2.2vw, 2rem)" }}>{q.topic}</div>
            <div key={`q${idx}`} className="av-in font-semibold text-white leading-snug"
              style={{ fontSize: phone ? "1.5rem" : "clamp(1.7rem, 3.2vw, 3.4rem)" }}>
              <InlineMath text={q.q} />
            </div>
            <div className="shrink-0 flex flex-col items-center justify-center mt-5" style={{ minHeight: phone ? "5rem" : "7.5rem" }}>
              {step === "answer" && (
                <div key={q.id} className="av-flip">
                  <div className="av-neon font-extrabold" style={{ fontSize: phone ? "1.2rem" : "clamp(1.3rem, 2.2vw, 2rem)" }}>Answer:</div>
                  <div className="font-semibold text-white mt-1" style={{ fontSize: phone ? "2rem" : "clamp(2.2rem, 4.2vw, 3.8rem)" }}>
                    <Ans a={q.a} />
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* One tile per group: the pot, then the stake (before the question) or right / wrong (after the answer). */}
      <div className={`grid gap-2 shrink-0 ${phone ? "grid-cols-2 max-h-[36vh] overflow-auto" : groupCount <= 4 ? "grid-flow-col auto-cols-fr" : "grid-cols-4"}`}>
        {pots.map((pot, i) => {
          const out = pot <= 0;
          const cap = stakeCap(pot, rules, isFinal);
          const chipStyle = { "--c": DOTS[i], background: `radial-gradient(circle at 35% 30%, ${DOTS[i]}, ${DOTS[i]}cc 60%, #000 140%)` } as React.CSSProperties;
          return (
            <div key={i} className={`av-tile p-3 ${marks[i] === true ? "right" : marks[i] === false ? "wrong" : ""}`}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: DOTS[i], boxShadow: `0 0 8px ${DOTS[i]}` }} />
                <span className="font-semibold text-white truncate">{groupNames[i]}</span>
                <span className="ml-auto av-neon text-xl font-extrabold tabular-nums">{money(pot)}</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-2">
                {out ? (
                  <span className="text-sm av-sub py-3">Out of money</span>
                ) : step === "stake" ? (
                  <>
                    <button className={stepper} aria-label="Lower stake" disabled={stakes[i] <= Math.min(rules.min, pot)} onClick={() => setStake(i, stakes[i] - 1)}><Minus size={18} /></button>
                    <div className="av-chip tabular-nums" style={chipStyle} aria-label={`Stake ${money(stakes[i])}`}>{money(stakes[i])}</div>
                    <button className={stepper} aria-label="Raise stake" disabled={stakes[i] >= cap} onClick={() => setStake(i, stakes[i] + 1)}><Plus size={18} /></button>
                    <button className="av-ghost px-2 h-11 rounded-xl text-sm" onClick={() => setStake(i, cap)}>{isFinal && rules.allInFinal ? "All in" : "Max"}</button>
                  </>
                ) : step === "question" ? (
                  <div className="av-chip tabular-nums" style={chipStyle} aria-label={`Staked ${money(stakes[i])}`}>{money(stakes[i])}</div>
                ) : (
                  <>
                    <button onClick={() => mark(i, true)} aria-label={`${groupNames[i]} right`} className={`flex-1 h-11 rounded-xl border font-semibold flex items-center justify-center gap-1 ${marks[i] === true ? "bg-emerald-500 border-emerald-400 text-black" : "border-emerald-500/60 bg-black text-emerald-400"}`}><Check size={18} />+{money(stakes[i])}</button>
                    <button onClick={() => mark(i, false)} aria-label={`${groupNames[i]} wrong`} className={`flex-1 h-11 rounded-xl border font-semibold flex items-center justify-center gap-1 ${marks[i] === false ? "bg-rose-500 border-rose-400 text-black" : "border-rose-500/60 bg-black text-rose-400"}`}><X size={18} />−{money(stakes[i])}</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        {step === "stake" && <button onClick={() => setStep("question")} className={`${btn} av-btn`}>Show the question</button>}
        {step === "question" && (
          <>
            <button onClick={() => setStep("stake")} className={`${btn} av-ghost !flex-none px-5`}>Change stakes</button>
            <button onClick={() => setStep("answer")} className={`${btn} av-btn`}>Reveal the answer</button>
          </>
        )}
        {step === "answer" && (
          <button onClick={finishQuestion} disabled={!allMarked} className={`${btn} av-btn`}>
            {allMarked ? (isFinal ? "Final standings" : "Next question") : "Mark every group right or wrong"}
          </button>
        )}
      </div>

      {confirmEnd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3" onClick={() => setConfirmEnd(false)}>
          <div className="av-card w-full max-w-md p-5" onClick={e => e.stopPropagation()}>
            <h2 className="av-neon text-xl font-semibold">End the game?</h2>
            <p className="av-sub mt-1">Show the standings now, or go back to setup and lose the pots.</p>
            <div className="mt-4 flex gap-2 flex-wrap justify-end">
              <button onClick={() => setConfirmEnd(false)} className="av-ghost rounded-xl px-4 py-2">Keep playing</button>
              <button onClick={() => { setConfirmEnd(false); setPhase("setup"); }} className="av-ghost rounded-xl px-4 py-2">Setup</button>
              <button onClick={() => { setConfirmEnd(false); setPhase("end"); }} className="av-btn rounded-xl px-4 py-2">Show standings</button>
            </div>
          </div>
        </div>
      )}
      {info && <InfoModal infoSections={INFO_SECTIONS} onClose={() => setInfo(false)} />}
    </div>
  );
}
