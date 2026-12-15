import { describe, expect, it } from "vitest";
import { insertFormula, revealSteps } from "../decks/questionEditing";
import { newQuestion } from "../decks/questions";

describe("question editing", () => {
  it("inserts maths at the caret without dropping the rest of the sentence", () => {
    expect(insertFormula("Find  now", 5, 5, "x^2")).toEqual({ text: "Find $x^2$ now", caret: 10 });
  });
  it("replaces just the highlighted text", () => {
    expect(insertFormula("Find x now", 5, 6, "y")).toEqual({ text: "Find $y$ now", caret: 8 });
  });
  it("keeps the typing draft while excluding empty reveals from the preview and slide", () => {
    const q = { ...newQuestion(), explanation: ["Step one", " ", "Step two", ""] };
    expect(revealSteps(q).explanation).toEqual(["Step one", "Step two"]);
    expect(q.explanation).toHaveLength(4);
    expect(revealSteps(q).id).toBe(q.id);
  });
});
