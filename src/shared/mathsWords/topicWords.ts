// Unit packs for Maths Words Bingo (no React). A unit pack is a unit's worth of bingo words: the board
// holds ANSWERS (words, numbers, expressions) and each clue is a hint. One word per answer, so a board
// can never hold two questions with the same answer. Several clues per answer give a different hint each round.
import type { Clue, Level, PackId, Pic, RawWord } from "./words";
import type { TopicId } from "./topics";

// Each hint can carry its own level: the same answer can be asked an easy way and a hard way.
const def = (s: string, lv?: Level): Clue => ({ k: "def", s, ...(lv ? { lv } : {}) });
const sym = (s: string, lv?: Level): Clue => ({ k: "sym", s, ...(lv ? { lv } : {}) });
const pic = (p: Pic, lv?: Level): Clue => ({ k: "pic", p, ...(lv ? { lv } : {}) });
const S: Level = "support", C: Level = "core", X: Level = "stretch";

const NB = " "; // narrow no-break space: thousands separator that never wraps
const fmtInt = (n: number): string => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB) : String(n));
const minus = (s: string) => s.replace(/-/g, "−");
const slug = (s: string) =>
  s.toLowerCase().replace(/</g, "lt").replace(/>/g, "gt").replace(/=/g, "eq").replace(/−/g, "neg").replace(/²/g, "sq").replace(/³/g, "cu").replace(/×/g, "x").replace(/\./g, "p")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const ORD = (k: number) => `${k}${k % 100 >= 11 && k % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][k % 10] ?? "th"}`;

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
export const isPrime = (n: number): boolean => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
export const primeFactors = (n: number): number[] => { const out: number[] = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out; };
const factorsOf = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1).filter(f => n % f === 0);

/** Decimals as integers in ten-thousandths, so sums are exact. */
const toInt = (s: string) => Math.round(parseFloat(s) * 1e4);
const fromInt = (n: number) => (n / 1e4).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");

/** Collects clues under their answer: the same answer asked in several ways is ONE word. */
function bank(pack: PackId) {
  const m = new Map<string, RawWord>();
  let tp: TopicId | undefined; // the lesson topic stamped on every clue added until it is changed
  const add = (answer: string, clue: Clue, tex?: string) => {
    const id = `${pack}-${slug(answer)}`;
    const w = m.get(id) ?? { id, word: answer, pack, clues: [], ...(tex ? { tex } : {}) };
    const next = tp && !clue.tp ? { ...clue, tp } : clue;
    if (!w.clues.some(c => JSON.stringify(c) === JSON.stringify(next))) w.clues.push(next);
    m.set(id, w);
  };
  return { add, topic: (t?: TopicId) => { tp = t; }, words: () => [...m.values()] };
}

/** A small fixed sequence, so the generated questions are the same every time the page loads. */
const lcg = (seed: number) => { let a = seed >>> 0; return () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return a / 4294967296; }; };
const int = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
/** n values from a generator that may refuse (null), in a fixed order. */
function take<T>(seed: number, n: number, gen: (r: () => number) => T | null): T[] {
  const r = lcg(seed), out: T[] = [];
  for (let guard = 0; out.length < n && guard < 20000; guard++) { const v = gen(r); if (v) out.push(v); }
  return out;
}

// ── The four operations: one pack each ──────────────────────────────────────

/** Support: the 2 to 5 tables. Core: up to 10. Stretch: the 11 and 12 tables. */
const lvT = (x: number, y: number): Level => (Math.max(x, y) <= 5 ? S : Math.max(x, y) <= 10 ? C : X);

function tables(): RawWord[] {
  const b = bank("tables");
  for (let a = 2; a <= 12; a++) for (let c = 2; c <= 12; c++) {
    b.add(String(a * c), sym(`${a} \\times ${c}`, lvT(a, c)));
    b.add(String(a * c), def(`${a} multiplied by ${c}`, lvT(a, c)));
  }
  return b.words();
}

const DEC_ADD = [["3.4", "2.15"], ["0.7", "0.45"], ["12.5", "7.75"], ["0.08", "0.9"], ["4.6", "3.7"], ["1.25", "2.5"], ["9.99", "0.01"], ["6.3", "0.58"], ["15.4", "2.26"], ["2.5", "3.5"]] as const;
const DEC_SUB = [["5.6", "2.35"], ["8.2", "3.75"], ["10", "4.6"], ["12.5", "7.85"], ["6.04", "2.9"], ["3.2", "0.45"], ["9.1", "6.28"], ["20", "0.75"], ["15.3", "8.46"], ["7", "3.125"]] as const;
const dpOf = (s: string) => (s.split(".")[1] ?? "").length;
const decLevel = (x: string, y: string): Level => (Math.max(dpOf(x), dpOf(y)) <= 1 ? S : Math.max(dpOf(x), dpOf(y)) <= 2 ? C : X);

