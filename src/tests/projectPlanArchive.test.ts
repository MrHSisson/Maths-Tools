import { describe, it, expect } from "vitest";
import { archivedIds, visiblePlan, withArchived } from "../projectPlan/archive";
import { makeNode, type ProjectPlan } from "../../api/_projectPlan";

const plan = (): ProjectPlan => ({
  revision: 3,
  nodes: [
    makeNode("section:Computer Science", null, "Computer Science", "branch"),
    makeNode("cpu-architecture", "section:Computer Science", "CPU Architecture", "branch"),
    { ...makeNode("subtool:number-bases:denBin", "number-bases", "Denary ↔ Binary", "branch"), classification: "subtool" },
    makeNode("number-bases", "section:Computer Science", "Number Bases", "branch"),
    makeNode("fix-cpu", "cpu-architecture", "A fix on a CS tool", "branch"),
    makeNode("section:Algebra", null, "Algebra", "branch"),
    makeNode("indices", "section:Algebra", "Indices", "branch"),
  ],
});

describe("project dashboard hides archived strands without deleting them", () => {
  it("hides the strand, its tools and everything filed under them", () => {
    expect([...archivedIds(plan())].sort()).toEqual(["cpu-architecture", "fix-cpu", "number-bases", "section:Computer Science", "subtool:number-bases:denBin"]);
    expect(visiblePlan(plan()).nodes.map(n => n.id)).toEqual(["section:Algebra", "indices"]);
  });
  it("puts the hidden cards back when an edited plan is saved", () => {
    const full = plan();
    const edited = visiblePlan(full);
    edited.nodes = edited.nodes.map(n => n.id === "indices" ? { ...n, title: "Indices (edited)" } : n);
    const saved = withArchived(edited, full);
    expect(saved.nodes.length).toBe(full.nodes.length);
    expect(saved.nodes.find(n => n.id === "indices")?.title).toBe("Indices (edited)");
    expect(saved.nodes.some(n => n.id === "fix-cpu")).toBe(true);
  });
});

it("keeps retired playbook actions in storage and out of the active plan", () => {
  const full = { revision: 1, nodes: ["ideas", "project-plan"].flatMap(key => [
    makeNode("playbook:" + key, null, key, "branch"),
    makeNode(key + "-action", "playbook:" + key, "Saved action", "task"),
  ]) };
  const visible = visiblePlan(full);
  expect(visible.nodes).toEqual([]);
  expect(withArchived(visible, full)).toEqual(full);
});
