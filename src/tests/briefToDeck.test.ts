import { describe, expect, it } from "vitest";
import { parseBrief } from "../../specs/decks/briefToDeck";

// The Lesson Brief parser (specs/decks/briefToDeck.ts): the format is the one in docs/design/templates/TEXTBOOK_LESSON_SPEC_TEMPLATE.md.
const BRIEF = `Status: ready
Deck id: demo-1
Title: Demo Lesson        Chapter/Section: Chapter 1 Section 2        Level: A-Level
Summary: A demo.

## Slide 1 — Title: Demo Lesson
Subtitle: Chapter 1

## Slide 2 — Worked Example: Worked Example 1.1 (graph)   [Support]
Tests: Reading a and b from a graph of a sine curve.
Question: The graph shows $y = a\\sin bx$. Find $a$ and $b$.
(a) Find $a$
  Working:
  - $a = \\frac{4 - 2}{2} = 1$
(b) Find $b$
  Working:
  - $b = 2$
Picture: pic.png — wide — a sine graph
Keep as one slide: no

## Slide 3 — Board Work: Quick   [Mandatory]
Question: Do these. (a) $1 + 1$ (b) $2 + 2$
(a) one
  Answer: $2$
(b) two
  Answer: $4$
Keep as one slide: yes
`;

describe("parseBrief", () => {
  const b = parseBrief(BRIEF);
  it("reads the header", () => {
    expect(b.status).toBe("ready");
    expect(b.id).toBe("demo-1");
    expect(b.title).toBe("Demo Lesson");
    expect(b.chapter).toBe("Chapter 1 Section 2");
    expect(b.slides).toHaveLength(3);
  });
  it("reads tags, kinds and titles, dropping (graph) / (diagram)", () => {
    expect(b.slides[1]).toMatchObject({ kind: "worked", title: "Worked Example 1.1", tag: "Support", picture: "pic" });
    expect(b.slides[2]).toMatchObject({ kind: "board", tag: "Mandatory", keepOne: true });
  });
  it("reads labelled parts with their working, and turns \\frac into \\dfrac", () => {
    expect(b.slides[1].parts.map((p) => p.steps)).toEqual([["$a = \\dfrac{4 - 2}{2} = 1$"], ["$b = 2$"]]);
  });
  it("takes inline asks from the question, and each part's Answer line", () => {
    expect(b.slides[2].stem.replace(/\u00a0/g, " ")).toBe("Do these.");
    expect(b.slides[2].parts.map((p) => p.ask)).toEqual(["$1 + 1$", "$2 + 2$"]);
    expect(b.slides[2].parts.map((p) => p.answer)).toEqual(["$2$", "$4$"]);
  });
});

describe("homework and board work lines", () => {
  const b = parseBrief("Status: ready\n## Slide 1 — Homework: Homework\nQuestions: Exercise 7D Q9\n## Slide 2 — Board Work: A   [Mandatory]\nQuestion: Find $x$.\nShow working: yes\n");
  it("reads Questions as the homework list, not the question", () => {
    expect(b.slides[0].questions).toBe("Exercise 7D Q9");
    expect(b.slides[0].question).toBe("");
  });
  it("keeps board working hidden unless asked", () => {
    expect(b.slides[1].showWorking).toBe(true);
  });
});
