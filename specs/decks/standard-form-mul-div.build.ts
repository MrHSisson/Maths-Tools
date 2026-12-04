import { LOOK, Q, S, lineEl, makeSlide, textEl, titleEls } from "/src/decks/builder";
import { exactCoef, standardise } from "/src/tools/Number/StandardFormCore";

const tool = "standard-form";
const id = "standard-form-mul-div";
const q = (key: string, prompt: string, answer: string, working: string[] = []) =>
  Q.open(`sfmd-${key}`, tool, "level1", `$${prompt}$`, `$${answer}$`, working);
const centre = { align: "center", middle: true };
const isFraction = (latex: string) => latex.includes("\\frac");
const math = (x: number, y: number, w: number, latex: string, size: number, step = 0, final = false) =>
  textEl(x, y, w, isFraction(latex) ? 166 : 110, "$" + latex + "$", size,
    { ...centre, colour: final ? LOOK.green : LOOK.ink, fixed: true, step });
const times = String.raw`\times`;
const div = String.raw`\div`;
const power = (n: number) => `10^{${n}}`;
const sf = (a: number, n: number) => `${a}${times}${power(n)}`;
const calc = (a: number, m: number, op: string, b: number, n: number) =>
  `(${sf(a, m)})${op}(${sf(b, n)})`;

const multiplication = makeSlide("sfmd-commutativity", "teach", "Multiplying in standard form", [
  ...titleEls("Multiplying in standard form"),
  math(100, 155, 1400, '3' + times + '4=4' + times + '3', 86),
  textEl(100, 250, 1400, 70, "Commutativity lets us swap the order of factors.", 46, { ...centre, colour: LOOK.grey }),
  math(70, 350, 920, calc(2, 2, times, 3, 4), 80),
  math(70, 463, 920, '=2' + times + '3' + times + power(2) + times + power(4), 80, 1),
  textEl(1080, 463, 440, 100, "Commutativity\nSwap 3 and $10^2$.", 42, { middle: true, step: 1 }),
  math(70, 576, 920, '=(2' + times + '3)' + times + '(' + power(2) + times + power(4) + ')', 80, 2),
  textEl(1080, 576, 440, 100, "Associativity\nRegroup the factors.", 42, { middle: true, step: 2 }),
  math(70, 689, 920, '=' + sf(6, 6), 80, 3, true),
  textEl(1080, 689, 440, 100, "Index law\nAdd the exponents.", 42, { middle: true, step: 3 }),
]);

type Operation = "multiply" | "divide";
type Calculation = [Operation, number, number, number, number];

const fraction = (top: string | number, bottom: string | number) => "\\frac{" + top + "}{" + bottom + "}";
const line = (latex: string) => "$" + latex + "$";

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

function calculation([op, a, m, b, n]: Calculation) {
  const divide = op === "divide";
  const symbol = divide ? div : times;
  const numerator = divide ? a : a * b;
  const denominator = divide ? b : 1;
  const raw = Number(exact(numerator, denominator));
  const exponent = divide ? m - n : m + n;
  const { cN, cD, k } = standardise(numerator, denominator);
  const answer = sf(Number(exact(cN, cD)), exponent + k);
  const prompt = calc(a, m, symbol, b, n);
  const split = divide
    ? fraction(a, b) + times + fraction(power(m), power(n))
    : "(" + a + times + b + ")" + times + "(" + power(m) + times + power(n) + ")";
  const working = [
    line(split),
    line(a + symbol + b + "=" + raw),
    line(indexWork(op, m, n)),
    line(sf(raw, exponent)),
  ];
  if (k !== 0) working.push(line(sf(raw, exponent) + "=" + answer));
  return { prompt, answer, working, split, raw, exponent, adjustment: k };
}

function indexSet(key: string, op: Operation, pairs: [number, number][]) {
  const divide = op === "divide";
  return S.whiteboard("sfmd-" + key, divide ? "Dividing powers of ten" : "Multiplying powers of ten",
    pairs.map(([m, n], i) => q(key + "-" + i, power(m) + (divide ? div : times) + power(n),
      power(divide ? m - n : m + n), [line(indexWork(op, m, n))])));
}

