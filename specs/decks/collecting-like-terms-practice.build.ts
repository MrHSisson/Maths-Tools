import { LOOK, Q, S, makeSlide, textEl, titleEls } from "/src/decks/builder";
import type { Els } from "/src/decks/builder";

const tool = "collecting-like-terms";
const id = "collecting-like-terms-practice";
const blue = "#1d4ed8";
const green = "#15803d";

const equation = (latex: string, x: number, y: number, w: number, size: number, step = 0, colour: string = LOOK.ink) =>
  textEl(x, y, w, 120, "$" + latex + "$", size, { align: "center", middle: true, fixed: true, step, colour });

const caption = (label: string, y: number, step: number) =>
  textEl(100, y, 1400, 65, label, 43, { align: "center", middle: true, step, colour: LOOK.grey });

function circle(x: number, y: number, w: number, h: number, stroke: string, step: number): Els[number] {
  return { kind: "shape", shape: "ellipse", x, y, w, h, stroke, strokeWidth: 6, step };
}

function model(key: string, title: string, prompt: string, working: string, answer: string, note: string) {
  return makeSlide(key, "teach", title, [
    ...titleEls(title),
    equation(prompt, 100, 190, 1400, 84),
    equation(working, 100, 363, 1400, 80, 1),
    equation(answer, 100, 536, 1400, 84, 2, green),
    caption(note, 735, 2),
  ]);
}

const trackX = (n: number) => 250 + (n + 6) * 110;
const crossingZero = makeSlide("clt-stage-cross-zero", "teach", "Subtract and pass through zero", [
  ...titleEls("Subtract and pass through zero"),
  equation("3x-8x", 100, 176, 1400, 80),
  { kind: "line", x: trackX(-6), y: 540, w: 1100, h: 0, width: 4 },
  ...Array.from({ length: 11 }, (_, i): Els[number][] => {
    const n = i - 6;
    return [
      { kind: "line", x: trackX(n), y: 520, w: 0, h: 38, width: 4 },
      textEl(trackX(n) - 40, 570, 80, 54, "$" + n + "$", 40, { align: "center", middle: true }),
    ];
  }).flat(),
  { kind: "line", x: trackX(3), y: 482, w: -330, h: 0, width: 8, colour: blue, arrow: true, step: 1 },
  textEl(trackX(0), 420, 330, 52, "3 left to reach 0", 37, { align: "center", middle: true, colour: blue, step: 1 }),
  { kind: "line", x: trackX(0), y: 482, w: -550, h: 0, width: 8, colour: green, arrow: true, step: 2 },
  textEl(trackX(-5), 420, 550, 52, "5 more left to reach −5", 37, { align: "center", middle: true, colour: green, step: 2 }),
  equation("=-5x", 100, 680, 1400, 85, 3, green),
], "Start at 3. Of the 8 places to move left, 3 take you to zero and 5 more take you to negative 5.");

function groupModel(key: string, title: string, terms: string[], groups: { indices: number[]; working: string }[], answer: string) {
  const colours = [blue, green, "#a21caf"];
  const width = 224;
  const start = (1600 - terms.length * width) / 2;
  const x = (index: number) => start + index * width;
  return makeSlide(key, "teach", title, [
    ...titleEls(title),
    ...terms.map((value, i) => equation(value, x(i), 170, width, 77)),
    ...groups.flatMap(({ indices, working }, i) => {
      const step = i * 2 + 1;
      return [
        ...indices.map(index => circle(x(index) + 18, 171, width - 36, 118, colours[i], step)),
        equation(working, 100, 307 + 120 * i, 1400, 73, step + 1, colours[i]),
      ];
    }),
    equation("=" + answer, 100, 307 + 120 * groups.length, 1400, 84, groups.length * 2 + 1),
  ], "Circle the terms and their signs. Reveal one group and simplify it before moving to the next.");
}

function term(coefficient: number, letters: string) {
  if (!letters) return String(coefficient);
  if (coefficient === 1) return letters;
  if (coefficient === -1) return "-" + letters;
  return coefficient + letters;
}

function expression(parts: string[]) {
  return parts.map((part, i) => i === 0 || part.startsWith("-") ? part : "+" + part).join("");
}

