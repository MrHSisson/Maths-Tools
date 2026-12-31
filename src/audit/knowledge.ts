// What the knowledge base says a sub-tool should match, shown beside the live page on /audit.
// Short summaries written from specs/knowledge/reruns/<code>/ (no exam wording). Key: "<tool id>/<sub-tool key>".

interface AuditKnowledge { record: string; spec: string; exam: string[]; books: string; watch: string[] }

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
  "cpa-times/network": { record: DE, spec: "DE1: construct an activity network.", exam: ["Drawing from a table appears inside longer questions (C-3, C-12, C-14)."], books: "Books: see the record's books-notes.md.", watch: ["Activity on node, as on the papers.", "No unnecessary arrows."] },
  "cpa-times/table": { record: DE, spec: "DE1: read a network.", exam: ["No current question asks for a whole precedence table; older papers do (L-1, L-14, L-23)."], books: "Books: see the record's books-notes.md.", watch: ["Only immediate predecessors are listed."] },
  "cpa-times/change": { record: DE, spec: "DE4: the effect of a change.", exam: ["5 current questions, 27 marks: a possible delay (C-1), a doubled duration (C-6), a longer duration (C-12), shortening (C-9, C-16)."], books: "Books: see the record's books-notes.md.", watch: ["The answer says what happens to the minimum completion time, in context."] },
  "cpa-times/reason": { record: DE, spec: "DE3, DE4: justify a claim.", exam: ["C-5: show a claim about adding critical durations is false and say when it is true.", "C-11: which statement about critical paths is always true."], books: "Books: see the record's books-notes.md.", watch: ["The reason is short enough for a student to write."] },
  "cpa-times/reasonA": { record: DE, spec: "DE4: limitations of the model.", exam: ["C-16: one limitation in context and its effect on time or money."], books: "Books: see the record's books-notes.md.", watch: ["The limitation fits the context."] },
  "cpa-times/shorten": { record: DE, spec: "DE4: which activity to reduce.", exam: ["C-9 and C-16 choose one activity to shorten."], books: "Books: see the record's books-notes.md.", watch: ["A second critical path can limit the saving."] },
  "cpa-times/cascade": { record: DE, spec: "DE5: Gantt (cascade) charts. A level only.", exam: ["C-2 and C-7: chart at earliest starts, 3 marks.", "A common error is drawing a histogram with no floats (C-2)."], books: "Books: see the record's books-notes.md.", watch: ["Floats are shown dashed."] },
  "cpa-times/histogram": { record: DE, spec: "DE5: resource histograms. A level only.", exam: ["C-4 and C-14 draw one.", "Marks are lost for gaps under blocks, showing floats, or wrong times."], books: "Books: see the record's books-notes.md.", watch: ["No overhangs; every block labelled."] },
  "cpa-times/level": { record: DE, spec: "DE6: levelling and limited resources. A level only.", exam: ["C-4(c) and C-14(c)(ii): new minimum time with fewer workers.", "C-8: choose the correctly levelled histogram."], books: "Books: see the record's books-notes.md.", watch: ["No activity is split."] },
  "cpa-times/alloc": { record: DE, spec: "DE6, older specification.", exam: ["No current question; older papers split activities between named workers."], books: "Books: see the record's books-notes.md.", watch: ["Decide whether this stays."] },
};
