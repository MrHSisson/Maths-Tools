import type { DeckDef } from "../decks/types";

export const papers = ["Blank", "Lined", "Squared"] as const;
export type Line = { slope: number; intercept: number };
export type Item = { question: string; answer: string; line?: Line };
export type Working = { paper: typeof papers[number]; height: number };
export type Section = { start: number; instruction: string; columns: number; working?: Working };
export type Sheet = {
  version: 1; title: string; instruction: string; columns: number; rows: number;
  paper: typeof papers[number]; items: Item[]; sections?: Section[]; firstQuestion?: number;
};

export function parseSheet(data: string): Sheet {
  const s = JSON.parse(data);
  if (s?.version !== 1 || typeof s.title !== "string" || typeof s.instruction !== "string" ||
      !papers.includes(s.paper) || ![1,2,3].includes(s.columns) || !Number.isInteger(s.rows) ||
      s.rows < 1 || s.rows > 10 || !Array.isArray(s.items) || !s.items.length || s.items.length > 200 ||
      !s.items.every((q: Item) => typeof q?.question === "string" && typeof q.answer === "string"))
    throw new Error("Invalid worksheet. Check the format, page settings and question pairs.");
  if (s.firstQuestion !== undefined && (!Number.isSafeInteger(s.firstQuestion) || s.firstQuestion < 1))
    throw new Error("Invalid starting question number.");
  if (s.sections !== undefined && (!Array.isArray(s.sections) || !s.sections.length ||
    !s.sections.every((g: Section,i: number) => Number.isInteger(g?.start) &&
      (i === 0 ? g.start === 0 : g.start > s.sections[i-1].start) && g.start < s.items.length &&
      [1,2,3,4].includes(g.columns) && typeof g.instruction === "string")))
    throw new Error("Check section starts, instructions and columns.");
  for (const g of s.sections ?? []) {
    if (g.working !== undefined && (!papers.includes(g.working?.paper) ||
        !Number.isInteger(g.working.height) || g.working.height < 5 || g.working.height > 150))
      throw new Error("Choose a paper type and 5–150 mm of working space.");
  }
  for (const q of s.items) {
    if (q.line !== undefined && (!s.sections || !Number.isInteger(q.line?.slope) ||
        Math.abs(q.line.slope)>5 || !Number.isInteger(q.line.intercept) || Math.abs(q.line.intercept)>4))
      throw new Error("Line graphs require textbook sections and integer coefficients within range.");
  }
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

type Pinned = Extract<DeckDef["slides"][number]["els"][number], {kind:"worksheet"}>;

export function fromBook(el: Pick<Pinned,"textbook"|"bookSheet">): Sheet {
  const source = el.textbook ?? el.bookSheet;
  if (!source) throw new Error("No book content");
  const sections: Section[] = [], items: Item[] = [];
  for (const block of el.textbook?.blocks ?? []) {
    sections.push({start:items.length, instruction:block.instruction, columns:block.cols ?? el.textbook?.cols ?? 4});
    block.parts.forEach((q,i) => items.push({question:"$"+q+"$", answer:"$"+block.answers[i]+"$"}));
  }
  for (const part of el.bookSheet?.parts ?? []) {
    sections.push({start:items.length, instruction:[part.title,part.tip].filter(Boolean).join(" — "), columns:2});
    items.push(...part.items.map(q => ({question:q.text,answer:q.answer})));
  }
  return {version:1, title:source.title, instruction:source.note ?? "", rows:5,columns:2,paper:"Blank",
    firstQuestion:el.textbook?.firstQuestion ?? 1,items,sections};
}

export function textbookSample(): Sheet {
  const s = sample("Solving equations",2,5,"Blank",20);
  s.instruction = "Work in your book. Show each step.";
  s.items = [...Array.from({length:8},(_,i) => ({question:"$x + "+(i+2)+" = "+(3*i+5)+"$",answer:"$x = "+(2*i+3)+"$"})),
    ...s.items, {question:"A taxi charges £4 plus £3 per mile. The journey costs £25. How far did the taxi travel?",answer:"7 miles"},
    {question:"Sam doubles a number and subtracts 9. The result is 31. What was the original number?",answer:"20"}];
  s.sections = [
    {start:0,columns:4,instruction:"Solve each one-step equation."},
    {start:8,columns:3,instruction:"Find the value of $x$."},
    {start:20,columns:2,instruction:"Solve each equation and check by substitution."},
    {start:28,columns:2,instruction:"Form an equation and solve it."},
  ];
  return s;
}

// A measured row includes its heading when it starts a question.
export function packRows(heights: number[], capacity: number, starts: number[] = []) {
  const result: number[][] = [];
  let used = 0;
  heights.forEach((height,i) => {
    const group = starts.indexOf(i);
    const total = group < 0 ? height : heights.slice(i, starts[group+1]).reduce((a,b)=>a+b,0);
    const needed = total <= capacity ? total : height;
    if (!i || used + needed > capacity) { result.push([]); used = 0; }
    result[result.length-1].push(i);
    used += height;
  });
  return result;
}

// Preserve bespoke wording when a teacher edits the graph controls.
export function withLine(item:Item, line:Line):Item {
  function labels({slope:m,intercept:c}:Line) {
    const term = m===0 ? "" : m===1 ? "x" : m===-1 ? "-x" : m+"x";
    const constant = !m ? String(c) : c>0 ? "+"+c : c<0 ? String(c) : "";
    const x = Math.abs(m+c)<=5 ? 1 : -1;
    return {question:"$y="+term+constant+"$",answer:"Through $(0,"+c+")$ and $("+x+","+(m*x+c)+")$."};
  }
  const prev = item.line && labels(item.line);
  const next = labels(line);
  return {line, question:!item.question || item.question===prev?.question ? next.question : item.question,
    answer:!item.answer || item.answer===prev?.answer ? next.answer : item.answer};
}

export function mixedSample(): Sheet {
  const expressions = ["2x+1", "3x-2", "5-x", "4x", "-2x+3", "x-4", "1-3x", "2-x"];
  const solutions = ["2, 1", "3, -2", "-1, 5", "4, 0", "-2, 3", "1, -4", "-3, 1", "-1, 2"];
  return {
    version:1, title:"Straight-line graphs", instruction:"Complete Question 1 in your book. Use the spaces below for Questions 2–4.",
    paper:"Blank", rows:4, columns:2,
    sections:[
      {start:0,columns:4,instruction:"Give the gradient and the y-intercept of each line."},
      {start:8,columns:2,instruction:"Find the missing coordinate. Show your working.",working:{paper:"Lined",height:24}},
      {start:10,columns:2,instruction:"Plot each line on the axes. Mark at least two points."},
      {start:12,columns:1,instruction:"Explain your reasoning.",working:{paper:"Lined",height:24}},
    ],
    items:[
      ...expressions.map((expr,i)=>({question:"$y="+expr+"$",answer:"$"+solutions[i]+"$"})),
      {question:"$(3, y)$ lies on $y=2x-5$.",answer:"$y=2(3)-5=1$"},
      {question:"$(x, 7)$ lies on $y=3x+1$.",answer:"$3x=6$, so $x=2$"},
      withLine({question:"",answer:""},{slope:1,intercept:1}),
      withLine({question:"",answer:""},{slope:-2,intercept:2}),
      {question:"Alex says that a line with a negative gradient always crosses the y-axis below zero. Is Alex correct? Use a graph from Question 3 to justify your answer.",answer:"No. In 3(b) the gradient is $-2$ but the line crosses the y-axis at $2$."},
    ]
  };
}