function calculationSet(key: string, title: string, inputs: Calculation[], brief: string) {
  return S.whiteboard("sfmd-" + key, title, inputs.map((input, i) => {
    const { prompt, answer, working } = calculation(input);
    return q(key + "-" + i, prompt, answer, working);
  }), brief);
}

function model(key: string, title: string, question: string, rows: string[], note: string, brief?: string) {
  let y = 164;
  const equations = [question, ...rows].map((row, i) => {
    const equation = math(100, y, 1400, row, isFraction(row) ? 77 : 82, i, i === rows.length);
    y += isFraction(row) ? 173 : 116;
    return equation;
  });
  return makeSlide("sfmd-" + key, "teach", title, [
    ...titleEls(title),
    ...equations,
    textEl(100, 786, 1400, 88, note, 44, { ...centre, colour: LOOK.grey, step: rows.length }),
  ], brief);
}

function operationModel(key: string, input: Calculation, note: string) {
  const [op, , m, , n] = input;
  const { prompt, split, raw, exponent, answer, adjustment } = calculation(input);
  const index = "10^{" + m + (op === "divide" ? "-" : "+") + (n < 0 ? "(" + n + ")" : n) + "}";
  return model(key, op === "divide" ? "Dividing in standard form" : "Multiplying in standard form",
    prompt, [
      "=" + split,
      "=" + raw + times + index,
      "=" + sf(raw, exponent),
      ...(adjustment === 0 ? [] : ["=" + answer]),
    ], note);
}

/** Each column records the digit brought down, the quotient digit above it and the carried remainder. */
function divisionColumns(a: number, b: number) {
  const digits = String(a).split("").map(Number);
  const quotient = exact(a, b);
  const decimalPlaces = quotient.split(".")[1]?.length ?? 0;
  let remainder = 0;
  return [...digits, ...Array<number>(decimalPlaces).fill(0)].map((digit, i) => {
    const carried = remainder;
    const partial = carried * 10 + digit;
    const result = Math.floor(partial / b);
    remainder = partial % b;
    return { digit, carried, partial, result, remainder, decimal: i >= digits.length };
  });
}

function busStop(key: string, a: number, b: number) {
  const columns = divisionColumns(a, b);
  const integerDigits = String(a).length;
  const gap = 150;
  const decimalGap = 65;
  const bracket = 800 - (columns.length * gap + decimalGap) / 2;
  const x = (i: number) => bracket + 22 + gap * i + (i >= integerDigits ? decimalGap : 0);
  const point = x(integerDigits) - 51;
  return makeSlide("sfmd-" + key, "teach", "Bus stop division", [
    ...titleEls("Bus stop division"),
    math(100, 150, 1400, a + div + b, 82),
    lineEl(bracket, 409, x(columns.length - 1) + 118 - bracket, 0, { colour: LOOK.ink, width: 6 }),
    lineEl(bracket, 409, 0, 118, { colour: LOOK.ink, width: 6 }),
    math(bracket - 120, 425, 100, String(b), 91),
    math(point, 290, 52, ".", 91, integerDigits + 1, true),
    math(point, 425, 52, ".", 91, integerDigits + 1),
    ...columns.flatMap((c, i) => [
      math(x(i), 425, 118, String(c.digit), 91, c.decimal ? i + 1 : 0),
      ...(c.carried ? [textEl(x(i) - 25, 422, 42, 62, String(c.carried), 40, { ...centre, fixed: true, step: i + 1 })] : []),
      math(x(i), 290, 118, String(c.result), 91, i + 1, true),
      textEl(100, 550 + i * 77, 1400, 75,
        b + " goes into " + c.partial + " " + (c.result === 1 ? "once" : c.result + " times") +
        (c.remainder ? ", with " + c.remainder + " left over." : ", with no remainder."),
        47, { ...centre, step: i + 1 }),
    ]),
  ], "Put the decimal points in the same column. Append zeros to the dividend and carry the remainder into the next place. Stop when the remainder is zero.");
}

