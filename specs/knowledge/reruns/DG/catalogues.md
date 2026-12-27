# DG Binary operations: catalogues

Status: two audit rounds, a chain check and a changed-lines check found no blocker (its four small fixes were not rechecked). A later Codex audit found three blockers and five discrepancies; a fresh agent checked those fixes with no blocker left. Not independently approved.

The lookup layer for the folder. The readable account is [roadmap.md](roadmap.md). Mark-by-mark chains are in [chains.md](chains.md), and similar parts are grouped in [styles.md](styles.md).

**Reading the citations.** `C7` = Cambridge chapter 7 and `C8` = Cambridge chapter 8 (PDF page numbers). `H7` = Hodder chapter 7, `O15` = Oxford chapter 15, `O31` = Oxford chapter 31 (printed page numbers). `C-n` = entry in [exam-record-current.md](exam-record-current.md). Textbook rows such as `H7 Ex7.5 Q1` are in [cases.md](cases.md), where mixed practice is written `MP` and a chapter's opening recap "Before you start". Defect codes such as `O31-D2` are in [books-notes.md](books-notes.md). **(J)** marks a judgement, grouping or reasoning made here.

There is **no legacy exam pack** for DG. Every exam count below is over the current pack only, and nothing here says what older papers did or did not examine.

## 1. Per-book starting points and sequence

| Book | Starts from | Order | Level marking | Extract |
|---|---|---|---|---|
| C7 (Cambridge ch.7) | An operation as a machine with two inputs and one output | Binary operation, closed, modular arithmetic, commutative, associative pp.2-5, Ex7A p6; Cayley tables, identity, inverses pp.7-8, Ex7B pp.9-10; checklist p10; mixed practice pp.11-12 | Inverses badged second year (see C7-S1) | 12 pages |
| C8 (Cambridge ch.8) | Checking that {1, 2} under ×₃ satisfies the four axioms p3 | Recap pp.1-2; axioms, abelian, order, period, subgroups, symmetry groups, cyclic groups pp.3-7, Ex8A p8; Lagrange, generators, isomorphism pp.9-12, Ex8B p13; checklist pp.13-14; mixed practice pp.15-16 | Whole chapter A level only | 16 pages |
| H7 (Hodder ch.7) | A Latin-square puzzle, then the definition of a binary operation p106 | Binary operations and modular arithmetic pp.106-107; commutative, associative p107; identity, inverse, Cayley table p108, Ex7.1 pp.109-110; language of groups pp.110-111; cyclic groups pp.112-113; non-cyclic and symmetry groups pp.114-116; subgroups and Lagrange pp.116-118; isomorphisms pp.118-120; outcomes and key points pp.120-121 | None marked | pp.106-121 |
| O15 (Oxford ch.15) | Orientation p467, then binary operation as a function whose result stays in the set p468 | Binary operations, commutative, associative, identity, inverse, Cayley tables pp.468-473; modular arithmetic pp.474-476; summary and review pp.477-478; exploration p479; assessment pp.480-482 | "Full A Level" shading on Ex15.1B Q6-Q7 and assessment Q10 only | pp.467-482 |
| O31 (Oxford ch.31) | A worked permutation group, from which the axioms are named p940 | Groups, order, period, abelian, dihedral and cyclic pp.940-945; subgroups and Lagrange pp.946-950; isomorphisms pp.951-954; summary and review pp.955-957; exploration p958; assessment pp.959-960 | Groups chapter; follows ch.15 | pp.939-960 |

Differences in order (J): C7 and H7 bring in modular arithmetic at the start, before commutativity; O15 gives it its own section **after** identity, inverses and tables. C8 takes subgroups straight after the axioms; H7 and O31 meet particular groups (cyclic, symmetry) **before** subgroups. No extract prints answers to its exercises.

### Textbook rows by skill group (J grouping; counts of [cases.md](cases.md), recounted)

