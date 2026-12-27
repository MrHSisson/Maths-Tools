# DG Binary operations: the combined textbook

Status: two audit rounds, a chain check and a changed-lines check found no blocker (its four small fixes were not rechecked). A later Codex audit found three blockers and five discrepancies; a fresh agent checked those fixes with no blocker left. Not independently approved.

This is the readable account of the topic, put together from the specification, five textbook extracts and the current exam pack. There is no legacy exam pack for DG. Lookup tables, counts and printed defects are in [catalogues.md](catalogues.md). Source codes (`C7`, `C8`, `H7`, `O15`, `O31`, `C-n`) are explained there. **(J)** marks a judgement, grouping or reasoning made here rather than printed in a source.

## 1. What the topic is

A set of things, and a rule that combines two of them. The topic asks what that rule does: whether the order matters, whether brackets matter, whether there is an element that changes nothing, and which elements can be undone. At A level, a set and rule with four named properties is a **group**, and the topic goes on to subgroups, orders, generators and whether two groups have the same structure.

| Specification code | Content (in our words) | AS | A level |
|---|---|---|---|
| DG1 | Binary operations, including modular arithmetic and matrix multiplication | yes | yes |
| DG2 | Commutativity, including proof | yes | yes |
| DG3 | Associativity, including proof | yes | yes |
| DG4 | Construct a Cayley table | yes | yes |
| DG5 | Identity element, including proof that it exists | yes | yes |
| DG6 | Find the inverse of an element | yes | yes |
| DG7 | Language of groups: order, period, subgroup, proper, trivial, non-trivial | no | yes |
| DG8 | Group axioms: closure, identity, inverses, associativity | no | yes |
| DG9 | Finite and infinite groups and subgroups; symmetry groups of regular polygons; cyclic and abelian groups | no | yes |
| DG10 | Lagrange's theorem | no | yes |
| DG11 | Generators | no | yes |
| DG12 | Isomorphism between groups **of finite order** | no | yes |

Sources: A-level specification 7367 printed pp.31-32; AS specification 7366 printed pp.23-24, where the DG list ends at DG6.

- Inverses (DG6) are AS. One book (C7) badges them as second year; the specification governs.
- The books group the material in different ways and start in different places ([catalogues.md section 1](catalogues.md)). The order below goes from operations to groups, then structure (J).

## 2. The ideas, in the order students meet them

### 2.1 Sets and binary operations (AS)

- A **binary operation** takes two elements, in order, and gives one result. It may be written with any symbol (C7 p2; H7 p106), and the same symbol can mean different things in different questions (C7 p2).
- It may be given by a formula, in words, by a table, or be a familiar operation: addition, multiplication, their modular versions, matrix multiplication, composition of transformations or functions.
- It must give a result for every ordered pair from the set. x/(1 − y) on the reals fails at y = 1 (H7 E7.1); a/b is not defined when b = 0.
- **Closed**: every result is itself in the set.
- **The books disagree on whether closure is part of "binary operation".** O15 (p468) includes it: an operation is a binary operation on S only if the result is always in S. H7 (p106) does not: x∗y need not be in S, and "closed" is a separate property; its example is the scalar product of two vectors, a binary operation that is not closed (H7 E7.1). C7 (p2) also treats closed as separate, and O31 (p941) lists closure among the group axioms.
- The specification defines neither term, and lists closure as a group axiom (DG8). The exam calls addition mod 4 on {1, 2, 3} a binary operation although it is not closed (C-7), and group answers list closure as its own condition (C-16(a), C-26(a)). So state closure separately and do not rely on the word "binary operation" to carry it (J). No current entry asks "is this a binary operation?"; an answer to that textbook question depends on the book.
- Number sets: ℕ starts at 1 in O15 (p468); ℤ, ℤ⁺, ℤ⁻, ℚ, ℝ. A property can hold on one set and fail on another.

To show closure: show that a general result has the required form (a matrix of the same shape; an odd integer), or that reducing mod n can only give members of the set, or read it off a complete table. To disprove it: one pair whose result is outside the set.

### 2.2 Modular arithmetic (AS)

