// A roadmap is the route a class follows through one section of the site: parts (Formulating, Graphical, Simplex), each made of topics, each made of steps. A step is one
// link, to a tool on a sub-tool and level (with any options preset in the link, `?tool=…&level=…&o_…`) or to a deck, with a tick the student keeps on their own device.
// This file is the data shape and the counting, with no React, so a test can check a roadmap's data. The page is RoadmapPage.tsx; the data for one section is in src/roadmaps/.

/** one tick: a link to a tool at one level (the tool's own page opens with the options already set), or to a deck */
export interface RoadmapStep {
  label: string;
  /** one line under the label: the level, or what the options are set to */
  sub: string;
  href: string;
  /** a small heading several steps sit under inside a topic */
  group?: string;
  /** a deck is ticked as "viewed"; default is a tool */
  kind?: "tool" | "deck";
}
export interface RoadmapTopic {
  id: string;
  title: string;
  /** how big the problems are here ("2 variables · the inequalities given") */
  scale?: string;
  /** one line under the title */
  short: string;
  /** the fuller account, shown under "About this topic" */
  does?: string;
  can?: string[];
  tip?: string;
  /** what this topic hands on to the next */
  towards?: string;
  steps: RoadmapStep[];
  /** an earlier version of this page ticked whole topics by number: a tick there ticks every step here */
  legacyStage?: number;
}
export interface RoadmapPart {
  id: string;
  title: string;
  summary: string;
  /** what the part takes for granted */
  assumes?: string;
  topics: RoadmapTopic[];
  /** what a student can do at the end of the part */
  gate?: string;
}
interface RoadmapNote {
  title: string;
  intro?: string;
  items: Array<{ heading: string; tag?: string; good?: boolean; text: string }>;
  footnote?: string;
}
export interface Roadmap {
  id: string;
  title: string;
  subtitle: string;
  about: string;
  /** where the back link goes ("Decision Maths") */
  backTo: { label: string; href: string };
  parts: RoadmapPart[];
  notes: RoadmapNote[];
  /** the localStorage key an earlier version of this page ticked stages under (an array of stage numbers) */
  legacyKey?: string;
}

/** a step is ticked by its link: the same link is the same step, and a link is never used twice in one roadmap */
export const stepKey = (s: RoadmapStep): string => s.href;

export const allSteps = (r: Roadmap): RoadmapStep[] => r.parts.flatMap((p) => p.topics.flatMap((t) => t.steps));

export interface Progress { done: number; total: number }
const count = (steps: RoadmapStep[], done: ReadonlySet<string>): Progress => ({ done: steps.filter((s) => done.has(stepKey(s))).length, total: steps.length });
export const topicProgress = (t: RoadmapTopic, done: ReadonlySet<string>): Progress => count(t.steps, done);
export const partProgress = (p: RoadmapPart, done: ReadonlySet<string>): Progress => count(p.topics.flatMap((t) => t.steps), done);
export const roadmapProgress = (r: Roadmap, done: ReadonlySet<string>): Progress => count(allSteps(r), done);

/** the stored ticks as a set: anything that is not a step of this roadmap (a step since removed) is dropped, so a count never goes above its total */
export function readTicks(raw: string | null, r: Roadmap): Set<string> {
  const known = new Set(allSteps(r).map(stepKey));
  try {
    const v: unknown = JSON.parse(raw ?? "[]");
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && known.has(x)) : []);
  } catch { return new Set(); }
}

/** ticks carried over from the page's earlier version, which ticked whole stages by number */
export function legacyTicks(raw: string | null, r: Roadmap): Set<string> {
  const out = new Set<string>();
  try {
    const v: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(v)) return out;
    for (const t of r.parts.flatMap((p) => p.topics)) if (t.legacyStage !== undefined && v.includes(t.legacyStage)) t.steps.forEach((s) => out.add(stepKey(s)));
  } catch { /* nothing to carry over */ }
  return out;
}

export const storageKey = (r: Roadmap): string => `mt-roadmap-done-${r.id}`;