function solve(prompt: string) {
  const pieces = prompt.replace(/\+\((-[a-z0-9^]+)\)/g, "$1").match(/[+-]?[^+-]+/g) ?? [];
  const groups = new Map<string, number[]>();
  for (const piece of pieces) {
    const match = /^([+-]?)(\d*)((?:[a-z](?:\^\d+)?)*)$/.exec(piece);
    if (!match || !(match[2] || match[3])) throw new Error("Invalid term " + piece);
    const [, sign, digits, letters] = match;
    const coefficient = (sign === "-" ? -1 : 1) * Number(digits || 1);
    groups.set(letters, [...(groups.get(letters) ?? []), coefficient]);
  }

  const answers: string[] = [];
  const working: string[] = [];
  for (const [letters, coefficients] of groups) {
    const total = coefficients.reduce((sum, value) => sum + value, 0);
    if (total !== 0) answers.push(term(total, letters));
    if (coefficients.length > 1) {
      const collected = expression(coefficients.map(value => term(value, letters)));
      const repeated = letters && coefficients.length > 2 && coefficients.every(value => Math.abs(value) === 1);
      const positive = coefficients.filter(value => value > 0).length;
      const negative = positive - coefficients.length;
      const rewrite = repeated
        ? expression([positive, negative].filter(Boolean).map(value => term(value, letters)))
        : collected;
      const result = total === 0 ? "0" : term(total, letters);
      const steps = [collected, rewrite, result].filter((step, i, all) => i === 0 || step !== all[i - 1]);
      working.push("$" + steps.join("=") + "$");
    }
  }
  const answer = expression(answers) || "0";
  if (groups.size > 1) working.push("$" + answer + "$");
  return { answer, working };
}

function practice(key: string, title: string, prompts: string[], brief: string) {
  const questions = prompts.map((prompt, i) => {
    const { answer, working } = solve(prompt);
    return Q.open("clt-" + key + "-" + (i + 1), tool, "level1", "$" + prompt + "$", "$" + answer + "$", working);
  });
  return S.whiteboard("clt-" + key, title, questions, brief);
}

type Scaffold = [prompt: string, printed: string];
type Exercise = string | Scaffold;

function block(instruction: string, exercises: Exercise[], cols: number) {
  return {
    instruction,
    cols,
    parts: exercises.map(exercise => typeof exercise === "string" ? exercise : exercise[1]),
    answers: exercises.map(exercise => solve(typeof exercise === "string" ? exercise : exercise[0]).answer),
  };
}

function sheet(stage: number, title: string, note: string, blocks: ReturnType<typeof block>[]) {
  return S.textbookSheet("clt-stage-sheet-" + stage, {
    title: "Collecting Like Terms · " + stage + ". " + title,
    note,
    firstQuestion: 3 * (stage - 1) + 1,
    blocks,
  }, tool);
}

const oneType = sheet(1, "Adding one type of term",
  "Example: a + a + a = 3a. Count how many copies of the same term you have.", [
  block("Write each expression as one term. The first four have a box to fill.", [
    ["m+m", "m+m=\\Box m"], ["t+t+t", "t+t+t=\\Box t"],
    ["p+p+p+p", "p+p+p+p=\\Box p"], ["h+h+h+h+h", "h+h+h+h+h=\\Box h"],
    "v+v", "q+q+q",
  ], 2),
  block("Add the numbers in front of the matching letters. A letter on its own counts as one.", [
    "2b+b", "3c+c", "4d+d", "a+2a", "k+3k", "w+4w", "2g+2g", "3j+2j", "4n+2n",
  ], 3),
  block("Simplify. Add two terms first when there are three.", [
    "3e+4e", "5u+2u", "2s+6s", "b+b+2b", "2k+k+k", "3z+z+2z", "2f+3f+2f", "4r+2r+r", "5y+2y+3y",
  ], 3),
]);

const oneTypeSigned = sheet(2, "Subtracting and negative terms",
  "Example: a + a + a − a − a = 3a − 2a = a. Count added and subtracted copies separately.", [
  block("Complete the rewrite, then simplify. In (d) to (f), do the rewrite yourself.", [
    ["n+n+n-n", "n+n+n-n=3n-n=\\Box"],
    ["p+p+p+p-p-p", "p+p+p+p-p-p=4p-2p=\\Box"],
    ["s+s+s-s-s", "s+s+s-s-s=\\Box s-\\Box s"],
    "h+h+h+h-h", "k+k+k+k-k-k-k", "w+w-w-w",
  ], 2),
  block("Simplify. First the answer stays positive, then it reaches zero, then it goes below zero.", [
    "4m-m", "5e-2e", "7t-3t", "2p-2p", "4c-4c", "6d-6d", "2h-3h", "3g-5g", "4u-7u",
  ], 3),
  block("Simplify. Adding a negative moves left. Adding a positive moves right.", [
    "-a+(-a)", "-2b+(-b)", "-2c+(-3c)", "-3d-2d", "-4f-f", "-5j-3j", "-4q+2q", "-3r+3r", "-2v+5v",
  ], 3),
]);

