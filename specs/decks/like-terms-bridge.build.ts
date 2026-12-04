import { LOOK, Q, S, makeSlide, textEl, titleEls } from "/src/decks/builder";

import type { Els } from "/src/decks/builder";

const id = "like-terms-bridge";
const tool = "collecting-like-terms";
const maths = (x: number, y: number, w: number, latex: string, size: number, step = 0, colour: string = LOOK.ink) =>
  textEl(x, y, w, 115, "$" + latex + "$", size, { align: "center", middle: true, fixed: true, step, colour });

type Piece = "blue-bar" | "blue-square" | "blue-cube" | "red-square";
const blueCube = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%22-2%20-2%20134%20134%22%3E%3Cg%20stroke%3D%22%232257a3%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20fill%3D%22%2377adf3%22%20d%3D%22M0%2028%20L28%200%20H130%20L102%2028Z%22%2F%3E%3Cpath%20fill%3D%22%232257a3%22%20d%3D%22M102%2028%20L130%200%20V102%20L102%20130Z%22%2F%3E%3Cpath%20fill%3D%22%23347bd9%22%20d%3D%22M0%2028%20H102%20V130%20H0Z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E";

function piece(kind: Piece, cx: number, cy: number): Els[number] {
  if (kind === "blue-cube") return { kind: "image", src: blueCube, x: cx - 57, y: cy - 57, w: 114, h: 114 };
  const red = kind === "red-square";
  const width = kind === "blue-bar" ? 18 : red ? 102 : 92;
  const height = red ? 102 : 92;
  return { kind: "shape", shape: "rect", x: cx - width / 2, y: cy - height / 2, w: width, h: height,
    fill: red ? "#dc454c" : "#347bd9", stroke: red ? "#922b35" : "#2257a3", strokeWidth: 4 };
}

const centre = { align: "center", middle: true };
const shapeKey = makeSlide("ltb-shape-key", "teach", "From blue pieces to powers", [
  ...titleEls("From blue pieces to powers"),
  textEl(100, 157, 1400, 70, "Use $b$ for blue. What does each piece look like in algebra?", 44, { ...centre, colour: LOOK.grey }),
  ...(["blue-bar", "blue-square", "blue-cube"] as const).map((kind, i) => piece(kind, 344 + 456 * i, 390)),
  maths(130, 486, 428, "b", 87, 1),
  maths(586, 486, 428, "b^2", 87, 2),
  maths(1042, 486, 428, "b^3", 87, 3),
  textEl(100, 665, 1400, 104, "The colour stays blue, so the letter stays $b$. The shape tells us the power.", 48,
    { ...centre, colour: LOOK.blue, step: 4 }),
], "Recall the bar as a length, the square as an area and the cube as a volume. Ask pupils to give each power before revealing it.");

type PieceGroup = { kind: Piece; count: number; term: string };

function shapeComparison(key: string, title: string, groups: [PieceGroup, PieceGroup], visual: string, algebra: string, decision: string) {
  return makeSlide("ltb-" + key, "teach", title, [
    ...titleEls(title),
    ...groups.flatMap(({ kind, count, term }, i) => {
      const cx = 420 + i * 760;
      return [
        ...Array.from({ length: count }, (_, j) => piece(kind, cx + (j - (count - 1) / 2) * 128, 294)),
        maths(cx - 250, 375, 500, term, 87, 2),
      ];
    }),
    textEl(100, 540, 1400, 72, visual, 46, { ...centre, step: 1 }),
    textEl(100, 634, 1400, 72, algebra, 46, { ...centre, step: 3 }),
    textEl(100, 739, 1400, 75, decision, 52, { ...centre, bold: true, colour: LOOK.blue, step: 4 }),
  ], "Ask pupils to compare the pieces first. Reveal the same comparison in algebra and ask what stayed the same before revealing the decision.");
}

const notation = makeSlide("ltb-read", "teach", "Read the coefficient, variable and power", [
  ...titleEls("Read the coefficient, variable and power"),
  maths(100, 169, 1400, "3x^2", 104),
  maths(100, 329, 1400, String.raw`=3\times x\times x`, 88, 1),
  textEl(120, 525, 1360, 96, "The 3 is the coefficient. The variable is $x$ and its power is 2.", 48, { align: "center", middle: true, step: 2 }),
  textEl(120, 676, 1360, 110, "To find a like term, look for $x^2$. The coefficient can change.", 48,
    { align: "center", middle: true, colour: LOOK.blue, step: 3 }),
]);