- a ≡ b (mod n) means a − b is a multiple of n, so a = b + kn for an integer k (H7 p106; O15 p474).
- The **residue** is the remainder, 0 ≤ r < n (C7 p3; O15 p475). This includes negative numbers: −2 ≡ 3 (mod 5).
- +ₙ and ×ₙ work on {0, 1, …, n − 1}: add or multiply as usual, then reduce (H7 p106; O15 p476). Sums, differences and products may be reduced before or after calculating. In a power, reduce only the base by the modulus, never the exponent: a ≡ b gives aᵏ ≡ bᵏ with the same k (O15 pp.474-475). For example 2⁶ ≡ 4 (mod 5), but reducing the exponent to 1 would give 2.
- **Division is not one of the rules.** 2x ≡ 4y (mod 12) does not give x ≡ 2y (mod 12) (H7 Ex7.1 Q7).
- A question's set need not be all the residues: {1, 2, 3, 4} mod 5 (C-5), {0, 2, 4, 6} mod 8 (C-14), {1, 7, 8, 11, 12, 18} mod 19 (C-8). The exam also writes operations such as x + y + 8 (mod m) on all the integers or positive integers, and then "equals" means "is congruent to" (C-13, C-23, C-26; J).

### 2.3 Commutativity (AS)

- ∗ is **commutative** on S if a∗b = b∗a for **all** a, b in S (C7 p4; H7 p107; O15 p468).
- **To prove it** from a formula: write b∗a with general letters, rearrange using facts already known (real addition and multiplication commute, C7 p4), show it equals a∗b and say that ∗ is commutative (C-6(a), C-13(a)(i), C-15(a)). For matrices of a special shape, multiply two general ones both ways round (C7 WE7.6, Ex7A Q5, mixed practice Q6).
- **From a table**: symmetric in the leading diagonal, when rows and columns list the elements in the same order (C7 WE7.8; H7 p109 discussion).
- **To disprove it**: one pair that gives two different results, such as 7 − 3 and 3 − 7 (C7 p4), or one cell that does not match its mirror cell.
- Commutative on a subset does not mean commutative everywhere: a symmetric table for four matrices says nothing about all matrices (C-11(c)).
- Matrix multiplication is not commutative in general (C-18; C7 WE7.6 note).

### 2.4 Associativity (AS)

- ∗ is **associative** on S if (a∗b)∗c = a∗(b∗c) for **all** a, b, c in S (C7 p5; H7 p107; O15 p469).
- **To prove it**: work out both bracketings separately with general letters until they are visibly the same, then say so (C-6(b), C-13(a)(ii), C-26(a); C7 WE7.7; O15 p469). Under a modulus the two sides need only be congruent for every permitted a, b, c; they need not be the same expression (J).
- **Other routes the books use**:
  - quote it where it is allowed (section 3.2);
  - a subset keeps it from the larger set (C8 p3-4);
  - the operation is composition of mappings or transformations (C8 WE8.5; O31 p944);
  - it is carried over from another associative operation by an invertible function (H7 Ex7.1 Q2);
  - a small table matches a known associative operation after renaming (C7 Ex7B Q6);
  - check every triple in a very small table (O15 Ex15.1B Q2).
- **To disprove it**: one triple, both sides worked out, shown to differ, and a conclusion (C-8(a), C-9(b)(ii), C-15(b), C-20(b)(ii), C-24).
- Trying one triple and finding the sides equal proves nothing (H7 Ex7.3 Q6 asks for one case, then assumes the rest).
- A symmetric table does **not** make an operation associative (C-20; C7 mixed practice Q7). Commutative and associative are independent: ab + 1 is commutative and not associative (C-15); matrix multiplication is associative and not commutative (C-18).

### 2.5 Cayley tables (AS)

