// Public navigation metadata only. The chapter list itself comes from the Project dashboard.
// Each topic reads the records in specs/knowledge/reruns/<code>/, or in `folder` if it has one; a section id is its file name.
// The same folder's sources.json supplies the qualification and, where there is one, the source link.
type Topic = { title: string; status: string; sections: [string, string][]; folder?: string };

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
    status: "Built and audited by agents. Later audit findings fixed, including one blocker. Not independently approved: no person has approved it.",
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
  // A-level 7357: keyed by the chapter letter so the dashboard's chapter row opens it. A further topic of the same chapter adds a suffix ("E-further").
  ["E-overview", {
    title: "Trigonometry: overview, AS and A2",
    status: "Written from the three audited textbook records; audited once by an agent, findings fixed; not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/E-trigonometry-overview",
    sections: [["overview", "Overview"], ["guide", "About this page"]],
  }],
  ["E-year-1", {
    title: "Trigonometry: Year 1",
    status: "Textbooks only, with no exam record. Built and audited by agents; two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent. Not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/E-trigonometry-year-1",
    sections: [...start, ["chapter-ends", "Chapter ends"], ["cases", "Textbook questions: index"], ["cases-cambridge", "Textbook questions: Cambridge"], ["cases-hodder", "Textbook questions: Hodder"],
      ["cases-practice", "Textbook questions: exam practice"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["E", {
    title: "Trigonometry: radian measure",
    status: "Textbooks only, with no exam record; radian measure only, not all of chapter E. Built and audited by agents; both audit rounds applied, no blockers found in either. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/E-radian-measure",
    sections: [...start, ["chapter-ends", "Chapter ends"], ["cases", "Textbook questions"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["E-further", {
    title: "Trigonometry: further trigonometry",
    status: "Textbooks only, with no exam record. Built and audited by agents; two audit rounds applied, no blockers found. Not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/E-further-trigonometry",
    sections: [...start, ["chapter-ends", "Chapter ends"], ["cases", "Textbook questions: index"], ["cases-cambridge", "Textbook questions: Cambridge"], ["cases-hodder", "Textbook questions: Hodder"],
      ["cases-practice", "Textbook questions: exam practice"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["K-overview", {
    title: "Statistical sampling: overview, AS and A2",
    status: "Written from the audited textbook record and the chapter index; audited once by an agent, findings fixed by the same agent, and those fixes are not rechecked; not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/K-sampling-overview",
    sections: [["overview", "Overview"], ["guide", "About this page"]],
  }],
  ["K", {
    title: "Statistical sampling",
    status: "Textbooks only, with no exam record; Cambridge's sampling questions are to be recorded under hypothesis testing and are not here yet. Built by agents and audited twice by agents; round 2 found no blocker, and its fixes are not rechecked. Not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/K-sampling",
    sections: [...start, ["chapter-ends", "Chapter ends"], ["cases", "Textbook questions: index"], ["cases-hodder", "Textbook questions: Hodder"], ["cases-practice", "Textbook questions: exam practice"],
      ["cases-cambridge", "Cambridge sampling pages"], ["books-notes", "Textbook notes"], ...end],
  }],
  ["L-overview", {
    title: "Data presentation and interpretation: overview, AS and A2",
    status: "Written from the audited textbook records and the chapter index; audited once by an agent, findings fixed by the same agent, and those fixes are not rechecked; not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/L-data-presentation-overview",
    sections: [["overview", "Overview"], ["guide", "About this page"]],
  }],
  ["L", {
    title: "Data presentation and interpretation",
    status: "Textbooks only, with no exam record. Built by agents and audited twice by agents; no blockers found, and the round 2 fixes are not rechecked. Where GCSE ends is a judgement. Not reviewed by the owner. Not independently approved.",
    folder: "specs/knowledge/aqa-7357/topics/L-data-presentation",
    sections: [...start, ["chapter-ends", "Chapter ends"], ["cases", "Textbook questions: index"], ["cases-cambridge", "Textbook questions: Cambridge"], ["cases-hodder", "Textbook questions: Hodder"],
      ["cases-practice", "Textbook questions: exam practice"], ["books-notes", "Textbook notes"], ...end],
  }],
]);

/** The topics of one chapter, in menu order. */
export const chapterTopics = (code: string) => [...readerTopics.keys()].filter(key => key.split("-")[0] === code);