| Group | C7 | C8 | H7 | O15 | O31 | All |
|---|---:|---:|---:|---:|---:|---:|
| Binary operations, closure, modular arithmetic | 9 | 0 | 3 | 15 | 0 | 27 |
| Commutativity and associativity | 13 | 1 | 6 | 8 | 0 | 28 |
| Cayley tables | 7 | 2 | 4 | 15 | 2 | 30 |
| Identity and inverses | 8 | 3 | 4 | 12 | 1 | 28 |
| Form a group, or not | 0 | 3 | 10 | 0 | 9 | 22 |
| Order, period, group language | 0 | 5 | 4 | 0 | 1 | 10 |
| Subgroups | 0 | 8 | 9 | 0 | 10 | 27 |
| Lagrange | 0 | 4 | 2 | 0 | 10 | 16 |
| Cyclic groups and generators | 0 | 7 | 9 | 0 | 8 | 24 |
| Symmetry and other named groups | 0 | 6 | 4 | 0 | 4 | 14 |
| Isomorphism | 0 | 3 | 9 | 0 | 17 | 29 |
| Recall or outside the specification | 1 | 0 | 0 | 1 | 1 | 3 |
| **All** | **38** | **42** | **64** | **51** | **63** | **258** |

## 2. Scope

### 2.1 Specification clauses, with where each appears

Clause wording: A level 7367 v1.1 printed pp.31-32; AS 7366 v1.2 printed pp.23-24. The clauses that exam entries and textbook rows are filed under are judgements (J).

| Clause | Content (in our words) | AS | Exam entries using it | Entries | Textbook rows using it |
|---|---|---|---|---:|---:|
| DG1 | Binary operations, modular arithmetic, matrix multiplication | yes | C-5, C-7, C-8, C-9, C-10, C-11, C-12, C-13, C-14, C-16, C-17, C-18, C-20, C-21, C-22, C-23, C-25, C-26 | 18 | 41 |
| DG2 | Commutativity, with proof | yes | C-6, C-9, C-11, C-13, C-15, C-16, C-18, C-20 | 8 | 27 |
| DG3 | Associativity, with proof | yes | C-6, C-8, C-9, C-13, C-15, C-18, C-20, C-24, C-26 | 9 | 33 |
| DG4 | Construct a Cayley table | yes | C-3, C-5, C-8, C-9, C-11, C-12, C-14, C-17, C-19, C-20, C-22 | 11 | 47 |
| DG5 | Identity, with proof of existence | yes | C-2, C-4, C-5, C-9, C-11, C-13, C-14, C-16, C-17, C-26 | 10 | 49 |
| DG6 | Find inverses | yes | C-2, C-4, C-5, C-8, C-9, C-10, C-12, C-17, C-19, C-26 | 10 | 51 |
| DG7 | Language of groups | no | C-1, C-8, C-10, C-12, C-16, C-19, C-21, C-26 | 8 | 44 |
| DG8 | Group axioms, Cayley tables | no | C-3, C-7, C-8, C-12, C-16, C-26 | 6 | 35 |
| DG9 | Finite and infinite groups; symmetry, cyclic, abelian | no | C-3, C-8, C-10, C-12, C-16, C-19, C-21 | 7 | 62 |
| DG10 | Lagrange | no | C-1, C-8, C-10, C-12, C-21 | 5 | 25 |
| DG11 | Generators | no | C-8, C-10, C-12, C-16, C-21, C-25, C-26 | 7 | 29 |
| DG12 | Isomorphism, groups of finite order | no | C-8, C-10, C-12, C-19, C-21, C-26 | 6 | 39 |

An exam entry is listed under DG1 when its work uses modular arithmetic or matrix multiplication (every entry uses a binary operation of some kind).

Three textbook rows carry no DG code (C7 recall, O15 and O31 explorations).

### 2.2 Edges of the specification (J unless a page is given)

| Item | Position |
|---|---|
| Inverses (DG6) | **AS**: listed in the AS specification (p.24). C7 badges them second year (C7 pp.1, 8-12); that badge is not followed here. |
| Modular arithmetic, matrix multiplication | AS and A level: named in DG1. |
| Closure | Named only in DG8, as a group axiom (A level). O15's definition of binary operation includes it (p468); H7 (p106), C7 (p2) and O31 (p941) keep it separate. The AS specification does not name closure. |
| Self-inverse | Not named. C-9 defines it in the question; C-5 (AS) uses it without defining it. |
| The word "group" at AS | C-4 calls its set and operation a group but asks only for identity and inverse, which are DG5 and DG6. For an AS version, say the set S under ◊, not the group G. |
| Infinite groups and subgroups | In scope at A level (DG9). |
| Isomorphism of infinite groups | Outside DG12, which says finite order. Textbook rows: H7 Ex7.6 Q2, Q3; O31 Ex31.3B Q8. No exam entry. |
| Non-abelian, dihedral, coset | Not named in any clause. A non-abelian group of order 6 is examined (C-19), and its scheme accepts "dihedral". |
| Permutation groups | Not named (O31 pp.940-941; H7 Ex7.6 Q8). |
| Proof of Lagrange, cosets | C8 p9 calls this beyond its chapter. |
| Classification of groups of order 4 and 6 | Printed as results (H7 pp.114, 119, 121; C8 p10); not a listed statement. |
| Products of subgroups, number-theory proofs | H7 Ex7.5 Q4, Q6: beyond the listed content. |
| Orthogonal group O₂, Rubik's cube group, automorphisms, isomorphism theorems, Chinese remainder theorem, check digits | Enrichment (O31 pp.945, 950, 958; O15 p479). |

