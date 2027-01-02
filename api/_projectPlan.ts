export const branchClassifications = ["subtool", "planned-feature", "live-feature"] as const;
export type BranchClassification = typeof branchClassifications[number];

export const planTrees = ["site", "developments", "resources"] as const;
export type PlanTree = typeof planTrees[number];

/** which list of a card a task sits in: something wrong here (fix) or something to build or improve here (progression); a task with none is a progression */
export const taskLists = ["fix", "progression"] as const;
export type TaskList = typeof taskLists[number];

export interface PlanNode {
  id: string;
  parent: string | null;
  kind: "branch" | "task";
  list?: TaskList;
  /** a task that cannot move until Harry decides, reviews or supplies something */
  waitingOn?: "harry";
  classification?: BranchClassification;
  tree?: PlanTree;
  title: string;
  overview: string;
  done: boolean;
  /** a progress dot that is started but not complete (amber); never true together with done */
  partial?: boolean;
  pinned: boolean;
  needs: string[];
  /** Extra display locations only. Ownership, totals and deletion follow parent. */
  sharedIn?: string[];
}

export interface ProjectPlan {
  revision: number;
  nodes: PlanNode[];
}

/** Review requests were removed from the plan; an older stored plan or an out-of-date page may still carry them, so drop them rather than keep or reject them. */
export function withoutReviews<T extends object>(plan: T): Omit<T, "reviews"> {
  const { reviews: _removed, ...rest } = plan as T & { reviews?: unknown };
  return rest;
}

export const emptyPlan: ProjectPlan = { revision: 0, nodes: [] };

export function makeNode(id: string, parent: string | null, title: string, kind: PlanNode["kind"], overview = ""): PlanNode {
  return { id, parent, kind, title, overview, done: false, pinned: false, needs: [] };
}

export function deletePlanTask(plan: ProjectPlan, id: string): ProjectPlan {
  const task = plan.nodes.find(node => node.id === id);
  if (task?.kind !== "task") return plan;

  const nodes = plan.nodes.filter(node => node.id !== id).map(node => {
    const child = node.parent === id;
    if (!child && !node.needs.includes(id)) return node;
    return {
      ...node,
      ...(child && node.sharedIn ? { sharedIn: node.sharedIn.filter(id => id !== task.parent) } : {}),
      parent: child ? task.parent : node.parent,
      tree: child && task.parent === null ? node.tree ?? task.tree : node.tree,
      needs: node.needs.filter(prerequisite => prerequisite !== id),
    };
  });
  return { ...plan, nodes };
}

export function descendants(nodes: PlanNode[], id: string): Set<string> {
  const result = new Set([id]);
  const pending = [id];
  const children = new Map<string, string[]>();
  for (const node of nodes) {
    if (node.parent !== null) {
      const siblings = children.get(node.parent) ?? [];
      siblings.push(node.id);
      children.set(node.parent, siblings);
    }
  }
  while (pending.length) {
    for (const child of children.get(pending.pop()!) ?? []) {
      if (result.has(child)) continue;
      result.add(child);
      pending.push(child);
    }
  }
  return result;
}

function acyclic(nodes: PlanNode[], edges: (node: PlanNode) => string[]): boolean {
  const byId = new Map(nodes.map(node => [node.id, node]));
  const active = new Set<string>();
  const checked = new Set<string>();
  function visit(id: string): boolean {
    if (active.has(id)) return false;
    if (checked.has(id)) return true;
    const node = byId.get(id);
    if (!node) return false;
    active.add(id);
    const ok = edges(node).every(visit);
    active.delete(id);
    checked.add(id);
    return ok;
  }
  return nodes.every(node => visit(node.id));
}

function isText(value: unknown, max: number, required = false): value is string {
  return typeof value === "string" && value.length <= max && (!required || !!value.trim());
}

function isNode(value: unknown): value is PlanNode {
  if (!value || typeof value !== "object") return false;
  const node = value as PlanNode;
  return isText(node.id, 100, true) && (node.parent === null || isText(node.parent, 100, true))
    && (node.kind === "branch" || node.kind === "task") && isText(node.title, 120, true)
    && (node.classification === undefined || (node.kind === "branch" && branchClassifications.includes(node.classification)))
    && (node.tree === undefined || planTrees.includes(node.tree))
    && (node.list === undefined || (node.kind === "task" && taskLists.includes(node.list)))
    && (node.waitingOn === undefined || (node.kind === "task" && node.waitingOn === "harry"))
    && isText(node.overview, 500) && typeof node.done === "boolean" && typeof node.pinned === "boolean"
    && (node.partial === undefined || typeof node.partial === "boolean")
    && (node.sharedIn === undefined || (Array.isArray(node.sharedIn)
      && node.sharedIn.every(id => isText(id, 100, true) && id !== node.id && id !== node.parent)
      && new Set(node.sharedIn).size === node.sharedIn.length))
    && Array.isArray(node.needs) && node.needs.length <= 30 && node.needs.every(id => isText(id, 100, true))
    && new Set(node.needs).size === node.needs.length;
}

export function isProjectPlan(value: unknown): value is ProjectPlan {
  if (!value || typeof value !== "object") return false;
  const plan = value as ProjectPlan;
  if (!Number.isSafeInteger(plan.revision) || plan.revision < 0 || !Array.isArray(plan.nodes)
    || plan.nodes.length > 3000 || !plan.nodes.every(isNode)) return false;
  const ids = new Set(plan.nodes.map(node => node.id));
  if (ids.size !== plan.nodes.length) return false;
  const cards = new Set(plan.nodes.filter(n => n.kind === "branch").map(n => n.id));
  if (plan.nodes.some(n => n.sharedIn?.some(id => !cards.has(id)))) return false;
  return acyclic(plan.nodes, node => node.parent === null ? [] : [node.parent])
    && acyclic(plan.nodes, node => node.needs);
}
