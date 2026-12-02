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

const grouping = makeSlide("clt-circle-groups", "teach", "Collect one group at a time", [
  ...titleEls("Collect one group at a time"),
  equation("2x", 420, 180, 200, 85),
  equation("+4y", 650, 180, 270, 85),
  equation("+3x", 950, 180, 250, 85),
  circle(421, 179, 198, 119, blue, 1),
  circle(951, 179, 248, 119, blue, 1),
  equation("2x+3x=5x", 100, 337, 1400, 78, 2, blue),
  circle(651, 179, 268, 119, green, 3),
  caption("There is one $y$ term, so keep $+4y$.", 489, 3),
  equation("=5x+4y", 100, 587, 1400, 89, 4),
], "Reveal the two blue circles first. Collect those terms. Then identify the remaining green term and keep its sign in the answer.");

const signedGrouping = makeSlide("clt-circle-signs", "teach", "Keep the sign with each term", [
  ...titleEls("Keep the sign with each term"),
  equation("4a", 280, 180, 170, 83),
  equation("-2b", 490, 180, 240, 83),
  equation("+3a", 770, 180, 240, 83),
  equation("+5b", 1050, 180, 240, 83),
  circle(281, 179, 168, 119, blue, 1),
  circle(771, 179, 238, 119, blue, 1),
  equation("4a+3a=7a", 100, 337, 1400, 77, 2, blue),
  circle(491, 179, 238, 119, green, 3),
  circle(1051, 179, 238, 119, green, 3),
  equation("-2b+5b=3b", 100, 478, 1400, 77, 4, green),
  equation("=7a+3b", 100, 620, 1400, 89, 5),
], "Circle the signs with their terms. Reveal and collect the blue group, then do the same with the green group.");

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
  const pieces = prompt.match(/[+-]?[^+-]+/g) ?? [];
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

const firstBlock = ["h+h+h+h-h", "v+v+v+v+v-v-v", "u+u-u-u", "9c+c-3c", "2j-7j", "-4z+z-2z"];
const signedRewrite = (prompt: string) => {
  const { working } = solve(prompt);
  return working[0].slice(1, -1);
};

const worksheet = S.textbookSheet("clt-sheet", {
  title: "Collecting Like Terms · Worksheet",
  note: "Work in your book. Keep each sign with its term.",
  cols: 3,
  blocks: [
    {
      instruction: "Simplify. In (a) the first rewrite is given. In (b), complete it first.",
      cols: 2,
      parts: [
        signedRewrite(firstBlock[0]).replace(/=[^=]+$/, "=\\Box"),
        firstBlock[1] + "=\\Box v-\\Box v",
        ...firstBlock.slice(2),
      ],
      answers: firstBlock.map((prompt, i) => i < 2 ? signedRewrite(prompt) : solve(prompt).answer),
    },
    {
      instruction: "Simplify. Check the power before you collect.",
      parts: ["s^2+s^2+s^2", "3g^2-8g^2", "4d^2+d+2d^2", "7n-4n^2-2n", "6k^2+k-6k^2", "3ab+ab-2ab"],
      answers: [],
    },
    {
      instruction: "Simplify. In (a), mark the matching terms with their signs first.",
      cols: 2,
      parts: ["3p-2q+5p", "4e+3h-e+2h", "6b+9-4b-7", "3a-5c-3a+c", "5r-3s+4-s+2r-6", "8x+2y-3z-5x-y+z"],
      answers: [],
    },
  ].map(block => ({
    ...block,
    answers: block.answers.length ? block.answers : block.parts.map(prompt => solve(prompt).answer),
  })),
}, tool);

const cue = (key: string, heading: string, instruction: string) =>
  S.divider("clt-" + key, heading, instruction);