function addition(): RawWord[] {
  const b = bank("add");
  const ask = (x: number, y: number, lv: Level) => { b.add(String(x + y), sym(`${x} + ${y}`, lv)); b.add(String(x + y), def(`The sum of ${x} and ${y}`, lv)); };
  // Support: two 2-digit numbers, no carrying. Core: carrying, then a 3-digit and a 2-digit. Stretch: two 3-digit numbers that carry.
  take(11, 22, r => { const x = int(r, 11, 48), y = int(r, 11, 48); return x % 10 + y % 10 <= 9 ? [x, y] as const : null; }).forEach(([x, y]) => ask(x, y, S));
  take(12, 22, r => { const x = int(r, 15, 98), y = int(r, 15, 98); return x % 10 + y % 10 >= 10 ? [x, y] as const : null; }).forEach(([x, y]) => ask(x, y, C));
  take(13, 10, r => { const x = int(r, 100, 899), y = int(r, 12, 98); return [x, y] as const; }).forEach(([x, y]) => ask(x, y, C));
  take(14, 20, r => { const x = int(r, 100, 899), y = int(r, 100, 899); return x % 10 + y % 10 >= 10 ? [x, y] as const : null; }).forEach(([x, y]) => ask(x, y, X));
  b.topic("decimals-add-sub");
  DEC_ADD.forEach(([x, y]) => { b.add(fromInt(toInt(x) + toInt(y)), sym(`${x} + ${y}`, decLevel(x, y))); b.add(fromInt(toInt(x) + toInt(y)), def(`The sum of ${x} and ${y}`, decLevel(x, y))); });
  b.add(fromInt(toInt("0.5") + toInt("0.25") + toInt("0.125")), sym("0.5 + 0.25 + 0.125", X));
  return b.words();
}

function subtraction(): RawWord[] {
  const b = bank("sub");
  const ask = (x: number, y: number, lv: Level) => { b.add(String(x - y), sym(`${x} - ${y}`, lv)); b.add(String(x - y), def(`The difference between ${x} and ${y}`, lv)); };
  // Support: 2-digit numbers, nothing to exchange. Core: exchanging, then a 3-digit take away a 2-digit. Stretch: two 3-digit numbers that exchange.
  take(21, 22, r => { const x = int(r, 30, 99), y = int(r, 11, 60); return x % 10 >= y % 10 && x - y >= 11 ? [x, y] as const : null; }).forEach(([x, y]) => ask(x, y, S));
  take(22, 22, r => { const x = int(r, 30, 99), y = int(r, 11, 80); return x % 10 < y % 10 && x - y >= 11 ? [x, y] as const : null; }).forEach(([x, y]) => ask(x, y, C));
  take(23, 10, r => { const x = int(r, 100, 899), y = int(r, 12, 98); return [x, y] as const; }).forEach(([x, y]) => ask(x, y, C));
  take(24, 20, r => { const x = int(r, 300, 999), y = int(r, 100, 899); return x % 10 < y % 10 && x - y >= 20 ? [x, y] as const : null; }).forEach(([x, y]) => ask(x, y, X));
  b.topic("decimals-add-sub");
  DEC_SUB.forEach(([x, y]) => { b.add(fromInt(toInt(x) - toInt(y)), sym(`${x} - ${y}`, decLevel(x, y))); b.add(fromInt(toInt(x) - toInt(y)), def(`The difference between ${x} and ${y}`, decLevel(x, y))); });
  return b.words();
}

function division(): RawWord[] {
  const b = bank("div");
  // The times-table facts turned round: 72 ÷ 8
  for (let q = 2; q <= 12; q++) for (let d = 2; d <= 12; d++) {
    b.add(String(q), sym(`${q * d} \\div ${d}`, lvT(q, d)));
    b.add(String(q), def(`${q * d} divided by ${d}`, lvT(q, d)));
  }
  const ask = (n: number, d: number, q: number, lv: Level) => { b.add(String(q), sym(`${n} \\div ${d}`, lv)); b.add(String(q), def(`${n} divided by ${d}`, lv)); };
  // 2-digit and 3-digit by 1 digit, dividing exactly
  take(31, 20, r => { const d = int(r, 2, 9), q = int(r, 11, 49); return q * d >= 20 && q * d <= 99 ? [q * d, d, q] as const : null; })
    .forEach(([n, d, q]) => ask(n, d, q, d <= 5 ? S : C));
  take(32, 20, r => { const d = int(r, 2, 9), q = int(r, 20, 99); return q * d >= 100 && q * d <= 999 ? [q * d, d, q] as const : null; })
    .forEach(([n, d, q]) => ask(n, d, q, d <= 5 ? C : X));
  // Remainders
  take(33, 12, r => { const d = int(r, 3, 9), n = int(r, 20, 99); return n % d !== 0 ? [n, d] as const : null; })
    .forEach(([n, d]) => b.add(String(n % d), def(`The remainder when ${n} is divided by ${d}`, C)));
  take(34, 6, r => { const d = int(r, 3, 9), n = int(r, 100, 500); return n % d !== 0 ? [n, d] as const : null; })
    .forEach(([n, d]) => b.add(String(n % d), def(`The remainder when ${n} is divided by ${d}`, X)));
  return b.words();
}

