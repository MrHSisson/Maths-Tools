import { useMemo, useState } from "react";
import { Info, Settings, Check, X, Minus, Plus, Trophy, RotateCcw } from "lucide-react";
import { InfoModal, InlineMath, MathRenderer, type InfoSection } from "../../shared";
import { useLayoutMode } from "../../shared/layoutMode";
import { PAGE_BG } from "../../shared/colors";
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
@keyframes av-in{0%{opacity:0;transform:translateY(24px) scale(.94)}100%{opacity:1;transform:none}}
@keyframes av-flip{0%{opacity:0;transform:perspective(500px) rotateX(-90deg)}100%{opacity:1;transform:perspective(500px) rotateX(0)}}
@keyframes av-fall{0%{transform:translateY(-10vh) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(720deg);opacity:.9}}
.av-in{animation:av-in .4s both}.av-flip{animation:av-flip .5s both}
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

  const topBtn = "flex items-center gap-2 px-3 py-2 rounded-xl font-semibold text-slate-600 hover:bg-white";
  const chip = (on: boolean) => `text-left rounded-xl border p-3 transition-colors ${on ? "border-blue-900 bg-blue-50" : "border-slate-300 bg-white hover:border-sky-400"}`;
  const small = (on: boolean) => `${chip(on)} !text-center font-semibold text-slate-900`;

  // ── Setup ──────────────────────────────────────────────────────────────────
  if (phase === "setup") {
    const rulesLabel = (t: string) => <h2 className="font-semibold text-slate-900 mt-6 mb-3">{t}</h2>;
    return (
      <div className="min-h-screen" style={{ background: PAGE_BG }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-6 pb-24">
          <div className="flex items-center justify-between mb-4">
            <a href="/" className={topBtn}>← Home</a>
            <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl text-slate-500 hover:bg-white"><Info size={20} /></button>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">A-Level Vegas</h1>
          <p className="text-slate-500 mt-1">Stake your money, then answer the question. Right wins the stake, wrong loses it.</p>

          {rulesLabel("Questions from")}
          <div className="grid gap-2 sm:grid-cols-2">
            {([0, 1, 2, 3] as const).map(v => (
              <button key={v} className={chip(set === v)} onClick={() => setSet(v)}>
                <div className="font-semibold text-slate-900">{v === 0 ? "Mixed: all three sets" : VEGAS_SETS[v - 1].name}</div>
                <div className="text-sm text-slate-500">{v === 0 ? "A random mix of all 75 questions" : VEGAS_SETS[v - 1].blurb}</div>
              </button>
            ))}
          </div>

          {rulesLabel("Number of questions")}
          <div className="grid grid-cols-4 gap-2">
            {COUNTS.map(c => <button key={c} className={small(count === c)} onClick={() => setCount(c)}>{c}</button>)}
          </div>

          {rulesLabel("Groups")}
          <div className="grid grid-cols-7 gap-2">
            {GROUP_COUNTS.map(c => <button key={c} className={small(groupCount === c)} onClick={() => setGroupCount(c)}>{c}</button>)}
          </div>
          <div className="grid gap-2 sm:grid-cols-2 mt-3">
            {Array.from({ length: groupCount }, (_, i) => (
              <label key={i} className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: DOTS[i] }} />
                <input value={names[i]} maxLength={20} onChange={e => setNames(names.map((n, k) => (k === i ? e.target.value : n)))}
                  aria-label={`Name of group ${i + 1}`} className="outline-none w-full bg-transparent font-semibold text-slate-800" />
              </label>
            ))}
          </div>

          {rulesLabel("Starting pot")}
          <div className="grid grid-cols-3 gap-2">
            {STARTS.map(v => <button key={v} className={small(rules.start === v)} onClick={() => setRules({ ...rules, start: v })}>£{v}</button>)}
          </div>
          {rulesLabel("Smallest stake")}
          <div className="grid grid-cols-3 gap-2">
            {MINS.map(v => <button key={v} className={small(rules.min === v)} onClick={() => setRules({ ...rules, min: v })}>£{v}</button>)}
          </div>
          {rulesLabel("Biggest stake")}
          <div className="grid grid-cols-3 gap-2">
            {MAXS.map(v => <button key={v} className={small(rules.max === v)} onClick={() => setRules({ ...rules, max: v })}>£{v}</button>)}
          </div>
          {rulesLabel("Final round")}
          <div className="grid gap-2 sm:grid-cols-2">
            <button className={chip(rules.allInFinal)} onClick={() => setRules({ ...rules, allInFinal: true })}>
              <div className="font-semibold text-slate-900">All in</div><div className="text-sm text-slate-500">Groups may stake their whole pot</div>
            </button>
            <button className={chip(!rules.allInFinal)} onClick={() => setRules({ ...rules, allInFinal: false })}>
              <div className="font-semibold text-slate-900">Normal stakes</div><div className="text-sm text-slate-500">The same limits as every other round</div>
            </button>
          </div>

          <button onClick={() => startGame(init.seed && !seed ? init.seed : 0)}
            className="mt-8 w-full rounded-2xl bg-blue-900 text-white font-semibold py-4 text-xl shadow-lift">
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
      <div className="min-h-screen" style={{ background: PAGE_BG }}>
        <style>{CSS}</style>
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
          {CONFETTI.map((c, i) => (
            <span key={i} className="absolute top-0 block w-3 h-5 rounded-sm"
              style={{ left: `${c.left}%`, background: `hsl(${c.hue} 80% 55%)`, animation: `av-fall ${c.dur}s ${c.delay}s linear both` }} />
          ))}
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-8 pt-10 pb-16">
          <div className="text-center av-in">
            <Trophy size={56} className="mx-auto text-amber-500" />
            <h1 className="text-3xl sm:text-5xl font-semibold text-slate-900 mt-3">
              {winners.length === 1 ? `${winners[0].name} wins!` : `${winners.map(w => w.name).join(" and ")} tie!`}
            </h1>
            <p className="text-slate-500 mt-2">after {qs.length} questions</p>
          </div>
          <div className="grid gap-3 mt-8">
            {table.map((t, rank) => (
              <div key={t.index} className="av-in rounded-2xl border border-slate-300 shadow-card bg-white p-4 flex items-center gap-4" style={{ animationDelay: `${rank * 80}ms` }}>
                <span className="text-2xl font-semibold text-slate-300 w-8 tabular-nums">{rank + 1}</span>
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: DOTS[t.index] }} />
                <span className="flex-1 font-semibold text-slate-900 text-lg">{t.name}</span>
                <span className={`text-sm font-semibold ${t.winnings >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{t.winnings >= 0 ? "+" : ""}{money(t.winnings)}</span>
                <span className="text-2xl font-semibold text-slate-900 tabular-nums">{money(t.pot)}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3 justify-center flex-wrap">
            <button onClick={() => startGame(0)} className="flex items-center gap-2 rounded-xl bg-blue-900 text-white font-semibold px-5 py-3"><RotateCcw size={18} />Play again</button>
            <button onClick={() => setPhase("setup")} className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white font-semibold px-5 py-3"><Settings size={18} />Setup</button>
          </div>
        </div>
      </div>
    );
  }

  // ── Play ───────────────────────────────────────────────────────────────────
  const btn = "flex-1 rounded-2xl font-semibold py-3 sm:py-4 text-lg sm:text-xl disabled:opacity-40";
  const stepper = "w-11 h-11 rounded-xl border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 disabled:opacity-30";

  return (
    <div className="fixed inset-0 z-30 flex flex-col p-3 sm:p-5 gap-3" style={{ background: PAGE_BG }}>
      <style>{CSS}</style>
      <div className="flex items-center justify-between">
        <button onClick={() => setConfirmEnd(true)} className={topBtn}><Settings size={18} />{!phone && "End game"}</button>
        <div className="text-slate-500 font-semibold">
          {isFinal ? <span className="text-amber-600">Final round</span> : `Question ${idx + 1} of ${qs.length}`}
        </div>
        <button onClick={() => setInfo(true)} aria-label="Information" className="p-2 rounded-xl text-slate-500 hover:bg-white"><Info size={20} /></button>
      </div>

      <div className="relative flex-1 min-h-0 rounded-3xl border border-slate-300 shadow-card bg-white flex flex-col items-center justify-center text-center p-4 sm:p-6 overflow-auto">
        {step === "stake" && (
          <div key={`t${idx}`} className="av-in">
            <div className="text-sm sm:text-base font-semibold uppercase tracking-wide text-slate-400">Topic</div>
            <div className="font-semibold text-slate-900 mt-1" style={{ fontSize: phone ? "2rem" : "clamp(2.2rem, 5vw, 4.5rem)" }}>{q.topic}</div>
            <p className="text-slate-500 mt-3 text-base sm:text-lg">
              {isFinal && rules.allInFinal ? "Final round: stake as much as your whole pot." : `Stake ${money(rules.min)} to ${money(rules.max)} before you see the question.`}
            </p>
          </div>
        )}
        {step !== "stake" && (
          <>
            <div className="text-sm font-semibold text-slate-400 mb-2">{q.topic}</div>
            <div key={`q${idx}`} className="av-in font-semibold text-slate-900 leading-snug"
              style={{ fontSize: phone ? "1.5rem" : "clamp(1.7rem, 3.2vw, 3.4rem)" }}>
              <InlineMath text={q.q} />
            </div>
            <div className="shrink-0 flex items-center justify-center mt-4" style={{ minHeight: phone ? "3.5rem" : "5rem" }}>
              {step === "answer" && (
                <div key={q.id} className="av-flip font-semibold text-emerald-700" style={{ fontSize: phone ? "2rem" : "clamp(2.2rem, 4.2vw, 3.8rem)" }}>
                  <Ans a={q.a} />
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* One tile per group: the pot, then the stake (before the question) or right / wrong (after the answer). */}
      <div className={`grid gap-2 shrink-0 ${phone ? "grid-cols-2 max-h-[34vh] overflow-auto" : groupCount <= 4 ? "grid-flow-col auto-cols-fr" : "grid-cols-4"}`}>
        {pots.map((pot, i) => {
          const out = pot <= 0;
          const cap = stakeCap(pot, rules, isFinal);
          return (
            <div key={i} className={`rounded-2xl border bg-white p-3 shadow-card ${marks[i] === true ? "border-emerald-500 bg-emerald-50" : marks[i] === false ? "border-rose-400 bg-rose-50" : "border-slate-300"}`}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ background: DOTS[i] }} />
                <span className="font-semibold text-slate-800 truncate">{groupNames[i]}</span>
                <span className="ml-auto text-xl font-semibold text-slate-900 tabular-nums">{money(pot)}</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-2">
                {out ? (
                  <span className="text-sm text-slate-400 py-2">Out of money</span>
                ) : step === "stake" ? (
                  <>
                    <button className={stepper} aria-label="Lower stake" disabled={stakes[i] <= Math.min(rules.min, pot)} onClick={() => setStake(i, stakes[i] - 1)}><Minus size={18} /></button>
                    <div className="min-w-[4rem] text-center text-xl font-semibold text-blue-900 tabular-nums">{money(stakes[i])}</div>
                    <button className={stepper} aria-label="Raise stake" disabled={stakes[i] >= cap} onClick={() => setStake(i, stakes[i] + 1)}><Plus size={18} /></button>
                    <button className="px-2 h-11 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50" onClick={() => setStake(i, cap)}>{isFinal && rules.allInFinal ? "All in" : "Max"}</button>
                  </>
                ) : step === "question" ? (
                  <div className="text-lg font-semibold text-blue-900 py-1">Staked {money(stakes[i])}</div>
                ) : (
                  <>
                    <button onClick={() => mark(i, true)} aria-label={`${groupNames[i]} right`} className={`flex-1 h-11 rounded-xl border font-semibold flex items-center justify-center gap-1 ${marks[i] === true ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-300 bg-white text-emerald-700"}`}><Check size={18} />+{money(stakes[i])}</button>
                    <button onClick={() => mark(i, false)} aria-label={`${groupNames[i]} wrong`} className={`flex-1 h-11 rounded-xl border font-semibold flex items-center justify-center gap-1 ${marks[i] === false ? "bg-rose-600 border-rose-600 text-white" : "border-slate-300 bg-white text-rose-700"}`}><X size={18} />−{money(stakes[i])}</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3">
        {step === "stake" && <button onClick={() => setStep("question")} className={`${btn} bg-blue-900 text-white`}>Show the question</button>}
        {step === "question" && (
          <>
            <button onClick={() => setStep("stake")} className={`${btn} border border-slate-300 bg-white text-slate-800 !flex-none px-5`}>Change stakes</button>
            <button onClick={() => setStep("answer")} className={`${btn} bg-blue-900 text-white`}>Reveal the answer</button>
          </>
        )}
        {step === "answer" && (
          <button onClick={finishQuestion} disabled={!allMarked} className={`${btn} bg-blue-900 text-white`}>
            {allMarked ? (isFinal ? "Final standings" : "Next question") : "Mark every group right or wrong"}
          </button>
        )}
      </div>

      {confirmEnd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3" onClick={() => setConfirmEnd(false)}>
          <div className="bg-white rounded-2xl shadow-lift w-full max-w-md p-5" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-semibold text-slate-900">End the game?</h2>
            <p className="text-slate-500 mt-1">Show the standings now, or go back to setup and lose the pots.</p>
            <div className="mt-4 flex gap-2 flex-wrap justify-end">
              <button onClick={() => setConfirmEnd(false)} className="rounded-xl border border-slate-300 px-4 py-2 font-semibold">Keep playing</button>
              <button onClick={() => { setConfirmEnd(false); setPhase("setup"); }} className="rounded-xl border border-slate-300 px-4 py-2 font-semibold">Setup</button>
              <button onClick={() => { setConfirmEnd(false); setPhase("end"); }} className="rounded-xl bg-blue-900 text-white px-4 py-2 font-semibold">Show standings</button>
            </div>
          </div>
        </div>
      )}
      {info && <InfoModal infoSections={INFO_SECTIONS} onClose={() => setInfo(false)} />}
    </div>
  );
}
