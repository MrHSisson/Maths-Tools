// Public navigation metadata only. The chapter list itself comes from the Project dashboard.
// Each topic reads the rebuilt records in specs/knowledge/reruns/<code>/; a section id is its file name.
// `handoff` is the topic's handoff folder under specs/knowledge/ (it supplies the qualification and source link).
type Topic = { title: string; handoff: string; status: string; sections: [string, string][] };

const start: [string, string][] = [["roadmap", "Roadmap"], ["catalogues", "Lookup tables"]];
const end: [string, string][] = [["coverage", "What was read"], ["correction-register", "Corrections"], ["guide", "About these records"]];

export const readerTopics = new Map<string, Topic>([
  ["MA", {
    title: "Dimensional Analysis", handoff: "mechanics/MA-dimensional-analysis",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record", "Exam questions"], ["cases", "Textbook questions"], ...end],
  }],
  ["MB", {
    title: "Momentum and Collisions", handoff: "mechanics/MB-momentum-and-collisions",
    status: "Audited by Sonnet and Opus agents, then a pre-merge check; findings fixed. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["MC", {
    title: "Work, Energy and Power", handoff: "mechanics/MC-work-energy-and-power",
    status: "Audited by Codex, Sonnet and Opus; findings fixed, apart from checks that need sources we do not have. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record", "Exam questions"], ["s-register", "Skill register"], ...end],
  }],
  ["MD", {
    title: "Circular Motion", handoff: "mechanics/MD-circular-motion",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["counts", "Counted evidence"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["ME", {
    title: "Centres of Mass and Moments", handoff: "mechanics/ME-centres-of-mass-and-moments",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["counts", "Counted evidence"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy1", "Exam questions: legacy 1"],
      ["exam-record-legacy2", "Exam questions: legacy 2"], ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DA", {
    title: "Graphs", handoff: "decision/DA-graphs",
    status: "Built and audited by agents; the last check found no blocker. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DD", {
    title: "Linear Programming", handoff: "decision/DD-linear-programming",
    status: "Built and checked by agents; the last checks found no blocker. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy1a", "Exam questions: legacy 1a"],
      ["exam-record-legacy1b", "Exam questions: legacy 1b"], ["exam-record-legacy2", "Exam questions: legacy 2"], ["cases", "Textbook questions"],
      ["cases-oxford", "Textbook questions: Oxford"], ["books-notes", "Textbook notes"], ["books-notes-oxford", "Textbook notes: Oxford"], ...end],
  }],
  ["DF", {
    title: "Game Theory", handoff: "decision/DF-game-theory",
    status: "Built and checked by agents; the last checks found no blocker. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DG", {
    title: "Binary Operations", handoff: "decision/DG-binary-operations",
    status: "Built and audited by agents; the last check found no blocker. Four small wording fixes since are not rechecked. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
]);