- A **Cayley table** shows a∗b for every pair from a finite set. H7 (p108) also calls it a combination table.
- **Reading order**: the entry in **row a, column b** is a∗b (C7 p7; H7 p115; O15 p471). The exam prints no sentence saying so. The one exam table where it matters (C-19) has printed cells that fix it the same way.
- **Composition of transformations or functions is different.** Row then column means "a followed by b" in C8 (p5-6) and O15 (p473), but the **column** one is done **first** in H7 (p115) and in O31 (pp.940, 944). Read the book's or question's own statement each time.
- What a finished table shows: closure (every entry in the set), commutativity (symmetry), identity (a row and column repeating the headings), inverses (where the identity appears), self-inverses (identity on the leading diagonal). It does not show associativity at a glance.
- (A level: groups) In a **group** table every element appears exactly once in each row and each column (C8 p4; H7 p111 note: a "Latin square"). This catches errors. The property is necessary, not sufficient: the table of a − b (mod 3) has it and is not a group (J).

### 2.6 Identity element (AS)

- e is an **identity** for ∗ on S if e is in S and e∗a = a∗e = a for **all** a in S (C7 p7; H7 p108; O15 p469). Both sides are needed.
- There is at most one (O15 p469; H7 p110). It depends on the operation and the set: it need not be 0 or 1. {3, 6, 9, 12} under ×15 has identity 6 (H7 Ex7.4 Q2); a∗b = a + b + 4 (mod 6) has identity 2 (C-26).
- **Show a given element is the identity**: combine it with a general element on each side (or one side and quote commutativity), get the element back, conclude (C-2(a), C-4(a), C-16(c)).
- **Find it from a formula**: solve a∗e = a; the answer must not depend on a, must be in S, and must work on the other side too (C-26(a); C7 Ex7B Q1).
- **Find it from a table**: the element whose row repeats the column headings and whose column repeats the row headings (C-5(b), C-11(b), C-17(a)(i); O15 p471).
- **Find an unknown modulus, given the identity** (C-13(b)): x∗e ≡ x for every x in the set means the modulus divides the value of x∗e − x for **every permitted x**. When that value is a constant (as in x + y + c), the modulus **divides the constant**. In C-13 it divides 11, and (k − 8)² + 10 ≥ 10 rules out 1, leaving 11. When x is still in it, test the values, not the coefficients: the modulus need not divide each coefficient. If ∗ is not commutative, test e∗x − x as well (J). For example, x∗y = x² + y² (mod 2) on {0, 1} has identity 0, because x² − x is even for every x, although 2 divides neither coefficient of x² − x (J). "Modulus = the constant" is not a general rule: a left-over constant of 12 would give several divisors to test.
- **Show there is none**: the only candidate is not in the set (C7 WE7.9b); e would have to change with a, or works on one side only (H7 E7.3, Ex7.1 Q10; O15 assessment Q7); no row and column repeat the headings (C7 Ex7B Q5).

### 2.7 Inverses (AS)

- y is an **inverse** of a if a∗y = y∗a = e (C7 p8; H7 p108; O15 p469). There must be an identity first.
- a is **self-inverse** if a∗a = e. The identity always is (C7 mixed practice Q5). C-9 defines the term in the question; C-5 uses it without defining it.
- Not every element need have one: 0 under multiplication; a matrix with determinant 0 (H7 E7.3; O15 Ex15.1A Q8).
- **From a formula**: solve a∗x = e, check x is in S and that x∗a = e (or quote commutativity) (C-2(b)). For pairs, the condition gives two equations (C-4(b)).
- **From a table**: find e in row a; the column heading is the inverse. Check the mirror cell also gives e (J; automatic in a group). C-8(b)(ii), C-17(a)(ii).
- **Matrices**: the usual matrix inverse, when the determinant is not 0 (O15 Ex15.1A Q8).
- **(A level) In a group given by rules**: rewrite a∗a using the rules until it becomes e (C-19(a)(ii)), or use gʳ ∗ g^(p−r) = gᵖ = e (C-12(c)).
- Two useful families (J; checked by script): under addition mod n the inverse of a is n − a (0 is its own, and so is n/2 when n is even); under a + b + c (mod n) the identity is −c and the inverse of a is −a − 2c.

---

**The rest of section 2 is A level only.**

### 2.8 Groups

A set G with an operation ∗ is a **group** when (C8 p3; H7 p110; O31 p941):

