import { LOOK, Q, S, makeSlide, textEl, titleEls } from "/src/decks/builder";
import { exactCoef, standardise } from "/src/tools/Number/StandardFormCore";

const tool = "standard-form";
const id = "standard-form-decimals";
const q = (key: string, prompt: string, answer: string, working: string[] = []) =>
  Q.open(`sfd-${key}`, tool, "level1", `$${prompt}$`, `$${answer}$`, working);
const centre = { align: "center", middle: true };
const isFraction = (latex: string) => latex.includes("\\frac");
const math = (x: number, y: number, w: number, latex: string, size: number, step = 0, final = false) =>
  textEl(x, y, w, isFraction(latex) ? 166 : 110, "$" + latex + "$", size,
    { ...centre, colour: final ? LOOK.green : LOOK.ink, fixed: true, step });
const times = String.raw`\times`;
const div = String.raw`\div`;
const power = (n: number) => `10^{${n}}`;
const fraction = (top: string | number, bottom: string | number) => "\\frac{" + top + "}{" + bottom + "}";
const line = (latex: string) => "$" + latex + "$";
const sf = (a: string | number, n: number) => `${a}${times}${power(n)}`;

type Operation = "multiply" | "divide";
/** Coefficients are strings so that "2.4" and "4" print exactly as written. */
type Calculation = [Operation, string, number, string, number];

/** "2.4" becomes the whole number 24 with one decimal place. */
function whole(coefficient: string) {
  const places = coefficient.split(".")[1]?.length ?? 0;
  return { n: Number(coefficient.replace(".", "")), places };
}

function exact(n: number, d: number) {
  const result = exactCoef(n, d, 3);
  if (result === null) throw new Error("Expected a terminating decimal within three places: " + n + "/" + d);
  return result;
}

function indexWork(op: Operation, m: number, n: number) {
  const divide = op === "divide";
  const exponent = divide ? m - n : m + n;
  const second = n < 0 ? "(" + n + ")" : n;
  return power(m) + (divide ? div : times) + power(n) + "=10^{" +
    m + (divide ? "-" : "+") + second + "}=" + power(exponent);
}

/** Scaling a decimal coefficient to a whole number: times 10 for each place, exponent down by one for each. */
function scale(coefficient: string, m: number) {
  const { n, places } = whole(coefficient);
  return { n, m: m - places, places, text: sf(n, m - places), original: sf(coefficient, m) };
}

/** Dividing coefficients: multiply both by the same power of ten so the divisor is whole, then divide. */
function coefficientDivision(a: string, b: string) {
  const places = Math.max(whole(a).places, whole(b).places);
  const A = Math.round(Number(a) * 10 ** places);
  const B = Math.round(Number(b) * 10 ** places);
  const scaled = whole(b).places > 0;
  const raw = exact(A, B);
  return { A, B, scaled, raw, text: a + div + b + (scaled ? "=" + A + div + B : "") + "=" + raw };
}

function calculation([op, a, m, b, n]: Calculation) {
  const divide = op === "divide";
  const symbol = divide ? div : times;
  const prompt = "(" + sf(a, m) + ")" + symbol + "(" + sf(b, n) + ")";
  if (divide) {
    // The powers of ten are not scaled: divide the coefficients, subtract the exponents.
    const c = coefficientDivision(a, b);
    const exponent = m - n;
    const { cN, cD, k } = standardise(c.A, c.B);
    const answer = sf(Number(exact(cN, cD)), exponent + k);
    const split = "(" + a + div + b + ")" + times + "(" + power(m) + div + power(n) + ")";
    const working = [
      line(split),
      line(c.text),
      line(sf(c.raw, exponent)),
    ];
    if (k !== 0) working.push(line(sf(c.raw, exponent) + "=" + answer));
    return { prompt, answer, working, scaled: "", split, coef: c.text, raw: Number(c.raw), exponent, adjustment: k };
  }
  const A = scale(a, m);
  const B = scale(b, n);
  const raw = A.n * B.n;
  const exponent = A.m + B.m;
  const { cN, cD, k } = standardise(raw, 1);
  const answer = sf(Number(exact(cN, cD)), exponent + k);
  const scaled = "(" + A.text + ")" + symbol + "(" + B.text + ")";
  const split = "(" + A.n + times + B.n + ")" + times + "(" + power(A.m) + times + power(B.m) + ")";
  const working = [
    line(scaled),
    line(split),
    line(sf(raw, exponent)),
  ];
  if (k !== 0) working.push(line(sf(raw, exponent) + "=" + answer));
  return { prompt, answer, working, scaled, split, coef: "", raw, exponent, adjustment: k };
}