const options = [
  { value: "-5x^2", reason: "Same variable and power. The coefficient can be negative.", like: true },
  { value: "7x", reason: "Same variable. The power of $x$ is 1 here.", like: false },
  { value: "3y", reason: "Same coefficient. Both the variable and power differ.", like: false },
  { value: "8y^2", reason: "Same power. The variable is $y$.", like: false },
  { value: "x^2", reason: "Same variable and power. Its coefficient is 1.", like: true },
];
const diagnostic = makeSlide("ltb-diagnostic", "teach", "Which are like terms with 3x²?", [
  ...titleEls("Which are like terms with $3x^2$?"),
  textEl(100, 155, 1400, 62, "Write all the letters that match. Be ready to explain one choice.", 44, { colour: LOOK.grey }),
  ...options.flatMap(({ value, reason, like }, i) => {
    const y = 235 + i * 112;
    const colour = like ? LOOK.green : "#9a3412";
    return [
      textEl(145, y + 24, 82, 65, String.fromCharCode(65 + i), 44, { bold: true, middle: true }),
      maths(225, y - 5, 275, value, 74),
      textEl(570, y + 15, 920, 85, (like ? "Like. " : "Unlike. ") + reason, 44, { middle: true, colour, step: i + 1 }),
    ];
  }),
], "Take every pupil’s answer before revealing the options. B signals a variable-only match, C a coefficient-only match, and D a power-only match. Pupils missing A may think a negative coefficient changes the group. Pupils missing E may overlook a coefficient of 1.");

const question = (key: string, prompt: string, answer: string, reason: string) =>
  Q.open("ltb-" + key, tool, "level1", prompt, answer, [reason]);

type Pair = [string, string, string];

const pairLine = (a: string, b: string) => a + "\\qquad\\text{and}\\qquad " + b;

function pairs(key: string, title: string, items: Pair[], brief: string) {
  return S.whiteboard("ltb-" + key, title, items.map(([a, b, reason], i) => {
    const pair = "$" + pairLine(a, b) + "$";
    const item = question(key + "-" + i, pair, reason.startsWith("Yes") ? "Like terms" : "Unlike terms", reason);
    return { ...item, question: ["Like or unlike?", pair] };
  }), brief);
}

function pairModel(key: string, title: string, a: string, b: string, variable: string, power: string, like: boolean) {
  const row = (text: string, y: number, step: number, colour: string = LOOK.ink) =>
    textEl(130, y, 1340, 94, text, 51, { align: "center", middle: true, fixed: true, colour, step });
  return makeSlide("ltb-" + key, "teach", title, [
    ...titleEls(title),
    maths(180, 176, 580, a, 96),
    maths(840, 176, 580, b, 96),
    row("Variable · " + variable, 340, 1),
    row("Power · " + power, 477, 2),
    row(like ? "Like terms" : "Unlike terms", 641, 3, like ? LOOK.green : "#9a3412"),
  ], "Ask pupils to predict each check before revealing it. Give them time to explain the decision before the final reveal.");
}

const diagnosticNone = makeSlide("ltb-none", "teach", "Does any term match?", [
  ...titleEls("Does any term match $4m^3$?"),
  textEl(100, 155, 1400, 62, "Write all the matches, or write none.", 44, { colour: LOOK.grey }),
  ...[
    ["4m^2", "Same variable and coefficient. Different power."],
    ["4n^3", "Same power and coefficient. Different variable."],
    ["m", "Same variable. The power of $m$ is 1."],
    ["4", "Same coefficient as the target. This term has no variable."],
  ].flatMap(([term, reason], i) => [
    maths(225, 225 + i * 110, 275, term, 74),
    textEl(570, 245 + i * 110, 920, 75, reason, 43, { middle: true, step: i + 1 }),
  ]),
  textEl(100, 720, 1400, 95, "None of the terms match both checks.", 48,
    { align: "center", middle: true, fixed: true, colour: LOOK.blue, step: 5 }),
], "Ask everyone to commit to an answer before revealing each reason.");