### 2.3 Level of exam entries (J)

The pack prints no series, year or level. An entry is called AS when every part can be done with DG1 to DG6.

- **AS (15 entries, 61 marks):** C-2, C-4, C-5, C-6, C-9, C-11, C-13, C-14, C-15, C-17, C-18, C-20, C-22, C-23, C-24. C-17(b) is in effect an isomorphism argument but can be done with identity and inverses, as the question directs.
- **A level (11 entries, 74 marks):** C-1, C-3, C-7, C-8, C-10, C-12, C-16, C-19, C-21, C-25, C-26. Some have parts that need only AS skills, such as C-8(b)(i) and (b)(ii). C-8(a) is not one: the associativity test is AS, but its last mark needs the conclusion that the set is not a group, which is DG8.

## 3. Vocabulary and notation

| Term | Meaning as used here | Other forms in the sources |
|---|---|---|
| Binary operation | A rule combining an ordered pair of elements | "rule that assigns x∗y" (H7 p106); "function" with two inputs whose result is in the set (O15 p468); "two inputs and one output" (C7 p2) |
| Closed, closure | Every result is in the set | |
| Commutative | a∗b = b∗a for all a, b | a commutative group is **abelian** |
| Associative | (a∗b)∗c = a∗(b∗c) for all a, b, c | |
| Identity, identity element | e∗a = a∗e = a for all a | written e, or as 0, 1, a pair such as (0, 1) (C-4), a matrix (C-11: B), or a table element (C-17: c) |
| Inverse | b with a∗b = b∗a = e | a⁻¹ |
| Self-inverse | a∗a = e | |
| Cayley table | Table of a∗b over a finite set | combination table (H7 p108) |
| Modulo, residue, congruent | ≡, (mod n) | clock arithmetic (C7 p3); +ₙ, ×ₙ; least residue 0 ≤ a < n |
| Group, axioms | Section 2.8 of the roadmap | written (G, ∗), (C, +₄), (⟨10⟩, ×₁₃), ({1, 2, 3, 4}, ×₅) |
| Order of a group | Number of elements | n(G) (H7 p110) |
| Period of an element | Smallest positive n with xⁿ = e; there may be none (infinite period), as for 1 in (ℤ, +) (J) | "order" of an element (H7 p112; O31 p942) |
| Subgroup; trivial; non-trivial; proper; improper | Roadmap section 2.10 | improper = the group itself (C8 p5) |
| Generator, cyclic | One element produces all the others | ⟨g⟩, `<g>`, ⟨g, ∗⟩ (H7 p112) |
| Symmetry group | Symmetries of a shape under "followed by" | Dₙ, "dihedral", for a regular n-gon (H7 p114; O31 p943); Cₙ for its rotations |
| Klein four-group | The non-cyclic group of order 4 | V (H7 p114) |
| Isomorphic | Same structure | ≅ |
| Number sets | ℕ, ℤ, ℤ⁺, ℤ⁻, ℚ, ℝ | ℕ starts at 1 (O15 p468); ℤₙ with addition (H7) |

