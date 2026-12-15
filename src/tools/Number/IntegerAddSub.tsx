import {BlankNumberLineSVG, IntegerLine} from "../../shared/representations/IntegerLine";
import {
  ToolShell,
  type ToolConfig, type DifficultyLevel, type AnyQuestion, type QOSnapshot, type WorkingStep,
  MathRenderer, randInt, mStep, tStep,
  numberLineSheet,
  type SimpleQuestion,
} from "../../shared";
import { applyAbout, extras } from "../../shared";
import { ABOUT } from "./IntegerAddSub.about";

// ─────────────────────────────────────────────────────────────────────────────
// Adding & Subtracting Integers
//
// A number-line tool. The maths is simple (a + b or a − b with negatives) but the
// pedagogy is the number line itself — start position, jump direction, distance.
//
// SPECIAL LAYOUT: treated the same way Powers of 10 treats its place-value grid —
// the whole diagram renders through a custom `questionRenderer` and the working
// panel starts collapsed (defaults.collapseWorkingByDefault), so the question box
// goes full-width and ScaleToFit grows the number line into the reclaimed space.
//
// Two number-line states, deliberately different:
//   • Blank   — an empty scaffold (line + arrowheads, no ticks/values) to model on.
//   • Worked  — ticks, start/end points and a jump arrow, keyed off showAnswer —
//               so Show Answer fills it in, exactly like the place-value grid does.
// Whiteboard and Worked Example share one renderer; only the worksheet cell (text
// only) differs, so the default text print handler needs no custom code.
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. Types ──────────────────────────────────────────────────────────────────

type ToolType = "addSub";

interface RawValues {
  a: number;
  answer: number;
  direction: "left" | "right" | "none";
  steps: number;
}

// ── 2. TOOL_CONFIG ────────────────────────────────────────────────────────────

const OPERATION_DD = {
  key: "operationType", tab: "questions" as const,
  label: "Operation",
  options: [
    { value: "mixed", label: "Mixed" },
    { value: "addition", label: "Addition" },
    { value: "subtraction", label: "Subtraction" },
  ],
  defaultValue: "mixed",
};

const TOOL_CONFIG: ToolConfig = {
  pageTitle: "Adding & Subtracting Integers",
  tools: {
    addSub: {
      name: "Adding & Subtracting Integers",
      variables: [],
      dropdown: null,
      // Only Level 1 has a free choice of operation — Level 2 is always "add a
      // negative", Level 3 is always "subtract a negative", so the dropdown is
      // meaningless there.
      difficultySettings: {
        level1: { variables: [], dropdown: OPERATION_DD },
        level2: { variables: [], dropdown: null },
        level3: { variables: [], dropdown: null },
      },
    },
  },
};


// ── 4. Question maths ─────────────────────────────────────────────────────────

interface RollResult { a: number; b: number; displayLatex: string; answer: number; }

const rollOnce = (level: DifficultyLevel, operationType: string): RollResult => {
  if (level === "level1") {
    const a = randInt(-10, 10);
    const b = randInt(1, 10);
    const isAddition = operationType === "addition" ? true : operationType === "subtraction" ? false : Math.random() < 0.5;
    return { a, b, displayLatex: `${a} ${isAddition ? "+" : "-"} ${b}`, answer: isAddition ? a + b : a - b };
  }
  if (level === "level2") {
    const a = randInt(-10, 10);
    const b = randInt(1, 12);
    return { a, b, displayLatex: `${a} + (-${b})`, answer: a + (-b) };
  }
  const a = randInt(-10, 10);
  const b = randInt(1, 12);
  return { a, b, displayLatex: `${a} - (-${b})`, answer: a - (-b) };
};

const generateQuestion = (
  tool: string,
  level: DifficultyLevel,
  _variables: Record<string, boolean>,
  dropdownValue: string,
): AnyQuestion => {
  void (tool as ToolType);
  const id = randInt(0, 999_999);
  const operationType = dropdownValue || "mixed";

  let r = rollOnce(level, operationType);
  if (r.answer === 0 && Math.random() < 0.9) r = rollOnce(level, operationType); // avoid a trivial zero answer most of the time

  const { a, b, displayLatex, answer } = r;
  const direction: "left" | "right" | "none" = answer > a ? "right" : answer < a ? "left" : "none";
  const steps = Math.abs(answer - a);

  const working: WorkingStep[] = direction === "none"
    ? [mStep("Start at:", `${a}`), tStep("Stay at the same position — the value doesn't change.")]
    : [
        mStep("Start at:", `${a}`),
        mStep(`Move ${steps} to the ${direction}:`, [`${a} ${direction === "right" ? "+" : "-"} ${steps}`, `= ${answer}`]),
      ];

  const rv: RawValues = { a, answer, direction, steps };
  // Each step carries the number-line stage to draw beside it: the start point, then the jump.
  const staged = working.map((w, i) => ({ ...w, extra: { kind: "intLine", rv, stage: i } }));

  return {
    kind: "simple",
    display: displayLatex,
    displayLatex,
    answer: `${answer}`,
    answerLatex: `${answer}`,
    working: staged,
    _rawValues: rv,
    key: `addSub-${level}-${a}-${b}-${displayLatex}-${id}`,
    difficulty: level,
  } as unknown as AnyQuestion;
};

