import { CATEGORIES } from "../registry";
import { DECISION_CHAPTERS, DECISION_EXAM, DECISION_GROUPS, DECISION_PAIRINGS } from "../tools/Decision/decisionSpec";
import { CHAPTERS as MECHANICS_CHAPTERS, MECHANICS_EXAM, MECHANICS_GROUPS, MECHANICS_PAIRINGS, MECHANICS_TOOLS } from "../tools/FurtherMechanics/mechanicsSpec";
import docs from "../generated/adminDocs.json";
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

const chapterByTool = new Map<string, { id: string; hub: string }>();
const chapterDeliverables = new Map<string, PlanNode[]>();
const chapterNodes = specChapters.map(({ chapter, hub, tools, pairings, exam }) => {
  const id = `spec:${chapter.id}`;
  for (const tool of tools) chapterByTool.set(tool, { id, hub });
  const subtoolsReady = chapter.statements.length > 0 && chapter.statements.every(
    statement => pairings[statement.ref]?.some(ref => liveTools.has(ref.tool)),
  );
  const makeDeliverable = (key: string, title: string, done = false) =>
    ({ ...makeNode(`${id}:${key}`, id, title, "task"), done });
  chapterDeliverables.set(id, [
    makeDeliverable("flashcards", "Flashcards", tools.includes("further-maths-flashcards") && liveTools.has("further-maths-flashcards")),
    makeDeliverable("topic-page", "Topic on a Page"),
    makeDeliverable("exam", "Exam Question Generator", !!exam && liveTools.has(exam.ref.tool)),
    makeDeliverable("subtools", "Subtools", subtoolsReady),
    makeDeliverable("roadmap", "Student Roadmap"),
  ]);
  return makeNode(id, hub, `${chapter.id} · ${chapter.name}`, "branch");
});

const deliverableNodes = [...chapterDeliverables.values()].flat();

/** Work that has to be done for every chapter (all the flashcards, all the roadmaps…). It is a pathway, not a task, so the Pathways tab lists it and the tree does not. */
const hubTitles: Record<string, string> = { "decision-overview": "Decision Maths", "further-mechanics": "Further Mechanics" };
export const rollouts = [
  { key: "flashcards", title: "Flashcards" },
  { key: "topic-page", title: "Topic on a Page" },
  { key: "exam", title: "Exam Question Generator" },
  { key: "subtools", title: "Subtools" },
  { key: "roadmap", title: "Student Roadmap" },
].map(kind => ({
  ...kind,
  groups: Object.entries(hubTitles).map(([hub, title]) => ({
    title,
    entries: specChapters.filter(item => item.hub === hub).map(item => ({ id: `spec:${item.chapter.id}:${kind.key}`, chapter: `${item.chapter.id} · ${item.chapter.name}` })),
  })),
}));
export const chapterDeliverableIds = new Set(deliverableNodes.map(node => node.id));
export function deliverablesForChapter(id: string) {
  return chapterDeliverables.get(id);
}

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
  return { ...plan, nodes: [...nodes, ...initialNodes.filter(node => !ids.has(node.id)), ...subtools] };
}
