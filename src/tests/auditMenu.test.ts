// The /audit menu: every tool it lists gives its sub-tools, every sub-tool has a page that holds it, and each sits in Practice or Exam.
import { describe, it, expect } from "vitest";
import { PARTS, rowSrc, subToolsOf, TOPIC_ROWS, toolRows } from "../audit/menu";
import { isAuditKey } from "../../api/_audit";
import { ALL_TOOLS, STUDIO_PAGE } from "../registry";
import { FLOW_SCOPES } from "../tools/Decision/flowScopes";
import { DECISION_PAIRINGS, DECISION_GROUPS, DECISION_EXAM } from "../tools/Decision/decisionSpec";

const ids = PARTS.flatMap((p) => p.tools);
const rows = (await Promise.all(ids.map(async (id) => toolRows(id, subToolsOf(await ALL_TOOLS.find((t) => t.id === id)!.load()))))).flat();

describe("audit menu", () => {
  it("lists every tool that has a Studio page, once", () => {
    expect(Object.keys(STUDIO_PAGE).filter((id) => !ids.includes(id))).toEqual([]);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it("lists the sub-tools of every tool, never the whole tool", () => {
    expect(ids.filter((id) => rows.filter((r) => r.tool === id).length < 2)).toEqual([]);
    expect(rows.map((r) => `${r.tool}/${r.sub}`).filter((k, i, all) => all.indexOf(k) !== i)).toEqual([]);
  });

  it("opens every Network Flows row on a page that holds it", () => {
    const bad = rows.filter((r) => r.tool === "network-flows").filter((r) => {
      const page = FLOW_SCOPES.find((s) => s.path === r.path);
      const sub = r.extra?.tool ?? r.sub;
      return !page || !(page.subs.includes(sub) || page.reason?.key === sub);
    });
    expect(bad).toEqual([]);
  });

  it("puts every sub-tool the hub calls exam practice under Exam", () => {
    const exam = [
      ...Object.values(DECISION_PAIRINGS).flat().filter((r) => r.practice === "exam"),
      ...Object.values(DECISION_GROUPS).flat().flatMap((g) => (/exam/i.test(g.heading) ? g.links : [])),
      ...Object.values(DECISION_EXAM).flatMap((e) => [e.ref, ...(e.more ?? [])]),
    ];
    expect(exam.filter((r) => rows.some((x) => x.tool === r.tool && x.sub === r.sub && !x.exam)).map((r) => `${r.tool}/${r.sub}`)).toEqual([]);
  });

  it("lists each topic page's areas and sheet, under a part that exists, with a key the record accepts", () => {
    for (const [tool, n] of [["topic-db", 12], ["topic-mb", 10]] as const) expect(TOPIC_ROWS.filter((r) => r.tool === tool).map((r) => r.sub)).toHaveLength(n);
    expect(TOPIC_ROWS.filter((r) => !isAuditKey(`${r.tool}/${r.sub}`) || !PARTS.some((p) => p.id === r.topic!.hash))).toEqual([]);
    expect(rowSrc(TOPIC_ROWS[0], 1)).toBe("/decision-overview?section=glance&area=words#DB");
  });
});
