import { LOOK, Q, S, makeSlide, textEl, titleEls } from "/src/decks/builder";
import { exactCoef, standardise } from "/src/tools/Number/StandardFormCore";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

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
  return { A, B, scaled, raw, text: fraction(a, b) + (scaled ? "=" + fraction(A, B) : "") + "=" + raw };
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
    const split = fraction(a, b) + times + fraction(power(m), power(n));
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

/** Natural width of each piece of maths at font size 100, measured in the browser (see `measure`), so the parts of one line can sit side by side. */
const widths = new Map<string, number>();
const wanted = new Set<string>();

async function measure(latex: string[]) {
  const require = createRequire(import.meta.url);
  const dist = path.dirname(require.resolve("katex/dist/katex.min.js"));
  const file = path.join(tmpdir(), "sfd-measure.html");
  writeFileSync(file, `<!DOCTYPE html><link rel="stylesheet" href="file://${dist}/katex.min.css"><script src="file://${dist}/katex.min.js"></script><body style="font-size:100px"></body>`);
  const { chromium } = require("playwright");
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto("file://" + file);
    await page.evaluate(() => document.fonts.ready);
    const out: number[] = await page.evaluate((list: string[]) => list.map(l => {
      const span = document.createElement("span");
      span.style.display = "inline-block";
      document.body.append(span);
      (window as unknown as { katex: { render: (t: string, e: HTMLElement) => void } }).katex.render(l.replace(/^\$|\$$/g, ""), span);
      return span.getBoundingClientRect().width;
    }), latex);
    latex.forEach((l, i) => widths.set(l, out[i]));
  } finally { await browser.close(); }
}

/** A row of the working. Each part appears on its own click and all sit on one line. */
type Row = { parts: string[]; label?: string; final?: boolean };