// ── Number: key words ────────────────────────────────────────────────────────

const NUMWORDS_AUTHORED: RawWord[] = [
  // The parts of an addition and a subtraction: the underlined part is the one being asked for
  { id: "numwords-addend", word: "Addend", pack: "numwords", clues: [sym("\\underline{3}+4=7"), def("A number that is being added")] },
  { id: "numwords-sum", word: "Sum", pack: "numwords", clues: [sym("3+4=\\underline{7}"), def("The total when numbers are added")] },
  { id: "numwords-minuend", word: "Minuend", pack: "numwords", clues: [sym("\\underline{9}-2=7"), def("The number you start with in a subtraction")] },
  { id: "numwords-subtrahend", word: "Subtrahend", pack: "numwords", clues: [sym("9-\\underline{2}=7"), def("The number being taken away in a subtraction")] },
  { id: "numwords-difference", word: "Difference", pack: "numwords", clues: [sym("9-2=\\underline{7}"), def("How far apart two numbers are")] },
  { id: "numwords-hcf", word: "HCF", pack: "numwords", clues: [def("The largest number that both numbers are divisible by")] },
  { id: "numwords-lcm", word: "LCM", pack: "numwords", clues: [def("The smallest number that both numbers go into")] },
  { id: "numwords-common-multiple", word: "Common multiple", pack: "numwords", clues: [def("A number that is in the times tables of two or more numbers")] },
  { id: "numwords-factor-pair", word: "Factor pair", pack: "numwords", clues: [sym("3 \\times 8 = 24"), def("Two numbers that multiply together to make a given number")] },
  { id: "numwords-composite", word: "Composite number", pack: "numwords", clues: [sym("4, 6, 8, 9, 10, 12, \\dots"), def("A whole number greater than 1 that is not prime")] },
  { id: "numwords-integer", word: "Integer", pack: "numwords", clues: [sym("\\dots, -2, -1, 0, 1, 2, \\dots"), def("Any positive or negative whole number, including zero")] },
  { id: "numwords-factor-tree", word: "Factor tree", pack: "numwords", clues: [pic({ t: "ftree", n: 48 }), def("A diagram that splits a number into its prime factors")] },
  { id: "numwords-product-of-primes", word: "Product of prime factors", pack: "numwords", clues: [def("A number written as a multiplication of prime numbers only")] },
  { id: "numwords-divisibility-test", word: "Divisibility test", pack: "numwords", clues: [sym("423 \\to 4+2+3=9"), def("A quick rule that shows whether a number divides exactly, such as the digits adding to a multiple of 3")] },
  { id: "numwords-nearest-10", word: "Nearest 10", pack: "numwords", clues: [def("Rounding to the closest multiple of ten")] },
  { id: "numwords-nearest-100", word: "Nearest 100", pack: "numwords", clues: [def("Rounding to the closest multiple of one hundred")] },
  { id: "numwords-nearest-whole", word: "Nearest whole number", pack: "numwords", clues: [def("Rounding so there is nothing after the decimal point")] },
  { id: "numwords-1-dp", word: "1 d.p.", pack: "numwords", clues: [def("One decimal place")] },
  { id: "numwords-2-dp", word: "2 d.p.", pack: "numwords", clues: [def("Two decimal places")] },
  { id: "numwords-3-dp", word: "3 d.p.", pack: "numwords", clues: [def("Three decimal places")] },
  { id: "numwords-1-sf", word: "1 s.f.", pack: "numwords", clues: [def("One significant figure")] },
  { id: "numwords-2-sf", word: "2 s.f.", pack: "numwords", clues: [def("Two significant figures")] },
  { id: "numwords-3-sf", word: "3 s.f.", pack: "numwords", clues: [def("Three significant figures")] },
];

const NUMWORD_LV: Record<string, Level> = {
  "numwords-addend": S, "numwords-sum": S, "numwords-minuend": S, "numwords-subtrahend": S, "numwords-difference": S,
  "numwords-nearest-10": S, "numwords-nearest-100": S, "numwords-nearest-whole": S, "numwords-1-dp": S, "numwords-integer": S, "numwords-factor-pair": S,
  "numwords-hcf": C, "numwords-lcm": C, "numwords-common-multiple": C, "numwords-composite": C, "numwords-factor-tree": C,
  "numwords-2-dp": C, "numwords-3-dp": C, "numwords-1-sf": C, "numwords-2-sf": C,
  "numwords-3-sf": X, "numwords-product-of-primes": X, "numwords-divisibility-test": C,
};

