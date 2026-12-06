// A-Level Vegas: the hand-authored question bank (75 questions, three sets of 25) and the betting rules.
// Groups start with a pot, stake some of it on each question, win the stake if right and lose it if wrong.
// Questions use $…$ for maths (rendered by InlineMath); answers are plain KaTeX. g = 9.8 throughout.
// The numeric answers are re-derived independently in src/tests/aLevelVegas.test.ts.

export interface VegasQuestion {
  id: string;
  set: 1 | 2 | 3;
  /** Short strand label shown to the teacher, e.g. "AS Pure". */
  topic: string;
  /** The question, with $…$ for maths. */
  q: string;
  /** The answer as KaTeX (no units: the unit is in the question). */
  a: string;
}

export const VEGAS_SETS: { id: 1 | 2 | 3; name: string; blurb: string }[] = [
  { id: 1, name: "Set 1: AS Pure", blurb: "Algebra, coordinates, circles, trigonometry, logs, differentiation, integration, vectors" },
  { id: 2, name: "Set 2: A2 Pure", blurb: "Proof, functions, transformations, series, partial fractions, binomial expansion, radians, calculus of e^x and ln x, product / quotient / chain rule, integration techniques" },
  { id: 3, name: "Set 3: Statistics & Mechanics", blurb: "AS statistics, then projectiles, variable acceleration, moments, friction and forces" },
];

const Q = (set: 1 | 2 | 3, n: number, topic: string, q: string, a: string): VegasQuestion =>
  ({ id: `s${set}-${String(n).padStart(2, "0")}`, set, topic, q, a });