function calculationSet(key: string, title: string, inputs: Calculation[], brief: string) {
  return S.whiteboard("sfd-" + key, title, inputs.map((input, i) => {
    const { prompt, answer, working } = calculation(input);
    return q(key + "-" + i, prompt, answer, working);
  }), brief);
}

function model(key: string, title: string, question: string, rows: string[], note: string, brief?: string) {
  let y = 164;
  const equations = [question, ...rows].map((row, i) => {
    const equation = math(100, y, 1400, row, isFraction(row) ? 70 : 76, i, i === rows.length);
    y += isFraction(row) ? 158 : 104;
    return equation;
  });
  return makeSlide("sfd-" + key, "teach", title, [
    ...titleEls(title),
    ...equations,
    textEl(100, 786, 1400, 88, note, 44, { ...centre, colour: LOOK.grey, step: rows.length }),
  ], brief);
}

type Row = { latex: string; label?: string; final?: boolean };

/** One step per slide: short equations on the left, a plain-words label for each move on the right. */
function stepSlide(key: string, title: string, rows: Row[], note?: string, brief?: string) {
  const y0 = 220;
  const gap = 170;
  return makeSlide("sfd-" + key, "teach", title, [
    ...titleEls(title),
    ...rows.flatMap((r, i) => [
      math(70, y0 + i * gap, 960, r.latex, 78, i, !!r.final),
      ...(r.label ? [textEl(1080, y0 + i * gap, 440, 110, r.label, 42, { middle: true, fixed: true, step: i })] : []),
    ]),
    ...(note ? [textEl(100, 786, 1400, 88, note, 44, { ...centre, colour: LOOK.grey, step: rows.length - 1 })] : []),
  ], brief);
}

function methodSlide() {
  const steps = ["Scale each decimal to a whole number", "Calculate", "Convert back to standard form"];
  return makeSlide("sfd-method", "teach", "The method", [
    ...titleEls("The method"),
    ...steps.flatMap((t, i) => [
      textEl(180, 230 + i * 190, 120, 120, String(i + 1), 80, { ...centre, colour: LOOK.green, fixed: true, step: i }),
      textEl(330, 230 + i * 190, 1100, 120, t, 62, { middle: true, step: i }),
    ]),
  ], "Name the three steps before modelling them. The same three steps work for dividing, with the coefficients divided directly.");
}

const e = (a: string, m: number) => sf(a, m);
const brk = (x: string) => "(" + x + ")";

/** Rewriting one number: the question, then the whole-number form. */
function scaleSet(key: string, title: string, inputs: [string, number][], brief: string) {
  return S.whiteboard("sfd-" + key, title, inputs.map(([c, m], i) => {
    const s = scale(c, m);
    return q(key + "-" + i, s.original, s.text, [
      line(c + times + power(m) + "=" + s.n + times + power(s.m)),
    ]);
  }), brief);
}

