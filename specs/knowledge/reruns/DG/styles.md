# DG Binary operations: question styles

Status: two audit rounds, a chain check and a changed-lines check found no blocker (its four small fixes were not rechecked). A later Codex audit found three blockers and five discrepancies; a fresh agent checked those fixes with no blocker left. Not independently approved.

This is a loose layer on top of the chains, for finding related questions. It is a judgement, not a rule, and it changes nothing in the chains. The first table groups whole chains that look alike. The sections after it gather single parts that keep coming back in different chains, with each part's own marks in square brackets. Marks differ from question to question, so take them from the chain you are building from.

DG has no legacy pack, so every row is a current question and there are no legacy styles. AS and A level labels are judgements (J), explained in chains.md.

## Whole chains by style

| Style | Shared | Chains | Current questions | Level (J) |
|---|---|---|---|---|
| One fact, circle or tick, on operations | Four options, one mark | 1, 2, 3 | C-18, C-22, C-23 | AS |
| One fact, circle or tick, on groups | Four options, one mark | 16 to 19 | C-1, C-25, C-3, C-7 | A level only |
| Disprove a claim | One counterexample and a conclusion | 4 | C-24 | AS |
| Identity, then inverse, from a formula | Show the given element is the identity, then solve for the inverse | 5, 6 | C-2, C-4 | AS |
| Commutative, then associative, from a formula | Test one property, then the other | 7, 8, 9 | C-6, C-15, C-13 | AS |
| Build a table, then read from it | A small set under a modular or matrix operation | 10, 11, 12 | C-14, C-5, C-11 | AS |
| Two short set-ups, ending with a letter table | A modular first part, then a commutative table that is not associative | 13, 14 | C-9, C-20 | AS |
| Read finished tables | Identity and inverse, then compare two tables | 15 | C-17 | AS |
| Structure of a group in many parts | Some of: table, inverses, order, generators, subgroups, Lagrange, isomorphism | 20 to 26 | C-8, C-10, C-12, C-16, C-19, C-21, C-26 | A level only |

## Parts that come back

### Complete or construct a Cayley table

**Shared:** Work out each result and write it in the table.

**Differences:** The grid may have headings or not, and may be blank or part filled. Some cells can be filled from "commutative" alone.

| Where | Parts |
|---|---|
| Blank, headings printed | C-5(a) [2], C-20(a) [2] |
| Blank, no headings | C-12(d)(ii) [1], C-14(a) [3] |
| Part filled, work out the rest | C-8(b)(i) [3], C-11(a) [2], C-19(b) [3] |
| Part filled, use "commutative" | C-9(b)(i) [1], C-20(b)(i) [1] |
| Choose the completed table | C-3 [1] |

### State the identity

**Shared:** One element is the answer, with no proof.

| Where | Parts |
|---|---|
| Current | C-5(b) [1], C-9(a)(i) [1], C-14(b) [1] |

### Show, prove or explain that an element is the identity

**Shared:** Every element is unchanged when combined with it, then a conclusion.

**Differences:** The element may be given (C-2, C-4, C-11) or have to be found (C-16, C-17). The proof uses a formula, a table or a known operation.

| Where | Parts |
|---|---|
| Current | C-2(a) [2], C-4(a) [2], C-11(b) [1], C-16(c) [3], C-17(a)(i) [2] |

C-26(a) [5] also needs the identity, as one mark of showing a group. C-13(b) [3] uses the identity condition to find an unknown.

### Find or state an inverse

**Shared:** Combine with the unknown element and set the result equal to the identity.

**Differences:** Read it from a table, solve an equation, or prove that a given element is the inverse.

| Where | Parts |
|---|---|
| Read from a table | C-8(b)(ii) [1], C-17(a)(ii) [1] |
| Solve in letters | C-2(b) [2], C-4(b) [3], C-12(c) [2] |
| A particular element, with a reason | C-10(b)(i) [2] |
| Prove a given element is the inverse | C-19(a)(ii) [3] |

C-26(a) [5] also needs every inverse, as one mark of showing a group.

### Find the self-inverse elements

**Shared:** Every one is needed, and no others. The identity is always one of them.

| Where | Parts |
|---|---|
| Current | C-5(c) [1], C-9(a)(ii) [2] |

