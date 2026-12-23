import { makeNode, type PlanNode } from "../../api/_projectPlan";
import data from "./targetTools.json";

/**
 * The GCSE target tools: the end goal of one tool per skill, built up slowly. Everything here is a PROVISIONAL card in the Project dashboard
 * (the site tree, its own group); nothing here is a route, a registry entry or on the live site. The data (targetTools.json) comes from
 * the MathsLinks skill list 1A–8P (the structure), the Corbett Maths topic list (the provisional sub-tools, verbatim) and our own live tools
 * (the pairing). It is documented in docs/playbooks/gcse-target-tools.md.
 */
export const TARGET_SECTION_ID = "section:GCSE target tools";
export const TARGET_SUBJECT = "GCSE target tools (provisional)";
const targetThreadId = (id: string) => `thread:${id}`;
const targetCardId = (code: string) => `target:${code}`;

interface Target { code: string; title: string; status: "Covered" | "Partial" | "Gap"; existing: string; created: boolean; subs: [string, string][] }
const targets = data.targets as unknown as Record<string, Target>;

const cut = (text: string, max: number) => (text.length <= max ? text : text.slice(0, max - 1).trimEnd() + "…");

function targetOverview(t: Target): string {
  const state = t.status === "Covered" ? `Provisional target, nothing new to build yet. Covered by our live tool: ${t.existing}.`
    : t.status === "Partial" ? `Provisional target. Partly covered by our live tool: ${t.existing}.`
      : "Provisional target, not built. No live tool yet.";
  const origin = t.created ? " Created by us: not in the MathsLinks list." : ` MathsLinks skill ${t.code}.`;
  const subs = t.subs.length ? ` ${t.subs.length} Corbett topic${t.subs.length === 1 ? "" : "s"} as provisional sub-tools.` : " No matching Corbett topic.";
  return cut(state + origin + subs, 500);
}

function threadOverview(codes: string[]): string {
  const list = codes.map(code => targets[code]);
  const grades = list.map(t => t.code.match(/^\d/)?.[0]).filter((g): g is string => !!g).map(Number);
  const range = grades.length ? (Math.min(...grades) === Math.max(...grades) ? `grade ${Math.min(...grades)}` : `grades ${Math.min(...grades)}–${Math.max(...grades)}`) : "no grade yet";
  const count = (status: Target["status"]) => list.filter(t => t.status === status).length;
  return `Provisional thread: ${list.length} target${list.length === 1 ? "" : "s"}, ${range}. Covered ${count("Covered")} · Partial ${count("Partial")} · Gap ${count("Gap")}.`;
}

/** The section card, its thread cards, their target cards and the provisional sub-tools: one node each, in the order of the playbook. */
export const targetToolNodes: PlanNode[] = [
  makeNode(TARGET_SECTION_ID, null, "GCSE target tools (provisional)",
    "branch", "The end goal: one tool for each GCSE skill, grouped into threads. Provisional cards only; nothing here is built or on the live site. See the GCSE target tools playbook."),
  ...data.threads.flatMap(thread => [
    makeNode(targetThreadId(thread.id), TARGET_SECTION_ID, thread.title, "branch", threadOverview(thread.targets)),
    ...thread.targets.flatMap(code => {
      const t = targets[code];
      return [
        makeNode(targetCardId(code), targetThreadId(thread.id), `${t.code} · ${t.title}`, "branch", targetOverview(t)),
        ...t.subs.map(([video, name]): PlanNode => ({
          ...makeNode(`${targetCardId(code)}:${video}`, targetCardId(code), name, "branch", `Provisional sub-tool: Corbett Maths video ${video}.`),
          classification: "subtool",
        })),
      ];
    }),
  ]),
];
