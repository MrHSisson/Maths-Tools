// The menu on /audit: specification part (DA–DG, MA–ME) → Practice and Exam → every sub-tool, under the tool it lives in.
// The parts and their tools are the ones the Decision Maths and Further Mechanics hubs use; the sub-tools are read from the tools themselves.
import { CLASSIC_ROUTE, ALL_TOOLS } from "../registry";
import { DECISION_CHAPTERS } from "../tools/Decision/decisionSpec";
import { CHAPTERS as MECHANICS_CHAPTERS, MECHANICS_TOOLS } from "../tools/FurtherMechanics/mechanicsSpec";
import { FLOW_MERGED, FLOW_SCOPES } from "../tools/Decision/flowScopes";
import networks from "../shared/revision/topic/DB";
import momentum from "../shared/revision/topic/MB";

export interface Part { id: string; name: string; strand: string; tools: string[] }
export interface Row { tool: string; sub: string; label: string; exam: boolean; path: string; extra?: Record<string, string>; topic?: { hash: string } }
type When = { key: string; values: string[] };
export interface SubTool { key: string; label: string; when?: When | When[] }

/** exam tools a hub reaches from its exam card or tab, so they are not in the chapter's own list of tools */
const EXAM_TOOLS: Record<string, string[]> = { DD: ["lp-exam"], MA: ["dimensional-analysis-exam"] };

export const PARTS: Part[] = [
  ...DECISION_CHAPTERS.map((c) => ({ id: c.id, name: c.name, strand: "Decision Maths", tools: [...c.toolIds, ...(EXAM_TOOLS[c.id] ?? [])] })),
  ...MECHANICS_CHAPTERS.map((c) => ({ id: c.id, name: c.name, strand: "Further Mechanics", tools: [...(MECHANICS_TOOLS[c.id] ?? []), ...(EXAM_TOOLS[c.id] ?? [])] })),
];

/** A tool's sub-tools: from `__seed`, otherwise from the shell props it exports. */
export const subToolsOf = (mod: object): SubTool[] =>
  (mod as { __seed?: { subTools: SubTool[] } }).__seed?.subTools
  ?? Object.values(mod).map((v) => (v as { config?: { subTools?: SubTool[] } } | null)?.config?.subTools).find((s) => Array.isArray(s))
  ?? [];

/** The page a tool is audited on: its Studio page, or its own route where it has none. */
const pageOf = (tool: string) => {
  const route = ALL_TOOLS.find((t) => t.id === tool)!.path;
  return Object.entries(CLASSIC_ROUTE).find(([studio, classic]) => classic === route && !studio.startsWith("/studio-flow"))?.[0] ?? route;
};

/** a sub-tool offered only under some option values (exam style, the AS course) needs them in the address, or the page opens on another one */
const whenParams = (s: SubTool): Record<string, string> => Object.fromEntries([s.when ?? []].flat().map((w) => [`o_${w.key}`, w.values[0]]));

const isExam = (tool: string, sub: string) => /exam/.test(tool) || /^ex(am|[A-Z])/.test(sub);

export function toolRows(tool: string, subs: SubTool[]): Row[] {
  const row = (sub: string, label: string, path: string, extra: Record<string, string> = {}): Row =>
    ({ tool, sub, label: label.replace(/\s*\*$/, ""), exam: isExam(tool, sub), path, ...(Object.keys(extra).length ? { extra } : {}) });
  if (tool !== "network-flows") return subs.map((s) => row(s.key, s.label, pageOf(tool), whenParams(s)));
  // Network Flows is a Studio page for each part of the specification. The AS and A-level versions of two topics share one
  // topic there (the course setting picks), and "Explain and justify" is a "Reason about" topic on each page.
  const rows = subs.filter((s) => s.key !== "reason").flatMap((s) => {
    const merged = FLOW_MERGED[s.key];
    const scope = FLOW_SCOPES.find((f) => f.subs.includes(merged ?? s.key));
    if (!scope) return [];
    const label = merged ? `${s.label} (AS)` : s.label;
    return [row(s.key, label, scope.path, { ...whenParams(s), ...(merged ? { tool: merged, o_course: "as" } : {}) })];
  });
  return [...rows, ...FLOW_SCOPES.flatMap((f) => (f.reason ? [row(f.reason.key, f.reason.label, f.path)] : []))];
}

/** The topic overviews (At a Glance): each area's worked page and the printable sheet are audited like sub-tools, under "topic-<part>". */
const TOPICS = [{ part: "DB", topic: networks, path: "/decision-overview", terms: true }, { part: "MB", topic: momentum, path: "/further-mechanics", terms: false }];
const TERM_PAGES: [string, string, Record<string, string>][] = [["terms", "Terms", { section: "terms" }], ["takeaways", "Takeaways", { section: "terms", view: "takeaways" }]];
export const TOPIC_ROWS: Row[] = TOPICS.flatMap(({ part, topic, path, terms }) => {
  const glance: typeof TERM_PAGES = [...topic.areas.map((a) => [a.id, a.title]), ["sheet", "One-page sheet"]].map(([sub, label]) => [sub, label, { section: "glance", area: sub }]);
  return [...glance, ...(terms ? TERM_PAGES : [])].map(([sub, label, extra]) => ({ tool: `topic-${part.toLowerCase()}`, sub, label, exam: false, path, extra, topic: { hash: part } }));
});

/** The address of a sub-tool's live page, on a given question (a topic page has no question to choose). */
export const rowSrc = (r: Row, seed: number) => (r.topic
  ? `${r.path}?${new URLSearchParams(r.extra)}#${r.topic.hash}`
  : `${r.path}?${new URLSearchParams({ tool: r.sub, level: "1", seed: String(seed), ...r.extra })}`);
