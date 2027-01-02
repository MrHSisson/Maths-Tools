import { SpecLanding, type SpecChapter, type SpecLink } from "../../shared/components/SpecLanding";
import { ALL_TOOLS, STUDIO_PAGE } from "../../registry";
import { lazy, useMemo } from "react";
import { useRestyle } from "../../shared/useRestyle";
import { useDevMode } from "../../devMode";
import GlancePage from "../../shared/revision/GlancePage";
import { glances } from "../../shared/revision/glances";
import TopicOverview from "../../shared/revision/topic/TopicOverview";
import momentum from "../../shared/revision/topic/MB";
import { CHAPTERS, GENERAL_RESOURCES, CHECK_NOTES, MECHANICS_TOOLS, MECHANICS_PAIRINGS, MECHANICS_PLANNED, MECHANICS_GROUPS, MECHANICS_EXAM, MECHANICS_EXAM_PLAN, type MechSubRef } from "./mechanicsSpec";

const MomentumWorkedPage = lazy(() => import("../../shared/revision/topic/MomentumWorkedPage"));

// Further Mechanics: the landing page for the AQA 7367 mechanics option (MA–ME). The look and behaviour are the shared
// SpecLanding page (the same as Decision Maths); this file supplies the words and reads each chapter's tools from the registry,
// so whether one is live is never typed here. Open to everyone (`public`), as Decision Maths is: the live generators first, then the statements; the planning
// material (legacy papers, notes, tools still in development) stays in Developing-tools mode.

/** the tools already moved onto the Studio design: in Developing-tools mode the hub opens these pages instead of the classic ones (the classic routes stay until the cut-over) */

/** a sub-tool as a link that opens its tool on that sub-tool (and kind of practice, for a tool that has the switch) */
const linkOf = (studio: boolean) => (r: MechSubRef): SpecLink[] => {
  const t = ALL_TOOLS.find((x) => x.id === r.tool);
  const path = studio && STUDIO_PAGE[r.tool] ? STUDIO_PAGE[r.tool] : t?.path;
  return t ? [{ label: r.label, href: `${path}?tool=${r.sub}${r.practice ? `&o_practice=${r.practice}` : ""}`, live: t.enabled !== false, as: !r.a2, studio: !!(studio && STUDIO_PAGE[r.tool]) }] : [];
};

// revision tools (flashcards): each is a card at the end of its chapter, labelled Revision, and is not counted as a generator
const REVISION = ["further-maths-flashcards"].flatMap((id) => {
  const t = ALL_TOOLS.find((x) => x.id === id);
  return t ? [{ name: t.name, path: t.path, live: t.enabled !== false, revision: true }] : [];
});

/** one line for each chapter's card */
const SUMMARIES: Record<string, string> = {
  MA: "Using units to check formulae and predict how quantities depend on each other.",
  MB: "What happens to speeds and directions when objects collide.",
  MC: "How forces move energy into, out of and around a system.",
  MD: "The forces that keep objects moving in circles.",
  ME: "Where the weight of an object acts, and when it balances or topples.",
};

const buildChapters = (studio: boolean, dev: boolean): SpecChapter[] => CHAPTERS.map((c) => ({
  ...c,
  summary: SUMMARIES[c.id],
  glance: !dev ? undefined : c.id === "MB" ? <TopicOverview topic={momentum} Worked={MomentumWorkedPage} /> : glances[c.id] ? <GlancePage glance={glances[c.id]} /> : undefined,   // a draft: Developing-tools mode until Harry has passed it
  statements: c.statements.map((s) => ({
    ...s,
    links: [
      ...(s.links ?? []), ...(MECHANICS_PAIRINGS[s.ref] ?? []).flatMap(linkOf(studio)),
      // sub-tools still to be built: greyed out, so a teacher can see what is coming
      ...(MECHANICS_PLANNED[s.ref] ?? []).map((p): SpecLink => ({ label: p.label, href: "", live: false, as: !p.a2, provisional: true })),
    ],
  })),
  tools: [...c.tools, ...(MECHANICS_TOOLS[c.id] ?? []).flatMap((id) => {
    const t = ALL_TOOLS.find((x) => x.id === id);
    return t ? [{ name: t.name, path: studio && STUDIO_PAGE[id] ? STUDIO_PAGE[id] : t.path, live: t.enabled !== false, studio: !!(studio && STUDIO_PAGE[id]) }] : [];
  }),
  // the flashcards are revision for Work, energy and power: a card at the end of that chapter, not a generator
  ...(c.id === "MC" ? REVISION : [])],
  groups: (MECHANICS_GROUPS[c.id] ?? []).filter((g) => !g.hidden).map((g) => ({ heading: g.heading, devOnly: g.devOnly, links: g.links.flatMap(linkOf(studio)) })),
  exam: MECHANICS_EXAM[c.id] ? (l => (l[0] ? { text: MECHANICS_EXAM[c.id].text, link: l[0] } : undefined))(linkOf(studio)(MECHANICS_EXAM[c.id].ref)) : undefined,
  examPlan: MECHANICS_EXAM_PLAN[c.id],
}));


export default function FurtherMechanics() {
  const studio = useRestyle();   // New design: links open the Studio pages
  const dev = useDevMode();
  const chapters = useMemo(() => buildChapters(studio, dev), [studio, dev]);
  return (
    <SpecLanding
      public
      title="Further Mechanics"
      subtitle="AQA A-level Further Mathematics"
      chapters={chapters}
      generalResources={GENERAL_RESOURCES}
      papers={{ heading: "Older papers and question banks", intro: "The legacy AQA mechanics papers have a much deeper bank than the current spec.", cardText: "AQA M1–M3 papers and the checked legacy map" }}
      check={CHECK_NOTES}
    />
  );
}