### Commutative or not

**Shared:** Compare the operation in both orders.

**Differences:** Prove it, decide, explain it from a known fact, or judge a claim.

| Where | Parts |
|---|---|
| From a formula | C-6(a) [2], C-13(a)(i) [1], C-15(a) [2] |
| From a known operation or a table | C-11(c) [2], C-16(b)(i) [1] |
| Choose the statement | C-18 [1] |

### Show associative

**Shared:** Work out both bracketings in letters and show they are the same.

| Where | Parts |
|---|---|
| Current | C-6(b) [3], C-13(a)(ii) [2] |

C-26(a) [5] also needs this, as one mark of showing a group.

### Show not associative

**Shared:** Work out both bracketings for one choice of three elements (or in letters, then give values where the two differ; under a modulus, different-looking expressions can still always be congruent), say the two are different, and conclude.

**Differences:** The operation is given by a formula or a table. C-20 asks students to decide first. C-8 goes on to say "so not a group". C-24 answers someone's claim.

| Where | Parts |
|---|---|
| From a formula | C-8(a) [2], C-15(b) [3], C-24 [2] |
| From a table | C-9(b)(ii) [3], C-20(b)(ii) [2] |

### Group or not

**Shared:** Closure, identity, inverses and associativity.

**Differences:** State the conditions, check all of them, explain one, or show that one fails.

| Where | Parts |
|---|---|
| Current | C-7 [1], C-8(a) [2], C-12(d)(i) [1], C-16(a) [3], C-26(a) [5] |

### Generators and cyclic groups

**Shared:** Combine one element with itself until every element appears (every group here is finite).

**Differences:** C-12(b)(i) does no combining: it only asks for the word "generator".

| Where | Parts |
|---|---|
| Current | C-10(a)(i) [2], C-12(b)(i) [1], C-16(b)(ii) [2], C-21(a)(i) [3], C-25 [1] |

C-16(b)(ii) uses the same work to find the order of the group. In C-26(c) [3] the first mark is for a generator.

### Use Lagrange's theorem

**Shared:** The order of a subgroup is a factor of the order of the group.

**Differences:** Find the possible orders, rule one out, count subgroups of a group of prime order, or judge a claim that goes too far.

| Where | Parts |
|---|---|
| Current | C-1 [1], C-8(c)(i) [2], C-10(c) [2], C-12(a) [2], C-21(b)(i) [2] |

### List subgroups

**Shared:** All of them are needed, and no others.

**Differences:** The wording changes the list. "Proper" leaves out the whole group, "non-trivial" leaves out the identity on its own, and "all" keeps both.

| Where | Parts |
|---|---|
| All proper subgroups | C-8(c)(ii) [3], C-26(b) [2] |
| Proper and non-trivial | C-16(d) [2] |
| All subgroups | C-21(b)(ii) [3] |

### Name an isomorphic group

**Shared:** One name is the answer.

**Differences:** The group is cyclic in C-8, C-10 and C-12, but not in C-19.

| Where | Parts |
|---|---|
| Current | C-8(c)(iii) [1], C-10(a)(ii) [1], C-12(b)(ii) [1], C-19(c) [1] |

### Isomorphic or not

**Shared:** Match the elements and the structure, or find a property that only one group has.

| Where | Parts |
|---|---|
| Isomorphic | C-21(a)(ii) [4], C-26(c) [3] |
| Not isomorphic | C-10(b)(ii) [2] |

C-17(b) [3] is similar, but it is answered with the identity and inverses only, so it is AS (J).

### Judge someone's claim

**Shared:** Give the reason, then say what it means for the claim.

**Differences:** The claim can be wrong (C-17, C-24), not valid in general (C-11), or impossible to settle (C-10).

| Where | Parts |
|---|---|
| Current | C-10(c) [2], C-11(c) [2], C-17(b) [3], C-24 [2] |

## Parts that stand alone

| Part | What it asks |
|---|---|
| C-13(b) [3] | Find an unknown in the modulus from an identity condition |
| C-19(a)(i) [1] | State the order of a group from its list of elements |
| C-22 [1] | Choose the operations that fit a part table |
| C-23 [1] | Solve an equation under a modular operation |