function worksheet() {
  const block = (instruction: string, inputs: Calculation[]) => {
    const questions = inputs.map(calculation);
    return { instruction, parts: questions.map(x => x.prompt), answers: questions.map(x => x.answer) };
  };
  return S.textbookSheet("sfd-mixed-book", {
    title: "Standard Form: Decimal Coefficients",
    note: "Write your answers in your book. Show your working and give each answer in standard form.",
    cols: 2,
    blocks: [
      block("Multiply. Give each answer in standard form.", [
        ["multiply", "2.5", 3, "4", 2], ["multiply", "1.8", 5, "2.5", 2],
        ["multiply", "3.5", -2, "2.4", 5], ["multiply", "6.4", 4, "1.5", -6],
        ["multiply", "8.3", -3, "2", -2], ["multiply", "5.2", 6, "1.75", 3],
      ]),
      block("Divide. Give each answer in standard form.", [
        ["divide", "9.6", 7, "1.2", 3], ["divide", "5.4", 5, "3.6", 2],
        ["divide", "2.1", 6, "8.4", 2], ["divide", "4.5", -3, "1.8", 4],
        ["divide", "7.8", 2, "1.5", -3], ["divide", "3.9", -5, "7.5", -2],
      ]),
      block("Mixed practice. Calculate and give each answer in standard form.", [
        ["multiply", "1.6", 3, "2.5", 4], ["divide", "8.4", 5, "2.1", 2],
        ["multiply", "7.5", -4, "2.4", 2], ["divide", "1.8", 3, "7.2", 5],
        ["multiply", "4.2", 6, "3.5", -2], ["divide", "6.4", -3, "1.6", -1],
      ]),
    ],
  }, tool);
}

function retrieval() {
  const slide = S.quick("sfd-retrieval", "Last lesson", [
    q("r1", "530" + times + power(4), sf(5.3, 6)),
    q("r2", "(" + sf(3, 4) + ")" + times + "(" + sf(2, 5) + ")", sf(6, 9)),
    q("r3", "64" + times + power(-5), sf(6.4, -4)),
    q("r4", "(" + sf(6, 3) + ")" + div + "(" + sf(4, 5) + ")", sf(1.5, -2)),
  ], 2, "Give each answer in standard form.");
  return { ...slide, els: slide.els.map(el => el.kind === "grid"
    ? { ...el, fixed: true, size: 90, answerFixed: true, answerSize: 77 }
    : el) };
}

const scaling = model("scale-one", "Scaling to a whole number", sf("2.4", 5), [
  "=" + sf(24, 4),
], "Multiply the coefficient by 10 and take 1 off the exponent. The value does not change.",
"Show that moving the decimal point right is balanced by lowering the exponent.");

const scalingTwo = model("scale-two", "More than one decimal place", sf("1.25", 4), [
  "=" + sf(125, 2),
], "Two decimal places: multiply the coefficient by 100 and take 2 off the exponent.");

