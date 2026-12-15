import { CATEGORIES } from "../registry";
import { DECISION_CHAPTERS, DECISION_EXAM, DECISION_GROUPS, DECISION_PAIRINGS } from "../tools/Decision/decisionSpec";
import { CHAPTERS as MECHANICS_CHAPTERS, MECHANICS_EXAM, MECHANICS_GROUPS, MECHANICS_PAIRINGS, MECHANICS_TOOLS } from "../tools/FurtherMechanics/mechanicsSpec";
import docs from "../generated/adminDocs.json";
import { playbookSeeds } from "./playbookSeeds";
import { makeNode, type PlanNode, type PlanTree, type ProjectPlan } from "../../api/_projectPlan";

const hubs = new Set(CATEGORIES.flatMap(category => category.tools.flatMap(tool => tool.hub ? [tool.hub] : [])));

const toolRoutes = CATEGORIES.flatMap(category => category.tools);
const liveTools = new Set(toolRoutes.filter(tool => tool.enabled !== false).map(tool => tool.id));
export const contextualTools = toolRoutes.filter(tool => !hubs.has(tool.id));
export const routesById = new Map(toolRoutes.map(tool => [tool.id, tool.path]));

const specChapters = [
  ...DECISION_CHAPTERS.map(chapter => ({
    chapter, hub: "decision-overview", tools: chapter.toolIds,
    pairings: DECISION_PAIRINGS, exam: DECISION_EXAM[chapter.id],
  })),
  ...MECHANICS_CHAPTERS.map(chapter => ({
    chapter, hub: "further-mechanics",
    tools: [...(MECHANICS_TOOLS[chapter.id] ?? []), ...(chapter.id === "MC" ? ["further-maths-flashcards"] : [])],
    pairings: MECHANICS_PAIRINGS, exam: MECHANICS_EXAM[chapter.id],
  })),
];

/** Which chapters have had their textbook chapters and past papers read and written up (specs/sources.md holds the detail; this only seeds the ticks, which Harry and Claude then edit on the card). */
const sourcesRead: Record<string, { textbook?: boolean; exam?: boolean }> = {
  DC: { exam: true }, DD: { textbook: true }, DE: { exam: true }, DF: { textbook: true },
  MA: { exam: true }, MC: { textbook: true },
};

const chapterByTool = new Map<string, { id: string; hub: string }>();
const chapterDeliverables = new Map<string, PlanNode[]>();
const chapterNodes = specChapters.map(({ chapter, hub, tools, pairings, exam }) => {
  const id = `spec:${chapter.id}`;
  for (const tool of tools) chapterByTool.set(tool, { id, hub });
  const subtoolsReady = chapter.statements.length > 0 && chapter.statements.every(
    statement => pairings[statement.ref]?.some(ref => liveTools.has(ref.tool)),
  );
  const makeDeliverable = (key: string, title: string, done = false, overview = "") =>
    ({ ...makeNode(`${id}:${key}`, id, title, "task", overview), done });
  const read = sourcesRead[chapter.id];
  chapterDeliverables.set(id, [
    makeDeliverable("textbook", "Textbook", !!read?.textbook, "Ticked when the textbook chapters on this topic have been read and written up in the repo (the corpus of question shapes and the brief). Where each source is and what came from it: specs/sources.md."),
    makeDeliverable("exam-questions", "Exam Questions", !!read?.exam, "Ticked when the past-paper questions on this topic have been read and tagged in the repo. Where each source is and what came from it: specs/sources.md."),
    makeDeliverable("flashcards", "Flashcards", tools.includes("further-maths-flashcards") && liveTools.has("further-maths-flashcards")),
    makeDeliverable("topic-page", "Topic on a Page"),
    makeDeliverable("exam", "Exam Question Generator", !!exam && liveTools.has(exam.ref.tool)),
    makeDeliverable("subtools", "Subtools", subtoolsReady),
    makeDeliverable("roadmap", "Student Roadmap"),
  ]);
  return makeNode(id, hub, `${chapter.id} · ${chapter.name}`, "branch");
});

const deliverableNodes = [...chapterDeliverables.values()].flat();