**Operation symbols.** The exam invents a new symbol for most questions: ∗ (C-2, C-3, C-9(a)(ii), C-12, C-15, C-16(a), C-26), ◊ (C-4), ∇ (C-6), ♦ (C-9), ⊗ (C-10, C-23), ⊕ (C-13), ⊙ (C-17), ▲ (C-19), • (C-20), Δ (C-24), and ×ₙ, +ₙ. The books add others (∘, ■, ◇, ★, #, @, and a small caret, written ∧ here). A symbol means only what the question says (C7 p2).

**Symmetry labels differ by book.** C8: O, P, Q, R (rotations), W, X, Y, Z (reflections of a square). H7: I, P, Q, U, V, W (triangle); I, R, H, S, X, Y, A, B (square). O31: r₀, r₁, r₂, m₁, m₂, m₃.

## 4. Facts and formulas, with where printed

No formula sheet is among the sources, so whether any of these is supplied in an exam was **not checked**. The exam questions print the definition of any unfamiliar operation.

| Fact | Where printed | Variants and conditions |
|---|---|---|
| Commutative: a∗b = b∗a for all a, b | C7 p4; H7 p107; O15 p468 | |
| Associative: (a∗b)∗c = a∗(b∗c) for all a, b, c | C7 p5; H7 p107; O15 p469 | O15 omits "for all" (O15-D3) |
| Identity: e∗a = a∗e = a | C7 p7; H7 p108; O15 p469; C8 p3 | two-sided; in the set |
| The identity is unique | O15 p469 (with proof); H7 p110 | |
| Inverse: a∗b = b∗a = e | C7 p8; H7 p108; O15 p469 | unique in a group (H7 p110) |
| Self-inverse: a⁻¹ = a | C7 p8; O15 p469 | |
| Residue of x mod N is in {0, …, N − 1} | C7 p3; O15 p475 | |
| a ≡ b, c ≡ d gives a + c ≡ b + d, a − c ≡ b − d, ac ≡ bd (mod n) | O15 pp.474-475 (powers on p475) | integers; no division rule |
| Table: row a, column b gives a∗b | C7 p7; O15 p471 | composition order differs by book (roadmap 2.5) |
| Each element once in every row and column of a group table | C8 p4; H7 p111 | necessary, not sufficient (J) |
| Group axioms | C8 p3; H7 p110; O31 p941 | H7, O31 require a non-empty set |
| Abelian | C8 p3; H7 p110; O31 p942 | table symmetric (O31 p942) |
| Order of a group; period of an element | C8 pp.3-4; H7 pp.110, 112; O31 p942 | period: smallest **positive** n (C8), and an element of an infinite group may have none (J); H7 and O31 misprint "non-negative" |
| Subgroup test | C8 p4; O31 p946; H7 p116 | {e} is proper in C8, H7, O31 when G has more than one element |
| Symmetry group of a regular n-gon has order 2n | C8 p5; H7 p114; O31 p943 | rotations alone form Cₙ (C8 pp.6-7); H7 p121 omits "regular" |
| Lagrange: a subgroup's order divides the order of a finite group | C8 p9; H7 p117; O31 p948 | converse false (H7 p117); period divides order (H7 p117; O31 p948) |
| No proper non-trivial subgroup means cyclic of prime order | C8 p7 | for a non-trivial group |
| Generator; cyclic group | C8 pp.6, 9; H7 p112; O31 p943 | H7: gⁿ = e and no smaller power, n the order; key point 8 (p121) drops "no smaller". These forms are for finite order; an infinite cyclic group needs all integer powers (J) |
| Order 4: cyclic or Klein | H7 pp.114, 119; C8 p10 | |
| Order 6: cyclic or D₃ | H7 pp.119, 121 | |
| Every group of prime order is cyclic | C8 p10 | |
| Cyclic groups of the same order are isomorphic | H7 p119 | |
| Isomorphism: one-to-one and preserves the operation | O31 p951; C8 p10 and H7 p118 ("same structure") | DG12: finite order |
| An isomorphism keeps abelian-ness, periods and subgroup orders | H7 p118 | |

Results used in the exam and worked out here rather than printed in a book (J; checked by script): under a + b + c (mod n) the identity is −c and the inverse of a is −a − 2c; under a + b + kab the identity is 0 and the inverse is −a/(1 + ka) when 1 + ka ≠ 0 (C-2 is k = −2).

## 5. Question styles in textbook worked examples and exercises

Each row names a style and examples of it; [cases.md](cases.md) has every row.

| Style | Examples |
|---|---|
| Is this a binary operation; is the set closed | C7 WE7.1-7.5; H7 E7.1; O15 Ex15.1A Q1-Q5, Check Q1, Assessment Q9 |
| Calculate with modular arithmetic | O15 E1 p475, Ex15.2A Q1-Q3, Check Q6, Assessment Q2 |
| Context for modular arithmetic | H7 Ex7.1 Q6, Ex7.3 Q5 |
| Prove or disprove commutativity | C7 WE7.6, Ex7A Q2, Q4, Q5; O15 E2, Ex15.1A Q6, Q8 |
| Prove associativity from a formula | C7 WE7.7; H7 Ex7.1 Q1, Q2; O15 E3 |
| Disprove associativity | C7 Ex7A Q3, Q6(c), Q7(b); H7 Ex7.1 Q4, Q10; O31 Ex31.1A Q3; O15 Assessment Q7 |
| Unknown parameter in the operation | C7 Ex7A Q8 |
| Complete a table from a rule | C7 WE7.8, Ex7B Q3-Q5; H7 E7.4, Ex7.1 Q3; O15 Ex15.2B Q1-Q2, Q4-Q5, Assessment Q6 |
| Complete a table from properties alone | C7 mixed practice Q9, Q10; C8 mixed practice Q12; H7 opening prompt |
| Read identity and inverses from a table | C8 recap Q1; O15 E5, Ex15.1B Q1, Check Q5, Assessment Q5; O31 Assessment Q1 |
| Find identity and inverses from a formula | C7 Ex7B Q1-Q2; C8 mixed practice Q7; O15 Ex15.1A Q7 |
| Show there is no identity; one-sided identities | C7 WE7.9, Ex7B Q8; H7 Ex7.1 Q10; O15 Assessment Q7 |
| Matrices under multiplication as a set with a table | C7 Ex7B Q7; O15 Ex15.1B Q4-Q6 (Q6 tabulates the transformations its matrices stand for), Check Q8, Assessment Q8, Q10 |
| Show or disprove that something is a group | C8 WE8.1; H7 E7.5, Ex7.2 Q3-Q5, Q7; O31 Ex31.1A Q1-Q5, Q7, Assessment Q5, Q7 |
| General proofs about groups | H7 Ex7.2 Q1, Q2, Q6, Ex7.3 Q1, Q3 |
| Orders and periods | C8 WE8.2, Ex8A Q3-Q4; H7 E7.6; O31 Ex31.1A Q6 |
| Find or test subgroups | C8 WE8.3, WE8.4, WE8.6; H7 E7.9, Ex7.5 Q1-Q3; O31 E1-E2 pp.946-947, Ex31.2A |
| Apply Lagrange | C8 WE8.8, Ex8B Q1; O31 Ex31.2B Q1-Q8, Assessment Q2 |
| Generators and cyclic groups | C8 WE8.9, WE8.10; H7 E7.7, Ex7.3 Q4; O31 Ex31.1B Q2, Q4-Q7, Assessment Q4 |
| Build a symmetry group | C8 WE8.5, Ex8A Q8, Ex8B Q4, mixed practice Q5; H7 Ex7.4 Q1; O31 E2 p943, Ex31.1B Q1, Q3 |
| Show isomorphic or not | C8 WE8.11; H7 E7.10, Ex7.6; O31 E1-E3 pp.951-954, Ex31.3A, Ex31.3B |
| Judge a named person's claim | H7 Ex7.1 Q8; O31 Ex31.1A Q3, Ex31.1B Q2, Q3, Q5, Ex31.2B Q6, Ex31.3B Q3, Q4, Assessment Q6 |

## 6. Exam chains counted across every entry

### 6.1 Families (J grouping; each of the 26 entries is in exactly one)

| Family | Entries | Number | AS / A level |
|---|---|---:|---|
| F1 Prove or disprove a property from a formula | C-2, C-4, C-6, C-13, C-15, C-24 | 6 | all AS |
| F2 Build a table, then use it | C-5, C-9, C-11, C-14, C-20 | 5 | all AS |
| F3 Use a given or part-given table | C-3, C-17, C-22 | 3 | C-3 A level; C-17, C-22 AS |
| F4 One-mark fact about an operation | C-18, C-23 | 2 | AS |
| F5 Is it a group? then more | C-7, C-16, C-26 | 3 | A level |
| F6 Structure of a group, many parts | C-8, C-10, C-12, C-19, C-21 | 5 | A level |
| F7 One-mark group fact | C-1, C-25 | 2 | A level |
| **All** | | **26** | 15 AS, 11 A level |

### 6.2 Every entry's chain, part by part

| Entry | Marks | Parts in order |
|---|---:|---|
| C-1 | 1 | choose the order of a proper non-trivial subgroup |
| C-2 | 4 | show identity → find inverse |
| C-3 | 1 | choose the completed table of an abelian group |
| C-4 | 5 | prove identity → find inverse (pairs) |
| C-5 | 4 | complete table mod 5 → state identity → state self-inverses |
| C-6 | 5 | decide commutative → prove associative |
| C-7 | 1 | choose which set and operation is a group |
| C-8 | 12 | disprove group (associativity) → complete table → state an inverse → possible orders of proper subgroups → list them → name an isomorphic group |
| C-9 | 7 | state identity → find self-inverses → complete commutative table → prove not associative |
| C-10 | 9 | show cyclic → name isomorphic polygon group → find an inverse → decide isomorphic or not → judge a Lagrange claim |
| C-11 | 5 | complete matrix table → explain identity → judge commutativity claim |
| C-12 | 8 | number of subgroups → name "generator" → name isomorphic group → inverse of gʳ → explain closure → complete table |
| C-13 | 6 | show commutative → decide associative → find k so that 3 is an identity |
| C-14 | 4 | construct table → state identity |
| C-15 | 5 | prove commutative → prove not associative |
| C-16 | 11 | state group conditions → explain abelian → find order → state and prove identity → list proper non-trivial subgroups |
| C-17 | 6 | prove identity exists → state an inverse → show a claim (×₄) is wrong |
| C-18 | 1 | choose the properties of matrix multiplication |
| C-19 | 8 | state order → prove an element self-inverse → complete table → name isomorphic group |
| C-20 | 5 | complete table mod 4 → complete a commutative table → decide associative |
| C-21 | 12 | prove a generator → show isomorphic → explain no subgroup of order 3 → list all subgroups |
| C-22 | 1 | choose the operations a part table could show |
| C-23 | 1 | solve an equation under a modular operation |
| C-24 | 2 | disprove a claim of associativity |
| C-25 | 1 | choose a generator |
| C-26 | 10 | show a group → list proper subgroups → decide isomorphic |

### 6.3 Demands across families (J tags; an entry can carry several)

| Demand | Entries | Number |
|---|---|---:|
| Build or complete a Cayley table | C-5, C-8, C-9, C-11, C-12, C-14, C-19, C-20 | 8 |
| Read or choose a given table | C-3, C-17, C-22 | 3 |
| State, show or find the identity, or use it to find an unknown | C-2, C-4, C-5, C-9, C-11, C-13, C-14, C-16, C-17, C-26 | 10 |
| Inverses or self-inverses | C-2, C-4, C-5, C-8, C-9, C-10, C-12, C-17, C-19, C-26 | 10 |
| Commutativity asked (prove, decide, judge or explain with it) | C-6, C-11, C-13, C-15, C-16, C-18 | 6 |
| Prove associativity holds | C-6, C-13, C-26 | 3 |
| Disprove associativity | C-8, C-9, C-15, C-20, C-24 | 5 |
| Closure asked or stated | C-12, C-16, C-26 | 3 |
| Decide or show group, or state the axioms | C-7, C-8, C-16, C-26 | 4 |
| List subgroups | C-8, C-16, C-21, C-26 | 4 |
| Lagrange | C-1, C-8, C-10, C-12, C-21 | 5 |
| Generator or cyclic asked | C-10, C-12, C-21, C-25 | 4 |
| Isomorphism (name, show or decide) | C-8, C-10, C-12, C-19, C-21, C-26 | 6 |
| Judge or disprove a claim | C-10, C-11, C-17, C-24 | 4 |
| Choose-the-answer (one mark) | C-1, C-3, C-7, C-18, C-22, C-23, C-25 | 7 |

C-3, C-9, C-17 and C-20 also give commutativity as a property to use; they are not tagged for that.

## 7. Diagrams and representations

**Cayley table**, the main representation:

| Form | Where |
|---|---|
| Blank grid with headings printed, operation symbol in the corner | C-5, C-20(a) |
| Blank grid with no headings | C-14; C-12(d)(ii) (only the symbol) |
| Partly filled, to complete | C-8, C-9, C-11, C-19, C-20(b) |
| Shaded missing cells, four completed versions to choose from | C-3 |
| Finished table to read, sometimes two "Figures" to compare | C-17 |
| Small part table with empty cells | C-22 |
| Composition table labelled "first" and "second" | O31 p940 |
| Templates of cyclic patterns in different letters | H7 p112 (Tables 7.3-7.5) |
| Two rectangles of entries taken from a large table | H7 Ex7.2 Q6 |

**Other representations in the books** (no exam entry has a geometric diagram):

| Representation | Where |
|---|---|
| Square with lettered corners and mirror lines; small squares showing each image | C8 p5-6; H7 p116 |
| Triangle with lettered vertices or axes | H7 p114; O31 p943 |
| Rectangle; five-pointed star | C8 p13 (Ex8B Q4); p15 (mixed practice Q5) |
| Polygons joined along an edge | C7 p3 |
| Clock face; grid of residues in columns | O15 p474 |
| Empty 3 × 3 Latin square | H7 p106 |
| Two-row permutation notation | O31 p940; H7 p120 |
| Mapping of elements written with arrows or in two columns | C8 pp.11-12; O31 pp.951-953 |

**Operations are given** as a formula, a rule in words (C7 Ex7A Q1; C-24's min), a table, a set of matrices, composition of transformations or functions, or defining relations between elements (C-19).

## 8. Errors and pitfalls

### 8.1 From examiner reports (C-1 to C-13 and C-20 to C-23; there is no report for C-14 to C-19 or C-24 to C-26)

| Error | Entry |
|---|---|
| Identity checked on one side only, or no conclusion | C-2(a), C-4(a), C-11(b) |
| Wrong identity used | C-10(b)(i) |
| Inverse taken to be 1/a | C-2(b) |
| Algebra slips when solving | C-4(b), C-13(b) |
| Not reducing, wrong modular operation, arithmetic | C-5(a), C-8(b)(i), C-12(d)(ii), C-20(a) |
| One self-inverse missed, or extra ones claimed | C-5(c), C-9(a)(ii) |
| Too little working, poor notation or incomplete argument | C-6, C-13(a) |
| Associativity test not understood | C-13(a)(ii) |
| Bracket expansions wrong, or commutativity tested instead of associativity | C-8(a) |
| Failed axiom not linked to "not a group" | C-8(a) |
| Two expressions evaluated but the argument not completed | C-9(b)(ii) |
| Two expressions evaluated but not stated to differ | C-20(b)(ii) |
| Symmetric table taken to mean associative | C-20(b)(ii) |
| Proper confused with non-trivial | C-8(c)(i) |
| Lagrange not named or not explained; group order not stated | C-8(c)(i), C-12(a), C-21(b)(i) |
| Loose wording with no mention of order ("the subgroup must divide the group") | C-21(b)(i) |
| Lagrange believed to count subgroups | C-10(c) |
| Subgroups in the wrong form, extra ones, trivial one or whole group missing | C-8(c)(ii), C-21(b)(ii) |
| Triangle symmetries named for a cyclic group of order 6 | C-8(c)(iii) |
| Full symmetry group of the square named for a cyclic group of order 4 | C-10(a)(ii) |
| "Abelian" given as a group isomorphic to one of prime order | C-12(b)(ii) |
| "Cyclic" claimed from a full table with no argument; no concluding statement | C-10(a)(i) |
| Powers found but not said why this makes a generator | C-21(a)(i) |
| Isomorphism claimed with a wrong mapping | C-10(b)(ii) |
| Mapping not said to be one-to-one and structure preserving | C-21(a)(ii) |
| General definition of closure instead of applying it | C-12(d)(i) |
| No final judgement on the claim | C-11(c) |

### 8.2 Warnings the books give

| Warning | Where |
|---|---|
| The same symbol means different things in different questions | C7 p2 |
| Adding mod N is adding and then reducing | C7 p4 |
| Row and column order matters if not commutative | C7 p7 |
| A repeated element in a row or column shows a table error (group tables) | C8 p4 |
| Lagrange does not promise a subgroup of each factor order | C8 p9 |
| Division is not a binary operation on ℤ | H7 p106 |
| Test associativity last | H7 p110 |
| Definitions of proper and trivial differ between books | H7 p116 |
| Associativity may be asserted for ordinary and modular addition and multiplication and for composition of functions; otherwise prove it | H7 p111 |
| One counter-example disproves commutativity | O15 p468 |
| An identity must work on both sides | O15 p470 |
| One counter-example is enough to show a condition fails | O31 p947 |
| The matching between isomorphic groups need not be unique | O31 p952 |

## 9. Printed defects and source conflicts

### 9.1 Textbook defects that affect the mathematics

| Code | Where | Defect |
|---|---|---|
| C7-D3 | C7 Ex7A Q8(c) p6 | Asks to prove associative an operation that is not: (1∗1)∗0 = 0, 1∗(1∗0) = 2 |
| C8-D5 | C8 Ex8B Q5(b) p13 | Ambiguous: a cyclic group of order 4 is to be matched with "one of the groups" of Q4. The rectangle's group (Klein) cannot match; only the cyclic group mentioned in Q4(b) could (J) |
| O31-D2 | O31 E3 p949 | {0, 1, 5} called a subgroup under +₆; it is not closed |
| H7-D1, O31-D1 | H7 pp.112, 121; O31 pp.942, 955 | Period "smallest non-negative n"; must be positive |
| C8-D2 | C8 WE8.9 pp.9-10 | Faulty proof of a true result |
| O15-D7 | O15 Example 5 p472 | Working says c∗d = d; the table gives c∗d = c |
| O31-D12 | O31 pp.954, 956 | Three tests for non-isomorphism stated as necessary; they are only sufficient |
| H7-D7 | H7 p117 | Positive powers said to give a subgroup in infinite groups too |
| H7-D8 | H7 p121 | Order 2n stated for any n-sided polygon; it needs "regular" |
| H7-D2 | H7 Table 7.6 p113 | One entry printed −1 for −i |
| O15-D5 | O15 Check Q5 p478 | One table entry breaks the pattern |
| C7-D4 | C7 p5 | "Commutative" printed where "associative" is meant |
| C7-D2 | C7 p4 | "positive integer k" should be any integer |
| H7-D3 | H7 E7.10 p119 | Isomorphism concluded from a one-to-one matching alone (the printed tables are in matching order) |

The other printed defects (C7-D1, D5, S1; C8-D1, D3, D4, D6-D10; H7-D5, D6; O15-D1-D4, D6; O31-D3-D11, D13) are described in [books-notes.md](books-notes.md).

One further point, beyond the specification (J): C8 p9 says a group of order 12 might or might not have subgroups of orders 2, 3, 4 and 6. By results outside this course, those of orders 2, 3 and 4 always exist; only 6 can be missing. Nothing in DG depends on it.

### 9.2 Exam pack defects

| Entry | Defect |
|---|---|
| C-4(b) | The scheme's typical solution divides by b, so does not cover b = 0 (the final formula still holds) |
| C-6 | The scheme says the properties hold "on P"; the set is the reals |
| C-10(a)(ii) | "Group of symmetries" of a polygon, but only a rotation group fits (J) |
| C-21(a)(i) | Two scheme rows are worded identically |
| C-21(b)(ii) | The scheme lists the group as {1, −1, i, −1}; the last element should be −i |
| C-24 | The definition of min is set out without a brace or spacing |
| C-26(c) | The scheme concludes isomorphism from a one-to-one mapping alone (the same fault as H7-D3 in a textbook), and speaks of "the generator" of a group that has two |

### 9.3 Conflicts the sources leave open

| Matter | Conflict |
|---|---|
| Closure in "binary operation" | O15 includes it; H7, C7, O31 do not |
| Composition order in a table | Row then column in C8 and O15; column first in H7 and O31 |
| Inverses at AS | C7 says second year; the AS specification includes them |
| Period or order of an element | C8 says period; H7 and O31 "period (or order)" |
| Proper subgroup | All three group chapters and the schemes count {e} (G having more than one element); H7 warns that other books differ |
| Saying a matching preserves the operation | The C-21 scheme and report look for more than a one-to-one matching; the C-26(c) scheme gives all 3 marks for a generator, a one-to-one matching and a conclusion, with no preservation statement |

## 10. Limits

- One current pack only; no legacy pack. It prints no series, year or level, so frequency by paper or by year cannot be given.
- Exam counts are of a collection of exam-style questions, not of all papers set.
- Textbook rows and all clause, level and family labels are judgements.
- Whether any result is on a formula sheet was not checked.
- See [coverage.md](coverage.md) for what was read and checked.