function busQuestion(key: string, a: number, b: number) {
  const working = divisionColumns(a, b).map(c =>
    b + " goes into " + c.partial + " " + (c.result === 1 ? "once" : c.result + " times") +
    (c.remainder ? ", with " + c.remainder + " left over." : ", with no remainder."));
  const item = q(key, a + div + b, exact(a, b), [...working, line(a + div + b + "=" + exact(a, b))]);
  return { ...item, question: ["Use bus stop division.", ...item.question] };
}

function worksheet() {
  const block = (instruction: string, inputs: Calculation[]) => {
    const questions = inputs.map(calculation);
    return { instruction, parts: questions.map(q => q.prompt), answers: questions.map(q => q.answer) };
  };
  return S.textbookSheet("sfmd-mixed-book", {
    title: "Standard Form: Multiplying and Dividing",
    note: "Write your answers in your book. Show your working and give each answer in standard form.",
    cols: 2,
    blocks: [
      block("Multiply. Give each answer in standard form.", [
        ["multiply", 3, 2, 2, 6], ["multiply", 4, 3, 2, 5],
        ["multiply", 5, 2, 2, 7], ["multiply", 8, 4, 3, 3],
        ["multiply", 6, -4, 5, 6], ["multiply", 7, -3, 4, -5],
      ]),
      block("Divide. Give each answer in standard form.", [
        ["divide", 8, 7, 4, 3], ["divide", 5, 6, 2, 4],
        ["divide", 7, 4, 4, 5], ["divide", 3, 5, 8, 2],
        ["divide", 4, 3, 5, -2], ["divide", 2, -6, 5, -3],
      ]),
      block("Mixed practice. Calculate and give each answer in standard form.", [
        ["multiply", 2, 3, 4, 6], ["divide", 7, 5, 2, 1],
        ["multiply", 8, -3, 4, 2], ["divide", 5, 3, 4, 6],
        ["divide", 7, -3, 8, -5], ["multiply", 3, -6, 8, 3],
      ]),
    ],
  }, tool);
}

function retrieval() {
  const slide = S.quick("sfmd-retrieval", "Numbers in parts", [
    q("r1", sf(42, 4), sf(4.2, 5)),
    q("r2", sf(0.65, 7), sf(6.5, 6)),
    q("r3", sf(57, -2), sf(5.7, -1)),
    q("r4", sf(0.28, -3), sf(2.8, -4)),
  ], 2, "Write each number in standard form.");
  return { ...slide, els: slide.els.map(el => el.kind === "grid"
    ? { ...el, fixed: true, size: 110, answerFixed: true, answerSize: 77 }
    : el) };
}

