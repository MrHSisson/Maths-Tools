import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BlobPreconditionFailedError, get, head, put } from "@vercel/blob";
import { GET, POST } from "../../api/project-plan";
import { deletePlanTask, emptyPlan, isProjectPlan, makeNode, withoutReviews } from "../../api/_projectPlan";
import { planRequestedByUrl } from "../projectPlan/openPlan";
import { mergeEdit } from "../projectPlan/mergePlan";
import { targetToolNodes, TARGET_SECTION_ID } from "../projectPlan/targetTools";
import { structureSections, treeForRoot, chapterDeliverableIds, cardDots, cardDotRows, chapterMatrix, studioRows, matrixHubs, routesById, withCatalogue } from "../projectPlan/catalogue";

vi.mock("@vercel/blob", async importOriginal => ({
  ...await importOriginal<typeof import("@vercel/blob")>(),
  get: vi.fn(),
  head: vi.fn(),
  put: vi.fn(),
}));

const tool = makeNode("work-done", null, "Work Done", "branch");
const check = makeNode("phone", tool.id, "Check labels on a phone", "task");
const plan = { ...emptyPlan, nodes: [tool, check] };

function request(body?: unknown, key = "test-key") {
  return new Request("http://localhost/api/project-plan", {
    method: body ? "POST" : "GET",
    headers: { "x-admin-key": key },
    body: body ? JSON.stringify(body) : undefined,
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("DEVELOPING_TOOLS_API_KEY", "test-key");
});
afterEach(() => vi.unstubAllEnvs());

describe("shared project dashboard", () => {
  it("opens from a ?plan link on any address", () => {
    expect(planRequestedByUrl("?plan")).toBe(true);
    expect(planRequestedByUrl("?mode=example&plan=1")).toBe(true);
    expect(planRequestedByUrl("?mode=example")).toBe(false);
    expect(planRequestedByUrl("")).toBe(false);
  });

  it("keeps every dot out of the tree, and leaves the roadmap dot in the plan but off the screen", () => {
    expect([...chapterDeliverableIds].filter(id => id.startsWith("spec:"))).toHaveLength((12 + 19) * 7);
    expect(cardDots("spec:DD")?.cells.map(cell => cell.title)).toEqual(["Textbook", "Exam Questions", "Subtools", "Exam Question Generator", "Topic on a Page", "Flashcards"]);
    expect(cardDots("spec:DD")?.cells.every(cell => chapterDeliverableIds.has(cell.id))).toBe(true);
    expect(chapterDeliverableIds.has("spec:DD:roadmap")).toBe(true);
    expect(cardDots("subtool:rounding:sf")).toBeNull();
  });

  it("tracks Desktop and Mobile on every tool and page card, and the generators start desktop only", () => {
    for (const id of ["standard-form", "visualiser", "times-tables"]) {
      const dots = cardDots(id);
      expect(dots?.cells.map(cell => cell.title)).toEqual(["Desktop", "Mobile"]);
      expect(dots?.cells.every(cell => chapterDeliverableIds.has(cell.id))).toBe(true);
    }
    expect(cardDotRows("spec:DD").map(row => row.title)).toEqual(["Progress", "Devices"]);
    const seeded = withCatalogue({ ...emptyPlan });
    const done = (id: string) => seeded.nodes.find(node => node.id === id)?.done;
    expect(done("device:times-tables:desktop")).toBe(true);
    expect(done("device:times-tables:mobile")).toBe(false);
    expect(done("device:algebra-tiles:mobile")).toBe(false);
    expect(done("device:negative-counters:mobile")).toBe(false);
    expect(done("device:visualiser:mobile")).toBe(true);
  });

  it("lists every Decision and Mechanics tool once, and marks only those with a Studio page", () => {
    const ids = studioRows.map(row => row.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ["lp-formulate", "lp-exam", "work-done", "elastic-strings", "network-flows", "dimensional-analysis", "game-mixed", "minimum-spanning-tree"]) expect(ids).toContain(id);
    expect(studioRows.filter(row => row.studio).map(row => row.id).sort()).toEqual(["cpa-changes", "cpa-charts", "cpa-exam", "cpa-networks", "cpa-times", "dimensional-analysis", "elastic-strings", "energy", "game-dominance", "game-lp", "game-mixed", "game-payoffs", "game-playsafe", "lp-exam", "lp-formulate", "lp-graphical", "lp-simplex", "minimum-spanning-tree", "network-flows", "power", "route-inspection", "travelling-salesperson", "work-done"]);
  });

  it("adds seven editable deliverables (and the two device dots) to each Decision and Mechanics chapter", () => {
    const saved = { ...tool, parent: "further-mechanics", overview: "An existing note" };
    const initial = withCatalogue({ ...emptyPlan, nodes: [saved] });
    expect(isProjectPlan(initial)).toBe(true);
    expect(initial.nodes.find(node => node.id === tool.id)).toEqual({ ...saved, parent: "spec:MC" });
    expect([...chapterDeliverableIds].filter(id => id.startsWith("spec:"))).toHaveLength((12 + 19) * 7);
    for (const chapter of initial.nodes.filter(node => /^spec:[DM][A-G]$/.test(node.id))) {
      expect(initial.nodes.filter(node => node.parent === chapter.id && chapterDeliverableIds.has(node.id))
        .map(node => node.title)).toEqual(["Textbook", "Exam Questions", "Flashcards", "Topic on a Page", "Exam Question Generator", "Subtools", "Student Roadmap", "Desktop", "Mobile"]);
    }
    expect(initial.nodes.find(node => node.id === "spec:MC:flashcards")?.done).toBe(true);
    expect(initial.nodes.find(node => node.id === "spec:MA:exam")?.done).toBe(true);
    expect(initial.nodes.find(node => node.id === "spec:MB:exam")?.done).toBe(false);
    expect(initial.nodes.find(node => node.id === "spec:DD:roadmap")?.done).toBe(false);
    expect(initial.nodes.find(node => node.id === "spec:MA:exam-questions")?.done).toBe(true);
    expect(initial.nodes.find(node => node.id === "spec:MA:textbook")?.done).toBe(false);
    expect(initial.nodes.find(node => node.id === "spec:DD:textbook")?.done).toBe(true);
    const edited = { ...initial, nodes: initial.nodes.map(node => node.id === "spec:MC:flashcards" ? { ...node, done: false } : node) };
    expect(withCatalogue(edited)).toEqual(edited);
  });

  it("gives Decision Maths and Further Mechanics each their own chapter matrix, on their own playbook card", () => {
    const initial = withCatalogue(emptyPlan);
    const ids = new Set(initial.nodes.map(node => node.id));
    expect(Object.keys(matrixHubs).sort()).toEqual(["a-level-mechanics", "a-level-pure", "a-level-statistics", "further-discrete", "further-mechanics"]);
    expect(chapterMatrix(matrixHubs["further-discrete"]).rows).toHaveLength(7);
    expect(chapterMatrix(matrixHubs["further-mechanics"]).rows).toHaveLength(5);
    for (const hubs of Object.values(matrixHubs)) {
      const matrix = chapterMatrix(hubs);
      expect(matrix.columns).toHaveLength(6);
      expect(matrix.rows.every(row => row.cells.length === 6 && row.cells.every(cell => chapterDeliverableIds.has(cell.id) && ids.has(cell.id)))).toBe(true);
    }
  });

  it("folds the Exam-style questions and Student Revision playbooks into A-Level Further Maths, keeping their cards' work", () => {
    const old = { ...emptyPlan, nodes: [
      makeNode("playbook:exam-style-questions", null, "Exam-style questions", "branch"),
      { ...makeNode("exam-note", "playbook:exam-style-questions", "A saved idea", "task"), list: "progression" as const },
      makeNode("playbook:student-revision", null, "Student Revision", "branch"),
      { ...makeNode("rev-note", "playbook:student-revision", "Another", "task", "kept"), list: "fix" as const, needs: ["exam-note"] },
    ] };
    const merged = withCatalogue(old);
    const byId = new Map(merged.nodes.map(node => [node.id, node]));
    expect(isProjectPlan(merged)).toBe(true);
    expect(byId.has("playbook:exam-style-questions")).toBe(false);
    expect(byId.has("playbook:student-revision")).toBe(false);
    expect(byId.get("exam-note")?.parent).toBe("playbook:a-level-further-maths");
    expect(byId.get("rev-note")).toMatchObject({ parent: "playbook:a-level-further-maths", list: "fix", overview: "kept" });
    expect(withCatalogue(merged)).toEqual(merged);
  });

  it("adds named subtool cards for both shells and preserves existing subtools and tasks", () => {
    const manual = { ...makeNode("manual-subtool", "work-done", "Force and Distance", "branch"), classification: "subtool" as const };
    const initial = withCatalogue({ ...plan, nodes: [...plan.nodes, manual] });
    const cards = initial.nodes.filter(node => node.classification === "subtool");
    expect(isProjectPlan(initial)).toBe(true);
    expect(cards.filter(node => node.parent === "work-done")).toHaveLength(5);
    expect(cards.find(node => node.id === manual.id)).toEqual(manual);
    expect(initial.nodes.find(node => node.id === check.id)).toEqual(check);
    for (const id of ["indices", "network-flows", "cpa-exam", "dimensional-analysis"]) {
      expect(cards.filter(node => node.parent === id).length).toBeGreaterThan(1);
    }
    const card = cards.find(node => node.id === "subtool:network-flows:examLower")!;
    expect(routesById.get(card.id)).toBe("/network-flows?tool=examLower&o_course=a&o_practice=exam");
    const task = makeNode("subtool-task", card.id, "Review the example", "task");
    const edited = { ...initial, nodes: [...initial.nodes, task] };
    expect(withCatalogue(edited)).toEqual(edited);
  });

  it("gives every playbook one card, starting empty, and keeps it stable", () => {
    const first = withCatalogue(emptyPlan);
    const cards = first.nodes.filter(node => node.id.startsWith("playbook:") && node.parent === null);
    expect(cards).toHaveLength(29);
    expect(cards.map(card => card.id)).toContain("playbook:workbench");
    expect(cards.map(card => card.id)).not.toContain("playbook:ideas");
    expect(cards.map(card => card.id)).not.toContain("playbook:project-plan");
    expect(first.nodes.filter(node => node.parent === "playbook:decks")).toHaveLength(0);
    expect(withCatalogue(first)).toEqual(first);
  });

  it("rolls the old pathway cards into their playbook cards and drops the old ids", () => {
    const old = [
      makeNode("admin-import:decision-exams", null, "A-Level Exam Questions", "branch"),
      makeNode("exam-task", "admin-import:decision-exams", "Add exam chains", "task"),
      makeNode("admin-import:decision-exams:critical-path", "admin-import:decision-exams", "Expand Critical Path exam practice", "task"),
      makeNode("project:phase-2-student-revision", null, "Revision Materials", "branch"),
      makeNode("pilot", "project:phase-2-student-revision", "Topic synopsis pages", "branch", "One page per topic"),
      makeNode("pilot-task", "pilot", "Try a Decision pilot", "task"),
    ];
    const rolled = withCatalogue({ ...emptyPlan, nodes: old });
    const byId = new Map(rolled.nodes.map(node => [node.id, node]));
    expect(byId.has("admin-import:decision-exams")).toBe(false);
    expect(byId.get("exam-task")).toMatchObject({ parent: "playbook:a-level-further-maths", kind: "task", list: "progression" });
    expect(byId.get("admin-import:decision-exams:critical-path")).toMatchObject({ parent: "cpa-exam", list: "progression" });
    expect(byId.get("pilot")).toMatchObject({ parent: "playbook:a-level-further-maths", kind: "task", list: "progression", overview: "One page per topic" });
    expect(byId.get("pilot-task")?.parent).toBe("pilot");
    expect(isProjectPlan(rolled)).toBe(true);
    expect(withCatalogue(rolled)).toEqual(rolled);
  });

  it("puts one person's edit on top of another's save", () => {
    const a = makeNode("a", null, "A", "task"), b = makeNode("b", null, "B", "task"), c = makeNode("c", null, "C", "task");
    const base = { revision: 1, nodes: [a, b, c] };
    const mine = { revision: 1, nodes: [{ ...a, done: true }, c, makeNode("d", null, "D", "task")] }; // ticked A, deleted B, added D
    const theirs = { revision: 2, nodes: [a, { ...b, title: "B2" }, { ...c, pinned: true }, makeNode("e", null, "E", "task")] }; // renamed B, pinned C, added E
    const merged = mergeEdit(base, mine, theirs);
    expect(merged.revision).toBe(2);
    expect(merged.nodes.map(node => node.id)).toEqual(["a", "c", "e", "d"]);
    expect(merged.nodes.find(node => node.id === "a")?.done).toBe(true);
    expect(merged.nodes.find(node => node.id === "c")?.pinned).toBe(true);
  });

  it("accepts waiting on Harry on a task only", () => {
    const waiting = { ...makeNode("w", null, "Decide", "task"), waitingOn: "harry" as const };
    expect(isProjectPlan({ revision: 0, nodes: [waiting] })).toBe(true);
    expect(isProjectPlan({ revision: 0, nodes: [{ ...waiting, kind: "branch" }] })).toBe(false);
  });

  it("adds the tool-level items from the old notes once, to the cards they belong on", () => {
    const rolled = withCatalogue({ ...emptyPlan, nodes: [makeNode("project:decks", null, "Teaching decks", "branch")] });
    const byId = new Map(rolled.nodes.map(node => [node.id, node]));
    expect(byId.get("legacy:sf-defaults")?.parent).toBe("standard-form");
    expect(byId.has("legacy:deck-clicker")).toBe(false);
    expect(withCatalogue(rolled)).toEqual(rolled);
  });

  it("rejects circular plans", () => {
    expect(isProjectPlan(plan)).toBe(true);
    expect(isProjectPlan({ ...plan, nodes: [{ ...tool, parent: check.id }, check] })).toBe(false);
    expect(isProjectPlan({ ...plan, nodes: [{ ...tool, needs: [check.id] }, { ...check, needs: [tool.id] }] })).toBe(false);
  });

  it("puts a task in the fixes or the progressions list, and only a task", () => {
    for (const list of ["fix", "progression"]) {
      expect(isProjectPlan({ ...plan, nodes: [tool, { ...check, list }] })).toBe(true);
      expect(isProjectPlan({ ...plan, nodes: [{ ...tool, list }, check] })).toBe(false);
    }
    expect(isProjectPlan({ ...plan, nodes: [tool, { ...check, list: "note" }] })).toBe(false);
    expect(isProjectPlan(plan)).toBe(true);
  });

  it("drops the review requests an older plan still carries", () => {
    const legacy = { ...plan, reviews: [{ item: check.id, prompt: "Try it on a phone" }] };
    expect(isProjectPlan(legacy)).toBe(true);
    expect(withoutReviews(legacy)).toEqual(plan);
  });

  it("keeps typed branches compatible with existing tasks", () => {
    for (const classification of ["subtool", "planned-feature", "live-feature"]) {
      expect(isProjectPlan({ ...plan, nodes: [{ ...tool, classification }, check] })).toBe(true);
      expect(isProjectPlan({ ...plan, nodes: [tool, { ...check, classification }] })).toBe(false);
    }
    expect(isProjectPlan({ ...plan, nodes: [{ ...tool, classification: "unknown" }, check] })).toBe(false);
  });

  it("accepts a tree for new items and keeps older records valid", () => {
    for (const tree of ["site", "developments", "resources"]) {
      expect(isProjectPlan({ ...plan, nodes: [{ ...tool, tree }, check] })).toBe(true);
    }
    expect(isProjectPlan({ ...plan, nodes: [{ ...tool, tree: "archive" }, check] })).toBe(false);
    expect(isProjectPlan(plan)).toBe(true);
  });

  it("deletes a task and preserves its children and other work", () => {
    const child = { ...makeNode("child", check.id, "A subtask", "task"), needs: [check.id] };
    const next = deletePlanTask({ ...plan, nodes: [tool, check, child] }, check.id);
    expect(next.nodes).toEqual([tool, { ...child, parent: tool.id, needs: [] }]);
    expect(isProjectPlan(next)).toBe(true);
    expect(deletePlanTask(plan, tool.id)).toBe(plan);
  });

  it("requires the plan key before reading or writing", async () => {
    expect((await GET(request(undefined, "wrong"))).status).toBe(401);
    expect((await POST(request(plan, "wrong"))).status).toBe(401);
    expect(get).not.toHaveBeenCalled();
    expect(put).not.toHaveBeenCalled();
  });

  it("reads a saved revision and writes using the strong metadata ETag", async () => {
    const stored = { ...plan, revision: 1 };
    vi.mocked(get).mockImplementation(async () => ({
      statusCode: 200, stream: new Response(JSON.stringify(stored)).body!,
      blob: { etag: 'W/"compressed"' },
    }) as Awaited<ReturnType<typeof get>>);
    vi.mocked(head).mockResolvedValue({ etag: '"strong"' } as Awaited<ReturnType<typeof head>>);
    expect(await (await GET(request())).json()).toEqual(stored);
    const updated = { ...stored, nodes: [...stored.nodes, {
      ...makeNode("gravity", tool.id, "Work against gravity", "branch"),
      classification: "subtool",
    }] };
    const response = await POST(request(updated));
    expect(await response.json()).toEqual({ ...updated, revision: 2 });
    expect(put).toHaveBeenCalledWith("project-plan.json", expect.any(String), expect.objectContaining({ ifMatch: '"strong"', access: "private" }));
  });

  it("rejects an outdated revision and a concurrent write", async () => {
    vi.mocked(get).mockImplementation(async () => ({
      statusCode: 200, stream: new Response(JSON.stringify({ ...plan, revision: 1 })).body!,
    }) as Awaited<ReturnType<typeof get>>);
    vi.mocked(head).mockResolvedValue({ etag: '"strong"' } as Awaited<ReturnType<typeof head>>);
    expect((await POST(request(plan))).status).toBe(409);
    expect(put).not.toHaveBeenCalled();
    vi.mocked(put).mockRejectedValue(new BlobPreconditionFailedError());
    expect((await POST(request({ ...plan, revision: 1 }))).status).toBe(409);
  });
});

it("groups Structure by subject, keeping hubs and custom areas visible once", () => {
  const roots = withCatalogue(emptyPlan).nodes.filter(n => n.parent === null && treeForRoot(n) === "site");
  const custom = makeNode("custom", null, "My area", "branch");
  const sections = structureSections([custom, ...roots]);
  expect(sections.map(([name]) => name)).toEqual(["GCSE Maths", "A-Level", "Classroom", "GCSE target tools (provisional)", "Other areas"]);
  expect(sections[1][1].map(n => n.id)).toEqual(expect.arrayContaining(["decision-overview", "further-mechanics"]));
  expect(sections[4][1]).toEqual([custom]);
  expect(sections.flatMap(([, nodes]) => nodes.map(n => n.id)).sort()).toEqual([custom, ...roots].map(n => n.id).sort());
});

it("keeps saved work attached when a playbook is renamed", () => {
  const id = "playbook:pictures";
  const task = makeNode("saved-picture-task", id, "Review", "task");
  const plan = withCatalogue({ ...emptyPlan, nodes: [makeNode(id, null, "Pictures", "branch"), task] });
  expect(plan.nodes.find(node => node.id === id)?.title).toBe("Representations");
  expect(plan.nodes).toContainEqual(task);
});

it("moves the two explorers to A-Level while retaining their tasks and custom filing", () => {
  const circle = makeNode("unit-circle", "section:Interactive Tools", "Unit Circle", "branch");
  const grapher = makeNode("p-value", "section:Interactive Tools", "P-Value Grapher", "branch");
  const task = makeNode("check-circle", circle.id, "Check", "task");
  const plan = withCatalogue({ ...emptyPlan, nodes: [circle, grapher, task] });
  expect(plan.nodes.find(n => n.id === circle.id)?.parent).toBe("section:A-Level Interactive Tools");
  expect(plan.nodes.find(n => n.id === grapher.id)?.parent).toBe("section:A-Level Interactive Tools");
  expect(plan.nodes).toContainEqual(task);
  expect(withCatalogue(plan)).toEqual(plan);
  const custom = { ...circle, parent: "section:Algebra" };
  expect(withCatalogue({ ...emptyPlan, nodes: [custom] }).nodes).toContainEqual(custom);
});

describe("Shared locations", () => {
  const other = makeNode("other", null, "Other", "branch");
  const base = { ...plan, nodes: [tool, other, check] };
  const shared = { ...base, nodes: [tool, other, { ...check, sharedIn: [other.id] }] };

  it("keeps one task with a concurrent tick and placement", () => {
    const tick = { ...base, nodes: [tool, other, { ...check, done: true }] };
    for (const result of [mergeEdit(base, tick, shared), mergeEdit(base, shared, tick)]) {
      expect(isProjectPlan(result)).toBe(true);
      expect(result.nodes.filter(n => n.id === check.id)).toEqual([{ ...check, sharedIn: [other.id], done: true }]);
    }
  });

  it("rejects duplicate, invalid and redundant locations", () => {
    for (const sharedIn of [[other.id,other.id], [tool.id], [check.id], ["missing"]]) {
      expect(isProjectPlan({ ...base, nodes: [tool, other, { ...check, sharedIn }] })).toBe(false);
    }
  });

  it("seeds a single Knowledge Base and respects unlinking after refresh", () => {
    const initial = withCatalogue(emptyPlan);
    const books = initial.nodes.filter(n => n.id === "playbook:knowledge-base");
    expect(books).toHaveLength(1);
    expect(books[0].sharedIn).toEqual(["playbook:a-level-further-maths", "playbook:a-level-maths"]);
    const unlinked = { ...initial, nodes: initial.nodes.map(n => n === books[0] ? { ...n, sharedIn: [] } : n) };
    expect(withCatalogue(unlinked)).toEqual(unlinked);
    expect(isProjectPlan(initial)).toBe(true);
  });
});

describe("GCSE target tools (provisional cards)", () => {
  const nodes = targetToolNodes;
  const byId = new Map(nodes.map(node => [node.id, node]));

  it("is one valid group of cards with unique ids, none of them a task", () => {
    expect(byId.size).toBe(nodes.length);
    expect(nodes.every(node => node.kind === "branch")).toBe(true);
    expect(nodes.every(node => node.id.length <= 100 && node.title.length <= 120 && node.overview.length <= 500)).toBe(true);
    expect(isProjectPlan({ ...emptyPlan, nodes })).toBe(true);
  });

  it("puts every target in exactly one thread and every sub-tool under one target", () => {
    const targets = nodes.filter(node => node.id.startsWith("target:") && node.classification === undefined);
    const threads = nodes.filter(node => node.id.startsWith("thread:"));
    expect(threads.every(node => node.parent === TARGET_SECTION_ID)).toBe(true);
    expect(targets).toHaveLength(150);
    expect(targets.every(node => byId.get(node.parent!)?.id.startsWith("thread:"))).toBe(true);
    const subtools = nodes.filter(node => node.classification === "subtool");
    expect(subtools).toHaveLength(478);
    expect(subtools.every(node => byId.get(node.parent!)?.id.startsWith("target:"))).toBe(true);
  });

  it("is added to the plan in its own group of the site tree, and never to the live registry", () => {
    const seeded = withCatalogue({ ...emptyPlan });
    expect(isProjectPlan(seeded)).toBe(true);
    expect(seeded.nodes.filter(node => byId.has(node.id))).toHaveLength(nodes.length);
    const section = seeded.nodes.find(node => node.id === TARGET_SECTION_ID)!;
    expect(treeForRoot(section)).toBe("site");
    expect(structureSections([section]).map(([subject]) => subject)).toEqual(["GCSE target tools (provisional)"]);
    expect(routesById.has(TARGET_SECTION_ID) || nodes.some(node => routesById.has(node.id))).toBe(false);
  });

  it("starts its playbook card empty: no tool is split to match the target cards", () => {
    const seeded = withCatalogue({ ...emptyPlan });
    expect(seeded.nodes.some(node => node.id === "playbook:gcse-target-tools")).toBe(true);
    expect(seeded.nodes.filter(node => node.parent === "playbook:gcse-target-tools")).toHaveLength(0);
  });
});

it("keeps a partly done dot, and refuses anything but true or false for it", () => {
  const node = { ...makeNode("a", null, "A", "task"), partial: true };
  expect(isProjectPlan({ revision: 0, nodes: [node] })).toBe(true);
  expect(isProjectPlan({ revision: 0, nodes: [{ ...node, partial: "yes" }] })).toBe(false);
});

it("moves what was on the old Studio migration card to Tool audit", () => {
  const plan = { revision: 0, nodes: [
    makeNode("playbook:studio-migration", null, "Studio migration", "branch"),
    makeNode("studio-migration:critical-path-async", "playbook:studio-migration", "Large networks", "task"),
  ] };
  const after = withCatalogue(plan);
  expect(after.nodes.some(node => node.id === "playbook:studio-migration")).toBe(false);
  expect(after.nodes.find(node => node.id === "studio-migration:critical-path-async")?.parent).toBe("playbook:auditing");
  expect(after.nodes.find(node => node.id === "playbook:auditing")?.title).toBe("Tool audit");
});
