// Public navigation metadata only. The chapter list itself comes from the Project dashboard.
// Each topic reads the rebuilt records in specs/knowledge/reruns/<code>/; a section id is its file name.
// The same folder's sources.json supplies the qualification and source link.
type Topic = { title: string; status: string; sections: [string, string][] };

const start: [string, string][] = [["roadmap", "Roadmap"], ["catalogues", "Lookup tables"]];
const end: [string, string][] = [["coverage", "What was read"], ["correction-register", "Corrections"], ["guide", "About these records"]];

export const readerTopics = new Map<string, Topic>([
  ["MA", {
    title: "Dimensional Analysis",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record", "Exam questions"], ["cases", "Textbook questions"], ...end],
  }],
  ["MB", {
    title: "Momentum and Collisions",
    status: "Audited by Sonnet and Opus agents, then a pre-merge check; findings fixed. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["MC", {
    title: "Work, Energy and Power",
    status: "Audited by Codex, Sonnet and Opus; findings fixed, apart from checks that need sources we do not have. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record", "Exam questions"], ["s-register", "Skill register"], ...end],
  }],
  ["MD", {
    title: "Circular Motion",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["counts", "Counted evidence"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["ME", {
    title: "Centres of Mass and Moments",
    status: "Audited by Sonnet and Opus agents; serious findings fixed. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["counts", "Counted evidence"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy1", "Exam questions: legacy 1"],
      ["exam-record-legacy2", "Exam questions: legacy 2"], ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DA", {
    title: "Graphs",
    status: "Built and audited by agents; the last check found no blocker. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DB", {
    title: "Networks",
    status: "Built and checked by agents. Later audit findings and special-case marks fixed, and changed lines rechecked by an agent. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy1", "Exam questions: legacy 1"], ["exam-record-legacy2", "Exam questions: legacy 2"],
      ["cases", "Textbook questions"], ["cases-oxford", "Textbook questions: Oxford"], ["books-notes", "Textbook notes"], ["books-notes-oxford", "Textbook notes: Oxford"], ...end],
  }],
  ["DC", {
    title: "Network Flows",
    status: "Built and audited by agents. Later audit findings fixed, including two blockers, and rechecked by an agent. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DD", {
    title: "Linear Programming",
    status: "Built and checked by agents; the last checks found no blocker. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy1a", "Exam questions: legacy 1a"],
      ["exam-record-legacy1b", "Exam questions: legacy 1b"], ["exam-record-legacy2", "Exam questions: legacy 2"], ["cases", "Textbook questions"],
      ["cases-oxford", "Textbook questions: Oxford"], ["books-notes", "Textbook notes"], ["books-notes-oxford", "Textbook notes: Oxford"], ...end],
  }],
  ["DE", {
    title: "Critical Path Analysis",
    status: "Two agent audit rounds and an agent chain check; no blocker found in any; findings applied, the last fixes not yet checked. Not independently approved: no person has approved it.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DF", {
    title: "Game Theory",
    status: "Built and checked by agents; the last checks found no blocker. Two later audit points fixed and rechecked by an agent. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["exam-record-legacy", "Exam questions: legacy"],
      ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["DG", {
    title: "Binary Operations",
    status: "Built and audited by agents; the last check found no blocker. Later Codex audit findings fixed and rechecked by agents. Not independently approved.",
    sections: [...start, ["condensed", "Condensed families"], ["chapter-ends", "Chapter ends"], ["styles", "Question styles"], ["chains", "Exam chains"], ["exam-record-current", "Exam questions: current"], ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
]);