/** Existing words from the main bank that a unit pack borrows too (so nothing is written twice). */
export const PACK_INCLUDES: Partial<Record<PackId, string[]>> = {
  numwords: [
    "number-prime-number", "number-factor", "number-multiple", "number-prime-factor", "number-ascending-order",
    "number-descending-order", "number-negative-number", "number-place-value", "number-decimal-places",
    "number-significant-figures", "number-round", "number-square-number", "number-cube-number", "number-square-root",
    "number-power", "number-remainder", "number-divisible", "number-estimate", "number-positive-number",
    "number-decimal", "number-whole-number", "number-number-line", "data-venn-diagram",
  ],
  // The language of algebra: the unit's own key terms, plus the main-bank words that go with them
  algwords: [
    "algebra-algebra", "algebra-unknown", "algebra-solve", "algebra-expand-brackets", "algebra-factorise", "algebra-subject-of-a-formula",
    "algebra-inequality", "algebra-sequence", "algebra-nth-term", "algebra-term-to-term-rule", "algebra-function-machine", "algebra-input",
    "algebra-output", "algebra-simultaneous-equations", "algebra-gradient",
  ],
};

// ── Number: answers with a hint ──────────────────────────────────────────────

const sup = (n: number) => String(n).split("").map(d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]).join("");
/** 12 → "2² × 3" */
const primeProduct = (n: number): string => {
  const counts = new Map<number, number>();
  primeFactors(n).forEach(p => counts.set(p, (counts.get(p) ?? 0) + 1));
  return [...counts].map(([p, e]) => (e > 1 ? `${p}${sup(e)}` : String(p))).join(" × ");
};

/** The factor pairs of n kept for the bank (1 and n, and a square's repeated pair, left out). */
const pairsOf = (n: number): [number, number][] =>
  factorsOf(n).filter(f => f > 1 && f < n / f).map(f => [f, n / f] as [number, number]);

/** [expression, value, level]. Brackets, indices and the order of operations. */
export const BIDMAS: [string, number, Level][] = [
  ["2 + 3 \\times 4", 14, S], ["10 - 2 \\times 3", 4, S], ["6 + 12 \\div 4", 9, S], ["18 - 12 \\div 3", 14, S],
  ["(2 + 3) \\times 4", 20, C], ["(8 - 2) \\times 3", 18, C], ["20 \\div (2 + 3)", 4, C], ["3 + 4^2", 19, C], ["5 \\times 2^2", 20, C],
  ["2 \\times (7 + 5) - 4", 20, X], ["24 \\div (2 \\times 3)", 4, X], ["4 + 3 \\times 2 - 1", 9, X], ["(3 + 5)^2", 64, X], ["100 - 3^2 \\times 5", 55, X],
];
/** [what to estimate, answer, level]. Each number is rounded to 1 s.f. first. */
const ESTIMATES: [string, string, Level][] = [
  ["19.7 + 31.2", "50", C], ["61 − 18.7", "40", C], ["4.8 × 6.1", "30", C], ["6.9 × 9.8", "70", C], ["82 ÷ 3.9", "20", C],
  ["48.3 × 2.1", "100", X], ["297 ÷ 5.8", "50", X], ["0.52 × 38", "20", X],
];
/** [the problem, the answer, level]: the first three are LCM problems, the rest HCF problems. */
export const CONTEXTS: [string, string, Level][] = [
  ["Two buses leave together, then one every 12 minutes and the other every 18. After how many minutes do they next leave together?", "36", C],
  ["Pens come in packs of 6 and rulers in packs of 8. What is the smallest number of each you can buy to have equal numbers?", "24", C],
  ["Two lights flash every 10 seconds and every 15 seconds. After how many seconds do they flash together again?", "30", C],
  ["24 red and 36 blue counters are shared into identical bags with none left over. What is the most bags possible?", "12", C],
  ["Ribbons 40 cm and 56 cm long are cut into equal pieces with none left. What is the longest piece possible, in cm?", "8", X],
  ["30 boys and 45 girls form identical teams with none left over. What is the most teams possible?", "15", X],
];

const FACTOR_PAIR_NUMBERS = [24, 30, 36, 40, 48, 60];