/** What every chapter is tracked on, in the order the matrix shows it. `hidden` keeps the tick in the plan but off every screen (the student roadmaps are on hold). The first two are about reading sources, the rest about what is built. */
export const deliverables = [
  { key: "textbook", title: "Textbook", short: "Textbook" },
  { key: "exam-questions", title: "Exam Questions", short: "Exam Qs" },
  { key: "subtools", title: "Subtools", short: "Subtools" },
  { key: "exam", title: "Exam Question Generator", short: "Exam tool" },
  { key: "topic-page", title: "Topic on a Page", short: "Topic page" },
  { key: "flashcards", title: "Flashcards", short: "Cards" },
  { key: "roadmap", title: "Student Roadmap", short: "Roadmap", hidden: true },
];
export const shownDeliverables = deliverables.filter(item => !item.hidden);
/** How many of the shown columns are about reading sources (the rest are about what is built). */
export const READ_COLUMNS = 2;

/** The chapter matrix of a hub (Decision or Mechanics): one row per chapter, one column per shown deliverable. */
export function chapterMatrix(hub: string) {
  const rows = specChapters.filter(item => item.hub === hub).map(item => ({
    id: `spec:${item.chapter.id}`, chapter: `${item.chapter.id} · ${item.chapter.name}`,
    cells: shownDeliverables.map(column => ({ key: column.key, id: `spec:${item.chapter.id}:${column.key}` })),
  }));
  return { columns: shownDeliverables, rows };
}
/** Which hub's matrix a playbook card shows. */
export const matrixHubs: Record<string, string> = { "further-discrete": "decision-overview", "further-mechanics": "further-mechanics" };

/** The Studio migration (docs/playbooks/studio-migration.md): for every Decision and Mechanics tool, what has been rolled out. Four dots a tool; only the first is seeded from the code. */
export const studioColumns = [
  { key: "page", title: "Studio page built", short: "Page" },
  { key: "working", title: "Working shown the Studio way", short: "Working" },
  { key: "checked", title: "Checked on phone, tablet and laptop", short: "Checked" },
  { key: "cutover", title: "Old page retired", short: "Cut over" },
];
/** Tools that already have a Studio page (the `STUDIO_PAGE` maps in DecisionOverview.tsx and FurtherMechanics.tsx). */
const onStudio = new Set(["lp-formulate", "lp-graphical", "lp-simplex", "lp-exam", "work-done", "energy", "power", "elastic-strings"]);
const hubTitles: Record<string, string> = { "decision-overview": "Decision Maths", "further-mechanics": "Further Mechanics" };
const studioRowIds = [
  ...DECISION_CHAPTERS.flatMap(chapter => chapter.toolIds.map(id => ({ id, hub: "decision-overview" }))),
  { id: "lp-exam", hub: "decision-overview" },
  ...Object.values(MECHANICS_TOOLS).flat().map(id => ({ id, hub: "further-mechanics" })),
].filter((row, i, all) => routesById.has(row.id) && all.findIndex(other => other.id === row.id) === i);
const toolNames = new Map(toolRoutes.map(tool => [tool.id, tool.name]));
export const studioRows = studioRowIds.map(row => ({ ...row, name: toolNames.get(row.id) ?? row.id, hubTitle: hubTitles[row.hub] ?? row.hub,
  cells: studioColumns.map(column => ({ ...column, id: `studio:${row.id}:${column.key}` })) }));
const studioNodes = studioRows.flatMap(row => row.cells.map((cell): PlanNode => ({
  ...makeNode(cell.id, row.id, cell.title, "task"), done: cell.key === "page" && onStudio.has(row.id),
})));

/** A card's own row of dots: a chapter's deliverables, or a tool's Studio migration. */
export function cardDots(id: string): { title: string; note: string; cells: { id: string; title: string; short: string }[] } | null {
  if (/^spec:[DM][A-G]$/.test(id)) return { title: "Progress", note: "Textbook and Exam Qs: read and written up in the repo (see specs/sources.md). The rest: built and live.", cells: shownDeliverables.map(column => ({ ...column, id: `${id}:${column.key}` })) };
  const row = studioRows.find(item => item.id === id);
  return row ? { title: "Studio migration", note: "Where this tool has got to on the move to the Studio (docs/playbooks/studio-migration.md).", cells: row.cells } : null;
}

export const chapterDeliverableIds = new Set([...deliverableNodes, ...studioNodes].map(node => node.id));

const overviews = new Map([
  ["further-mechanics", "Help teachers cover the full AQA Further Mechanics course with practice tools and exam-style questions."],
  ["work-done", "Help students see how forces do work and explain each step of their calculations."],
]);