const write = S.whiteboard("ltb-write", "Write your own example", [
  Q.open("ltb-write-one", tool, "level1", "Write a different term that is like $6m^2$.", "$2m^2$", ["For example, $2m^2$. Keep $m^2$ and choose a different coefficient."]),
  Q.open("ltb-write-negative", tool, "level1", "Write a like term for $7a$ with a negative coefficient.", "$-2a$", ["For example, $-2a$. The variable is still $a$ and its power is still 1."]),
  Q.open("ltb-write-trap", tool, "level1", "Write a term with the same variable as $-4p^3$ but a different power.", "$5p^2$", ["For example, $5p^2$. It is unlike $-4p^3$ because the powers differ."]),
  question("write-two", "Write two different like terms for $-3v^2$.", "$2v^2$ and $-v^2$", "Both keep $v^2$. The coefficients can be positive or negative."),
  question("write-power", "Write a term with the same power as $5b^3$ that is unlike it.", "$5c^3$", "For example, $5c^3$. Keeping the power and coefficient still leaves a different variable."),
], "Check the variable and power in each pupil’s answer. The revealed answers are examples.");

const blank = String.raw`\rule{1.8em}{0.035em}`;
const box = (checked: boolean) => checked ? String.raw`\rlap{\checkmark}\square` : String.raw`\square`;
function shortAnswers(instruction: string, items: [string, string][]) {
  return {
    instruction,
    parts: items.map(([term]) => term + String.raw`\;\longrightarrow\;` + blank),
    answers: items.map(([term, answer]) => term + String.raw`\;\longrightarrow\;` + answer),
  };
}

const pairItems: [string, string, boolean][] = [
  ["2m^2", "9m^2", true], ["5p^2", "5r^2", false], ["7s^3", "7s^2", false],
  ["-3k", "11k", true], ["4t", "6t^2", false], ["-a^3", "8a^3", true],
];

function pairChoices(a: string, b: string, like?: boolean) {
  return String.raw`\small \mathrlap{` + a + String.raw`\;\text{and}\; ` + b + String.raw`}\hspace{6.6em}` +
    box(like === true) + String.raw`\;\text{Like}\quad ` + box(like === false) + String.raw`\;\text{Unlike}`;
}

const matchSets: { terms: [string, string, string, string]; correct: [number, number] }[] = [
  { terms: ["2c^2", "2d^2", "7c^2", "2c"], correct: [0, 2] },
  { terms: ["6e^2", "e^3", "6f^3", "-4e^3"], correct: [1, 3] },
  { terms: ["3n^3", "3f^2", "-n^3", "3"], correct: [0, 2] },
  { terms: ["8u^2", "u", "-8v", "-3v"], correct: [2, 3] },
  { terms: ["5y", "-y^2", "11y^2", "5z^2"], correct: [1, 2] },
  { terms: ["4z^2", "-z^3", "9w^3", "3z^2"], correct: [0, 3] },
];

const largerMatchSets: { terms: [string, string, string, string, string]; correct: number[] }[] = [
  { terms: ["4h^2", "4h", "h^2", "4k^2", "-3h^2"], correct: [0, 2, 4] },
  { terms: ["5a", "5a^2", "-2b", "a", "5b^3"], correct: [0, 3] },
  { terms: ["-s^3", "9s^3", "s^2", "2s^3", "s^3"], correct: [0, 1, 3, 4] },
  { terms: ["6x^3", "6", "-x^3", "2y^3", "6x^2"], correct: [0, 2] },
];

function setOfTerms(terms: string[], marked: number[] = []) {
  const padding = terms.length === 4 ? "\\hspace{1.65em}" : "\\hspace{1.15em}";
  const slot = (term: string, mark: boolean) =>
    padding + "\\mathclap{" + (mark ? "\\underline{" + term + "}" : term) + "}" + padding;
  return String.raw`\footnotesize ` + terms.map((term, i) => slot(term, marked.includes(i))).join("");
}

const termParts: [string, string, string, string][] = [
  ["3x^2", "3", "x", "2"],
  ["-5m^3", "-5", "m", "3"],
  ["t", "1", "t", "1"],
];

function nameTheParts(term: string, coefficient = "", variable = "", power = "") {
  const part = (label: string, value: string) =>
    "\\text{" + label + "}=" + (value || String.raw`\rule{3em}{0.035em}`);
  return String.raw`\small ` + [term, part("Coefficient", coefficient), part("Variable", variable), part("Power", power)].join(String.raw`\quad `);
}