function numskills(): RawWord[] {
  const b = bank("numskills");

  // Multiples
  b.topic("factors-multiples");
  ([[15, 3], [12, 4], [9, 7], [25, 3], [30, 4], [14, 5], [11, 8], [16, 3], [18, 5], [20, 6], [35, 2], [13, 6], [21, 4], [17, 3], [24, 5], [8, 9], [19, 4]] as const)
    .forEach(([n, k]) => b.add(fmtInt(n * k), def(`The ${ORD(k)} multiple of ${n}`, n <= 12 && n * k <= 60 ? S : n <= 25 ? C : X)));
  ([[7, 50, 56], [9, 50, 54], [8, 60, 64], [11, 80, 88], [12, 100, 108]] as const).forEach(([n, lo, ans]) => {
    b.add(String(ans), def(`The multiple of ${n} between ${lo} and ${lo + 10}`, C));
  });

  // Factor pairs (the sum is an extra clue that takes some working out)
  FACTOR_PAIR_NUMBERS.forEach(n => pairsOf(n).forEach(([f, g]) => {
    b.add(`${f} and ${g}`, def(`A factor pair of ${n}`, n <= 40 ? S : C));
    b.add(`${f} and ${g}`, def(`A factor pair of ${n} with a sum of ${f + g}`, n <= 40 ? C : X));
  }));
  // Number of factors, and a missing prime factor
  [12, 18, 20, 16, 7, 36, 24, 30, 28, 10].forEach(n => b.add(String(factorsOf(n).length), def(`How many factors does ${n} have?`, n <= 10 ? S : n <= 20 ? C : X)));
  [[30, 5], [42, 7], [66, 11], [105, 7]].forEach(([n, last]) => {
    const rest = primeFactors(n); rest.splice(rest.lastIndexOf(last), 1);
    b.add(String(last), sym(`${n} = ${rest.join(" \\times ")} \\times \\ ?`, C));
  });
  // Prime factor products (the tree shows the primes; the answer is written with indices)
  b.topic("primes");
  [12, 18, 20, 24, 30, 36, 40, 45, 60, 72, 100].forEach(n => {
    b.add(primeProduct(n), pic({ t: "ftree", n }, n <= 30 ? S : C), primeProduct(n).replace(/[²³⁴⁵]/g, m => `^${"²³⁴⁵".indexOf(m) + 2}`).replace(/×/g, "\\times"));
    b.add(primeProduct(n), def(`${n} written as a product of its prime factors`, n <= 30 ? C : X));
  });

  // HCF and LCM (hint in words, and the prime-factor Venn diagram)
  b.topic("hcf");
  ([[12, 18], [8, 12], [20, 30], [24, 36], [15, 25], [16, 24], [18, 27], [14, 21], [30, 45], [28, 42], [40, 60], [9, 15]] as const).forEach(([x, y]) => {
    b.add(String(gcd(x, y)), def(`The HCF of ${x} and ${y}`, Math.max(x, y) <= 25 ? C : X));
    b.add(String(gcd(x, y)), pic({ t: "pfvenn", a: x, b: y, ask: "hcf" }, S));
  });
  b.topic("lcm");
  ([[4, 6], [3, 5], [6, 8], [10, 15], [12, 18], [8, 12], [9, 12], [5, 7], [6, 9], [4, 10], [15, 20], [14, 21]] as const).forEach(([x, y]) => {
    b.add(String(lcm(x, y)), def(`The LCM of ${x} and ${y}`, lcm(x, y) <= 36 ? C : X));
    b.add(String(lcm(x, y)), pic({ t: "pfvenn", a: x, b: y, ask: "lcm" }, S));
  });

  // Primes: exactly one prime fits each hint
  b.topic("primes");
  const primesBetween = (lo: number, hi: number) => Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i).filter(isPrime);
  ([[10, 12], [14, 18], [20, 25], [24, 30], [30, 35], [36, 40], [50, 55], [60, 65], [80, 85], [90, 100]] as const).forEach(([lo, hi]) => {
    b.add(String(primesBetween(lo, hi)[0]), def(`The prime number between ${lo} and ${hi}`, lo < 20 ? S : lo < 60 ? C : X));
  });
  b.add("2", def("The only even prime number", S));
  b.add("3", def("The smallest odd prime number", S));
  b.add("19", def("The largest prime number less than 20", S));
  b.add("17", def("The next prime number after 13", S));
  b.add("23", def("The smallest prime number greater than 20", S));
  b.add("47", def("The largest prime number less than 50", C));
  b.add("101", def("The first prime number after 100", C));

  // Rounding: [the number, what to round to, the answer]; the level follows what it is rounded to
  const RLV: Record<string, Level> = { "the nearest 10": S, "the nearest 100": S, "the nearest whole number": S, "the nearest 1000": C, "1 d.p.": C, "2 d.p.": C, "3 d.p.": X, "1 s.f.": C, "2 s.f.": X, "3 s.f.": X };
  const R = (n: string, to: string, ans: string) => {
    b.topic(/d\.p\./.test(to) ? "round-dp" : /s\.f\./.test(to) ? "estimate-sf" : "round-whole");
    b.add(ans, def(`Round ${n} to ${to}`, RLV[to]));
  };
  const NN = "\u202f";
  R("463", "the nearest 10", "460"); R("2783", "the nearest 10", "2780"); R("1996", "the nearest 10", "2000"); R("78", "the nearest 10", "80");
  R("1468", "the nearest 100", "1500"); R("6231", "the nearest 100", "6200"); R("9962", "the nearest 100", `10${NN}000`);
  R("8372", "the nearest 1000", "8000"); R(`45${NN}600`, "the nearest 1000", `46${NN}000`);
  R("3.7", "the nearest whole number", "4"); R("12.4", "the nearest whole number", "12"); R("0.62", "the nearest whole number", "1"); R("7.49", "the nearest whole number", "7");
  R("5.175", "1 d.p.", "5.2"); R("0.349", "1 d.p.", "0.3"); R("12.96", "1 d.p.", "13.0"); R("8.054", "1 d.p.", "8.1"); R("2.249", "1 d.p.", "2.2");
  R("3.14159", "2 d.p.", "3.14"); R("0.0678", "2 d.p.", "0.07"); R("5.996", "2 d.p.", "6.00"); R("14.3251", "2 d.p.", "14.33"); R("7.003", "2 d.p.", "7.00");
  R("2.71828", "3 d.p.", "2.718"); R("0.12345", "3 d.p.", "0.123"); R("9.9996", "3 d.p.", `10.000`);
  R("4862", "1 s.f.", "5000"); R("0.0374", "1 s.f.", "0.04"); R("62", "1 s.f.", "60"); R("0.84", "1 s.f.", "0.8");
  R("3462", "2 s.f.", "3500"); R("0.003472", "2 s.f.", "0.0035"); R("15.87", "2 s.f.", "16"); R("0.08046", "2 s.f.", "0.080");
  R(`52${NN}481`, "3 s.f.", `52${NN}500`); R("0.012345", "3 s.f.", "0.0123"); R("7.0482", "3 s.f.", "7.05");

  // Ordering numbers (the answer is worked out from the list)
  b.topic("place-value");
  const sets = [["3", "-7", "2", "-1"], ["-5", "-2", "-9"], ["-4", "1", "-8", "0", "-3"], ["0.45", "0.5", "0.405", "0.054"],
    ["0.3", "0.03", "0.33", "0.303"], ["-0.5", "-0.05", "-0.55"], ["-12", "-21", "-2", "-20"], ["6", "-6", "-16", "16"],
    ["0.7", "0.07", "0.77", "0.707", "0.077"], ["-1.2", "-1.02", "-1.22"]];
  sets.forEach(s => {
    const sorted = [...s].sort((p, q) => parseFloat(p) - parseFloat(q));
    const list = minus(s.join(", "));
    const lv: Level = s.some(x => x.includes(".") && x.startsWith("-")) ? X : s.some(x => x.includes(".")) ? C : S;
    b.add(minus(sorted[0]), def(`The smallest of ${list}`, lv));
    b.add(minus(sorted[sorted.length - 1]), def(`The largest of ${list}`, lv));
    if (s.length % 2 === 1) b.add(minus(sorted[(s.length - 1) / 2]), def(`The middle number when ${list} are in ascending order`, lv === S ? C : lv));
  });

  // Negative numbers
  ([["-3+8", 5], ["5-9", -4], ["-2-4", -6], ["-7+3", -4], ["4-10", -6], ["-1-1", -2], ["-6+6", 0], ["-9+2", -7]] as const)
    .forEach(([e, v]) => b.add(minus(String(v)), sym(e, S)));

  // Place value: the value of a digit, and which digit is in a column
  const PV: [string, string, Level][] = [
    ["The value of the 7 in 4702", "700", S], ["The value of the 3 in 8.039", "0.03", C], ["The digit in the tenths column of 38.64", "6", S],
    ["The digit in the hundreds column of 52481", "4", S], [`The value of the 5 in 35${NN}120`, "5000", S], ["The value of the 6 in 2.65", "0.6", C],
    ["The digit in the thousands column of 6428175", "8", C], ["The digit in the hundredths column of 9.372", "7", C], [`The value of the 9 in 90${NN}314`, `90${NN}000`, C],
    ["The value of the 4 in 0.0432", "0.04", X], ["The digit in the ten thousands column of 7305912", "0", X],
  ];
  PV.forEach(([q, a, lv]) => b.add(a, def(q, lv)));

  // Inequalities: which symbol fits, and the whole numbers a statement allows
  b.topic("ineq-bidmas");
  ([[5, 9, "<"], [12, 7, ">"], [-2, -5, ">"], [-8, -3, "<"], [0.5, 0.45, ">"], [0.3, 0.30, "="], [-0.5, -0.05, "<"], [14, 14, "="]] as const).forEach(([x, y, a]) =>
    b.add(a, sym(`${minus(String(x))} \\ \\square \\ ${minus(String(y))}`, a === "=" ? S : x % 1 !== 0 || y % 1 !== 0 || x < 0 ? C : S), a));
  ([["The largest whole number x with x < 7", "6", S], ["The smallest whole number x with x > 4", "5", S], ["The largest whole number x with x ≤ 9", "9", S],
    ["The smallest whole number x with x ≥ −3", "−3", C], ["The largest whole number x with x < −2", "−3", C], ["The smallest whole number greater than −2.5", "−2", X]] as const)
    .forEach(([q, a, lv]) => b.add(a, def(q, lv)));

  // BIDMAS: the answer follows the order of operations (checked independently in the tests)
  BIDMAS.forEach(([e, v, lv]) => b.add(String(v), sym(e, lv)));

  // Estimating: round each number to 1 s.f. first
  b.topic("estimate-sf");
  ESTIMATES.forEach(([q, a, lv]) => b.add(a, def(`Estimate ${q} by rounding each number to 1 s.f.`, lv)));

  // Choosing between HCF and LCM in a context
  b.topic("hcf-or-lcm");
  CONTEXTS.forEach(([q, a, lv]) => b.add(a, def(q, lv)));
  return b.words();
}