export default () => ({
  id, tool, title: "Standard Form 2: Multiplying and Dividing", strand: "Number", questionVersion: 2,
  summary: "Practise index laws and bus stop division, then use them to multiply and divide numbers in standard form.",
  slides: [
    S.title("sfmd-title", "Standard Form", "Multiplying and dividing"),
    S.objective("sfmd-objective", "Multiply and divide numbers in standard form.", [
      "Use the index laws for powers of ten",
      "Use bus stop division to find exact decimal quotients",
      "Check that the result is in standard form",
    ]),
    retrieval(),
    S.divider("sfmd-indices", "Laws of indices"),
    model("index-product", "Multiplying powers of ten", power(2) + times + power(3), [
      "= (10" + times + "10)" + times + "(10" + times + "10" + times + "10)",
      "=10^{2+3}",
      "=10^5",
    ], "With the same base, add the exponents.",
    "Count the factors of ten, then extend the law with 10 to the power of minus one."),
    indexSet("powers-product", "multiply", [[2, 4], [3, 7], [6, -2], [-3, 3], [-4, -2]]),
    model("index-quotient", "Dividing powers of ten", fraction(power(6), power(4)), [
      "=10^{6-4}", "=10^2",
    ], "With the same base, subtract the divisor’s exponent.",
    "Cancel four factors of ten in the numerator and denominator."),
    model("index-negative-divisor", "Subtracting a negative exponent", fraction(power(2), power(-3)), [
      "=10^{2-(-3)}", "=10^{2+3}", "=10^5",
    ], "Subtracting a negative exponent is the same as adding its opposite."),
    indexSet("powers-quotient", "divide", [[7, 3], [3, 5], [6, 6], [4, -2], [-5, -2]]),
    S.quick("sfmd-mixed-powers", "Which index law?", [
      q("ip1", power(5) + times + power(-2), power(3)),
      q("ip2", power(4) + div + power(7), power(-3)),
      q("ip3", power(-1) + times + power(-4), power(-5)),
      q("ip4", power(-2) + div + power(-6), power(4)),
    ], 2, "Write each as a single power of ten."),
    S.divider("sfmd-multiply", "Multiplying in standard form"),
    multiplication,
    calculationSet("product-in-range", "Multiply and regroup", [
      ["multiply", 2, 3, 3, 5], ["multiply", 4, 5, 2, 4], ["multiply", 3, 7, 3, 2],
      ["multiply", 2, -1, 4, 6], ["multiply", 4, -2, 2, -3],
    ], "Ask pupils to write the regrouped expression before working out the product."),
    operationModel("product-adjust", ["multiply", 6, 2, 4, 5],
      "Numbers in parts: divide the coefficient by 10 and add 1 to the exponent."),
    calculationSet("product-adjust-practice", "Multiply and check the coefficient", [
      ["multiply", 5, 3, 2, 4], ["multiply", 6, 3, 3, 4], ["multiply", 4, 6, 7, 2],
      ["multiply", 6, -2, 7, 1], ["multiply", 8, -3, 7, -1],
    ], "Start at the boundary coefficient of 10, then practise adjustment with positive and negative exponents."),
    S.divider("sfmd-decimals", "Dividing to get a decimal"),
    busStop("bus-halves", 7, 2),
    busStop("bus-stop", 9, 4),
    busStop("bus-eighths", 3, 8),
    S.whiteboard("sfmd-bus-practice", "Bus stop division", [
      busQuestion("bus1", 5, 2), busQuestion("bus2", 13, 4), busQuestion("bus3", 7, 4),
      busQuestion("bus4", 2, 5), busQuestion("bus5", 5, 8),
    ], "Give pupils time to write the bus stop working. Ask them to point to the remainder that is carried and identify where it reaches zero."),
    S.divider("sfmd-divide", "Dividing in standard form"),
    operationModel("divide-in-range", ["divide", 9, 6, 4, 2],
      "The fraction separates into two quotients. Keep the dividend and divisor in order."),
    model("division", "Dividing in standard form", fraction(sf(3, 6), sf(8, 2)), [
      "=" + fraction(3, 8) + times + fraction(power(6), power(2)),
      "=" + sf(0.375, 4),
      "=" + sf(3.75, 3),
    ], "Numbers in parts: multiply the coefficient by 10 and take 1 off the exponent."),
    calculationSet("divide-practice", "Divide and check the coefficient", [
      ["divide", 8, 5, 2, 3], ["divide", 7, 6, 4, 3], ["divide", 1, 7, 2, 3],
      ["divide", 3, 2, 4, 6], ["divide", 1, 2, 8, -3],
    ], "Progress from a whole coefficient to decimals, then to coefficients below 1 and subtraction of a negative exponent."),
    S.divider("sfmd-mixed", "Mixed practice"),
    worksheet(),
    S.summary("sfmd-summary", "Summary", [
      "Multiply the coefficients and add the exponents.",
      "Divide the coefficients and subtract the divisor’s exponent.",
      "Adjust the coefficient and exponent together so that $1\\le A<10$.",
    ]),
  ],
});
