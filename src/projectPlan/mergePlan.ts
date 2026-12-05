import type { PlanNode, ProjectPlan } from "../../api/_projectPlan";

/**
 * Apply one person's edit (the change from `base` to `next`) on top of the newest stored plan, so two people editing at once both keep their work.
 * A node the edit added is added, a node it changed is replaced, a node it removed is removed; everything else stays as `latest` has it.
 */
export function mergeEdit(base: ProjectPlan, next: ProjectPlan, latest: ProjectPlan): ProjectPlan {
  const was = new Map(base.nodes.map(node => [node.id, JSON.stringify(node)]));
  const nextIds = new Set(next.nodes.map(node => node.id));
  const changed = new Map<string, PlanNode>();
  for (const node of next.nodes) if (was.get(node.id) !== JSON.stringify(node)) changed.set(node.id, node);
  const removed = new Set([...was.keys()].filter(id => !nextIds.has(id)));
  const kept = latest.nodes.filter(node => !removed.has(node.id)).map(node => changed.get(node.id) ?? node);
  const have = new Set(latest.nodes.map(node => node.id));
  const added = next.nodes.filter(node => !was.has(node.id) && !have.has(node.id));
  return { ...latest, nodes: [...kept, ...added] };
}