export const QUESTIONS: VegasQuestion[] = [
  // ── Set 1: AS Pure ─────────────────────────────────────────────────────────
  Q(1, 1, "Quadratics", "Find the discriminant of $2x^2-3x+5$.", "-31"),
  Q(1, 2, "Quadratics", "Find the positive value of $k$ for which $x^2+kx+9=0$ has equal roots.", "6"),
  Q(1, 3, "Quadratics", "Find the minimum value of $x^2+4x+11$.", "7"),
  Q(1, 4, "Logarithms", "Solve $\\log_3 x=4$.", "81"),
  Q(1, 5, "Logarithms", "Write $\\log_2 40-\\log_2 5$ as a single number.", "3"),
  Q(1, 6, "Exponentials", "Solve $3^{2x-1}=27$.", "2"),
  Q(1, 7, "Binomial expansion", "Find the coefficient of $x^3$ in the expansion of $(1+2x)^5$.", "80"),
  Q(1, 8, "Coordinate geometry", "Find the gradient of the line through $(1,-2)$ and $(3,14)$.", "8"),
  Q(1, 9, "Coordinate geometry", "Find the distance between $(-2,1)$ and $(4,9)$.", "10"),
  Q(1, 10, "Circles", "Find the radius of the circle $x^2+y^2-6x+4y=3$.", "4"),
  Q(1, 11, "Coordinate geometry", "Find the gradient of a line perpendicular to $y=\\frac23x+1$.", "-\\frac32"),
  Q(1, 12, "Differentiation", "Given $y=4x^3-\\frac6x$, find $\\frac{dy}{dx}$ when $x=1$.", "18"),
  Q(1, 13, "Differentiation", "Find the $y$-coordinate of the minimum point on $y=x^3-12x$.", "-16"),
  Q(1, 14, "Integration", "Evaluate $\\int_0^2 (3x^2+2)\\,dx$.", "12"),
  Q(1, 15, "Integration", "Evaluate $\\int_0^3 x^2\\,dx$.", "9"),
  Q(1, 16, "Trigonometry", "Write down the exact value of $\\cos150^\\circ$.", "-\\frac{\\sqrt3}{2}"),
  Q(1, 17, "Trigonometry", "Find the smallest positive solution of $\\sin2\\theta=\\frac12$, in degrees.", "15^\\circ"),
  Q(1, 18, "Trigonometry", "$\\theta$ is acute and $\\sin\\theta=\\frac35$. Find $\\tan\\theta$.", "\\frac34"),
  Q(1, 19, "Trigonometry", "Find the area, in cm$^2$, of a triangle with sides 7 cm and 8 cm and an included angle of $30^\\circ$.", "14"),
  Q(1, 20, "Vectors", "Find the magnitude of $3\\mathbf{i}-4\\mathbf{j}$.", "5"),
  Q(1, 21, "Algebra", "Find the remainder when $2x^3-5x+1$ is divided by $(x-3)$.", "40"),
  Q(1, 22, "Algebra", "$(x-3)$ is a factor of $2x^3+kx^2-7x-6$. Find $k$.", "-3"),
  Q(1, 23, "Transformations", "The point $(3,4)$ lies on $y=f(x)$. Find the image of this point on $y=f(2x)$.", "\\left(\\tfrac32,\\,4\\right)"),
  Q(1, 24, "Differentiation", "Differentiate $5e^{2x}$ with respect to $x$.", "10e^{2x}"),
  Q(1, 25, "Inequalities", "Solve $x^2-x-6<0$.", "-2<x<3"),

  // ── Set 2: A2 Pure ─────────────────────────────────────────────────────────
  Q(2, 1, "Partial fractions", "Express $\\frac{5x+1}{(x-1)(x+2)}$ in partial fractions.", "\\frac{2}{x-1}+\\frac{3}{x+2}"),
  Q(2, 2, "Differentiation", "Use the product rule to differentiate $x^2e^{3x}$.", "xe^{3x}(3x+2)"),
  Q(2, 3, "Differentiation", "Differentiate $\\ln(5x+2)$ with respect to $x$.", "\\frac{5}{5x+2}"),
  Q(2, 4, "Differentiation", "Use the quotient rule to differentiate $\\frac{x}{x+1}$.", "\\frac{1}{(x+1)^2}"),
  Q(2, 5, "Integration", "Find $\\int\\frac{2x}{x^2+4}\\,dx$.", "\\ln(x^2+4)+c"),
  Q(2, 6, "Integration", "Use integration by parts to find $\\int xe^{x}\\,dx$.", "xe^x-e^x+c"),
  Q(2, 7, "Integration", "Use the substitution $u=x^2+1$ to find $\\int 2x(x^2+1)^3\\,dx$.", "\\frac{(x^2+1)^4}{4}+c"),
  Q(2, 8, "Sequences and series", "A sequence is defined by $u_{n+1}=2u_n-3$ with $u_1=5$. Find $u_4$.", "19"),
  Q(2, 9, "Implicit differentiation", "A curve has equation $x^2+y^2=25$. Find $\\frac{dy}{dx}$ at $(3,4)$.", "-\\frac34"),
  Q(2, 10, "Binomial expansion", "Find the coefficient of $x^2$ in the expansion of $(1+2x)^{-2}$.", "12"),
  Q(2, 11, "Sequences and series", "Find the sum of the first 20 terms of the arithmetic series with first term 3 and common difference 4.", "820"),
  Q(2, 12, "Sequences and series", "Find the sum to infinity of the geometric series with first term 12 and common ratio $\\frac13$.", "18"),
  Q(2, 13, "Sequences and series", "Evaluate $\\sum_{r=1}^{10}(3r-1)$.", "155"),
  Q(2, 14, "Radians", "Find the exact length of an arc of a circle of radius 6 cm that subtends an angle of $\\frac{\\pi}{3}$ at the centre.", "2\\pi"),
  Q(2, 15, "Radians", "Find the area, in cm$^2$, of a sector of radius 6 cm and angle 0.5 radians.", "9"),
  Q(2, 16, "Transformations", "The curve $y=f(x)$ has a maximum point at $(4,7)$. Find the maximum point of $y=2f(x-1)$.", "(5,\\,14)"),
  Q(2, 17, "Functions", "$f(x)=3x-4$. Find $f^{-1}(11)$.", "5"),
  Q(2, 18, "Algebraic division", "Write $\\frac{x^2+1}{x-1}$ in the form $x+a+\\frac{b}{x-1}$.", "x+1+\\frac{2}{x-1}"),
  Q(2, 19, "Binomial expansion", "State the values of $x$ for which the expansion of $(1+3x)^{-2}$ is valid.", "|x|<\\frac13"),
  Q(2, 20, "Functions", "$f(x)=x^2+1$ and $g(x)=2x-3$. Find $fg(3)$.", "10"),
  Q(2, 21, "Modulus", "Solve $|2x-3|=7$.", "x=5,\\ -2"),
  Q(2, 22, "Functions", "Find the range of $f(x)=x^2-4x+7$ for $x\\in\\mathbb{R}$.", "f(x)\\geq3"),
  Q(2, 23, "Integration", "Evaluate $\\int_0^1 e^{2x}\\,dx$.", "\\frac{e^2-1}{2}"),
  Q(2, 24, "Exponentials and logs", "Solve $e^{2x}=5$, giving an exact answer.", "\\frac12\\ln5"),
  Q(2, 25, "Proof", "The statement \"$n^2>2n$ for every positive integer $n$\" is false. Find the largest positive integer $n$ that is a counter-example.", "2"),

  // ── Set 3: Statistics (AS) and Mechanics (A2) ──────────────────────────────
  Q(3, 1, "Statistics: data", "Find the standard deviation of the data 2, 4, 6, 8, 10 (treat it as the whole population).", "2\\sqrt2"),
  Q(3, 2, "Statistics: data", "A data set has lower quartile 12 and upper quartile 20. Find the upper boundary for outliers, using $Q_3+1.5\\times IQR$.", "32"),
  Q(3, 3, "Statistics: probability", "$A$ and $B$ are independent, $P(A)=0.4$ and $P(B)=0.5$. Find $P(A\\cup B)$.", "0.7"),
  Q(3, 4, "Statistics: probability", "$P(A\\cap B)=0.12$ and $P(B)=0.3$. Find $P(A\\mid B)$.", "0.4"),
  Q(3, 5, "Statistics: binomial", "$X\\sim B(10,0.3)$. Find $P(X=2)$ to 4 decimal places.", "0.2335"),
  Q(3, 6, "Statistics: binomial", "$X\\sim B(40,0.15)$. Find $E(X)$.", "6"),
  Q(3, 7, "Statistics: binomial", "$X\\sim B(40,0.15)$. Find $\\mathrm{Var}(X)$.", "5.1"),
  Q(3, 8, "Statistics: binomial", "A fair coin is tossed 3 times. Find the probability of exactly 2 heads.", "0.375"),
  Q(3, 9, "Statistics: data", "The coded data $y=\\frac{x-20}{5}$ has mean 6. Find the mean of $x$.", "50"),
  Q(3, 10, "Statistics: probability", "The probability of rain is 0.3. If it rains, the bus is late with probability 0.4; if not, with probability 0.1. Find $P(\\text{late})$.", "0.19"),
  Q(3, 11, "Mechanics: kinematics", "A particle has $u=5$ m s$^{-1}$ and $a=2$ m s$^{-2}$. Find the distance travelled, in metres, in 4 seconds.", "36"),
  Q(3, 12, "Mechanics: projectiles", "A ball is thrown vertically upwards at 14.7 m s$^{-1}$. Find the time, in seconds, until it returns to its starting point.", "3"),
  Q(3, 13, "Mechanics: projectiles", "A projectile has an initial vertical speed of 14 m s$^{-1}$. Find the maximum height, in metres, above its starting point.", "10"),
  Q(3, 14, "Mechanics: projectiles", "A ball is projected at 21 m s$^{-1}$ at $45^\\circ$ above the horizontal over level ground. Find its range, in metres.", "45"),
  Q(3, 15, "Mechanics: variable acceleration", "A particle has velocity $v=3t^2-4t$ m s$^{-1}$. Find its acceleration, in m s$^{-2}$, when $t=2$.", "8"),
  Q(3, 16, "Mechanics: variable acceleration", "A particle has displacement $s=t^3-6t^2$ metres. Find the non-zero time, in seconds, at which it is instantaneously at rest.", "4"),
  Q(3, 17, "Mechanics: variable acceleration", "A particle has acceleration $a=6t$ m s$^{-2}$ and $v=2$ m s$^{-1}$ when $t=0$. Find $v$ when $t=2$.", "14"),
  Q(3, 18, "Mechanics: friction", "A 5 kg block on a rough horizontal surface is on the point of sliding when pushed by a horizontal force of 14.7 N. Find the coefficient of friction.", "0.3"),
  Q(3, 19, "Mechanics: forces", "Find the acceleration, in m s$^{-2}$, of a particle sliding down a smooth plane inclined at $30^\\circ$ to the horizontal.", "4.9"),
  Q(3, 20, "Mechanics: moments", "A uniform rod $AB$ of length 4 m and weight 60 N rests on supports at $A$ and $B$. A 40 N weight is placed 1 m from $A$. Find the reaction, in newtons, at $B$.", "40"),
  Q(3, 21, "Mechanics: connected particles", "Particles of mass 3 kg and 5 kg hang on either side of a smooth pulley, joined by a light string. Find the acceleration, in m s$^{-2}$, of the system.", "2.45"),
  Q(3, 22, "Mechanics: forces", "A particle is in equilibrium under forces $(3\\mathbf{i}+2\\mathbf{j})$ N, $(-\\mathbf{i}+5\\mathbf{j})$ N and $\\mathbf{F}$. Find $\\mathbf{F}$.", "-2\\mathbf{i}-7\\mathbf{j}"),
  Q(3, 23, "Mechanics: vectors", "A particle has position $\\mathbf{r}=t^3\\mathbf{i}+2t\\mathbf{j}$ metres. Find its velocity when $t=2$.", "12\\mathbf{i}+2\\mathbf{j}"),
  Q(3, 24, "Mechanics: projectiles", "A ball is projected at 25 m s$^{-1}$ at an angle $\\alpha$ with $\\tan\\alpha=\\frac34$. Find its horizontal speed, in m s$^{-1}$.", "20"),
  Q(3, 25, "Mechanics: friction", "A particle is on the point of slipping down a rough plane inclined at $30^\\circ$ to the horizontal. Find the coefficient of friction.", "\\frac{1}{\\sqrt3}"),
];

