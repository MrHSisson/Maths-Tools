import GlancePage from "../../shared/revision/GlancePage";
import TopicOverview from "../../shared/revision/topic/TopicOverview";
import networks from "../../shared/revision/topic/DB";
import { glances } from "../../shared/revision/glances";
import { SpecLanding, type SpecChapter, type SpecLink } from "../../shared/components/SpecLanding";
import { lazy, Suspense, useMemo } from "react";
import { ALL_TOOLS, STUDIO_PAGE } from "../../registry";
import { useRestyle } from "../../shared/useRestyle";
import { useDevMode } from "../../devMode";
import { canvasPlan } from "../../shared/examCanvas/plan";
import type { ExamPlan } from "../../shared/components/ExamPlanTab";
import { FLOW_SCOPES, FLOW_MERGED } from "./flowScopes";
import { DECISION_CHAPTERS, DECISION_GENERAL_RESOURCES, DECISION_OUT_OF_SPEC, DECISION_CHECK_NOTES, DECISION_PAIRINGS, DECISION_GROUPS, DECISION_EXAM, type SubToolRef } from "./decisionSpec";

const NetworkWorkedPage = lazy(() => import("../../shared/revision/topic/NetworkWorkedPage"));
const NetworkTerms = lazy(() => import("../../shared/revision/topic/NetworkTerms"));

// Decision Maths: the hub for the AQA 7367 Discrete option (DA–DG), and where every Decision tool is opened from (the landing page shows this
// one card for the strand). The look and behaviour are the shared SpecLanding page; the tools listed under each chapter are read from the
// registry, so whether each is live is never typed here. Open to everyone with the live generators; the planning material (legacy D1 and D2
// links, notes, question banks, tools still in development) is Developing-tools mode only.

/** a sub-tool as a link that opens its tool on that sub-tool, with the course and kind of practice that show it */
/** the tools already moved onto the Studio design: in Developing-tools mode the hub opens these pages instead of the classic ones (the classic routes stay until the cut-over) */

const linkOf = (studio: boolean) => (r0: SubToolRef): SpecLink[] => {
  // on the Studio the AS and A-level versions of a flows topic are one topic: the AS link stands for both
  const r = studio && r0.tool === "network-flows" && FLOW_MERGED[r0.sub] ? { ...r0, sub: FLOW_MERGED[r0.sub], label: r0.sub === "maxCut" ? "Max flow & min cut" : r0.label } : r0;
  const t = ALL_TOOLS.find(x => x.id === r.tool);
  // Network flows is six pages on the Studio: the one that holds this sub-tool
  const flowPage = studio && r.tool === "network-flows" ? FLOW_SCOPES.find((s) => s.subs.includes(r.sub))?.path : undefined;
  const path = flowPage ?? (studio && STUDIO_PAGE[r.tool] ? STUDIO_PAGE[r.tool] : t?.path);
  return t ? [{ label: r.label.replace(/\s*\*$/, ""), href: `${path}?tool=${r.sub}${r.course ? `&o_course=${r.course}` : ""}${r.practice ? `&o_practice=${r.practice}` : ""}`, live: t.enabled !== false, as: r.as, studio: !!(flowPage || (studio && STUDIO_PAGE[r.tool])) }] : [];
};

/** the same topic reached twice (the AS and A-level versions merged on the Studio) is listed once */
const oneEach = (l: SpecLink[]): SpecLink[] => l.filter((x, i) => l.findIndex((y) => y.href.split("&")[0] === x.href.split("&")[0]) === i);

/** on the Studio, Explain and justify is a "Reason about it" topic on each flows page, listed under the statement it belongs to */
const reasonLinks = (studio: boolean, ref: string): SpecLink[] => (studio ? FLOW_SCOPES.flatMap((sc) => (sc.reason?.ref === ref ? [{ label: sc.reason.label, href: `${sc.path}?tool=${sc.reason.key}`, live: false, as: sc.course, studio: true }] : [])) : []);

