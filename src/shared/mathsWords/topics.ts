// The topic backbone for Maths Words Bingo (no React). Every word and hint belongs to a TOPIC (a leaf), and a topic belongs
// to a strand of the national curriculum: strand > subtopic > topic. Units and blends are only saved selections over topics,
// so there is one thing to tick and it means the same wherever it is ticked. Packs stay as the way content is written and edited.

export type TopicId =
  // Number
  | "place-value" | "addition" | "subtraction" | "multiplication" | "division" | "decimals-add-sub" | "ineq-bidmas"
  | "round-whole" | "round-dp" | "estimate-sf" | "primes" | "factors-multiples" | "hcf" | "lcm" | "hcf-or-lcm"
  | "fractions-percentages" | "number-words"
  // Algebra
  | "collect-terms" | "algebra-words"
  // Ratio and proportion, geometry and measures, probability, statistics
  | "ratio-proportion" | "shapes" | "measures" | "probability" | "statistics";

/** A chosen topic, and which sides of it: Key terms (the language), Questions (the skill), or both. Never empty. */
export type TopicSide = "terms" | "questions";
export interface TopicPick { id: TopicId; sides: TopicSide[] }

/** A menu row. A row with `topic` is a leaf (the thing content is tagged with); any other row opens into `children`, to any depth. */
export interface TopicNode { id: string; name: string; topic?: TopicId; children?: TopicNode[] }

const leaf = (topic: TopicId, name: string): TopicNode => ({ id: topic, name, topic });
const group = (id: string, name: string, children: TopicNode[]): TopicNode => ({ id, name, children });

/** The national curriculum strands. A strand with no content yet still shows (greyed), so the plan is visible. */
export const TOPIC_TREE: TopicNode[] = [
  group("number", "Number", [
    group("place-value-ordering", "Place value and ordering", [leaf("place-value", "Place value, ordering and negatives")]),
    group("calculations", "Calculations", [
      leaf("addition", "Addition"), leaf("subtraction", "Subtraction"), leaf("multiplication", "Multiplication"), leaf("division", "Division"),
      leaf("decimals-add-sub", "Adding and subtracting decimals"),
    ]),
    group("order-of-operations", "Order of operations and inequalities", [leaf("ineq-bidmas", "Inequalities and BIDMAS")]),
    group("rounding", "Rounding and estimation", [
      leaf("round-whole", "Rounding whole numbers"), leaf("round-dp", "Rounding decimals"), leaf("estimate-sf", "Estimation and significant figures"),
    ]),
    group("factors", "Factors, multiples and primes", [
      leaf("primes", "Primes and divisibility"), leaf("factors-multiples", "Multiples and factors"), leaf("hcf", "Highest common factor"),
      leaf("lcm", "Lowest common multiple"), leaf("hcf-or-lcm", "Choosing HCF or LCM"),
    ]),
    group("fractions", "Fractions, decimals and percentages", [leaf("fractions-percentages", "Fractions, decimals and percentages")]),
    group("number-language", "The language of number", [leaf("number-words", "Number vocabulary")]),
  ]),
  group("algebra", "Algebra", [
    group("expressions", "Expressions", [leaf("collect-terms", "Collecting like terms")]),
    group("algebra-language", "The language of algebra", [leaf("algebra-words", "Algebra vocabulary, sequences and graphs")]),
  ]),
  group("ratio", "Ratio and proportion", [group("ratio-sub", "Ratio and proportion", [leaf("ratio-proportion", "Ratio, percentages and proportion")])]),
  group("geometry", "Geometry and measures", [
    group("shapes-sub", "Shapes and angles", [leaf("shapes", "Shapes, angles and transformations")]),
    group("measures-sub", "Measures, time and money", [leaf("measures", "Measures, time and money")]),
  ]),
  group("probability", "Probability", [group("probability-sub", "Probability", [leaf("probability", "Chance, outcomes and probability")])]),
  group("statistics", "Statistics", [group("statistics-sub", "Statistics", [leaf("statistics", "Averages, charts and data")])]),
];

/**
 * Units are saved selections over topics (a scheme of learning), nested any depth: year > tier > unit.
 * A unit row ticks every topic it lists. Units whose topics have no content yet are hidden, so add them as content arrives.
 */
export interface UnitNode { id: string; name: string; children?: UnitNode[]; topics?: TopicId[] }
export const UNIT_TREE: UnitNode[] = [
  {
    id: "y9", name: "Year 9", children: [{
      id: "y9f", name: "Foundation", children: [
        { id: "y9f1", name: "Unit 1: Rounding, estimation and number type", topics: ["place-value", "ineq-bidmas", "decimals-add-sub", "round-whole", "round-dp", "estimate-sf", "primes", "factors-multiples", "hcf", "lcm", "hcf-or-lcm"] },
        { id: "y9f2", name: "Unit 2: Expanding and factorising", topics: ["collect-terms"] },
      ],
    }],
  },
];

/** Blends: a named mix of topics that look at one key idea, across strands, like a functional-skills worksheet. Choosing one replaces the selection. */
interface Blend { id: string; name: string; blurb: string; picks: TopicPick[] }
const both: TopicSide[] = ["terms", "questions"];
const q: TopicSide[] = ["questions"];
const pick = (sides: TopicSide[], ...ids: TopicId[]): TopicPick[] => ids.map(id => ({ id, sides }));
export const BLENDS: Blend[] = [
  { id: "four-ops", name: "The four operations", blurb: "Adding, subtracting, multiplying and dividing", picks: pick(both, "addition", "subtraction", "multiplication", "division") },
  { id: "mental-fluency", name: "Mental fluency", blurb: "Number facts: sums, differences, times tables and division facts", picks: pick(q, "addition", "subtraction", "multiplication", "division") },
  { id: "rounding", name: "Rounding in every form", blurb: "Whole numbers, decimal places and significant figures", picks: pick(both, "round-whole", "round-dp", "estimate-sf") },
  { id: "factors", name: "Factors, multiples and primes", blurb: "From factor pairs to HCF and LCM", picks: pick(both, "primes", "factors-multiples", "hcf", "lcm", "hcf-or-lcm") },
  { id: "number-sense", name: "Number sense", blurb: "Place value, ordering, decimals and negatives", picks: pick(both, "place-value", "decimals-add-sub", "ineq-bidmas") },
];

// ── Helpers (shared by the menu, the editor and the tests) ───────────────────

const leavesOfNode = (n: TopicNode): TopicId[] => (n.topic ? [n.topic] : (n.children ?? []).flatMap(leavesOfNode));
export const leavesOf = leavesOfNode;
export const TOPIC_IDS: TopicId[] = TOPIC_TREE.flatMap(leavesOfNode);
export const unitTopics = (u: UnitNode): TopicId[] => [...(u.topics ?? []), ...(u.children ?? []).flatMap(unitTopics)];