export default () => ({
  id, tool, title: "Standard Form 3: Decimal Coefficients", strand: "Number", questionVersion: 2,
  summary: "Multiply and divide numbers in standard form when the coefficients are decimals, by scaling to whole numbers first.",
  slides: [
    S.title("sfd-title", "Standard Form", "Decimal coefficients"),
    S.objective("sfd-objective", "Multiply and divide standard form numbers with decimal coefficients.", [
      "Multiplying: scale each decimal to a whole number, changing the exponent to match",
      "Dividing: divide the coefficients (scaling a decimal divisor) and subtract the exponents",
      "Convert the result back to standard form",
      "Work with positive and negative powers of ten",
    ]),
    retrieval(),
    S.divider("sfd-scale", "Scaling to whole numbers"),
    scaling,
    S.discuss("sfd-discuss-scale",
      "Sam writes $2.4 \\times 10^5 = 24 \\times 10^6$. What has gone wrong?",
      "Making the coefficient 10 times bigger must be balanced by making the power of ten 10 times smaller, so the exponent goes down by 1.",
      "Rewrite $2.4 \\times 10^5$ with a whole-number coefficient.",
      "24 \\times 10^4"),
    scalingTwo,
    model("scale-negative", "Negative exponents", sf("3.2", -3), [
      "=" + sf(32, -4),
    ], "The exponent still goes down by 1, so $-3$ becomes $-4$.",
    "The trap: -3 becomes -2. Lowering the exponent by 1 moves it further from zero."),
    scaleSet("scale-practice", "Write with a whole-number coefficient", [
      ["8.5", 6], ["1.8", -3], ["5.7", -2], ["4.06", -1], ["9.1", 2],
    ], "Count the decimal places, multiply the coefficient by that power of ten and lower the exponent by the same amount."),
    S.divider("sfd-multiply", "Multiplying"),
    methodSlide(),
    stepSlide("multiply-1", "Step 1: Scale", [
      { latex: brk(e("2.4", 5)) + times + brk(e("3.2", 3)) },
      { latex: e("2.4", 5) + "=" + e("24", 4), label: "×10 and exponent −1" },
      { latex: e("3.2", 3) + "=" + e("32", 2), label: "×10 and exponent −1" },
      { latex: "=" + brk(e("24", 4)) + times + brk(e("32", 2)), final: true },
    ], undefined, "Name the three moves: scale to whole numbers, calculate, convert back."),
    stepSlide("multiply-2", "Step 2: Calculate", [
      { latex: brk(e("24", 4)) + times + brk(e("32", 2)) },
      { latex: "=" + brk("24" + times + "32") + times + brk(power(4) + times + power(2)), label: "Regroup" },
      { latex: "=" + e("768", 6), label: "Multiply, then add the exponents", final: true },
    ]),
    stepSlide("multiply-3", "Step 3: Convert back", [
      { latex: e("768", 6) },
      { latex: "=" + brk(e("7.68", 2)) + times + power(6), label: "768 is 7.68 × 10²" },
      { latex: "=" + e("7.68", 8), label: "Add 2 to the exponent.", final: true },
    ], undefined, "This is the numbers-in-parts move from Standard Form 1."),
    calculationSet("multiply-one", "Multiply: one decimal", [
      ["multiply", "1.7", 4, "3", 2], ["multiply", "2.9", 6, "2", 3], ["multiply", "2", -3, "4.5", 5],
    ], "Only one number needs scaling. Pupils write the scaled expression before calculating."),
    calculationSet("multiply-both", "Multiply: two decimals", [
      ["multiply", "1.2", 3, "3.1", 4], ["multiply", "4.5", 2, "1.6", 5], ["multiply", "2.5", -3, "3.4", 6],
      ["multiply", "2.6", -2, "2.5", -4], ["multiply", "1.35", 4, "4.4", 2],
    ], "Both numbers are scaled. Include negative exponents and a two-decimal-place coefficient."),
    stepSlide("multiply-neg-1", "Negative powers: scale", [
      { latex: brk(e("2.4", 4)) + times + brk(e("3.2", -3)) },
      { latex: "=" + brk(e("24", 3)) + times + brk(e("32", -4)), label: "Both exponents go down by 1", final: true },
    ], undefined, "The exponent -3 becomes -4, not -2."),
    stepSlide("multiply-neg-2", "Negative powers: calculate", [
      { latex: brk(e("24", 3)) + times + brk(e("32", -4)) },
      { latex: "=" + brk("24" + times + "32") + times + brk(power(3) + times + power(-4)), label: "Regroup" },
      { latex: "=" + e("768", -1), label: "3 + (−4) = −1" },
      { latex: "=" + e("7.68", 1), label: "Convert back: add 2", final: true },
    ]),
    calculationSet("multiply-neg", "Multiply: mixed powers", [
      ["multiply", "1.4", 5, "2.5", -3], ["multiply", "3.5", 2, "1.2", -5], ["multiply", "6.5", -4, "1.6", 3],
      ["multiply", "4.4", -6, "2.5", -2], ["multiply", "8.5", 3, "1.4", -1],
    ], "One negative power, then two. Watch the exponent when it crosses zero."),
    S.divider("sfd-divide", "Dividing"),
    model("divide-decimal-divisor", "Dividing by a decimal", "4.2" + div + "1.5", [
      "=" + "42" + div + "15", "=" + "2.8",
    ], "Multiply both numbers by 10 so that the divisor is whole. The answer does not change. Then use bus stop.",
    "Only the coefficients are scaled, never the powers of ten. Ask how many times 1.5 goes into 4.2, then show the whole-number version."),
    S.whiteboard("sfd-divide-decimals", "Divide the coefficients", [
      ["6.3", "1.4"], ["8.4", "1.6"], ["9.1", "1.4"], ["5.6", "2.5"],
    ].map(([a, b], i) => {
      const c = coefficientDivision(a, b);
      return q("dd-" + i, a + div + b, c.raw, ["$" + c.text + "$"]);
    }), "Scale the divisor to a whole number, then bus stop. Include a quotient with two decimal places."),
    stepSlide("divide-0", "Split the calculation", [
      { latex: brk(e("3.6", 7)) + div + brk(e("4.8", 2)) },
      { latex: "=" + brk("3.6" + div + "4.8") + times + brk(power(7) + div + power(2)), label: "Separate the two parts" },
    ], undefined, "Do not scale the standard form numbers. Divide the coefficients, subtract the exponents."),
    stepSlide("divide-1", "Step 1: Divide the coefficients", [
      { latex: "3.6" + div + "4.8" },
      { latex: "=36" + div + "48", label: "Make the divisor whole" },
      { latex: "=0.75", label: "Bus stop", final: true },
    ]),
    stepSlide("divide-2", "Step 2: Divide the powers of ten", [
      { latex: power(7) + div + power(2) },
      { latex: "=10^{7-2}", label: "Subtract the exponents" },
      { latex: "=" + power(5), final: true },
    ]),
    stepSlide("divide-3", "Step 3: Combine and convert back", [
      { latex: "0.75" + times + power(5) },
      { latex: "=" + brk(e("7.5", -1)) + times + power(5), label: "0.75 is 7.5 × 10⁻¹" },
      { latex: "=" + e("7.5", 4), label: "Take 1 off the exponent.", final: true },
    ], undefined, "0.75 is below 1, so convert back."),
    calculationSet("divide-practice", "Divide with decimal coefficients", [
      ["divide", "5.4", 6, "2", 2], ["divide", "7.2", 8, "1.8", 3], ["divide", "9.6", 5, "1.6", 2],
      ["divide", "1.4", 4, "2.5", 6], ["divide", "3.3", -2, "1.2", 3], ["divide", "6.3", 3, "3.5", -2],
    ], "Whole-number quotients first, then decimal divisors, then a quotient below 1 and a negative exponent."),
    stepSlide("divide-neg-model", "Negative powers: dividing", [
      { latex: brk(e("8.1", 3)) + div + brk(e("2.7", -2)) },
      { latex: "=" + brk("8.1" + div + "2.7") + times + brk(power(3) + div + power(-2)), label: "Separate the two parts" },
      { latex: "=3" + times + "10^{3-(-2)}", label: "Subtract a negative: add" },
      { latex: "=" + e("3", 5), final: true },
    ], undefined, "Subtracting a negative exponent is adding its opposite (Standard Form 2)."),
    calculationSet("divide-neg", "Divide: negative powers", [
      ["divide", "5.2", -3, "1.3", -5], ["divide", "6.5", 4, "2.5", -2],
      ["divide", "2.1", -3, "3.5", -1], ["divide", "9.5", -2, "1.9", 4],
    ], "Subtracting a negative exponent, and a quotient below 1 with a negative exponent."),
    S.divider("sfd-mixed", "Mixed practice"),
    worksheet(),
    S.summary("sfd-summary", "Summary", [
      "Multiplying: scale each decimal to a whole number. Multiply the coefficient by 10 for each place and lower the exponent by 1 for each.",
      "Multiplying: multiply the whole numbers, then add the exponents.",
      "Dividing: divide the coefficients (make the divisor whole if needed), then subtract the exponents.",
      "Take care with negative exponents: $-3$ scales to $-4$, and subtracting a negative adds.",
      "Convert back so that $1\\le A<10$.",
    ]),
  ],
});
