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
  const original = new Map(base.nodes.map(node => [node.id, node]));
  const kept = latest.nodes.filter(node => !removed.has(node.id)).map(node => {
    const edit = changed.get(node.id);
    const before = original.get(node.id);
    if (!edit || !before) return edit ?? node;
    // A concurrent tick or rename must not undo a placement, or vice versa.
    const merged = { ...node };
    for (const key of Object.keys({ ...before, ...edit }) as (keyof PlanNode)[]) {
      if (key === "sharedIn" || JSON.stringify(edit[key]) === JSON.stringify(before[key])) continue;
      if (key in edit) Object.assign(merged, { [key]: edit[key] });
      else Reflect.deleteProperty(merged, key);
    }
    if (before.sharedIn || edit.sharedIn || node.sharedIn) {
      const links = new Set(node.sharedIn);
      for (const id of before.sharedIn ?? []) if (!edit.sharedIn?.includes(id)) links.delete(id);
      for (const id of edit.sharedIn ?? []) if (!before.sharedIn?.includes(id)) links.add(id);
      merged.sharedIn = [...links].filter(id => id !== merged.parent);
    }
    return merged;
  });
  const have = new Set(latest.nodes.map(node => node.id));
  const added = next.nodes.filter(node => !was.has(node.id) && !have.has(node.id));
  return { ...latest, nodes: [...kept, ...added] };
}