const twoTypes = sheet(3, "Circling different types",
  "Use two colours. Circle each group, including its signs. Keep any term that has no partner.", [
  block("The colours in (a) and (b) show what to circle. Copy the same method in (c) to (f).", [
    ["x+y+x", "\\textcolor{#1d4ed8}{x}+\\textcolor{#15803d}{y}+\\textcolor{#1d4ed8}{x}=\\Box x+y"],
    ["2a+b+a", "\\textcolor{#1d4ed8}{2a}+\\textcolor{#15803d}{b}+\\textcolor{#1d4ed8}{a}=\\Box a+b"],
    "m+n+m", "3p+q+p", "r+2s+r", "2c+d+3c",
  ], 2),
  block("Circle two groups. Simplify one group at a time.", [
    "a+b+a+b", "m+2n+m+n", "2p+q+p+q",
    "3c+d+c+2d", "u+2v+3u+v", "2e+3f+e+f",
    "2h+j+3h+2j", "3r+2s+r+3s", "2w+3z+4w+z",
  ], 3),
  block("Circle constants together. Use separate colours for a letter and its square.", [
    "b+2+b", "2d+3+d+1", "3+2f+2+f", "m^2+m+m^2", "2p^2+p+p^2", "r+3r^2+r^2",
    "2s^2+s+3s^2", "t^2+2t+t^2+t", "2v^2+v+v^2+3v",
  ], 3),
]);

const twoTypesSigned = sheet(4, "Circling with negatives",
  "Keep the sign inside each circle. Simplify each group before writing the whole answer.", [
  block("Use the given grouping in (a) and (b). Circle the signed groups yourself from (c).", [
    ["4a+b-a", "(4a-a)+b=\\Box a+b"],
    ["2m-3n+m", "(2m+m)-3n=\\Box m-3n"],
    "3p+q-p", "2c-d+c", "4h-2j-h", "3r-s+2r",
  ], 2),
  block("Circle both signed groups. Some groups reach zero or go below it.", [
    "4a+b-a+b", "3m+4n-m-n", "5p+q-2p+q",
    "2c+d-2c+d", "3u+v-u-v", "2e+3f-2e-3f",
    "2h+j-5h+j", "3r+s-r-4s", "2w+z-4w-3z",
  ], 3),
  block("Keep the powers and constants in their own groups. Simplify.", [
    "4b+3-b-1", "2d-5+d+2", "3-2f-1-f",
    "3m^2+m-m^2", "p^2+2p-3p^2", "4r-r^2-r",
    "-2s^2+s-s^2", "3t^2-2t-3t^2+t", "-2v+v^2-v+2v^2",
  ], 3),
]);

