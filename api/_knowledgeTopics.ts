// Public navigation metadata only. The chapter list itself comes from the Project plan.
// Each topic reads the rebuilt records in specs/knowledge/reruns/<code>/; a section id is its file name.
type Topic = { title: string; handoff: string; status: string; sections: [string, string][] };

const start: [string, string][] = [["roadmap", "Roadmap"], ["catalogues", "Lookup tables"]];
const end: [string, string][] = [["coverage", "What was read"], ["correction-register", "Corrections"], ["guide", "About these records"]];

export const readerTopics = new Map<string, Topic>([
  ["MA", {
    title: "Dimensional Analysis", handoff: "MA-dimensional-analysis",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Not independently approved.",
    sections: [...start, ["exam-record", "Exam questions"], ["cases", "Textbook questions"], ...end],
  }],
  ["MB", {
    title: "Momentum and Collisions", handoff: "MB-momentum-and-collisions",
    status: "Audited by Sonnet and Opus agents; no serious findings open; minor ones are logged. Not independently approved.",
    sections: [...start, ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["MC", {
    title: "Work, Energy and Power", handoff: "MC-work-energy-and-power",
    status: "Audited by Codex, Sonnet and Opus; serious findings fixed, some minor ones open. Not independently approved.",
    sections: [...start, ["exam-record", "Exam questions"], ["s-register", "Skill register"], ...end],
  }],
  ["MD", {
    title: "Circular Motion", handoff: "MD-circular-motion",
    status: "Audited by Sonnet agents (full) and Opus agents (focused); serious findings fixed. Not independently approved.",
    sections: [...start, ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["ME", {
    title: "Centres of Mass and Moments", handoff: "ME-centres-of-mass-and-moments",
    status: "Audited by Sonnet agents (full) and Opus agents (focused); serious findings fixed. Not independently approved.",
    sections: [...start, ["exam-record-current", "Exam questions: current"], ["exam-record-legacy1", "Exam questions: legacy 1"],
      ["exam-record-legacy2", "Exam questions: legacy 2"], ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
]);
