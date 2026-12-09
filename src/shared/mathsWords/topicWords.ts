// Topic sets for Maths Words Bingo (no React). A topic set is a unit's worth of bingo words: the board
// holds ANSWERS (words, numbers, expressions) and each clue is a hint. One word per answer, so a board
// can never hold two questions with the same answer. Several clues per answer give a different hint each round.
import type { Clue, Pic, RawWord, TopicId } from "./words";

const def = (s: string): Clue => ({ k: "def", s });
const sym = (s: string): Clue => ({ k: "sym", s });
const pic = (p: Pic): Clue => ({ k: "pic", p });

const NB = " "; // narrow no-break space: thousands separator that never wraps
const fmtInt = (n: number): string => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB) : String(n));
const minus = (s: string) => s.replace(/-/g, "−");
const slug = (s: string) =>
  s.toLowerCase().replace(/−/g, "neg").replace(/²/g, "sq").replace(/³/g, "cu").replace(/×/g, "x").replace(/\./g, "p")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const ORD = (k: number) => `${k}${k % 100 >= 11 && k % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][k % 10] ?? "th"}`;
const NUMW = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
export const isPrime = (n: number): boolean => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
export const primeFactors = (n: number): number[] => { const out: number[] = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out; };
const factorsOf = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1).filter(f => n % f === 0);

/** Decimals as integers in ten-thousandths, so sums are exact. */
const toInt = (s: string) => Math.round(parseFloat(s) * 1e4);
const fromInt = (n: number) => (n / 1e4).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");

/** Collects clues under their answer: the same answer asked in several ways is ONE word. */
function bank(topic: TopicId) {
  const m = new Map<string, RawWord>();
  const add = (answer: string, clue: Clue, tex?: string) => {
    const id = `${topic}-${slug(answer)}`;
    const w = m.get(id) ?? { id, word: answer, pack: "topic" as const, topic, clues: [], ...(tex ? { tex } : {}) };
    w.clues.push(clue);
    m.set(id, w);
  };
  return { add, words: () => [...m.values()] };
}

// ── Times tables: every product to 12 × 12, and the division facts ───────────

function tables(): RawWord[] {
  const b = bank("tables");
  for (let a = 2; a <= 12; a++) for (let c = 2; c <= 12; c++) {
    b.add(String(a * c), sym(`${a} \\times ${c}`));
    b.add(String(a * c), def(`${cap(NUMW[a])} times ${NUMW[c]}`));
  }
  for (let q = 2; q <= 12; q++) for (let d = 2; d <= 12; d++) b.add(String(q), sym(`${q * d} \\div ${d}`));
  return b.words();
}

// ── Number: key words ────────────────────────────────────────────────────────

const NUMWORDS_AUTHORED: RawWord[] = [
  { id: "numwords-hcf", word: "HCF", pack: "topic", topic: "numwords", clues: [def("The largest number that both numbers are divisible by")] },
  { id: "numwords-lcm", word: "LCM", pack: "topic", topic: "numwords", clues: [def("The smallest number that both numbers go into")] },
  { id: "numwords-common-multiple", word: "Common multiple", pack: "topic", topic: "numwords", clues: [def("A number that is in the times tables of two or more numbers")] },
  { id: "numwords-factor-pair", word: "Factor pair", pack: "topic", topic: "numwords", clues: [sym("3 \\times 8 = 24"), def("Two numbers that multiply together to make a given number")] },
  { id: "numwords-composite", word: "Composite number", pack: "topic", topic: "numwords", clues: [sym("4, 6, 8, 9, 10, 12, \\dots"), def("A whole number greater than 1 that is not prime")] },
  { id: "numwords-integer", word: "Integer", pack: "topic", topic: "numwords", clues: [sym("\\dots, -2, -1, 0, 1, 2, \\dots"), def("Any positive or negative whole number, including zero")] },
  { id: "numwords-factor-tree", word: "Factor tree", pack: "topic", topic: "numwords", clues: [pic({ t: "ftree", n: 48 }), def("A diagram that splits a number into its prime factors")] },
  { id: "numwords-product-of-primes", word: "Product of prime factors", pack: "topic", topic: "numwords", clues: [def("A number written as a multiplication of prime numbers only")] },
  { id: "numwords-nearest-10", word: "Nearest 10", pack: "topic", topic: "numwords", clues: [def("Rounding to the closest multiple of ten")] },
  { id: "numwords-nearest-100", word: "Nearest 100", pack: "topic", topic: "numwords", clues: [def("Rounding to the closest multiple of one hundred")] },
  { id: "numwords-nearest-whole", word: "Nearest whole number", pack: "topic", topic: "numwords", clues: [def("Rounding so there is nothing after the decimal point")] },
  { id: "numwords-1-dp", word: "1 d.p.", pack: "topic", topic: "numwords", clues: [def("One decimal place")] },
  { id: "numwords-2-dp", word: "2 d.p.", pack: "topic", topic: "numwords", clues: [def("Two decimal places")] },
  { id: "numwords-3-dp", word: "3 d.p.", pack: "topic", topic: "numwords", clues: [def("Three decimal places")] },
  { id: "numwords-1-sf", word: "1 s.f.", pack: "topic", topic: "numwords", clues: [def("One significant figure")] },
  { id: "numwords-2-sf", word: "2 s.f.", pack: "topic", topic: "numwords", clues: [def("Two significant figures")] },
  { id: "numwords-3-sf", word: "3 s.f.", pack: "topic", topic: "numwords", clues: [def("Three significant figures")] },
];