export default () => ({
  id, tool, title: "Collecting Like Terms", strand: "Algebra", questionVersion: 2,
  summary: "Two phases, each with a positive and a signed stage. Collect one type of term, then circle different types in colour. Four practice sheets with answers.",
  slides: [
    S.title("clt-title", "Collecting Like Terms", "Simplifying expressions"),
    S.objective("clt-objective", "Simplify an expression by collecting like terms.", [
      "Collect one type of term, including with negatives",
      "Use different colours to collect different types of terms",
      "Keep the sign with each term",
    ]),
    S.divider("clt-stage-one", "Part 1A · Adding one type of term"),
    model("clt-stage-count", "Writing a coefficient", "x+x+x", "=3\\times x", "=3x",
      "The coefficient tells you how many copies of the term there are."),
    practice("stage-count-practice", "Write with a coefficient", ["n+n", "t+t+t", "k+k+k+k", "g+g+g", "c+c+c+c+c"],
      "Start with repeated copies of one term."),
    model("clt-stage-coefficient", "Adding terms with coefficients", "4p+6p+p", "=10p+p", "=11p",
      "A letter on its own has a coefficient of 1."),
    practice("stage-positive", "Add the matching terms", ["2m+m", "3b+b", "4d+2d", "6f+3f+f", "2pq+3pq"],
      "Use the last question to discuss whether a product of two letters can count as one term type."),
    oneType,

    S.divider("clt-stage-two", "Part 1B · Subtracting and negative terms"),
    model("clt-stage-rewrite", "Count added and subtracted copies", "f+f+f+f-f-f", "=4f-2f", "=2f",
      "Write the four added copies as $4f$ and the two subtracted copies as $-2f$."),
    model("clt-stage-positive-difference", "Subtract and stay above zero", "6m-2m", "6-2=4", "=4m",
      "Start at 6 and move 2 places left. Four copies remain."),
    model("clt-stage-zero", "Subtract and land on zero", "5t-5t", "5-5=0", "=0",
      "All five copies cancel. Write $0$."),
    crossingZero,
    practice("stage-crossing", "Stay positive, reach zero, go below zero", [
      "r+r+r+r-r-r", "5b-2b", "4n-4n", "2z-5z", "4h-9h",
    ], "Read the subtraction as a move left. Include a zero result before crossing zero."),
    model("clt-stage-add-negative", "Adding a negative term", "-3x+(-2x)", "=-3x-2x", "=-5x",
      "Start at negative 3. Adding negative 2 moves 2 places left."),
    model("clt-stage-start-negative", "Adding a positive from below zero", "-2r+5r", "-2+2=0\\qquad 0+3=3", "=3r",
      "Move right from negative 2. Two places take you to zero, then three more take you to 3."),
    practice("stage-leading-negative", "Start with a negative term", [
      "-b+(-b)", "-2f+(-3f)", "-4k-2k", "-5d+2d", "-4w+4w", "-3e+6e",
    ], "Compare adding a negative term with adding a positive term."),
    oneTypeSigned,

    S.divider("clt-stage-three", "Part 2A · Circling different types"),
    groupModel("clt-stage-single", "Circle matching terms", ["2x", "+4y", "+3x"], [
      { indices: [0, 2], working: "2x+3x=5x" },
      { indices: [1], working: "\\text{Keep }+4y" },
    ], "5x+4y"),
    groupModel("clt-stage-positive-groups", "Use one colour for each group", ["3a", "+2b", "+a", "+4b"], [
      { indices: [0, 2], working: "3a+a=4a" },
      { indices: [1, 3], working: "2b+4b=6b" },
    ], "4a+6b"),
    practice("stage-positive-group-practice", "Circle and collect", [
      "m+2n+m", "3p+q+q", "a+3b+2a+b", "2c+3d+3c+d", "4u+v+2u+5v",
    ], "Circle the terms in two colours. Keep a term with no partner."),
    groupModel("clt-stage-positive-constants", "Circle constants together", ["2k", "+3", "+3k", "+2"], [
      { indices: [0, 2], working: "2k+3k=5k" },
      { indices: [1, 3], working: "3+2=5" },
    ], "5k+5"),
    groupModel("clt-stage-mixed-powers", "Give each power its own colour", ["3x^2", "+4x", "+2x^2"], [
      { indices: [0, 2], working: "3x^2+2x^2=5x^2" },
      { indices: [1], working: "\\text{Keep }+4x" },
    ], "5x^2+4x"),
    practice("stage-positive-powers", "Circle constants or different powers", [
      "3a+2+a", "2h+4+h+3", "2p^2+p+2p^2", "3s+s^2+2s", "2t^2+t+t^2+3t",
    ], "Use separate colours even when two terms have the same letter with different powers."),
    twoTypes,

    S.divider("clt-stage-four", "Part 2B · Circling with negatives"),
    groupModel("clt-stage-signed-single", "Circle the sign with the term", ["3a", "-2b", "+4a"], [
      { indices: [0, 2], working: "3a+4a=7a" },
      { indices: [1], working: "\\text{Keep }-2b" },
    ], "7a-2b"),
    groupModel("clt-stage-signed-groups", "Collect one signed group at a time", ["4m", "+5n", "-m", "-2n"], [
      { indices: [0, 2], working: "4m-m=3m" },
      { indices: [1, 3], working: "5n-2n=3n" },
    ], "3m+3n"),
    groupModel("clt-stage-signed-zero", "When a group cancels", ["5p", "+2q", "-5p", "+q"], [
      { indices: [0, 2], working: "5p-5p=0" },
      { indices: [1, 3], working: "2q+q=3q" },
    ], "3q"),
    groupModel("clt-stage-signed-below-zero", "When a group goes below zero", ["3s", "+2t", "-8s", "+t"], [
      { indices: [0, 2], working: "3s-8s=-5s" },
      { indices: [1, 3], working: "2t+t=3t" },
    ], "-5s+3t"),
    practice("stage-signed-group-practice", "Circle with signs", [
      "2e-f+3e", "5h+4j-h-j", "6r+2s-6r+s", "2k+m-5k+2m", "3c+d-c-5d",
    ], "Compare positive results, cancellation, and crossing zero in a single group."),
    groupModel("clt-stage-signed-powers", "Circle powers with their signs", ["2y^2", "+3y", "-5y^2", "-y"], [
      { indices: [0, 2], working: "2y^2-5y^2=-3y^2" },
      { indices: [1, 3], working: "3y-y=2y" },
    ], "-3y^2+2y"),
    practice("stage-signed-transfer", "Collect powers or constants with signs", [
      "5b+4-2b-3", "4n-5-n+2", "2c^2+c-3c^2", "3g^2+2g-g^2-5g", "-3j+2j^2-j+3j^2",
    ], "Treat each power and the constants as separate types."),
    twoTypesSigned,
    S.summary("clt-summary", "Summary", [
      "For one type of term, combine the signed coefficients.",
      "For different types, circle each group in its own colour.",
      "Keep the sign with each term, and keep any term without a partner.",
    ]),
  ],
});