1. **closure**: a∗b is in G for all a, b;
2. **associativity**: (a∗b)∗c = a∗(b∗c);
3. **identity**: there is one element e of G with e∗a = a∗e = a for every a;
4. **inverses**: each a has a b in G with a∗b = b∗a = e.

H7 and O31 also require the set to be non-empty. An **abelian** group is one whose operation is also commutative (C8 p3; O31 p942).

- **To show a set is a group**, deal with all four and then say it is a group (C-26(a)). A table settles closure, identity and inverses for a small set; associativity needs its own argument (section 2.4).
- **To show it is not**, one failed axiom with a definite counterexample is enough, and say that this means it is not a group (C-8(a); H7 p110 suggests leaving associativity to last as it takes longest).
- Finite and infinite groups are both in scope (DG9): (ℤ, +) is infinite (C8 Ex8A Q4).

### 2.9 The language of groups

| Term | Meaning | Where |
|---|---|---|
| order of a group | number of elements (may be infinite) | C8 p3; H7 p110; O31 p942 |
| period (or order) of an element x | smallest **positive** n with xⁿ = e; the identity has period 1. If no positive n works, x has no finite period (infinite order), like 1 in (ℤ, +) (J) | C8 pp.3-4 |
| xⁿ | x combined with itself n times; under addition this is a multiple, nx. Among integer powers, x⁰ = e and x⁻ⁿ is the inverse of xⁿ (J) | C8 p4; H7 p112 |
| abelian | commutative group | C8 p3 |

H7 (pp.112, 121) and O31 (pp.942, 955) print "smallest **non-negative** n". That is wrong: n = 0 would always do.

### 2.10 Subgroups

- A **subgroup** of G is a subset that is itself a group under the same operation (H7 p116; O31 p946).
- **Test**: contains the identity; closed; contains the inverse of each of its elements (C8 p4; O31 p946 adds "non-empty"). Associativity comes with G.
- **Trivial** subgroup: {e}. **Non-trivial**: any other, including G itself. **Proper**: any subgroup except G, so **{e} is proper** when G has more than one element. All three group chapters agree (C8 p5; H7 p116, which warns that some books differ; O31 p946), and so do the schemes (C-8(c), C-26(b)). "Proper non-trivial" excludes both ends (C-1, C-16(d)).
- **To find them** (these steps are for a finite group; an infinite group can have endlessly many subgroups, such as the multiples of each whole number in (ℤ, +), so there use the test on a given set, as in O31 E1 pp.946-947) (J):
  1. use Lagrange to list the possible orders (section 2.11);
  2. in a finite group, take the powers of each element: each set ⟨g⟩ is a subgroup (H7 E7.9; C-8(c)(ii), C-16(d)). In an infinite group the inverses (negative powers) are needed too; H7 p117 says positive powers are enough there, which is wrong (H7-D7);
  3. if G is not cyclic, also test larger sets, because some subgroups are not the powers of one element: the square's symmetry group has 10 subgroups but only 7 come from one element (H7 Ex7.5 Q1);
  4. for a very small group, test every set containing e (O31 E2 p947).
- Answers may be wanted in a set form, {1, −1}, or in generator form, (⟨g⟩, ×₁₉) (C-8(c)(ii)). Two different generators can give the same subgroup.

### 2.11 Lagrange's theorem

- For a **finite** group, the order of every subgroup divides the order of the group (C8 p9; H7 p117; O31 p948).
- **It only rules orders out.** A factor need not be the order of any subgroup (H7 p117; C8 p9), and in general it does not tell you how many subgroups there are (C-10(c)). Prime order is the exception, because only orders 1 and p are possible (C-12(a)).
- Consequences: the period of an element divides the order of the group (H7 p117; O31 p948). A group of prime order p has only the two subgroups {e} and itself, is cyclic, and every element except e generates it (C-12(a); C8 pp.7, 9-10; H7 p117 discussion).
- **To use it in an answer**: give the order of the group, name the theorem (or state it), and say what divides or does not divide (C-8(c)(i), C-12(a), C-21(b)(i)).

### 2.12 Cyclic groups and generators