// ── Algebra: collecting like terms and the language of an expression ────────

/** [expression as LaTeX, simplified answer in plain text] */
export const COLLECT: [string, string][] = [
  ["3x + 5x", "8x"], ["7y - 2y", "5y"], ["4a + a", "5a"], ["9p - 4p + p", "6p"], ["6m - m", "5m"], ["2x + 3x + 4x", "9x"],
  ["8b - 3b - b", "4b"], ["5c + c - 2c", "4c"], ["x + x", "2x"], ["x + x + x", "3x"], ["10t - 4t", "6t"],
  ["3a + 2b + 4a", "7a + 2b"], ["5x + 2y - 3x", "2x + 2y"], ["4p + 3q - p + q", "3p + 4q"], ["2a + 5 - a + 3", "a + 8"],
  ["6x + 4 - 2x - 1", "4x + 3"], ["4x + 7 - x - 10", "3x − 3"], ["3m + 2n - m - 5n", "2m − 3n"], ["2a + 3b - 5a", "3b − 3a"],
  ["3x^2 + 4x^2", "7x²"], ["5y^2 - 2y^2", "3y²"], ["x^2 + x^2 + x^2", "3x²"], ["ab + 3ab", "4ab"], ["5xy - 2xy", "3xy"],
  ["5a + 2a^2 - 3a", "2a² + 2a"], ["2x^2 + 3x - x^2 + x", "x² + 4x"],
];
const texOf = (plain: string) => plain.replace(/²/g, "^2").replace(/−/g, "-");

