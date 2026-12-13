import type { DeckDef } from "../decks/types";

export const papers = ["Blank", "Lined", "Squared"] as const;
export type Item = { question: string; answer: string };
export type Sheet = {
  version: 1; title: string; instruction: string; columns: number; rows: number;
  paper: typeof papers[number]; items: Item[];
};

export function parseSheet(data: string): Sheet {
  const s = JSON.parse(data);
  if (s?.version !== 1 || typeof s.title !== "string" || typeof s.instruction !== "string" ||
      !papers.includes(s.paper) || ![1,2,3].includes(s.columns) || !Number.isInteger(s.rows) ||
      s.rows < 1 || s.rows > 10 || !Array.isArray(s.items) || !s.items.length || s.items.length > 200 ||
      !s.items.every((q: Item) => typeof q?.question === "string" && typeof q.answer === "string"))
    throw new Error("Invalid worksheet. Check the format, page settings and question pairs.");
  return s;
}

export function pages(s: Sheet) {
  const n = s.columns * s.rows;
  return Array.from({length: Math.ceil(s.items.length / n)}, (_, i) => s.items.slice(i*n, (i+1)*n));
}

export function fromDeck(deck: Pick<DeckDef, "title" | "slides">): Sheet {
  const items = deck.slides.flatMap(slide => slide.els.flatMap(el => el.kind === "questions"
    ? el.items.filter(q => q.format === "open" && !q.visual && !q.rectilinear && !q.depth && !q.missing)
      .map(q => ({question: q.question.join("\n"), answer: q.answer.join("\n")})) : []));
  return {version: 1, title: deck.title, instruction: "Show your working.", columns: 1, rows: 4, paper: "Blank", items};
}

export function sample(title: string, columns: number, rows: number, paper: Sheet["paper"], count: number): Sheet {
  return { version: 1, title, columns, rows, paper, instruction: "Solve each equation. Show your working.",
    items: Array.from({length: count}, (_, i) => {
      const a = 2 + i % 5, x = 3 + (i * 7) % 11, b = i + 3;
      return { question: "$" + a + "x " + (i%2 ? "− " : "+ ") + b + " = " + (a*x + (i%2 ? -b : b)) + "$", answer: "$x = " + x + "$" };
    }) };
}