// the blank exam pages by family and chain (Developing-tools mode); a topic with an exam tool keeps its card beside them
const EXAM_PLANS: Record<string, ExamPlan> = {
  DA: canvasPlan("DA", "/graphs-exam", true),
  DB: canvasPlan("DB", "/networks-exam", true),
  DC: canvasPlan("DC", "/flow-exam-families", true),
  DD: canvasPlan("DD", "/lp-exam-families", true),
  DE: canvasPlan("DE", "/cpa-exam-families", true),
  DF: canvasPlan("DF", "/game-theory-exam", true),
  DG: canvasPlan("DG", "/binary-operations-exam", true),
};

/** one line for each chapter's card */
const SUMMARIES: Record<string, string> = {
  DA: "The language of graphs: vertices, edges and the types of graph.",
  DB: "Connecting and travelling a network in the most efficient way.",
  DC: "How much can get through a network, and what limits it.",
  DD: "Finding the best outcome when there are limits to work within.",
  DE: "Planning a project: what must happen first, and how long it takes.",
  DF: "Choosing the best strategy against an opponent.",
  DG: "Combining elements by a rule, and the structures that result.",
};

const buildChapters = (studio: boolean, dev: boolean): SpecChapter[] => DECISION_CHAPTERS.map(({ toolIds, ...c }) => ({
  ...c,
  summary: SUMMARIES[c.id],
  // all drafts: Developing-tools mode. Networks is trialling the topic overview; the rest use the single-column page
  glance: !dev ? undefined : c.id === "DB" ? <TopicOverview topic={networks} Worked={NetworkWorkedPage} /> : glances[c.id] ? <GlancePage glance={glances[c.id]} /> : undefined,
  terms: dev && c.id === "DB" ? <Suspense fallback={<p className="p-4 text-slate-500">Loading…</p>}><NetworkTerms /></Suspense> : undefined,
  examPlan: EXAM_PLANS[c.id],
  statements: c.statements.map(s => ({ ...s, links: [...oneEach((DECISION_PAIRINGS[s.ref] ?? []).flatMap(linkOf(studio))), ...reasonLinks(studio, s.ref)] })),
  groups: (DECISION_GROUPS[c.id] ?? []).filter((g) => !g.hidden).map(g => ({ heading: g.heading, devOnly: g.devOnly, links: g.links.filter(r => !(studio && r.tool === "network-flows" && r.sub === "reason")).flatMap(linkOf(studio)) })).filter(g => g.links.length > 0),
  exam: DECISION_EXAM[c.id] ? (l => l[0] ? { text: DECISION_EXAM[c.id].text, link: l[0], links: [...l, ...(DECISION_EXAM[c.id].more ?? []).flatMap(linkOf(studio))] } : undefined)(linkOf(studio)(DECISION_EXAM[c.id].ref)) : undefined,
  tools: toolIds.flatMap(id => {
    const t = ALL_TOOLS.find(x => x.id === id);
    if (studio && id === "network-flows") return FLOW_SCOPES.map(sc => ({ name: sc.title, path: sc.path, live: t?.enabled !== false, studio: true }));
    return t ? [{ name: t.name, path: studio && STUDIO_PAGE[id] ? STUDIO_PAGE[id] : t.path, live: t.enabled !== false, studio: !!(studio && STUDIO_PAGE[id]) }] : [];
  }),
}));

export default function DecisionOverview() {
  const studio = useRestyle();   // New design: links open the Studio pages
  const dev = useDevMode();
  const chapters = useMemo(() => buildChapters(studio, dev), [studio, dev]);
  return (
    <SpecLanding
      public
      title="Decision Maths"
      subtitle="AQA A-level Further Mathematics (Discrete)"
      chapters={chapters}
      generalResources={DECISION_GENERAL_RESOURCES}
      papers={{ heading: "Older papers and question banks", intro: "The legacy course was two modules, D1 and D2, with a much deeper bank than the current spec.", cardText: "AQA D1 and D2 papers, what is no longer in the spec, and the checked legacy map" }}
      check={DECISION_CHECK_NOTES}
      outOfSpec={{ heading: "Not in the current spec", items: DECISION_OUT_OF_SPEC }}
    />
  );
}