const catalogueNodes = CATEGORIES.flatMap(category => {
  const group = makeNode(`section:${category.name}`, null, category.name, "branch");
  const tools = category.tools.map(tool => makeNode(tool.id, tool.hub ?? group.id, tool.name, "branch", overviews.get(tool.id) ?? tool.description));
  // Categories already represented by their hub can use the hub directly in the map.
  const onlyHub = tools.filter(node => node.parent === group.id);
  if (onlyHub.length === 1 && hubs.has(onlyHub[0].id)) {
    onlyHub[0].parent = null;
    return tools;
  }
  return [group, ...tools];
});

const decisionRefs = [
  ...Object.values(DECISION_PAIRINGS).flat(),
  ...Object.values(DECISION_GROUPS).flatMap(groups => groups.flatMap(group => group.links)),
  ...Object.values(DECISION_EXAM).map(exam => exam.ref),
];
const mechanicsRefs = [
  ...Object.values(MECHANICS_PAIRINGS).flat(),
  ...Object.values(MECHANICS_GROUPS).flatMap(groups => groups.flatMap(group => group.links)),
  ...Object.values(MECHANICS_EXAM).map(exam => exam.ref),
];
const subtoolNodes: PlanNode[] = [];
for (const [tool, profile] of Object.entries(docs.tools)) {
  const path = routesById.get(tool);
  if (!path || !("subTools" in profile)) continue;
  for (const subtool of profile.subTools) {
    const id = `subtool:${tool}:${subtool.key}`;
    const decision = decisionRefs.find(ref => ref.tool === tool && ref.sub === subtool.key);
    const mechanics = mechanicsRefs.find(ref => ref.tool === tool && ref.sub === subtool.key);
    const query = new URLSearchParams({ tool: subtool.key });
    if (decision?.course) query.set("o_course", decision.course);
    if (mechanics?.a2) query.set("o_a2", "on");
    const practice = decision?.practice ?? mechanics?.practice;
    if (practice) query.set("o_practice", practice);
    routesById.set(id, `${path}?${query}`);
    subtoolNodes.push({ ...makeNode(id, tool, subtool.name, "branch", subtool.purpose.slice(0, 500)), classification: "subtool" });
  }
}

export const playbookNodeId = (id: string) => `playbook:${id}`;
export const isPlaybookNode = (node: { id: string }) => node.id.startsWith("playbook:");