function collect(): RawWord[] {
  const b = bank("collect");
  b.topic("collect-terms");
  // Support: one letter, nothing else. Core: two letters or a number to carry. Stretch: powers and products of letters.
  const lvC = (e: string): Level => (/\^|[a-z]{2}/.test(e) ? X : new Set(e.match(/[a-z]/g)).size > 1 || /[+-] \d+( |$)/.test(e) ? C : S);
  COLLECT.forEach(([e, a]) => b.add(a, sym(e, lvC(e)), texOf(a)));
  return b.words();
}

/** The language of an expression: the key terms that sit beside the collecting questions. */
const ALGWORDS: RawWord[] = ([
  { id: "algwords-variable", word: "Variable", pack: "algwords", lv: S, clues: [sym("3\\underline{x}^{2}"), def("A letter that stands for a number that can change")] },
  { id: "algwords-power", word: "Power", pack: "algwords", lv: C, clues: [sym("3x^{\\underline{2}}"), def("The small raised number that says how many times to multiply")] },
  { id: "algwords-coefficient", word: "Coefficient", pack: "algwords", lv: C, clues: [sym("\\underline{3}x^{2}"), def("The number that multiplies a letter")] },
  { id: "algwords-constant", word: "Constant", pack: "algwords", lv: C, clues: [sym("3x^{2}+7x\\,\\underline{-\\,4}"), def("A number on its own, with no letter")] },
  { id: "algwords-term", word: "Term", pack: "algwords", lv: S, clues: [sym("3x^{2}\\ \\underline{+\\,7x}\\ -4"), def("One part of an expression, separated from the others by + or −")] },
  { id: "algwords-expression", word: "Expression", pack: "algwords", lv: S, clues: [sym("3x^{2}+7x-4"), def("A mix of numbers and letters with no equals sign")] },
  { id: "algwords-equation", word: "Equation", pack: "algwords", lv: S, clues: [sym("3x+2=11"), def("Two expressions linked by an equals sign, which can be solved")] },
  { id: "algwords-formula", word: "Formula", pack: "algwords", lv: C, clues: [sym("A = l \\times w"), def("A rule that links quantities using letters")] },
  { id: "algwords-like-terms", word: "Like terms", pack: "algwords", lv: C, clues: [sym("\\underline{3x}+2y+\\underline{5x}"), def("Terms with exactly the same letters and powers")] },
  { id: "algwords-simplify", word: "Simplify", pack: "algwords", lv: C, clues: [def("Make an expression shorter by collecting its like terms")] },
  { id: "algwords-substitute", word: "Substitute", pack: "algwords", lv: C, clues: [def("Replace a letter with its number value")] },
] as RawWord[]).map(w => ({ ...w, tp: ["collect-terms" as TopicId] }));