// ── 5. Number line diagram ────────────────────────────────────────────────────

function WorkedNumberLineSVG({a,answer,stage}:RawValues & {stage?:number}) {
  return <IntegerLine start={a} change={answer-a} stage={stage}/>;
}

function NumberLineDiagram({ rv, filled }: { rv: RawValues; filled: boolean }) {
  return <div className="w-full">{filled ? <WorkedNumberLineSVG {...rv} /> : <BlankNumberLineSVG />}</div>;
}

/** `stepVisualRenderer`: the number line as it stands at that step (start point, then the jump). */
const stepVisual = (s: WorkingStep): JSX.Element | null => {
  const x = s.extra as { kind?: string; rv?: RawValues; stage?: number } | undefined;
  if (x?.kind !== "intLine" || !x.rv) return null;
  return <div className="w-full"><WorkedNumberLineSVG {...x.rv} stage={x.stage ?? 1} /></div>;
};

// ── 6. questionRenderer ───────────────────────────────────────────────────────

const questionRenderer = (
  q: AnyQuestion,
  showAnswer: boolean,
  compact?: boolean,
  _idx?: number,
  qo?: QOSnapshot,
  fontClass?: string,
): JSX.Element | null => {
  const anyQ = q as SimpleQuestion;
  const rv = extras(q)._rawValues as RawValues | undefined;

  // Worksheet cell — text only; the shell appends "= answer" below on reveal.
  if (compact === true) {
    return (
      <div className="w-full text-center">
        <span className={`${fontClass ?? "text-3xl"} font-bold`} style={{ color: "#000" }}>
          <MathRenderer latex={anyQ.displayLatex ?? anyQ.display} />
        </span>
      </div>
    );
  }

  // Whiteboard (embedded or fullscreen) shows the inline answer beside the
  // equation; worked example gets its own answer card from the shell, so we
  // suppress the inline one there to avoid showing the answer twice.
  const isWhiteboard = compact === undefined || qo?.fullscreen === true;
  const eqClass = `${fontClass ?? "text-5xl"} font-bold`;

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="text-center">
        <span className={eqClass} style={{ color: "#000" }}>
          <MathRenderer latex={anyQ.displayLatex ?? anyQ.display} />
        </span>
        {showAnswer && isWhiteboard && (
          <span className={`${eqClass} ml-4`} style={{ color: "#166534" }}>
            <MathRenderer latex={`= ${anyQ.answerLatex}`} />
          </span>
        )}
      </div>
      {/* Worked Example with the answer showing: the line develops beside the steps (stepVisual) instead. */}
      {rv && !(showAnswer && compact === false && !isWhiteboard) && <NumberLineDiagram rv={rv} filled={showAnswer} />}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────

// Exposed for the generator smoke-test suite (src/tests/generators.test.ts).
applyAbout(TOOL_CONFIG, ABOUT);

export const __test = { TOOL_CONFIG, generateQuestion };

// Printables: this tool's working is built on a blank the student fills in, so the burger menu offers it as a sheet.
const PRINTABLES = [numberLineSheet()];

export default function App() {
  return (
    <ToolShell
      config={TOOL_CONFIG}
      printables={PRINTABLES}
      generateQuestion={generateQuestion}
      questionRenderer={questionRenderer}
      stepVisualRenderer={stepVisual}
      stepVisualKeepsWorking
      stepVisualPlacement="top"
      defaults={{
        collapseWorkingByDefault: true,
        hideFontControls: true,
        worksheetFontControls: true, // text-only worksheet keeps its text-size chevrons
        numQuestions: 5,
        numColumns: 2,
        maxColumns: 4,
        hideAnswerStep: true,
      }}
    />
  );
}