/** The plain first paragraph of a playbook's Intention, used as its card's overview. */
function intentionOf(book: { sections: { title: string; blocks: { t: string; s?: string }[] }[] }): string {
  const block = book.sections.find(section => /^intention/i.test(section.title))?.blocks.find(item => item.t === "p");
  return (block?.s ?? "").replace(/[`*]/g, "");
}

const playbookBooks = docs.playbooks as unknown as { id: string; title: string; sections: { title: string; blocks: { t: string; s?: string }[] }[] }[];

/** Each playbook has exactly one card; its first tasks come from the seed list, once, when the card is created. */
function playbookCard(book: typeof playbookBooks[number]): PlanNode[] {
  const id = playbookNodeId(book.id);
  const card: PlanNode = { ...makeNode(id, null, book.title, "branch", intentionOf(book)), tree: "developments" };
  const seeded = (playbookSeeds[book.id] ?? []).map((title, i): PlanNode => ({ ...makeNode(`${id}:seed${i + 1}`, id, title, "task"), list: "progression" }));
  return [card, ...seeded];
}

/** The old pathway cards, and the playbook card each moves into. Their tasks become progressions on the playbook card; a branch under one becomes a task. */
const legacyPathways: Record<string, string> = {
  "project:decks": "decks",
  "project:phase-2-student-revision": "student-revision",
  "project:phase-2-student-revision:account": "student-revision",
  "admin-import:decision-exams": "exam-style-questions",
  "admin-import:practice-depth": "depth",
  "admin-import:worked-examples": "worked-solutions-and-techniques",
  "admin-import:calibration": "smart-progressor",
  "admin-import:diagrams": "pictures",
};

/** Old pathway tasks that are about one tool: they move onto that tool's card, not the playbook card. */
const legacyTaskHomes: Record<string, string> = {
  "admin-import:decision-exams:critical-path": "cpa-exam",
  "admin-import:decision-exams:mixed": "game-mixed",
  "admin-import:practice-depth:banks": "subtool:rounding:sf",
};

/** The few specific tool-level items from the old pathway notes worth keeping (vague checks and "do more of X" lines were dropped). Added once, with the roll-in, and only where the card exists. */
const legacyExtras: { id: string; parent: string; title: string; overview?: string; list?: "fix" | "progression" }[] = [
  { id: "legacy:cpa-exam-parts", parent: "cpa-exam", title: "Move the Critical Path exam chains onto the parts library and recipes", overview: "Then decide what the exam page should become (a whole-paper tool)." },
  { id: "legacy:sf-defaults", parent: "standard-form", title: "Standard Form: decide whether calculator-style coefficients are on by default", overview: "In Multiplying & Dividing." },
  { id: "legacy:sf-shift", parent: "standard-form", title: "Standard Form: use the place value shift picture in Multiplying & Dividing and Adding & Subtracting?", overview: "Digits slide a column, the power rolls by 1." },
];

/** Roll the old pathway cards into their playbook cards (once; nothing is left under the old ids). */
function rollLegacyPathways(nodes: PlanNode[]): PlanNode[] {
  const present = Object.keys(legacyPathways).filter(id => nodes.some(node => node.id === id));
  if (present.length === 0) return nodes;
  const gone = new Set(present);
  const have = new Set(nodes.map(node => node.id));
  const home = (node: PlanNode): string | undefined => {
    for (let at: PlanNode | undefined = node; at; at = nodes.find(other => other.id === at!.parent)) {
      if (legacyPathways[at.id]) return playbookNodeId(legacyPathways[at.id]);
    }
    return undefined;
  };
  const moved = nodes.filter(node => !gone.has(node.id)).flatMap((node): PlanNode[] => {
    const target = home(node);
    // only a direct child of an old card moves; deeper nodes stay with their parent
    if (!target || !gone.has(node.parent ?? "")) return [node];
    const toolCard = legacyTaskHomes[node.id];
    const parent = toolCard && have.has(toolCard) ? toolCard : target;
    const next = { ...node, parent };
    return [next.kind === "task" ? { ...next, list: next.list ?? "progression" } : { ...next, kind: "task", list: "progression", classification: undefined, tree: undefined }];
  });
  const extras = legacyExtras.filter(extra => have.has(extra.parent) && !have.has(extra.id))
    .map((extra): PlanNode => ({ ...makeNode(extra.id, extra.parent, extra.title, "task", extra.overview), list: extra.list ?? "progression" }));
  return [...moved, ...extras];
}

const siteIds = new Set(catalogueNodes.map(node => node.id));

export type VisiblePlanTree = Exclude<PlanTree, "resources">;

export function treeForRoot(node: PlanNode): VisiblePlanTree {
  if (node.tree) return node.tree === "resources" ? "site" : node.tree;
  return siteIds.has(node.id) ? "site" : "developments";
}

const initialNodes = [
  ...catalogueNodes.map(node => {
    const chapter = chapterByTool.get(node.id);
    return chapter ? { ...node, parent: chapter.id } : node;
  }),
  ...chapterNodes,
  ...deliverableNodes,
  ...studioNodes,
  makeNode("mechanics-exam-questions", "further-mechanics", "Exam-style questions", "branch", "Build linked question parts from past-paper examples."),
  makeNode("mechanics-print-check", "further-mechanics", "Print a sample worksheet from the live tools", "task"),
];

export function withCatalogue(plan: ProjectPlan): ProjectPlan {
  const ids = new Set(plan.nodes.map(node => node.id));
  const nodes = plan.nodes.map(node => {
    const chapter = chapterByTool.get(node.id);
    // On first load, group existing tools that still sit directly under their hub.
    return chapter && node.parent === chapter.hub && !ids.has(chapter.id) ? { ...node, parent: chapter.id } : node;
  });
  const existingSubtools = new Set(nodes.filter(node => node.classification === "subtool")
    .map(node => JSON.stringify([node.parent, node.title.trim().toLowerCase()])));
  const subtools = subtoolNodes.filter(node =>
    !ids.has(node.id) && !existingSubtools.has(JSON.stringify([node.parent, node.title.toLowerCase()])),
  );
  const playbooks = playbookBooks.flatMap(book => ids.has(playbookNodeId(book.id)) ? [] : playbookCard(book));
  const added = [...playbooks, ...initialNodes.filter(node => !ids.has(node.id)), ...subtools];
  const rolled = rollLegacyPathways([...nodes, ...added]);
  const live = new Set(rolled.map(node => node.id));
  const tidy = rolled.map(node => node.needs.some(id => !live.has(id) && id in legacyPathways) ? { ...node, needs: node.needs.filter(id => !(id in legacyPathways)) } : node);
  return { ...plan, nodes: tidy };
}