- g is a **generator** of G if repeating the operation on g produces every element (C8 p9; O31 p943). A group with a generator is **cyclic** (H7 p112; C8 p6). In an infinite cyclic group all integer powers of the generator are needed (positive, zero and negative): in (ℤ, +), 1 generates every integer although adding 1 repeatedly never returns to 0 (J).
- **Show a group is cyclic**: in a finite group, list the powers of one element and show they give every element, then say so (C-10(a)(i), C-21(a)(i)). In an infinite group a list cannot finish: show that a general element is an integer power of g (J).
- **Show a finite group is not cyclic**: no element has period equal to the order (C8 WE8.10), for example when every element is self-inverse in a group of order 4.
- ⟨g⟩ means the set generated by g; it is written ⟨g⟩, `<g>`, or with the operation, (⟨g⟩, ×₁₃).
- Cyclic groups are abelian, because powers of one element commute (J; H7 p112 puts this as a discussion question).
- In a cyclic group of order n with generator a, aᵏ is also a generator exactly when k and n share no factor above 1 (J; this is the answer to H7 Ex7.3 Q4).
- A group that is not cyclic may be generated by two elements together, with rules linking them (H7 Ex7.4 Q5-Q6; C-19 gives such rules).

### 2.13 Named groups

| Group | What it is | Where |
|---|---|---|
| Symmetry group of a regular n-gon (Dₙ, dihedral) | n rotations and n reflections, order 2n, under "followed by" | C8 p5; H7 p114; O31 p943 |
| Rotations of a regular n-gon only | cyclic of order n | C8 pp.6-7; O31 p943 |
| {0, …, n − 1} under +ₙ | cyclic of order n | C8 p7 |
| Klein four-group V | order 4, every element self-inverse, not cyclic; also the symmetries of a non-square rectangle | H7 p114; C8 p10, Ex8B Q4 |
| Modular multiplication groups, matrix groups, complex roots such as {1, i, −1, −i}, functions under composition | examples used throughout | C-8, C-21; H7 Activity 7.3 |

Every group of order 4 is cyclic or Klein (H7 pp.114, 119; C8 p10), and every group of order 6 is cyclic or D₃ (H7 pp.119, 121). Every group of prime order is cyclic (C8 p10). These are useful background; the specification does not list a classification.

A **regular** n-gon's full symmetry group has order 2n, so "symmetries of a square" (order 8) is not the same as "rotations of a square" (order 4). The rule needs "regular": a non-square rectangle has four sides but only 4 symmetries (identity, half turn, two reflections; C8 p13 Ex8B Q4).

### 2.14 Isomorphism

- Two groups are **isomorphic**, G ≅ H, if there is a one-to-one matching of their elements that preserves the operation: whenever p matches a and q matches b, p∗q matches a∘b (O31 p951). C8 (p10) and H7 (p118) say "the same structure".
- The specification asks for groups of **finite** order. A few textbook questions use infinite groups (H7 Ex7.6 Q2, Q3; O31 Ex31.3B Q8); no exam entry does.
- **To show two groups are isomorphic**:
  - give the matching of **every** element and say why it preserves the operation: send a generator to a generator, and powers to powers (C8 p10; C-21(a)(ii)); or
  - rewrite one table in the matched order and compare the patterns (H7 p118; O31 p952-953); or
  - give a rule, such as k matched with a rotation through 60k° (O31 Ex31.3B Q6); or
  - say that both are cyclic of the same order (H7 p119; the C-21 report praises this argument).
- A matching with no statement about the operation is not enough mathematically (H7 E7.10 states only the matching). The schemes differ: C-21 looks for more, but the C-26(c) scheme gives full marks without a preservation statement. Say it anyway (J).
- O31 (p952) says to choose the matching of some elements "arbitrarily". Elements must first have the same period, and the table check is what makes the choice safe (J).
- **To show two groups are not isomorphic**, find a property that isomorphism keeps and they do not share: order; one cyclic and one not; one abelian and one not; different numbers of self-inverse elements; different periods; different numbers of subgroups of a given order (H7 p118; O31 p954; C8 WE8.11). Then conclude (C-10(b)(ii)).
- Sharing these properties does not by itself prove isomorphism (J).
- **To name a group isomorphic to G**: find whether it is cyclic first, then use the table above (C-8(c)(iii), C-10(a)(ii), C-12(b)(ii), C-19(c)).

