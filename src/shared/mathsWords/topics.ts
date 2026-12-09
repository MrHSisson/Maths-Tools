// Lesson topics for Maths Words Bingo (no React). A topic is WHEN something is taught, not what kind of content it is:
// any pack can have clues that belong to a topic, so one topic mixes key terms and questions.
// Units group topics; add a unit here as the scheme of learning is covered.

export type TopicId =
  | "place-value" | "ineq-bidmas" | "round-whole" | "round-dp" | "estimate-sf" | "primes"
  | "factors-multiples" | "hcf" | "lcm" | "hcf-or-lcm" | "decimals-add-sub"
  | "collect-terms";

/** A chosen topic, and which sides of it: Key terms (the language), Questions (the skill), or both. Never empty. */
export type TopicSide = "terms" | "questions";
export interface TopicPick { id: TopicId; sides: TopicSide[] }

interface TopicUnit { id: string; name: string; topics: { id: TopicId; name: string }[] }

export const TOPIC_UNITS: TopicUnit[] = [
  {
    id: "y9f1", name: "Year 9 Foundation, Unit 1: Rounding, estimation and number type",
    topics: [
      { id: "place-value", name: "Place value and ordering" },
      { id: "ineq-bidmas", name: "Inequalities and BIDMAS" },
      { id: "decimals-add-sub", name: "Adding and subtracting decimals" },
      { id: "round-whole", name: "Rounding whole numbers" },
      { id: "round-dp", name: "Rounding decimals" },
      { id: "estimate-sf", name: "Estimation and significant figures" },
      { id: "primes", name: "Primes and divisibility" },
      { id: "factors-multiples", name: "Multiples and factors" },
      { id: "hcf", name: "Highest common factor" },
      { id: "lcm", name: "Lowest common multiple" },
      { id: "hcf-or-lcm", name: "Choosing HCF or LCM" },
    ],
  },
  { id: "algebra1", name: "Algebra: collecting like terms", topics: [{ id: "collect-terms", name: "Collecting like terms" }] },
];

export const TOPIC_IDS: TopicId[] = TOPIC_UNITS.flatMap(u => u.topics.map(t => t.id));
