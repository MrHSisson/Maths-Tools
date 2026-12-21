// The first items of each playbook card: only work that applies across the board (small tool-level tasks live on that tool's card), written once when the card is created. Empty on purpose: a card starts with nothing and gets only specific items someone asks for.
export const playbookSeeds: Record<string, string[]> = {
  "building-a-tool": [],
  "viewports": [],
  "further-discrete": [],
  "further-mechanics": [],
  "smart-progressor": [],
  "decks": [],
  "depth": [],
  "a-level-further-maths": [],
  "pictures": [],
  "question-options-selector": [],
  "saved-questions-and-printing": [],
  "worked-solutions-and-techniques": [],
  // Documented, not done: tools that span more than one thread. Decide later whether to split each.
  "gcse-target-tools": [
    "Decide whether to split Indices by thread (powers and roots; index laws)",
    "Decide whether to split Percentages by thread (percentages of amounts; percentage change and reverse)",
    "Decide whether to split Expanding Brackets by thread (expanding; quadratic expressions)",
    "Decide whether to split Algebra Tiles by thread (simplifying; expanding)",
  ],
};
