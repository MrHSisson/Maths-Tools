import { ARCHIVED_CATEGORIES } from "../archive/computerScience";
import type { ProjectPlan } from "../../api/_projectPlan";

// Archived strands (Computer Science, benched 2026-12-13) are hidden from the Project dashboard, never deleted: the server keeps the cards,
// their fixes and progressions, so un-benching the strand brings them back as they were.

const seeds = new Set(ARCHIVED_CATEGORIES.flatMap(category => [`section:${category.name}`, ...category.tools.map(tool => tool.id)]));

// Retired playbooks and their saved actions follow the same reversible archive path.
seeds.add("playbook:ideas");
seeds.add("playbook:project-plan");

/** The ids of every card that belongs to an archived strand: the strand, its tools, and everything filed under them (sub-tools, fixes, progressions). */
export function archivedIds(plan: ProjectPlan): Set<string> {
  const hidden = new Set([...seeds].filter(id => plan.nodes.some(node => node.id === id)));
  for (let grew = true; grew;) {
    grew = false;
    for (const node of plan.nodes) if (!hidden.has(node.id) && node.parent && hidden.has(node.parent)) { hidden.add(node.id); grew = true; }
  }
  return hidden;
}

/** The plan as it is shown: without the archived cards. */
export function visiblePlan(plan: ProjectPlan): ProjectPlan {
  const hidden = archivedIds(plan);
  return hidden.size ? { ...plan, nodes: plan.nodes.filter(node => !hidden.has(node.id)) } : plan;
}

/** An edited visible plan put back with the archived cards it never showed, so saving cannot delete them. */
export function withArchived(edited: ProjectPlan, full: ProjectPlan): ProjectPlan {
  const hidden = archivedIds(full);
  const have = new Set(edited.nodes.map(node => node.id));
  return { ...edited, nodes: [...edited.nodes, ...full.nodes.filter(node => hidden.has(node.id) && !have.has(node.id))] };
}
