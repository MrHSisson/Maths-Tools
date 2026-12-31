// What the knowledge base says a sub-tool should match, shown beside the live page on /audit.
// Short summaries written from specs/knowledge/reruns/<code>/ (no exam wording). Key: "<tool id>/<sub-tool key>".

export interface AuditKnowledge { record: string; spec: string; exam: string[]; books: string; watch: string[] }

const DE = "specs/knowledge/reruns/DE/";
const times = (spec: string, exam: string[], watch: string[]): AuditKnowledge => ({
  record: DE, spec,
  exam: ["Times are never a whole question: they are the first part of a chain (13 of the 16 current questions).", ...exam],
  books: "Worked examples: C5 pp3–9, H4 pp2–5, O13 pp3–13.",
  watch,
});

export const KNOWLEDGE: Record<string, AuditKnowledge> = {
  "cpa-times/forward": times("DE2: earliest start times.", ["Box printed on papers: earliest start | duration | latest finish (C-5, C-10, C-12, C-16)."], ["Box layout matches the paper.", "Minimum completion time is the largest earliest finish."]),
  "cpa-times/backward": times("DE2: latest finish times.", ["Box printed on papers: earliest start | duration | latest finish (C-5, C-10, C-12, C-16)."], ["Wrong latest finishes are a repeated error in examiners' reports (C-1, C-5, C-7, C-9)."]),
  "cpa-times/full": times("DE2, DE3: all times, critical activities.", ["Chain 5 (C-5, 7 marks): times, minimum time, critical activities, then test a claim about them."], ["Several critical paths can occur, all of the same length."]),
  "cpa-times/floatPaths": times("DE3: float, critical activities and paths.", ["Float appears in 12 of the 16 current questions."], ["Float = latest finish − earliest start − duration.", "Books also say “slack” (H4) and “total float” (O13)."]),
  "cpa-times/unknown": times("DE2, DE3: working back to a missing value.", ["One-mark asks: a missing earliest start and latest finish (C-10), a duration on a critical chain (C-13)."], ["Check the question has only one answer."]),
};
