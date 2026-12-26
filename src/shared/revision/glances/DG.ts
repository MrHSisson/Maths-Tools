// Binary operations and group theory (Decision DG). Sources: specs/knowledge/reruns/DG.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Binary operations",
  idea: "A set of things and a rule that combines two of them into one. You ask what the rule does: does order matter, do brackets matter, is there an element that changes nothing, can each element be undone? When the answers are right, the set is a group.",
  words: [
    ["Closed", "Every result is back in the set."],
    ["Commutative", "a∗b = b∗a for all a, b."],
    ["Associative", "(a∗b)∗c = a∗(b∗c) for all a, b, c."],
    ["Identity, e", "e∗a = a∗e = a for every a."],
    ["Inverse of a", "The b with a∗b = b∗a = e."],
    ["Residue mod n", "The remainder, from 0 to n − 1."],
    ["Group (A level)", "Closed, associative, has an identity, every element has an inverse."],
  ],
  know: { title: "A level words", rows: [
    ["order of a group", "number of elements"],
    ["period of x", "smallest positive n with xⁿ = e"],
    ["subgroup", "a subset that is a group"],
    ["proper subgroup", "any but the whole group"],
    ["generator", "its powers give every element"],
    ["Lagrange", "subgroup order divides group order"],
    ["isomorphic", "same structure, renamed"],
  ], note: "A∗B on a table: row A, column B." },
  jobsTitle: "Three jobs",
  jobs: [
    {
      name: "Properties from a rule",
      steps: ["Commutative: swap the letters.", "Associative: work out both brackets.", "Identity: solve a∗e = a.", "Inverse: solve a∗x = e."],
      example: ["a∗b = a + b − 4 on the integers.", "(a∗b)∗c = a + b + c − 8 = a∗(b∗c)", "e = 4", "inverse of a is 8 − a"],
    },
    {
      name: "Read a table",
      steps: ["Symmetric about the diagonal: commutative.", "Identity: the row and column that copy the headings.", "Inverses: find e in each row."],
      example: ["{1, 3, 7, 9} under × mod 10.", "3 × 7 = 21 ≡ 1, so 3 and 7 are inverses", "9 × 9 = 81 ≡ 1, so 9 is self-inverse", "identity 1"],
    },
    {
      name: "Groups and subgroups", level: "A level",
      steps: ["Check all four properties.", "Look for a generator.", "Use Lagrange to limit subgroup orders.", "Compare periods to decide isomorphism."],
      example: ["The same set.", "powers of 3: 3, 9, 7, 1", "so it is cyclic of order 4", "its only proper subgroups are {1} and {1, 9}"],
    },
  ],
  signals: [
    ["“prove”", "Use letters, for every element."],
    ["“disprove” or “show it is not”", "One clear counterexample with both sides worked out."],
    ["“proper non-trivial subgroup”", "Not the whole group and not just the identity."],
    ["“find the modulus”", "What is left over must be a multiple of it."],
    ["“is the claim correct?”", "Lagrange says which orders are possible, not that each one exists."],
  ],
  takeaways: [
    "One example never proves a property; one counterexample always disproves it.",
    "A symmetric table does not make an operation associative.",
    "State closure as its own condition for a group.",
    "Isomorphic groups have the same order and the same periods.",
  ],
};

export default glance;