/** Existing words from the main bank that belong to a topic set too (so nothing is written twice). */
export const TOPIC_INCLUDES: Record<TopicId, string[]> = {
  numwords: [
    "number-prime-number", "number-factor", "number-multiple", "number-prime-factor", "number-ascending-order",
    "number-descending-order", "number-negative-number", "number-place-value", "number-decimal-places",
    "number-significant-figures", "number-round", "number-square-number", "number-cube-number", "number-square-root",
    "number-power", "number-remainder", "number-divisible", "number-estimate", "number-positive-number",
    "number-decimal", "number-whole-number", "number-number-line", "data-venn-diagram",
  ],
  numskills: [],
  tables: [],
  collect: [],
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

const FACTOR_PAIR_NUMBERS = [24, 30, 36, 40, 48, 60];

function numskills(): RawWord[] {
  const b = bank("numskills");

  // Multiples
  ([[15, 3], [12, 4], [9, 7], [25, 3], [30, 4], [14, 5], [11, 8], [16, 3], [18, 5], [20, 6], [35, 2], [13, 6], [21, 4], [17, 3], [24, 5], [8, 9], [19, 4]] as const)
    .forEach(([n, k]) => b.add(fmtInt(n * k), def(`The ${ORD(k)} multiple of ${n}`)));
  ([[7, 50, 56], [9, 50, 54], [8, 60, 64], [11, 80, 88], [12, 100, 108]] as const).forEach(([n, lo, ans]) => {
    b.add(String(ans), def(`The multiple of ${n} between ${lo} and ${lo + 10}`));
  });

  // Factor pairs
  FACTOR_PAIR_NUMBERS.forEach(n => pairsOf(n).forEach(([f, g]) => {
    b.add(`${f} and ${g}`, def(`A factor pair of ${n}`));
    b.add(`${f} and ${g}`, def(`A factor pair of ${n} with a sum of ${f + g}`));
  }));
  // Number of factors, and a missing prime factor
  [12, 18, 20, 16, 7, 36, 24, 30, 28, 10].forEach(n => b.add(String(factorsOf(n).length), def(`How many factors does ${n} have?`)));
  [[30, 5], [42, 7], [66, 11], [105, 7]].forEach(([n, last]) => {
    const rest = primeFactors(n); rest.splice(rest.lastIndexOf(last), 1);
    b.add(String(last), sym(`${n} = ${rest.join(" \\times ")} \\times \\ ?`));
  });
  // Prime factor products (the tree shows the primes; the answer is written with indices)
  [12, 18, 20, 24, 30, 36, 40, 45, 60, 72, 100].forEach(n => {
    b.add(primeProduct(n), pic({ t: "ftree", n }), primeProduct(n).replace(/[²³⁴⁵]/g, m => `^${"²³⁴⁵".indexOf(m) + 2}`).replace(/×/g, "\\times"));
    b.add(primeProduct(n), def(`${n} written as a product of its prime factors`));
  });

  // HCF and LCM (hint in words, and the prime-factor Venn diagram)
  ([[12, 18], [8, 12], [20, 30], [24, 36], [15, 25], [16, 24], [18, 27], [14, 21], [30, 45], [28, 42], [40, 60], [9, 15]] as const).forEach(([x, y]) => {
    b.add(String(gcd(x, y)), def(`The HCF of ${x} and ${y}`));
    b.add(String(gcd(x, y)), pic({ t: "pfvenn", a: x, b: y, ask: "hcf" }));
  });
  ([[4, 6], [3, 5], [6, 8], [10, 15], [12, 18], [8, 12], [9, 12], [5, 7], [6, 9], [4, 10], [15, 20], [14, 21]] as const).forEach(([x, y]) => {
    b.add(String(lcm(x, y)), def(`The LCM of ${x} and ${y}`));
    b.add(String(lcm(x, y)), pic({ t: "pfvenn", a: x, b: y, ask: "lcm" }));
  });

  // Primes: exactly one prime fits each hint
  const primesBetween = (lo: number, hi: number) => Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i).filter(isPrime);
  ([[10, 12], [14, 18], [20, 25], [24, 30], [30, 35], [36, 40], [50, 55], [60, 65], [80, 85], [90, 100]] as const).forEach(([lo, hi]) => {
    b.add(String(primesBetween(lo, hi)[0]), def(`The prime number between ${lo} and ${hi}`));
  });
  b.add("2", def("The only even prime number"));
  b.add("3", def("The smallest odd prime number"));
  b.add("19", def("The largest prime number less than 20"));
  b.add("47", def("The largest prime number less than 50"));
  b.add("101", def("The first prime number after 100"));
  b.add("17", def("The next prime number after 13"));
  b.add("23", def("The smallest prime number greater than 20"));

  // Rounding: [the number, what to round to, the answer]
  const R = (n: string, to: string, ans: string) => b.add(ans, def(`Round ${n} to ${to}`));
  const NN = " ";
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
  const sets = [["3", "-7", "2", "-1"], ["-5", "-2", "-9"], ["-4", "1", "-8", "0", "-3"], ["0.45", "0.5", "0.405", "0.054"],
    ["0.3", "0.03", "0.33", "0.303"], ["-0.5", "-0.05", "-0.55"], ["-12", "-21", "-2", "-20"], ["6", "-6", "-16", "16"],
    ["0.7", "0.07", "0.77", "0.707", "0.077"], ["-1.2", "-1.02", "-1.22"]];
  sets.forEach(s => {
    const sorted = [...s].sort((p, q) => parseFloat(p) - parseFloat(q));
    const list = minus(s.join(", "));
    b.add(minus(sorted[0]), def(`The smallest of ${list}`));
    b.add(minus(sorted[sorted.length - 1]), def(`The largest of ${list}`));
    if (s.length % 2 === 1) b.add(minus(sorted[(s.length - 1) / 2]), def(`The middle number when ${list} are in ascending order`));
  });

  // Negative numbers
  ([["-3+8", 5], ["5-9", -4], ["-2-4", -6], ["-7+3", -4], ["4-10", -6], ["-1-1", -2], ["-6+6", 0], ["-9+2", -7]] as const)
    .forEach(([e, v]) => b.add(minus(String(v)), sym(e)));

  // Adding decimals (exact: worked in ten-thousandths)
  ([["3.4", "2.15"], ["0.7", "0.45"], ["12.5", "7.75"], ["0.08", "0.9"], ["4.6", "3.7"], ["1.25", "2.5"], ["9.99", "0.01"], ["6.3", "0.58"], ["15.4", "2.26"]] as const)
    .forEach(([x, y]) => b.add(fromInt(toInt(x) + toInt(y)), sym(`${x} + ${y}`)));
  b.add(fromInt(toInt("0.5") + toInt("0.25") + toInt("0.125")), sym("0.5 + 0.25 + 0.125"));
  b.add(fromInt(toInt("2.5") + toInt("3.5") + toInt("0.75")), sym("2.5 + 3.5 + 0.75"));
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
  COLLECT.forEach(([e, a]) => b.add(a, sym(e), texOf(a)));
  return [
    ...b.words(),
    { id: "collect-variable", word: "Variable", pack: "topic", topic: "collect", clues: [sym("3\\underline{x}^{2}"), def("A letter that stands for a number that can change")] },
    { id: "collect-power", word: "Power", pack: "topic", topic: "collect", clues: [sym("3x^{\\underline{2}}"), def("The small raised number that says how many times to multiply")] },
    { id: "collect-coefficient", word: "Coefficient", pack: "topic", topic: "collect", clues: [sym("\\underline{3}x^{2}"), def("The number that multiplies a letter")] },
    { id: "collect-constant", word: "Constant", pack: "topic", topic: "collect", clues: [sym("3x^{2}+7x\\,\\underline{-\\,4}"), def("A number on its own, with no letter")] },
    { id: "collect-term", word: "Term", pack: "topic", topic: "collect", clues: [sym("3x^{2}\\ \\underline{+\\,7x}\\ -4"), def("One part of an expression, separated from the others by + or −")] },
    { id: "collect-expression", word: "Expression", pack: "topic", topic: "collect", clues: [sym("3x^{2}+7x-4"), def("A mix of numbers and letters with no equals sign")] },
    { id: "collect-equation", word: "Equation", pack: "topic", topic: "collect", clues: [sym("3x+2=11"), def("Two expressions linked by an equals sign, which can be solved")] },
    { id: "collect-formula", word: "Formula", pack: "topic", topic: "collect", clues: [sym("A = l \\times w"), def("A rule that links quantities using letters")] },
    { id: "collect-like-terms", word: "Like terms", pack: "topic", topic: "collect", clues: [sym("\\underline{3x}+2y+\\underline{5x}"), def("Terms with exactly the same letters and powers")] },
    { id: "collect-simplify", word: "Simplify", pack: "topic", topic: "collect", clues: [def("Make an expression shorter by collecting its like terms")] },
    { id: "collect-substitute", word: "Substitute", pack: "topic", topic: "collect", clues: [def("Replace a letter with its number value")] },
  ];
}

export const TOPIC_WORDS: RawWord[] = [...NUMWORDS_AUTHORED, ...numskills(), ...tables(), ...collect()];

/** Authored words that ask for the same thing, so a board never holds two of them (their near-twins in the main bank are in words.ts). */
export const TOPIC_CONFLICTS: string[][] = [
  ...FACTOR_PAIR_NUMBERS.map(n => pairsOf(n).map(([f, g]) => `numskills-${slug(`${f} and ${g}`)}`)),
];
