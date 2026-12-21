// The moves Non-Linear Simultaneous Equations explains, written to docs/design/TECHNIQUES_GUIDE.md: same labels, same order, every time.
import { step, mStep, type WorkingStep } from "../../shared";

// A titled first row, then one untitled row per further line.
const titledLines = (title: string, lines: string[]): WorkingStep[] =>
  lines.length ? [mStep(title, lines[0]), ...lines.slice(1).map((l) => step(l))] : [];

const coef = (n: number): string => (n === 1 ? "" : n === -1 ? "-" : `${n}`);
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const frac = (n: number, d: number): string => {
  const g = gcd(n, d) || 1, nn = n / g, dd = d / g;
  const sign = (nn < 0) !== (dd < 0) ? "-" : "";
  return Math.abs(dd) === 1 ? `${sign}${Math.abs(nn)}` : `${sign}\\dfrac{${Math.abs(nn)}}{${Math.abs(dd)}}`;
};

/** Solve a·v + b = c: subtract / add on both sides, then divide both sides. */
export const solveLinearSteps = (a: number, b: number, c: number, v = "x"): WorkingStep[] => {
  const rhs = c - b;
  const steps: WorkingStep[] = [];
  if (b !== 0) steps.push(mStep(b < 0 ? `Add ${-b} to both sides` : `Subtract ${b} from both sides`, [`${coef(a)}${v} = ${c} ${b < 0 ? "+" : "-"} ${Math.abs(b)}`, `= ${rhs}`]));
  if (a !== 1) steps.push(mStep(`Divide both sides by ${a}`, [`${v} = \\dfrac{${rhs}}{${a}}`, `= ${frac(rhs, a)}`]));
  return steps;
};

/** Read the roots off a factorised expression. `roots` are ready LaTeX strings. */
export const solveFactorsSteps = (roots: string[], v = "x"): WorkingStep[] => {
  const uniq = roots.filter((r, i) => roots.indexOf(r) === i);
  return [mStep("Set each factor equal to zero and solve", [uniq.map((r) => `${v} = ${r}`).join(" \\quad \\text{or} \\quad ")])];
};

/** Substitute a found value back to get the other unknown. Each line of `body` is its own row. */
export const substituteBackSteps = (varName: string, body: string | string[], ctx?: { value?: string; into?: string }): WorkingStep[] =>
  titledLines(ctx?.value && ctx?.into ? `Substitute ${ctx.value} into ${ctx.into} to find ${varName}` : `Substitute back to find ${varName}`, Array.isArray(body) ? body : [body]);

/** Rearrange an equation to make a variable the subject. */
export const makeSubjectSteps = (varName: string, resultLatex: string | string[], eqLabel = "(2)"): WorkingStep[] =>
  [mStep(`Rearrange equation ${eqLabel} to make ${varName} the subject`, resultLatex)];

/** The quadratic formula: a, b, c → substitute → simplify under the root → take + and − (when the roots are rational). */
export const quadraticFormulaSteps = (a: number, b: number, c: number, v = "x"): WorkingStep[] => {
  const disc = b * b - 4 * a * c, twoA = 2 * a;
  const formula = `${v} = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}`;
  const steps = [
    mStep("Write down a, b and c", [`a = ${a}, \\quad b = ${b}, \\quad c = ${c}`]),
    mStep("Substitute into the quadratic formula", [formula, `= \\dfrac{-(${b}) \\pm \\sqrt{(${b})^2 - 4(${a})(${c})}}{2(${a})}`]),
    mStep("Simplify under the root", [`${v} = \\dfrac{${-b} \\pm \\sqrt{${disc}}}{${twoA}}`]),
  ];
  const root = Math.sqrt(disc);
  if (disc > 0 && Number.isInteger(root)) {
    steps.push(mStep("Take + and − in turn", [`${v} = ${frac(-b + root, twoA)} \\quad \\text{or} \\quad ${v} = ${frac(-b - root, twoA)}`]));
  }
  return steps;
};
