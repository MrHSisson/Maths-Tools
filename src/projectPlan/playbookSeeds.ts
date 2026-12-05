// The first items of each playbook card: only work that applies across the board (small tool-level tasks live on that tool's card), written once when the card is created (they were the Tasks section of the playbook file). After that the card owns them.
export const playbookSeeds: Record<string, string[]> = {
  "building-a-tool": [],
  "ideas": [],
  "viewports": [],
  "further-discrete": [],
  "further-mechanics": [],
  "student-revision": [],
  "smart-progressor": [],
  "decks": [
    "Teach the Year 9 Estimation deck, note what to change, then publish it.",
    "Match the slides' look to Harry's PowerPoints (needs one or two examples from him).",
    "Editor: group and ungroup, rotate, and a proper check on a tablet.",
    "More slide pieces when a deck needs them: place value table, counters, algebra tiles.",
    "Decide which slide surfaces survive (decks and Depth stay; Teach tab and lesson decks retire).",
    "Deck folders: drop the old category tables once By topic has been used for a while."
  ],
  "depth": [
    "Harry reviews the live banks for wording and missing mistakes.",
    "A printable hinge-question sheet."
  ],
  "exam-style-questions": [
    "A go-live checklist per tool."
  ],
  "pictures": [
    "A switch between representations on tools that cover a progression.",
    "Algebra tiles or the area model first (decide)."
  ],
  "project-plan": [
    "Sort existing tasks into Fixes and Progressions.",
    "Break up long tasks in docs/TASKS.md.",
    "Planner Build Log: a way for Claude to write it."
  ],
  "question-options-selector": [
    "Layered popover: show a few groups first for the six tools with 13 to 20 options."
  ],
  "saved-questions-and-printing": [
    "Check saved questions with a class over a few weeks.",
    "Printing for Maths tools (only Critical Path has a sheet today).",
    "Print a mixed list across tools.",
    "A link that carries a whole list across devices."
  ],
  "worked-solutions-and-techniques": [
    "Convert more tools to techniques, most-used moves first.",
    "More diagram highlighting for geometry tools."
  ]
};