export default () => ({
  id, tool, title: "Collecting Like Terms", strand: "Algebra", questionVersion: 2,
  summary: "Write repeated terms using a coefficient, collect terms with the same powers, and circle signed terms to simplify expressions with multiple groups. Includes an original scaffolded worksheet.",
  slides: [
    S.title("clt-title", "Collecting Like Terms", "Simplifying expressions"),
    S.objective("clt-objective", "Simplify an expression by collecting like terms.", [
      "Write repeated terms using a coefficient",
      "Identify terms with the same variables and powers",
      "Collect each group and keep the sign with its term",
    ]),
    S.divider("clt-coefficients", "From repeated terms to a coefficient"),
    model("clt-count", "Writing a coefficient", "x+x+x", "=3\\times x", "=3x", "The coefficient is the number multiplying the variable."),
    model("clt-count-subtract", "Adding and subtracting repeated terms", "f+f+f+f-f-f", "=4f-2f", "=2f",
      "Write the four added copies as $4f$ and the two subtracted copies as $-2f$."),
    practice("count-practice", "Write with a coefficient", [
      "n+n+n", "t+t+t+t+t", "k+k+k-k", "g+g+g+g+g-g-g", "c+c-c-c",
    ], "Count the signed copies of the variable. The final question cancels to zero."),
    model("clt-coefficient-add", "Collecting terms with coefficients", "4p+6p+p", "=10p+p", "=11p",
      "A letter on its own has a coefficient of 1."),
    model("clt-negative", "When the total is negative", "3r-8r", "=-5\\times r", "=-5r",
      "Subtract the coefficients. The letter stays the same."),
    practice("coefficient-practice", "Collect the coefficients", [
      "8m+5m", "6b+b", "12d-7d+d", "4f-9f", "-3k-5k+k",
    ], "Move from positive coefficients to an implied 1, subtraction and a leading negative term."),
    cue("worksheet-linear", "Worksheet · Question 1", "Simplify the repeated terms and the terms with coefficients."),
    S.divider("clt-powers-section", "When terms have powers"),
    model("clt-squared", "Collecting squared terms", "6w^2-w^2+3w^2", "=5w^2+3w^2", "=8w^2",
      "The power stays 2. Only the coefficient changes."),
    model("clt-powers", "Collecting terms with powers", "2x^2+3x+x^2", "=2x^2+x^2+3x", "=3x^2+3x",
      "Collect the squared terms. Keep the $x$ term separate."),
    practice("powers-practice", "Same letter, check the power", [
      "z^2+z^2+z^2", "9p^2-4p^2", "5t^2+2t-t^2", "3m+4m^2-5m+m^2", "7k^3+k^2-7k^3", "2pq+pq-5pq",
    ], "Distinguish the coefficient from the exponent. Keep groups for different powers separate, even if one group cancels. Use the last question to discuss what counts as the whole variable part."),
    cue("worksheet-powers", "Worksheet · Question 2",
      "Check the powers and the signs before collecting."),
    S.divider("clt-variables", "Collecting different variables"),
    grouping,
    signedGrouping,
    practice("whiteboards", "Collecting different variables", [
      "6x+2y+x", "4a+3b+2a+5b", "8m-2n-3m+n", "2p-6q-5p+4q", "7r-3s-7r+6s",
    ], "Circle the first group and simplify it before circling the next. Include each sign. One group disappears in the final question."),
    groupModel("clt-constants", "Collecting constants", ["5x", "+7", "-2x", "-4"], [
      { indices: [0, 2], working: "5x-2x=3x" },
      { indices: [1, 3], working: "7-4=3" },
    ], "3x+3"),
    groupModel("clt-three-groups", "Collecting three groups", ["4p", "-3q", "+2r", "+p", "-5r"], [
      { indices: [0, 3], working: "4p+p=5p" },
      { indices: [1], working: "\\text{Keep }-3q" },
      { indices: [2, 4], working: "2r-5r=-3r" },
    ], "5p-3q-3r"),
    practice("mixed-practice", "Collect all the groups", [
      "8a+4+a-3", "9-2t-5+6t", "2m-4n+7-m+6n-2", "6q-3p+2r-5q-r", "6x^2-2y+3x-x^2-4y",
    ], "Treat constants as a group, then transfer the same method to three variables and to mixed powers."),
    worksheet,
    cue("worksheet-variables", "Worksheet · Question 3", "Circle each group, including the signs. Simplify one group at a time."),
    S.summary("clt-summary", "Summary", [
      "Like terms have the same variables with the same powers.",
      "Add or subtract their coefficients.",
      "Keep the sign with each term as you collect it.",
    ]),
  ],
});