function stepSlide(key: string, title: string, rows: Row[], note?: string, brief?: string) {
  let y = 230;
  let step = 0;
  const els = rows.flatMap(r => {
    const tall = r.parts.some(isFraction);
    const multi = r.parts.length > 1;
    const h = tall ? 190 : 125;
    let size = tall ? 74 : multi ? 84 : 84;
    let parts;
    if (!multi) {
      parts = [math(70, y, r.label ? 960 : 1460, r.parts[0], size, step, !!r.final)];
    } else {
      r.parts.forEach(p => wanted.add(p));
      const natural = (sz: number) => r.parts.map(p => ((widths.get(p) ?? 600) * sz) / 100);
      const span = (sz: number) => natural(sz).reduce((a, b) => a + b, 0) + 0.3 * sz * (r.parts.length - 1);
      size = Math.min(size, Math.floor((size * 1440) / span(size)));   // shrink a long line to fit the slide
      const gap = 0.3 * size;
      const w = natural(size);
      let x = 800 - span(size) / 2;
      parts = r.parts.map((p, k) => {
        const el = textEl(x, y, Math.min(w[k] + 300, 1598 - x), tall ? 270 : h, "$" + p + "$", size,
          { align: "left", middle: true, colour: r.final && k === r.parts.length - 1 ? LOOK.green : LOOK.ink, fixed: true, step: step + k });
        x += w[k] + gap;
        return el;
      });
    }
    const labelStep = step + r.parts.length - 1;
    const label = r.label
      ? multi
        ? [textEl(100, y + h - 10 + (tall ? 36 : 0), 1400, 56, r.label, 38, { ...centre, colour: LOOK.grey, fixed: true, step: labelStep })]
        : [textEl(1080, y, 440, h, r.label, 42, { middle: true, fixed: true, step: labelStep })]
      : [];
    y += h + (multi && r.label ? 60 : 20) + 20 + (tall && r.label ? 30 : 0);
    step += r.parts.length;
    return [...parts, ...label];
  });
  return makeSlide("sfd-" + key, "teach", title, [
    ...titleEls(title),
    ...els,
    ...(note ? [textEl(100, 790, 1400, 80, note, 42, { ...centre, colour: LOOK.grey, step: step - 1 })] : []),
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

function bookSet(key: string, title: string, inputs: Calculation[], instruction: string, cols = 2) {
  return S.bookWork("sfd-" + key, inputs.map((input, i) => {
    const { prompt, answer, working } = calculation(input);
    // Two lines ((a × 10^m) then × (b × 10^n)), right-aligned like a column sum with the operator hanging to the left, so each line can be set about twice as large in a three-column grid.
    const [first, second] = prompt.split(/(?<=\))(?=\\(?:times|div)\()/);
    const sign = second.startsWith("\\times") ? "\\times" : "\\div";
    const made = q(key + "-" + i, prompt, answer, working);
    // the operator hangs to the left of the second number, so the two numbers sit directly above one another
    return { ...made, question: ["$\\begin{array}{rr} & " + first + "\\\\" + sign + " & " + second.slice(sign.length) + "\\end{array}$"] };
  }), cols, instruction, title + " book work");
}

/** Book work: three sets of eight (multiply, divide, then a mix of both), each closing its section. Fresh questions, none repeated from the whiteboard sets. */
const bookSets = {
  multiply: bookSet("bk-multiply", "Multiplying", [
      ["multiply", "2.5", 3, "4", 2], ["multiply", "1.8", 5, "2.5", 2], ["multiply", "5.2", 6, "1.75", 3],
      ["multiply", "3.5", -2, "2.6", 5], ["multiply", "6.4", 4, "2.5", -6], ["multiply", "9.5", 4, "2", -2],
      ["multiply", "8.3", -3, "2", -2], ["multiply", "3.4", -3, "2.5", -4], ["multiply", "6.5", 3, "1.2", -5],
    ], "Copy into your book. Calculate and give each answer in standard form.", 3),
  divide: bookSet("bk-divide", "Dividing", [
      ["divide", "9.6", 7, "1.2", 3], ["divide", "5.4", 5, "1.8", 2], ["divide", "9.9", 4, "4.5", -1],
      ["divide", "4.5", -3, "1.8", 4], ["divide", "7.8", 2, "1.2", -3], ["divide", "2.1", 6, "8.4", 2],
      ["divide", "3.9", -5, "6.5", -2], ["divide", "2.6", -2, "1.6", 3], ["divide", "1.9", 3, "3.8", 5],
    ], "Copy into your book. Calculate and give each answer in standard form.", 3),
  mixed: bookSet("bk-mixed", "Multiply or divide?", [
      ["multiply", "1.6", 3, "2.5", 4], ["divide", "8.4", 5, "2.1", 2],
      ["multiply", "6.5", -4, "2.2", 2], ["divide", "1.8", 3, "7.2", 5],
      ["multiply", "5.4", 6, "3.5", -2], ["divide", "6.4", -3, "1.6", -1],
      ["multiply", "4.6", 5, "2.5", -3], ["divide", "7.2", 4, "4.5", -2],
      ["multiply", "3.8", -3, "2.5", 5],
    ], "Copy into your book. Calculate and give each answer in standard form.", 3),
};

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

function deck() {
const scaling = stepSlide("scale-one", "Scaling to a whole number", [
  { parts: [sf("2.4", 5), "=" + sf(24, 4)], final: true },
], "Multiply the coefficient by 10 and take 1 off the exponent. The value does not change.",
"Show that moving the decimal point right is balanced by lowering the exponent.");

const scalingTwo = stepSlide("scale-two", "More than one decimal place", [
  { parts: [sf("1.25", 4), "=" + sf(125, 2)], final: true },
], "Two decimal places: multiply the coefficient by 100 and take 2 off the exponent.");

  return {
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
    scalingTwo,
    stepSlide("scale-negative", "Negative exponents", [
      { parts: [sf("3.2", -3), "=" + sf(32, -4)], final: true },
    ], "The exponent still goes down by 1, so −3 becomes −4.",
    "The trap: -3 becomes -2. Lowering the exponent by 1 moves it further from zero."),
    scaleSet("scale-practice", "Write with a whole-number coefficient", [
      ["8.5", 6], ["1.8", -3], ["5.7", -2], ["4.06", -1], ["9.1", 2],
    ], "Count the decimal places, multiply the coefficient by that power of ten and lower the exponent by the same amount."),
    S.divider("sfd-multiply", "Multiplying"),
    methodSlide(),
    stepSlide("multiply-1", "Example 1 · Step 1: Scale", [
      { parts: [brk(e("2.4", 5)) + times + brk(e("3.2", 3)), "=" + brk(e("24", 4)) + times + brk(e("32", 2))],
        label: "Scale each number: coefficient ×10, exponent −1", final: true },
    ], undefined, "Name the three moves: scale to whole numbers, calculate, convert back."),
    stepSlide("multiply-2", "Example 1 · Step 2: Calculate", [
      { parts: [brk(e("24", 4)) + times + brk(e("32", 2)), "=" + brk("24" + times + "32") + times + brk(power(4) + times + power(2))],
        label: "Regroup: whole numbers together, powers of ten together" },
      { parts: ["=" + e("768", 6)], label: "Multiply, then add the exponents", final: true },
    ]),
    stepSlide("multiply-3", "Example 1 · Step 3: Convert back", [
      { parts: [e("768", 6), "=" + brk(e("7.68", 2)) + times + power(6)], label: "768 is 7.68 × 10²" },
      { parts: ["=" + e("7.68", 8)], label: "Add 2 to the exponent", final: true },
    ], undefined, "This is the numbers-in-parts move from Standard Form 1."),
    stepSlide("multiply-neg-1", "Example 2 · Step 1: Scale", [
      { parts: [brk(e("2.4", 4)) + times + brk(e("3.2", -3)), "=" + brk(e("24", 3)) + times + brk(e("32", -4))],
        label: "Both exponents go down by 1", final: true },
    ], undefined, "The exponent -3 becomes -4, not -2."),
    stepSlide("multiply-neg-2", "Example 2 · Steps 2 and 3: Calculate and convert back", [
      { parts: [brk(e("24", 3)) + times + brk(e("32", -4)), "=" + brk("24" + times + "32") + times + brk(power(3) + times + power(-4))],
        label: "Regroup" },
      { parts: ["=" + e("768", -1), "=" + e("7.68", 1)], label: "3 + (−4) = −1, then convert back: add 2", final: true },
    ]),
    S.discuss("sfd-discuss-one",
      "Zara scales only $2.4 \\times 10^5$ to $24 \\times 10^4$ and then works out $24 \\times 3.2$. Does her method still work? Why might we scale both numbers?",
      "Yes, the value never changes. But $24 \\times 3.2$ still has a decimal point to deal with. Scaling both leaves two whole numbers to multiply.",
      "Scale only the first number to work out $(1.1 \\times 10^4) \\times (5 \\times 10^2)$.",
      "5.5 \\times 10^6"),
    calculationSet("multiply-practice", "Multiply with decimal coefficients", [
      ["multiply", "1.7", 4, "3", 2], ["multiply", "1.2", 3, "3.1", 4], ["multiply", "1.4", 5, "2.5", -3],
      ["multiply", "4.5", 2, "1.6", 5], ["multiply", "2.5", -3, "3.4", 6], ["multiply", "3.5", 2, "1.2", -5],
      ["multiply", "6.5", -4, "1.6", 3], ["multiply", "4.4", -6, "2.5", -2],
    ], "One decimal, then two, then negative powers woven in. Pupils write the scaled expression before calculating, and watch the exponent when it crosses zero."),
    bookSets.multiply,
    S.divider("sfd-divide", "Dividing"),
    stepSlide("divide-decimal-divisor", "Dividing by a decimal", [
      { parts: [fraction("4.2", "1.5"), "=" + fraction(42, 15), "=2.8"], label: "Multiply top and bottom by 10 so the divisor is whole", final: true },
    ], "Then use bus stop. Only the coefficients are scaled, never the powers of ten.",
    "Ask how many times 1.5 goes into 4.2, then show the whole-number version."),
    S.whiteboard("sfd-divide-decimals", "Divide the coefficients", [
      ["6.3", "1.4"], ["8.4", "1.6"], ["9.1", "1.4"], ["5.6", "2.5"],
    ].map(([a, b], i) => {
      const c = coefficientDivision(a, b);
      return q("dd-" + i, a + div + b, c.raw, ["$" + c.text + "$"]);
    }), "Scale the divisor to a whole number, then bus stop. Include a quotient with two decimal places."),
    stepSlide("divide-0", "Example 1 · Split the calculation", [
      { parts: [fraction(sf("3.6", 7), sf("4.8", 2)), "=" + fraction("3.6", "4.8") + times + fraction(power(7), power(2))],
        label: "Separate the coefficients from the powers of ten", final: true },
    ], undefined, "Do not scale the standard form numbers. Divide the coefficients, subtract the exponents."),
    stepSlide("divide-1", "Example 1 · Step 1: Divide the coefficients", [
      { parts: [fraction("3.6", "4.8"), "=" + fraction(36, 48), "=0.75"],
        label: "Multiply top and bottom by 10, then bus stop", final: true },
    ]),
    stepSlide("divide-2", "Example 1 · Step 2: Divide the powers of ten", [
      { parts: [fraction(power(7), power(2)), "=10^{7-2}", "=" + power(5)], label: "Subtract the exponents", final: true },
    ]),
    stepSlide("divide-3", "Example 1 · Step 3: Combine and convert back", [
      { parts: ["0.75" + times + power(5), "=" + brk(e("7.5", -1)) + times + power(5), "=" + e("7.5", 4)],
        label: "0.75 is 7.5 × 10⁻¹: take 1 off the exponent", final: true },
    ], undefined, "0.75 is below 1, so convert back."),
    stepSlide("divide-neg-model", "Example 2 · With a negative power", [
      { parts: [fraction(sf("8.1", 3), sf("2.7", -2)), "=" + fraction("8.1", "2.7") + times + fraction(power(3), power(-2))],
        label: "Separate the coefficients from the powers of ten" },
      { parts: ["=3" + times + "10^{3-(-2)}", "=" + e("3", 5)], label: "Subtract a negative: add", final: true },
    ], undefined, "Subtracting a negative exponent is adding its opposite (Standard Form 2)."),
    calculationSet("divide-practice", "Divide with decimal coefficients", [
      ["divide", "5.4", 6, "2", 2], ["divide", "7.2", 8, "1.8", 3], ["divide", "1.4", 4, "2.5", 6],
      ["divide", "5.2", -3, "1.3", -5], ["divide", "6.5", 4, "2.5", -2], ["divide", "3.3", -2, "1.2", 3],
      ["divide", "2.1", -3, "3.5", -1], ["divide", "9.5", -2, "1.9", 4],
    ], "Whole-number quotients first, then decimal divisors, then a quotient below 1, with negative powers woven in. Subtracting a negative exponent adds."),
    bookSets.divide,
    S.divider("sfd-mixed", "Mixed practice"),
    bookSets.mixed,
    S.summary("sfd-summary", "Summary", [
      "Multiplying: scale each decimal to a whole number. Multiply the coefficient by 10 for each place and lower the exponent by 1 for each.",
      "Multiplying: multiply the whole numbers, then add the exponents.",
      "Dividing: divide the coefficients (make the divisor whole if needed), then subtract the exponents.",
      "Take care with negative exponents: $-3$ scales to $-4$, and subtracting a negative adds.",
      "Convert back so that $1\\le A<10$.",
    ]),
  ],
};
}

export default async () => {
  deck();                       // first pass: collects every line of maths that needs measuring
  await measure([...wanted]);
  return deck();
};