/** Which lesson topics each key term belongs to (the unit's own words, and the main-bank words a unit borrows). */
export const WORD_TOPICS: Record<string, TopicId[]> = {
  "numwords-hcf": ["hcf"], "numwords-lcm": ["lcm"], "numwords-common-multiple": ["lcm"], "numwords-factor-pair": ["factors-multiples"],
  "numwords-composite": ["primes"], "numwords-integer": ["place-value"], "numwords-factor-tree": ["primes"], "numwords-product-of-primes": ["primes"],
  "numwords-nearest-10": ["round-whole"], "numwords-nearest-100": ["round-whole"], "numwords-nearest-whole": ["round-whole"],
  "numwords-1-dp": ["round-dp"], "numwords-2-dp": ["round-dp"], "numwords-3-dp": ["round-dp"],
  "numwords-1-sf": ["estimate-sf"], "numwords-2-sf": ["estimate-sf"], "numwords-3-sf": ["estimate-sf"],
  "numwords-divisibility-test": ["primes"],
  "numwords-addend": ["addition"], "numwords-sum": ["addition"], "numwords-minuend": ["subtraction"], "numwords-subtrahend": ["subtraction"], "numwords-difference": ["subtraction"],
  // the operations and the order of operations, in the main bank's Number pack
  "number-addition": ["addition"], "number-sum": ["addition"], "number-subtraction": ["subtraction"], "number-difference": ["subtraction"],
  "number-multiplication": ["multiplication"], "number-product": ["multiplication"], "number-double": ["multiplication"], "number-triple": ["multiplication"],
  "number-division": ["division"], "number-remainder": ["division"], "number-halve": ["division"],
  "number-bidmas": ["ineq-bidmas"], "number-equals": ["ineq-bidmas"], "number-not-equal-to": ["ineq-bidmas"], "number-less-than": ["ineq-bidmas"],
  "number-greater-than": ["ineq-bidmas"], "number-less-than-or-equal-to": ["ineq-bidmas"], "number-greater-than-or-equal-to": ["ineq-bidmas"],
  "number-ratio": ["ratio-proportion"], "number-percent": ["ratio-proportion"], "number-percentage-change": ["ratio-proportion"],
  "number-direct-proportion": ["ratio-proportion"], "number-inverse-proportion": ["ratio-proportion"], "number-compound-interest": ["ratio-proportion"],
  // chance, in the main bank's Data pack (the rest of Data is Statistics)
  "data-probability": ["probability"], "data-certain": ["probability"], "data-impossible": ["probability"], "data-likely": ["probability"],
  "data-unlikely": ["probability"], "data-even-chance": ["probability"], "data-outcome": ["probability"], "data-random": ["probability"],
  "data-dice": ["probability"], "data-spinner": ["probability"], "data-tree-diagram": ["probability"], "data-relative-frequency": ["probability"],
  "data-mutually-exclusive": ["probability"], "data-independent-events": ["probability"], "data-conditional-probability": ["probability"],
  "number-prime-number": ["primes"], "number-prime-factor": ["primes"], "number-divisible": ["primes"],
  "number-factor": ["factors-multiples"], "number-multiple": ["factors-multiples"],
  "number-ascending-order": ["place-value"], "number-descending-order": ["place-value"], "number-negative-number": ["place-value"],
  "number-positive-number": ["place-value"], "number-place-value": ["place-value"], "number-decimal": ["place-value"],
  "number-whole-number": ["place-value"], "number-number-line": ["place-value"],
  "number-decimal-places": ["round-dp"], "number-significant-figures": ["estimate-sf"], "number-round": ["round-whole", "round-dp"],
  "number-estimate": ["estimate-sf"], "data-venn-diagram": ["factors-multiples", "hcf", "lcm"],
};

/** The topic a word belongs to when nothing finer is said: every word and hint has at least one. */
export const PACK_TOPIC: Partial<Record<PackId, TopicId>> = {
  shapes: "shapes", number: "number-words", fractions: "fractions-percentages", measures: "measures", data: "statistics", algebra: "algebra-words",
  numwords: "number-words", add: "addition", sub: "subtraction", tables: "multiplication", div: "division", collect: "collect-terms", algwords: "collect-terms",
};

export const TOPIC_WORDS: RawWord[] = [
  ...NUMWORDS_AUTHORED.map(w => ({ ...w, lv: NUMWORD_LV[w.id] ?? C })),
  ...numskills(), ...tables(), ...addition(), ...subtraction(), ...division(),
  ...collect(), ...ALGWORDS,
];

/** Authored words that ask for the same thing, so a board never holds two of them (their near-twins in the main bank are in words.ts). */
export const TOPIC_CONFLICTS: string[][] = [
  ...FACTOR_PAIR_NUMBERS.map(n => pairsOf(n).map(([f, g]) => `numskills-${slug(`${f} and ${g}`)}`)),
];
