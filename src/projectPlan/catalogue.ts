import { CATEGORIES } from "../registry";
import { DECISION_CHAPTERS, DECISION_EXAM, DECISION_PAIRINGS } from "../tools/Decision/decisionSpec";
import { CHAPTERS as MECHANICS_CHAPTERS, MECHANICS_EXAM, MECHANICS_PAIRINGS, MECHANICS_TOOLS } from "../tools/FurtherMechanics/mechanicsSpec";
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
  makeNode("project:delivery", null, "Site and workflow", "branch", "Make changes easier to build, check and share."),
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
  return { ...plan, nodes: [...nodes, ...initialNodes.filter(node => !ids.has(node.id))] };
}