function worksheet() {
  return S.textbookSheet("ltb-worksheet", {
    title: "Spotting Like Terms",
    cols: 3,
    blocks: [
      {
        instruction: "Fill in the coefficient, variable and power.",
        cols: 1,
        few: true,
        parts: termParts.map(([term]) => nameTheParts(term)),
        answers: termParts.map(parts => nameTheParts(...parts)),
      },
      shortAnswers("Write a different like term.", [
        ["3x^2", "7x^2"], ["-7b", "3b"], ["9y^3", "2y^3"],
        ["t^2", "-5t^2"], ["-2s^3", "8s^3"], ["-k", "5k"],
      ]),
      {
        instruction: "Tick one box for each pair.",
        cols: 2,
        parts: pairItems.map(([a, b]) => pairChoices(a, b)),
        answers: pairItems.map(([a, b, like]) => pairChoices(a, b, like)),
      },
      {
        instruction: "Circle the two like terms in each set.",
        cols: 2,
        parts: matchSets.map(({ terms }) => setOfTerms(terms)),
        answers: matchSets.map(({ terms, correct }) => setOfTerms(terms, correct)),
      },
      {
        instruction: "Circle all the like terms in each set.",
        few: true,
        cols: 2,
        parts: largerMatchSets.map(({ terms }) => setOfTerms(terms)),
        answers: largerMatchSets.map(({ terms, correct }) => setOfTerms(terms, correct)),
      },
    ],
  }, tool);
}