## 3. Choosing a method (J)

### 3.1 What the question gives, and what to do

| Given | Asked | Start by |
|---|---|---|
| A formula | commutative | writing b∗a |
| A formula | associative | writing both bracketings; if they differ, find numbers that give different results (under a modulus, different expressions can still always be congruent) |
| A formula | identity or inverse | the equation a∗e = a, or a∗x = e |
| A rule and a small set | anything about identity, inverses, closure | building the table |
| A table | identity | the row and column that repeat the headings |
| A partly filled table | complete it | the rule or relations, if given; then commutativity (mirror cells), the Latin property in a group, or associativity on a known triple |
| An element or a group | a generator, whether cyclic, or the order of ⟨g⟩ | finite group: successive powers until the identity appears. Infinite group: the powers may never return to e, so argue with a general integer power |
| The identity and an unknown modulus | find the modulus | x∗e ≡ x: the modulus divides the value of x∗e − x for every permitted x (if that is a constant, it divides the constant); if ∗ is not commutative, test e∗x − x too |
| "Group?" | show | all four axioms and a conclusion |
| "Group?" | disprove | the quickest axiom to break (closure, then identity, then inverses, then associativity) |
| A finite group | possible subgroup orders | Lagrange |
| A finite group | all subgroups | orders, then powers of elements, then larger sets if not cyclic |
| Two groups | isomorphic? | compare order, then whether cyclic, then self-inverses and periods |

### 3.2 What may be quoted without proof

| Fact | Where a source says so |
|---|---|
| Real addition and multiplication are commutative and associative | C7 pp.4-5; H7 p111 note (associativity) |
| Modular addition and multiplication are associative | H7 p111 note; O31 p941 |
| Matrix multiplication is associative | C7 p5; O31 p941 |
| Composition of functions or mappings is associative | H7 p111 note; O31 p941 |
| Multiplication mod n is commutative | the C-16(b)(i) scheme takes it as the whole reason; the C-16(c) scheme accepts it in place of checking the second side |

The exam pack prints no general guidance on this. Where the operation is built from these (a + b + ab, a + b + 4 mod 6), the schemes' typical solutions expand both bracketings (C-6(b), C-26(a)): quoting "addition is associative" is not the same as showing that the new operation is (J).

## 4. How it is examined

The current pack has 26 entries worth 135 marks, all about DG. It prints no series, year or paper level. Judged from what each part asks, 15 entries (61 marks) need only AS content and 11 (74 marks) need A level content (J). Real parts, order and marks are in [chains.md](chains.md).

- **Short questions**: eight entries have one part. Seven of them are one-mark choose-the-answer questions: C-1, C-3, C-7, C-18, C-22, C-23, C-25. The eighth is the two-mark disproof C-24.
- **Longer questions** run as chains on one set and operation. Common shapes, with every entry of that shape:
  - show the identity, then find the inverse: C-2, C-4;
  - build a table, then read identity, self-inverses or a claim from it: C-5, C-11, C-14;
  - identity and self-inverses, then a table with a disproof of associativity: C-9; complete one table, then complete a second and test associativity: C-20; prove identity from a table, give an inverse, then judge a claim: C-17;
  - commutativity, then associativity (with identity and an unknown modulus in C-13): C-6, C-13, C-15;
  - one large structure question, A level: table, subgroups, Lagrange, isomorphism in various orders: C-8, C-10, C-12, C-16, C-19, C-21, C-26.