export const questionsInSet = (set: 1 | 2 | 3): VegasQuestion[] => QUESTIONS.filter(q => q.set === set);

export type Rng = () => number;
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(arr: readonly T[], rng: Rng): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** The questions for one game: `set` 0 mixes all three sets; the last one drawn is the final round. */
export function buildGame(set: 0 | 1 | 2 | 3, count: number, rng: Rng): VegasQuestion[] {
  const pool = set === 0 ? QUESTIONS : questionsInSet(set);
  return shuffle(pool, rng).slice(0, Math.min(count, pool.length));
}

// ── The betting rules ────────────────────────────────────────────────────────

export interface Rules { start: number; min: number; max: number; allInFinal: boolean }

export const DEFAULT_RULES: Rules = { start: 50, min: 1, max: 20, allInFinal: true };

/** The most a group may stake: its stake limit, never more than its pot; in an all-in final round, the whole pot. */
export const stakeCap = (pot: number, rules: Rules, isFinal: boolean): number =>
  pot <= 0 ? 0 : isFinal && rules.allInFinal ? pot : Math.min(rules.max, pot);

/** Keep a stake between the minimum (or the whole pot if that is smaller) and the cap. A group with no money stakes nothing. */
export function clampStake(value: number, pot: number, rules: Rules, isFinal: boolean): number {
  if (pot <= 0) return 0;
  const lo = Math.min(rules.min, pot);
  return Math.max(lo, Math.min(Math.round(value), stakeCap(pot, rules, isFinal)));
}

/** Right adds the stake to the pot, wrong loses it; a group not marked keeps its pot. */
export const settle = (pots: number[], stakes: number[], marks: (boolean | null)[]): number[] =>
  pots.map((p, i) => (marks[i] === true ? p + stakes[i] : marks[i] === false ? p - stakes[i] : p));

export interface Standing { index: number; name: string; pot: number; winnings: number }

/** Highest pot first; groups level on money keep their original order. */
export const standings = (names: string[], pots: number[], start: number): Standing[] =>
  names.map((name, index) => ({ index, name, pot: pots[index], winnings: pots[index] - start }))
    .sort((a, b) => b.pot - a.pot || a.index - b.index);