export default () => ({
  id, tool, title: "Spotting Like Terms", strand: "Algebra", questionVersion: 2,
  summary: "A short bridge from Identifying Like Terms to Collecting Like Terms. Fixed diagnostics and pupil-written examples.",
  slides: [
    S.title("ltb-title", "Spotting Like Terms", "Which terms belong together?"),
    S.objective("ltb-goal", "Identify and write like terms.", [
      "Check the variable and its power",
      "Explain why a tempting option doesn’t match",
      "Write a matching term and a near miss",
    ]),
    shapeKey,
    shapeComparison("shape-count", "Same piece, different count", [
      { kind: "blue-square", count: 1, term: "b^2" },
      { kind: "blue-square", count: 3, term: "3b^2" },
    ], "Same colour and shape. There are different numbers of squares.",
       "Same letter and power. The coefficients are 1 and 3.", "Like terms"),
    notation,
    S.whiteboard("ltb-read-practice", "Read one part of the term", [
      question("read-one", "What is the variable in $8n^2$?", "$n$", "The letter $n$ is the variable."),
      question("read-two", "What is the power of $a$ in $5a^3$?", "$3$", "The small 3 applies to $a$."),
      question("read-three", "What is the coefficient of $r^2$ in $6r^2$?", "$6$", "The multiplier of $r^2$ is 6."),
      question("read-four", "What is the power of $m$ in $7m^2$?", "$2$", "The small 2 applies to $m$."),
      question("read-five", "What is the variable in $4s^3$?", "$s$", "The letter $s$ is the variable."),
      question("read-six", "What is the coefficient of $f^3$ in $9f^3$?", "$9$", "The multiplier of $f^3$ is 9."),
      question("read-seven", "What is the coefficient of $h^2$ in $-5h^2$?", "$-5$", "The sign belongs to the coefficient."),
      question("read-eight", "What is the power of $v$ in $2v^3$?", "$3$", "The small 3 applies to $v$."),
      question("read-nine", "What is the variable in $-3w^2$?", "$w$", "The letter $w$ is the variable."),
    ], "Ask for one part per question. Check the sign in question 7 before moving on."),
    S.divider("ltb-variable", "Check the variable"),
    shapeComparison("letter-model", "Same shape, different colour", [
      { kind: "blue-square", count: 2, term: "2b^2" },
      { kind: "red-square", count: 2, term: "2r^2" },
    ], "Both groups are squares. One is blue and the other is red.",
       "Both powers are 2. The variables are $b$ and $r$.", "Unlike terms"),
    pairs("letter-practice", "Same power, check the variable", [
      ["5u^2", "7v^2", "No. The variables are different."],
      ["6c^2", "2c^2", "Yes. Both terms have $c^2$."],
      ["3t^3", "3s^3", "No. The variables are different even though both numbers match."],
      ["8d^3", "4d^3", "Yes. Both terms have $d^3$."],
      ["2p^2", "9q^2", "No. The variables are different."],
    ], "Keep the power matched in every pair. Pause if pupils choose using the coefficient."),
    S.divider("ltb-power", "Check the power"),
    shapeComparison("power-model", "Same colour, different shape", [
      { kind: "blue-square", count: 2, term: "2b^2" },
      { kind: "blue-cube", count: 2, term: "2b^3" },
    ], "Both groups are blue. One has squares and the other has cubes.",
       "The variable is $b$ in both terms. The powers are 2 and 3.", "Unlike terms"),
    makeSlide("ltb-hidden-one", "teach", "What is the unwritten power?", [
      ...titleEls("What is the unwritten power?"),
      maths(100, 174, 1400, "5n", 94),
      maths(100, 308, 1400, "=5n^1", 94, 1),
      maths(100, 472, 1400, "5n^2", 94, 2),
      textEl(100, 652, 1400, 120, "The variable is $n$ in both terms. The powers are 1 and 2, so the terms are unlike.", 49,
        { align: "center", middle: true, step: 3 }),
    ], "Ask for the unwritten power first. Reveal the squared term only after pupils have answered."),
    pairs("power-practice", "Same variable, check the power", [
      ["3k^2", "8k^3", "No. The powers are 2 and 3."],
      ["4g^3", "9g^3", "Yes. Both have $g^3$."],
      ["7w", "7w^2", "No. The powers are 1 and 2."],
      ["6s", "2s", "Yes. Both have $s$ to the power of 1."],
      ["5h^3", "2h^2", "No. The powers are 3 and 2."],
    ], "Keep the variable matched in every pair. Ask pupils to say both powers before deciding."),
    S.divider("ltb-coefficient", "What can change?"),
    pairModel("coefficient-model", "Can the coefficient change sign?", "9z^2", "-3z^2",
      "the same letter, $z$", "2 in both terms", true),
    makeSlide("ltb-coefficient-one", "teach", "What is the unwritten coefficient?", [
      ...titleEls("What is the unwritten coefficient?"),
      maths(100, 174, 1400, "b^2", 94),
      maths(100, 308, 1400, "=1b^2", 94, 1),
      maths(100, 472, 1400, "8b^2", 94, 2),
      textEl(100, 652, 1400, 120, "The coefficients are 1 and 8. The variable and power match, so these are like terms.", 49,
        { align: "center", middle: true, step: 3 }),
    ], "Ask for the unwritten coefficient before showing the second term."),
    pairs("coefficient-practice", "Check both features before deciding", [
      ["2j^2", "-7j^2", "Yes. Both have $j^2$. The sign only changes the coefficient."],
      ["-4e^2", "-4f^2", "No. The variables differ even though the coefficient and power match."],
      ["v^3", "6v^3", "Yes. Both have $v^3$. The first coefficient is 1."],
      ["-6u", "-6u^3", "No. The variable matches but the powers are 1 and 3."],
      ["-t^2", "8t^2", "Yes. Both have $t^2$. The first coefficient is negative 1."],
    ], "Ask pupils to justify the first and last answers without using the size of the coefficient."),
    S.divider("ltb-mixed", "Which terms pass both checks?"),
    diagnostic,
    diagnosticNone,
    S.divider("ltb-write-section", "Write your own example"),
    write,
    worksheet(),
    S.exitRows("ltb-exit", [
      question("exit-match", "Write a like term for $-6d^2$ with a positive coefficient.", "$4d^2$", "For example, $4d^2$. Both terms have $d^2$."),
      question("exit-miss", "Write an unlike term for $-6d^2$ with the same variable.", "$-6d^3$", "For example, $-6d^3$. The variable is still $d$ but its power is 3."),
      question("exit-explain", "What makes $-9f$ and $2f$ like terms?", "Both have $f$ to the power of 1.", "The coefficients differ. The variable and its power match."),
    ], "Work on your own. Explain which feature matches or differs."),
    S.summary("ltb-summary", "How to spot like terms", [
      "Check the variable.",
      "Check its power.",
      "The coefficient can change, including its sign.",
    ]),
  ],
});