- **Words used**: "show", "prove", "determine", "explain why", "state", "find", "describe" (C-16(a)), "complete" and "construct" (tables), "comment on the validity" (C-11(c); C-10(c)), "disprove", "fully justify", and "circle" or "tick" for choose-the-answer entries. "Fully justify" appears where a conclusion must be argued (C-6(a), C-8(a), C-10(b)(i), C-12(a), C-13(a)(ii), C-16(c), C-20(b)(ii), C-21).
- **Claims to judge**: a student's claim about Lagrange (C-10(c)), commutativity (C-11(c)), which operation a table could be (C-17(b)) and associativity (C-24).
- **Cayley tables** appear as: a blank grid with or without headings, a partly filled grid, a finished table to read, or four tables to choose between.
- Counts by family and by demand are in [catalogues.md section 6](catalogues.md).

## 5. How students go wrong

From the examiner reports (there are reports for C-1 to C-13 and C-20 to C-23 only):

- **Identity**: checking one side only, or no concluding statement (C-2(a), C-4(a), C-11(b)); using the wrong identity (C-10(b)(i)).
- **Inverses and equations**: assuming the inverse of a is 1/a (C-2(b)); algebra slips (C-4(b), C-13(b)); missing one self-inverse (C-5(c)) or adding extra ones (C-9(a)(ii)).
- **Modular work**: not reducing, or adding instead of multiplying, and the reverse (C-5(a), C-12(d)(ii), C-20(a)); arithmetic slips or not understanding multiplication mod 19 (C-8(b)(i)).
- **Commutativity and associativity**: too little working (C-13(a)(i)); incomplete argument or poor notation (C-6); expansion errors, or testing commutativity when associativity was asked (C-8(a)); working out both expressions and not completing the argument (C-9(b)(ii)) or not stating that they differ (C-20(b)(ii)); not understanding the associativity test, or not showing both sides reach the same expression (C-13(a)(ii)); taking a symmetric table to mean associative (C-20(b)(ii)).
- **Concluding**: no final statement that the failed property means "not a group" (C-8(a)), or that the claim is true or false (C-11(c)).
- **Closure**: quoting the general definition instead of saying why this set is closed (C-12(d)(i)).
- **Cyclic and generators**: a full table with a bare claim of "cyclic" (C-10(a)(i)); finding all the powers but not saying why that makes a generator (C-21(a)(i)).
- **Subgroups**: confusing proper with non-trivial (C-8(c)(i)); wrong notation, non-subgroups listed, the trivial subgroup or the group itself left out (C-8(c)(ii), C-21(b)(ii)).
- **Lagrange**: not naming it, not stating the order of the group, writing only "3 is not a factor of 4", or loose wording with no mention of order, such as "the subgroup must divide the group" (C-8(c)(i), C-12(a), C-21(b)(i)); believing it counts the subgroups (C-10(c)).
- **Isomorphism**: naming the triangle's symmetry group for a cyclic group of order 6 (C-8(c)(iii)), the full symmetry group of a square for a cyclic group of order 4 (C-10(a)(ii)), or "abelian" for a group of prime order (C-12(b)(ii)); claiming an isomorphism that does not exist, with a wrong matching (C-10(b)(ii)); not saying the matching is one-to-one and preserves structure (C-21(a)(ii)).

From the books' own warnings: a symbol can be redefined in each question (C7 p2); the order of row and column matters when the operation is not commutative (C7 p7); Lagrange does not promise a subgroup (C8 p9); definitions of proper and trivial differ between books (H7 p116).

## 6. Points the sources leave open

- Whether closure is part of "binary operation" (section 2.1).
- Which of two composed transformations is done first in a table (section 2.5).
- C-10(a)(ii) asks for "the group of symmetries" of a polygon, but only the rotation group of a square fits.
- The current pack does not say which paper or level any entry came from, and there is no legacy pack to compare with.

## 7. Neighbouring topics (J)

- **Matrices** (Further Pure): multiplication, determinants, inverses, rotation and reflection matrices. DG uses them as elements of sets (C-11, C-21; O15 Ex15.1B Q4-Q7).
- **Complex numbers**: {1, i, −1, −i} and other roots of unity form cyclic groups (C-21); the operation in C-4 is complex multiplication in disguise.
- **Functions and transformations**: composition as the operation.
- **Number theory**: modular arithmetic, factors and primes (Lagrange, generators).
- **Proof**: general argument against single counterexample.
- None of the 26 exam entries belongs mainly to another Decision section.
