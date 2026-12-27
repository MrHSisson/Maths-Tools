# DG textbook cases

Status: two audit rounds, a chain check and a changed-lines check found no blocker (its four small fixes were not rechecked). A later Codex audit found three blockers and five discrepancies; a fresh agent checked those fixes with no blocker left. Not independently approved.

Sources: C7 (Cambridge ch.7, 12 pages), C8 (Cambridge ch.8, 16 pages), H7 (Hodder ch.7, printed pp.106-121), O15 (Oxford ch.15, printed pp.467-482), O31 (Oxford ch.31, printed pp.939-960). All 82 pages of the five extracts were viewed as images. C7 and C8 page numbers are PDF pages; the others are printed pages. No extract prints answers to its exercises: for exercise rows the last column is this pass's own result, and for worked examples it records the check of the printed solution. Finite tables, sets and matrix sets were checked by script; infinite cases by hand argument. Defect codes are listed in books-notes.md. Textbook questions carry no marks (marks printed by a book are not recorded).

The grouping is a judgement (J). Each worked example, exercise question, review or assessment question, activity and discussion prompt has one row, placed under its main ask; other asks are listed in the same row. A few worked demonstrations in running text also have a row. No rows are merged.

## Counts per book

| Group | C7 | C8 | H7 | O15 | O31 | All |
|---|---|---|---|---|---|---|
| Binary operations, closure and modular arithmetic (DG1) | 9 | 0 | 3 | 15 | 0 | 27 |
| Commutativity and associativity (DG2, DG3) | 13 | 1 | 6 | 8 | 0 | 28 |
| Cayley tables: build, read or complete (DG4) | 7 | 2 | 4 | 15 | 2 | 30 |
| Identity and inverses (DG5, DG6) | 8 | 3 | 4 | 12 | 1 | 28 |
| Show or disprove that a set and operation form a group (DG8) | 0 | 3 | 10 | 0 | 9 | 22 |
| Order, period and other group language (DG7) | 0 | 5 | 4 | 0 | 1 | 10 |
| Subgroups (DG7, DG9) | 0 | 8 | 9 | 0 | 10 | 27 |
| Lagrange's theorem (DG10) | 0 | 4 | 2 | 0 | 10 | 16 |
| Cyclic groups and generators (DG11) | 0 | 7 | 9 | 0 | 8 | 24 |
| Symmetry and other named groups (DG9) | 0 | 6 | 4 | 0 | 4 | 14 |
| Isomorphism (DG12) | 0 | 3 | 9 | 0 | 17 | 29 |
| Recall or outside the specification | 1 | 0 | 0 | 1 | 1 | 3 |
| **Total** | 38 | 42 | 64 | 51 | 63 | 258 |

## Rows carrying each specification code

A row that uses several codes counts once under each, so this table adds to more than the number of rows.

| Code | C7 | C8 | H7 | O15 | O31 | All |
|---|---|---|---|---|---|---|
| DG1 | 11 | 0 | 7 | 21 | 2 | 41 |
| DG2 | 12 | 2 | 5 | 8 | 0 | 27 |
| DG3 | 10 | 2 | 8 | 9 | 4 | 33 |
| DG4 | 8 | 3 | 12 | 16 | 8 | 47 |
| DG5 | 7 | 2 | 5 | 24 | 11 | 49 |
| DG6 | 8 | 3 | 7 | 25 | 8 | 51 |
| DG7 | 0 | 10 | 12 | 0 | 22 | 44 |
| DG8 | 0 | 7 | 13 | 0 | 15 | 35 |
| DG9 | 0 | 15 | 24 | 0 | 23 | 62 |
| DG10 | 0 | 8 | 3 | 0 | 14 | 25 |
| DG11 | 0 | 9 | 8 | 0 | 12 | 29 |
| DG12 | 0 | 7 | 12 | 0 | 20 | 39 |
| No DG code | 1 | 0 | 0 | 1 | 1 | 3 |

## Binary operations, closure and modular arithmetic (DG1)

Rows: C7 9, C8 0, H7 3, O15 15, O31 0 (total 27).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C7 Before you start Q2 p1 | DG1 | Two 2×2 matrices | a sum; b product | - | Matrix recall | (13 2; -3 3); (36 10; -12 -1) |
| C7 WE7.1 p2 | DG1 | Six expressions in x, y, z, positive integers | Which are binary operations | Two inputs, one output | x^2 and x^2+y^2+z^2 rejected for input count, not closure | Agrees (J: x^2 read as a one-input rule) |
| C7 WE7.2 p2-3 | DG1 | + - × ÷ | Which are closed on Z+ | Closure = output in the set | Counterexample for - and ÷ | Agrees |
| C7 WE7.3 p3 | DG1 | Unit-edge polygons &lt;N>; join along one edge | <3>⊕<4>; &lt;x>⊕&lt;y>; closed? | Not along more than one edge | Non-numerical set | &lt;x>⊕&lt;y> = &lt;x+y-2> as printed; ignores edges that become collinear (C7-D1) |
| C7 WE7.4 p3 | DG1 | Matrices (k 0; 0 1), k real | Closed under addition? multiplication? | - | Form of the result | Addition no (corner becomes 2); multiplication yes. Agrees |
| C7 WE7.5 p4 | DG1 | Modulus N >= 2 | Show +_N and ×_N are closed | - | General proof by x = kN + a | Result true; printed "positive integer k" wrong (C7-D2) |
| C7 Ex7A Q1 p6 | DG1 | {a,b,c}: equal inputs give itself, unequal give the third | a∧c | - | Rule in words | b |
| C7 MP1 p11 | DG1 | x⊕y = (4x+3y) mod 5 | 2⊕4 (choice) | - | - | 0 (A) |
| C7 MP2 p11 | DG1 | Table on {0,1,2,3} | (1∧2)∧3 (choice) | - | - | 3 (D) |
| H7 E7.1 p107 | DG1 | abs(x-y) on R; + on Z-; x/(1-y) on R; scalar product in 2D | Binary operation? closed? | Defined for every pair | Separates "not a binary operation" from "not closed" | yes/yes; yes/yes; not binary; binary, not closed. Agrees |
| H7 Ex7.1 Q6 p109 | DG1 | Day of week, train time, 14-digit number | Answer and link to modular arithmetic | - | Context | Wednesday; 03:17; no (ends in 3) |
| H7 Ex7.1 Q7 p110 | DG1 | Two congruence implications mod 12 | Prove or disprove | - | Division is not allowed | (i) true; (ii) false, x = 6, y = 0 |
| O15 E1 p468 | DG1 | a-b; a/b on Z | Which are binary operations | Book's definition includes closure | a/b fails | Agrees |
| O15 Ex15.1A Q1 p470 | DG1 | a-b, a×b on N | Binary operation? | N starts at 1 | - | no; yes |
| O15 Ex15.1A Q2 p470 | DG1 | a-b, a/(b^2+1) on Z | Binary operation? | - | - | yes; no |
| O15 Ex15.1A Q3 p470 | DG1 | max, 2a+b on Z+ | Binary operation? | - | - | both yes |
| O15 Ex15.1A Q4 p470 | DG1 | a^b, a/b on Q | Binary operation? | - | - | neither (2^(1/2), division by 0) |
| O15 Ex15.1A Q5 p470 | DG1 | a/2+b, 3a-7b on even integers | Binary operation? | - | - | no (a = 2, b = 0 gives 1); yes |
| O15 E1 p475 | DG1 | Sum, product, sixth power mod 10 | Calculate | Reduce first | - | 7, 2, 4. Agrees |
| O15 Ex15.2A Q1 p475 | DG1 | Eight numbers, some negative | Least residue | 0 <= a < n | - | 1,5,3,0,1,3,0,9 |
| O15 Ex15.2A Q2 p475 | DG1 | Eight sums, differences, products | Evaluate mod n | - | Negative results | 1,1,2,3,4,5,8,4 |
| O15 Ex15.2A Q3 p475 | DG1 | Six large powers | Reduce with a^k rule | - | - | 1,1,2,0,1,5 |
| O15 Check and review Q1 p477 | DG1 | Four expressions | Binary operation? | - | - | a yes; b no (b = 1 gives 0); c yes; d no |
| O15 Check and review Q6 p478 | DG1 | Four modular calculations | Evaluate | - | Negative factor | 1, 2, 6, 2 |
| O15 Assessment Q2 p480 | DG1 | Four expressions | Reduce mod 10 | - | - | 0, 4, 2, 1 |
| O15 Assessment Q3 p480 | DG1, DG5, DG3 | a^b | binary on Q, R, N; no identity on N; associative? | - | Right identity 1 only | no, no, yes; none; no |
| O15 Assessment Q9 p481 | DG1 | 2a-b on odd integers | Prove it is a binary operation | - | General proof | 2a even minus odd is odd |

## Commutativity and associativity (DG2, DG3)

Rows: C7 13, C8 1, H7 6, O15 8, O31 0 (total 28).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C7 WE7.6 p4 | DG2 | Matrices (k 0; 0 1) | Prove multiplication commutative | Real commutativity may be quoted | Special matrix form | Agrees |
| C7 WE7.7 p5 | DG3 | Polygon operation of WE7.3 | Prove associative | Real associativity may be quoted | Both bracketings reduce to &lt;x+y+z-4> | Agrees |
| C7 Ex7A Q2 p6 | DG2 | Same operation | Commutative? | - | - | Yes |
| C7 Ex7A Q3 p6 | DG3 | Same operation | Show not associative using a∧b∧c | - | Counterexample with three different letters | (a∧b)∧c = c, a∧(b∧c) = a |
| C7 Ex7A Q4 p6 | DG2 | Subtraction mod 3 | Show not commutative | - | Counterexample | 1-2 = 2, 2-1 = 1 |
| C7 Ex7A Q5 p6 | DG1, DG2 | Matrices (0 a; a 2a) | a closed under +; b commutative | a real | General proof | Sum is (0 a+b; a+b 2(a+b)); commutes |
| C7 Ex7A Q6 p6 | DG3 | x#y = (x+2y) mod 4 on {0,1,2,3} | a (2#1)#2, 2#(1#2); b prove (a#b)#0 = a#(b#0); c not associative | - | The test values in a agree, so a different counterexample is needed for c | a both 0; b both a+2b; c (0#0)#1 = 2, 0#(0#1) = 0 |
| C7 Ex7A Q7 p6 | DG2, DG3 | x@y = max - min (0 if equal), integers | a commutative; b not associative | - | It is the absolute difference | (1@2)@3 = 2, 1@(2@3) = 0 |
| C7 Ex7A Q8 p6 | DG2, DG3 | x\*y = (x^2 + k y^2) mod 4 on {0,1,2,3} | a values of y^2; b k if 0\*y = y\*0 for all y; c "given commutative, show associative" | k in {0,1,2,3} | Parameter | a 0, 1; b k = 1; **c is false**: (1\*1)\*0 = 0 but 1\*(1\*0) = 2 (C7-D3) |
| C7 MP4 p11-12 | DG4, DG3 | x∇y = x^y mod 3, with 0∇0 = 0 | a table; b, c two special associativity identities; d not associative | - | Holds when first element is 0 or 1 but not in general | rows 000, 111, 121; (2∇2)∇2 = 1, 2∇(2∇2) = 2 |
| C7 MP6 p12 | DG1, DG2 | Matrices (a b; b a) | a closed; b commutative under multiplication | a, b real | General proof | Agrees with working |
| C7 MP7 p12 | DG2, DG6, DG3 | Table on {1..5} | a commutative?; b inverses (Y2); c associative? | - | Commutative with identity and inverses but not associative, not a Latin square | yes; identity 3, 1-5, 2-4, 3 self; no: (1∘1)∘2 = 4, 1∘(1∘2) = 2 |
| C7 MP8 p12 | DG2, DG3 | A@B = (A+2B)^2 mod 4 | a not commutative; b only values 0, 1; c associative or not | Set not stated (C7-D5) | A@B = A^2 mod 4 | 0@1 = 0, 1@0 = 1; associative since A^4 = A^2 mod 4 |
| C8 Before you start Q2 p2 | DG2 | Table on {a,b,c} | Commutative? | - | Not the third-letter table of C7 | No |
| H7 E7.2 p107-108 | DG2, DG3 | 2×2 matrix product; abs(x-y); + on Z-; scalar product | Commutative? associative? | - | Scalar product: bracketed triple undefined | no/yes; yes/no; yes/yes; yes/no. Agrees |
| H7 Discussion p109 | DG2, DG4 | A Cayley table | How to see commutativity | - | - | symmetry in the leading diagonal |
| H7 Ex7.1 Q1 p109 | DG1, DG2, DG3 | +m and ×m | Prove closed, commutative, associative | General m | - | inherited from integer arithmetic through remainders |
| H7 Ex7.1 Q2 p109 | DG3, DG1 | x◇y = f^-1(f(x)•f(y)), • associative | Prove ◇ associative; find x◇y for two f | f invertible; domain not stated (H7-D5) | Transported operation | (x+3)(y+3)-3; (3xy-2x-2y+1)/(2xy-x-y) |
| H7 Ex7.1 Q9 p110 | DG3 | Union, intersection | Associative? | - | Sets | both associative |
| H7 Ex7.1 Q10 p110 | DG3, DG5 | (a1,a2)∘(b1,b2) = (a1+b2, a2+b1) | associative?; right and left identities; criticise a cancellation argument | - | Right identity only; argument rebrackets | not associative; P = (0,0); Q depends on A; no J; the conclusion B = C is true but step 2 is invalid |
| O15 E2 p468 | DG2 | a^b; a+b on N | Commutative? | - | Counterexample against a general reason | no; yes. Agrees |
| O15 E3 p469 | DG3 | 2a+b; ab on R | Associative? | - | Both bracketings expanded | no; yes. Agrees |
| O15 Ex15.1A Q6 p470 | DG2, DG3 | Seven operations (a-g) on number sets | associative? commutative? | - | min and max included | a neither; d neither; b, c, e, f, g both |
| O15 Ex15.1A Q8 p470 | DG2, DG3, DG5, DG6 | Real 2×2 matrices | a product not commutative; b sum associative, commutative; c identities and general inverses | - | Matrix proofs | I, adjugate over determinant when det not 0; zero matrix, -M |
| O15 Ex15.1B Q2 p472 | DG3 | Tables i, ii | Verify associative | - | Exhaustive or by recognising a cyclic pattern | associative |
| O15 Check and review Q2 p477 | DG3 | a/b on R; a^2+b^2 on Z; ab/(a+b) on R+ | Associative? | a/b is not defined on all of R (O15-D4) | - | no; no; yes |
| O15 Check and review Q3 p477 | DG2 | Same three | Commutative? | - | - | no; yes; yes |
| O15 Assessment Q1 p480 | DG1, DG2, DG3 | a + b^2 on N | 3■7; neither associative nor commutative | - | Book prints marks | 52; (1■1)■2 = 6, 1■(1■2) = 26; 1■2 = 5, 2■1 = 3 |

## Cayley tables: build, read or complete (DG4)

Rows: C7 7, C8 2, H7 4, O15 15, O31 2 (total 30).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C7 WE7.8 p7 | DG4, DG2 | Multiplication mod 5 | a table; b how it shows commutativity | Rows first input, columns second | Table includes 0 | Table agrees; symmetric in leading diagonal |
| C7 Ex7B Q3 p9 | DG4 | x\*y = (x^2+y^2) mod 4 on {0,1,2,3} | Cayley table | - | This is Ex7A Q8 with k = 1 | rows 0101, 1212, 0101, 1212 |
| C7 Ex7B Q4 p9 | DG4, DG5, DG6 | Addition mod 3 | a table; b identity; c inverses (Y2) | - | - | 0; 0 self, 1 and 2 |
| C7 Ex7B Q5 p9 | DG4, DG2, DG5 | Third-letter operation | a table; b commutativity from table; c no identity from table | - | Explain from the table | symmetric; no row and column repeat the headings |
| C7 Ex7B Q7 p10 | DG4, DG6, DG2 | Matrices I = -identity, J = identity, K = zero, L, M | a table; b identity and inverses (Y2); c commutative?; d N^2; e how many more matrices to close with N | - | I is not the identity | J; I,J,L,M self-inverse, K none; commutative yes; N^2 = J; 3 more |
| C7 MP9 p12 | DG4, DG5 | {1,2,3}: identity 3, 1H2 = 3, not commutative, rows contain 1,2,3 | Construct table | - | Build from properties | unique: rows 231, 132, 123 |
| C7 MP10 p12 | DG4 | As MP9 with columns instead of rows | What happens | - | Still unique, different table | rows 331, 212, 123 |
| C8 Ex8A Q2 p8 | DG4 | +5 | Table | - | - | cyclic pattern |
| C8 MP12 p16 | DG3, DG12, DG4 | Part table on {1..6}; group like the triangle group; identity 4, {1,4,6} a subgroup | a, b use 1\*2\*3 and 2\*1\*3; c complete | - | Deduce entries from associativity | 3\*3 = 4; 5\*3 = 1; unique completion rows 635124, 546213, 214365, 123456, 361542, 452631 |
| H7 opening prompt p106 | DG4 | Empty 3×3 grid | Fill with 1,2,3, none repeated in a line | - | Latin square idea | several (12 squares) |
| H7 E7.4 p109 | DG4, DG6 | ×4 on {0,1,2,3} | Cayley table | - | 0 and 2 lack inverses | Agrees |
| H7 Ex7.1 Q3 p109 | DG4 | +5; ×7 | Write both tables | - | - | cyclic pattern; mod 7 table includes 0 |
| H7 Ex7.1 Q4 p109 | DG4, DG3, DG5, DG6 | abs(x-y) on {0..4} | table; closed?; associative?; identity?; inverses? | - | All self-inverse yet not associative | closed; (1\~1)\~2 = 2, 1\~(1\~2) = 0; identity 0; each self-inverse |
| O15 Ex15.1B Q3 p472-473 | DG4, DG5, DG6, DG3 | {1,-1,i,-i} | table; identity; inverses; associative? | - | Complex numbers | 1; ±1 self, i and -i; yes |
| O15 Ex15.1B Q4 p473 | DG1, DG4, DG5, DG6 | Rotation matrices n pi/2 | members; is + a binary operation; table; identity; inverses; geometry | - | Table headed by n | no for +; n = 0; 1 and 3, 2 self; rotations of a square |
| O15 Ex15.1B Q5 p473 | DG1, DG4, DG6 | Rotation matrices 2n pi/5, n = 1..k | smallest k for closure; table; inverses | - | - | k = 5; n and 5-n, n = 5 self |
| O15 Ex15.1B Q6 p473 | DG4, DG6, DG2 | Eight plane transformations of the square (boxed Full A Level) | inverses; matrices; table (A then B); non-commutative | Row first then column | Composition order stated | all self except E and G; A\*C = E, C\*A = G |
| O15 E2 p476 | DG4, DG5, DG6 | +6 | table; identity; inverses | - | - | 0; 1-5, 2-4, 0 and 3 self. Agrees |
| O15 Ex15.2B Q1 p476 | DG4 | a-b mod 2 | Table | - | Same as +2 | rows 01, 10 |
| O15 Ex15.2B Q2 p476 | DG4 | +3, +4, ×5, ×7 | Tables | - | Zero left out for × | standard |
| O15 Ex15.2B Q4 p476 | DG4, DG5, DG6 | a+b+ab mod 5 on {0,1,2,3} | table; identity; inverses | Set omits 4 and is still closed | - | 0; 0 self, 1-2, 3 self |
| O15 Ex15.2B Q5 p476 | DG4, DG5, DG6 | a+b+4 mod 6 | table; identity; inverses | - | Shifted addition | 2; 0-4, 1-3, 2 and 5 self |
| O15 Check and review Q7 p478 | DG4, DG5, DG6 | {0,2,4,6,8} under +10, two entries given | table; identity; inverses | - | - | 0; 2-8, 4-6, 0 self |
| O15 Check and review Q8 p478 | DG4, DG5, DG6 | Rotation matrices by 240, 120, 0 degrees | table; identity; inverses; geometry | - | Surd entries | C; A-B, C self; rotations of an equilateral triangle |
| O15 Assessment Q4 p480 | DG4, DG5, DG6 | ab/2 on {-2,2} | table; identity; inverses | - | - | 2; both self |
| O15 Assessment Q6 p481 | DG4, DG5, DG6, DG1 | +5; 18^12 | table; identity; inverses; remainder mod 5 | - | - | 0; 1-4, 2-3; remainder 1 |
| O15 Assessment Q8 p481 | DG4, DG6 | Rotation matrices 90, 180, 270, 0 | table; inverses | Stem calls S a group (A level word) | - | A-C, B and D self |
| O15 Assessment Q10 p482 | DG4, DG5, DG6 | 3×3 rotation matrices n pi/3, n = 1..6 (Full A Level) | table; identity; inverse of M2; the self-inverse element | - | Two elements are self-inverse (O15-D6) | M_a M_b = M_(a+b mod 6); M6; M4; M3 (and M6) |
| O31 p940-941 opening demonstration | DG4, DG5, DG6, DG3, DG8 | Six permutations of 1, 2, 3 and their table | compose two; identity; inverses; associativity of one triple | Columns are applied first, rows second | Worked illustration | table verified as a non-abelian group of order 6; a, b, f self-inverse, c and d inverse |
| O31 E1 p941 | DG4, DG5, DG6, DG8 | +4 on {0,1,2,3} | table; closed; identity; inverses | - | - | yes; 0; 0 and 2 self, 1-3. Agrees |

## Identity and inverses (DG5, DG6)

Rows: C7 8, C8 3, H7 4, O15 12, O31 1 (total 28).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C7 WE7.9 p7-8 | DG5 | Table of WE7.8; polygon operation | a identity from table; b show no identity | Two-sided identity | b: algebraic candidate 2 is not in the set | a 1; b agrees |
| C7 WE7.10 p8-9 | DG6 | Table of WE7.8 | Inverse of each element | - | Marked Y2 by the book (C7-S1) | 0 none; 1, 4 self; 2 and 3. Agrees |
| C7 Ex7B Q1 p9 | DG5 | x∇y = x + y - 2, reals | Identity (multiple choice 0,1,2,4) | - | - | 2 (option C) |
| C7 Ex7B Q2 p9 | DG6 | Same | Inverse of 7 | Y2 marked | - | -3 |
| C7 Ex7B Q6 p9 | DG5, DG6, DG3 | Table on {α,β,γ,δ} | a identity; b inverses (Y2); c (α∘β)∘γ; d +4 table; e deduce associativity | - | Associativity by matching with mod 4 addition (informal isomorphism) | γ; α, γ self, β and δ; δ; γ,δ,α,β correspond to 0,1,2,3 |
| C7 Ex7B Q8 p10 | DG5 | - | a operation with no identity; b right identity but no left; c two-sided identity is the only one | - | Construct examples and prove | e.g. subtraction on reals for b (and a); c f = e∘f = e, or f = f∘e = e |
| C7 MP3 p11 | DG6, DG3 | Table on {I,J,K,L} | a inverse of J (Y2); b show (I\*J)\*K = I\*(J\*K) | - | One triple only | K (identity L); both I |
| C7 MP5 p12 | DG6 | Any operation with identity | Why the identity is self-inverse | Y2 marked | Argument | e∘e = e |
| C8 Before you start Q1 p1-2 | DG5, DG6, DG3 | Table on {0,1,2,3} | a identity; b inverse of 3; c other self-inverse; d prove (x\*2)\*x = x\*(2\*x) | - | d is immediate because 2 is the identity | 2; 0; 1 |
| C8 MP1 p15 | DG6 | Group table on {0..3} | Inverse of 3 (choice) | - | Identity is 2 | 1 (B) |
| C8 MP7 p15-16 | DG5, DG6 | a\*b = (a+b+3) mod 8 | a identity; b inverse of 2; c other self-inverse | - | Shifted addition | 5; 0; 1 |
| H7 E7.3 p108 | DG5, DG6 | Same four | Identity; inverses for all? | Two-sided identity | No-identity argument for abs(x-y) | I, singular matrices have no inverse; none for the other three. Agrees |
| H7 Ex7.1 Q5 p109 | DG1, DG3, DG5, DG6 | a∘b = max (a if equal) on R | closed, associative, no identity; suggest a set with one; inverses | - | It is max | yes, yes; no least real; e.g. nonnegative reals, identity 0, only 0 has an inverse |
| H7 Ex7.1 Q8 p110 | DG5, DG6 | A\*B = AB - A - B, two matrices | Is one the inverse of the other | - | Product comes out as I, which is not the identity of \* (A\*I = -I) | No: \* has no identity, so no inverses (J) |
| H7 Ex7.2 Q1 p111 | DG8 | Group | Prove (ab)^-1 = b^-1 a^-1 | - | Proof | - |
| O15 E4 p470 | DG5, DG6 | + on Q | identity; self-inverse element | - | - | 0; only 0. Agrees |
| O15 Ex15.1A Q7 p470 | DG5, DG6 | Same seven | identity; which elements have inverses | Two-sided identity | Identity of min on Z- is -1 | a none; b 0, all; c 1, only 1; d none; e 1, only 1; f -1, only -1; g 1, all but 0 |
| O15 Ex15.1A Q9 p470 | DG5, DG6 | × on {1,0,-1}; max on {2..5}; + on evens; × on odds | identity and inverses | - | - | 1 (±1 self, 0 none); 2 (only 2); 0 (-a); 1 (only ±1) |
| O15 p471 worked text | DG4, DG5, DG6 | {1,-1} under × | Read identity and inverses from a table | - | Three-step strategy | Agrees |
| O15 E5 p472 | DG5, DG6 | Table on {a,b,c,d} | identity; self-inverses | - | - | d; b and d. Answers agree, but the printed working says c∗d = d where the table gives c∗d = c (O15-D7) |
| O15 Ex15.1B Q1 p472 | DG5, DG6 | Four tables (i-iv) | identity and inverse of each element | - | orders 3, 4, 4, 5 | i c (a-b); ii a (b-d); iii B, all self; iv A (B-D, C-E) |
| O15 Ex15.1B Q7 p473 | DG1, DG5, DG6, DG2 | Eight 3×3 diagonal ±1 matrices (boxed Full A Level) | why binary; identity; self-inverses; commutative | - | 3×3 | closed; I; all eight; commute |
| O15 Ex15.2B Q3 p476 | DG5, DG6 | Tables of Q1, Q2 | identity; which have inverses | - | - | 0,0,0,1,1; every element |
| O15 Check and review Q4 p477-478 | DG5, DG6 | Same three | identity and inverses where they exist | - | None of the three has a two-sided identity | none, so no inverses |
| O15 Check and review Q5 p478 | DG5, DG6, DG2 | Table on {A..E} | identity; inverses; why commutative | - | One entry looks misprinted (O15-D5) | E; A-D, B-C, E self; symmetric |
| O15 Assessment Q5 p480 | DG5, DG6 | Table on {S..X} | identity; inverse of V; self-inverses | - | Table is a cyclic group of order 6 | U; X; U and W |
| O15 Assessment Q7 p481 | DG1, DG5, DG3 | Table on {A..E} | A♦E; no identity; not associative | - | D is a right identity only | C; row D is not the header; (A♦A)♦B = E, A♦(A♦B) = B |
| O31 Assessment Q1 p959 | DG5, DG6, DG9 | Table on {a,b,c,d} | identity with reason; self-inverses; why abelian | - | Identity is not the first element | b; b and c; symmetric |

## Show or disprove that a set and operation form a group (DG8)

Rows: C7 0, C8 3, H7 10, O15 0, O31 9 (total 22).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.1 p3 | DG8 | {1,2} under ×3 | Show it is a group | Associativity inherited from reals | Full four-axiom check with table | Agrees |
| C8 Ex8A Q7 p8 | DG8, DG9 | Diagonal matrices (a 0; 0 b), a, b nonzero | Show a group under multiplication | - | Infinite matrix group | identity I, inverse (1/a, 1/b) |
| C8 MP11 p16 | DG4, DG8 | x\*y = (x+3y) mod 6 on {0..5} | a table; b why not a group; c all subsets T giving a group | - | Associative but no identity | {0}, {2}, {4}, {0,3}, {1,4}, {2,5} |
| H7 E7.5 p111 | DG8, DG4 | +5 | Table; group? | - | Associativity quoted | group (Z5,+). Agrees |
| H7 Ex7.2 Q3 p111 | DG8, DG4 | {1,2,3,4} ×5 | Group? | - | - | yes |
| H7 Ex7.2 Q4 p111 | DG8 | Four rotation matrices | Group? | - | - | yes (cyclic, order 4) |
| H7 Ex7.2 Q5 p111 | DG8 | {1,i,-1,-i} | Group? | - | Complex numbers | yes |
| H7 Ex7.2 Q6 p111 | DG6, DG8 | Two rectangles of entries in a group table | x, y in terms of a, b | - | Non-commutative care | x = a^-1 b, y = ab |
| H7 Ex7.2 Q7 p111 | DG8, DG9, DG2 | Four families of 2×2 matrices | Which are groups; which abelian | - | Infinite groups | (i) not; (ii) group, not abelian; (iii) abelian group; (iv) group, not abelian |
| H7 Ex7.3 Q6 p113 | DG3, DG8, DG7, DG9 | {1,3,9,11} ×16 | one associativity instance; group; periods; cyclic | Associativity assumed after (i) | Demonstration is not proof | periods 1,4,2,4; generator 3 |
| H7 Ex7.4 Q2 p116 | DG8, DG9 | Sets mod 15; {1..7} ×8 | show two abelian groups and one not; why ×8 set fails; find subgroups of orders 2, 4 | - | Identity need not be 1 | {3,6,9,12} has identity 6; {2,5,8,14} not closed; {1,3}, {1,5}, {1,7}; {1,3,5,7} |
| H7 Ex7.4 Q3 p116 | DG8, DG9, DG12 | Four functions | group; not Klein; nature | x not -1, 0, 1 | - | cyclic of order 4 |
| H7 Ex7.4 Q4 p116 | DG8, DG7 | Four 2×2 matrices with 0.6, 0.8 | group; periods | Associativity assumed | Reflections that are not axis reflections | Klein: 1,2,2,2 |
| O31 Ex31.1A Q1 p942 | DG4, DG5, DG6, DG8 | ×5 on {0,..,4} | table; closed; identity; inverses; is it a group | 0 kept in the set | Non-example | closed; 1; 1 and 4 self, 2-3, 0 none; not a group |
| O31 Ex31.1A Q2 p942 | DG4, DG5, DG8, DG9 | +6 on {0,..,5} | table; closed; identity; show group; abelian | - | - | 0; group; abelian (symmetric) |
| O31 Ex31.1A Q3 p942 | DG4, DG5, DG3, DG8 | abs(x-y) on {0,1,2,3} | table; closed; identity; claim it is a group | - | Fails only on associativity | closed; 0; each self-inverse; not a group: (1,2,3) gives 2 and 0 |
| O31 Ex31.1A Q4 p942 | DG8, DG9 | Matrices (1 p; 0 1), p integer, × | Show abelian group | Infinite | General proof | adds p; identity p = 0; inverse -p |
| O31 Ex31.1A Q5 p942 | DG1, DG8 | N under subtraction | Show not a group | - | Closure fails | 1-2 not in N |
| O31 Ex31.1A Q7 p943 | DG5, DG6, DG8 | x+y-2 on Z, then on Z+ | Show group; why Z+ fails | - | Shifted identity | identity 2, inverse 4-x; on Z+ not closed (1,1 gives 0) and inverses leave the set |
| O31 Check and review Q2 p957 | DG5, DG6, DG3, DG8 | {1,5,7,11} under ×12 | identity; closed; inverses; two examples of associativity | - | Examples are not a proof (O31-D9) | 1; all self-inverse |
| O31 Assessment Q5 p959 | DG8, DG7, DG12 | a+b+3 mod 6 | show group; proper subgroups; isomorphic to <2> under ×9 | - | Identity is 3 | inverse of a is -a; {3}, {0,3}, {1,3,5}; yes (both cyclic of order 6) |
| O31 Assessment Q7 p960 | DG3, DG8 | x+y-1 on Z, then Z+ | associative; group; Z+ a group? | - | Shifted identity | yes; identity 1, inverse 2-x; no, inverses leave Z+ |

## Order, period and other group language (DG7)

Rows: C7 0, C8 5, H7 4, O15 0, O31 1 (total 10).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.2 p3-4 | DG7 | Table on {A,B,C,D} | a order; b period of each | - | Identity is B | 4; B 1, D 2, A 4, C 4. Agrees |
| C8 Ex8A Q3 p8 | DG7 | (Z5, +) | Period of each element | - | - | 0 has 1; others 5 |
| C8 Ex8A Q4 p8 | DG7, DG9 | (Z, +) | Order | - | Infinite group | infinite |
| C8 MP4 p15 | DG7, DG12 | Order 4, not cyclic | Deduce periods | - | - | 1, 2, 2, 2 |
| C8 MP10 p16 | DG7, DG10 | Order 12, subgroups {a,b,c}, {a,d}, {a,d,e,f} | a identity; b why bc = a; c simplify (bf)^2, (bf)^3 | Under-specified (C8-D8) | - | a is identity; b,c inverses; c needs extra assumptions: if abelian and f of period 4 then cd and e |
| H7 Ex7.2 Q2 p111 | DG8, DG9 | a^2 = e for all a | Prove abelian; example | - | Proof | e.g. Klein |
| H7 E7.6 p112 | DG7 | (Z5,+) | Periods | - | - | all 5. Agrees |
| H7 Ex7.3 Q1 p113 | DG7 | ab, ba | Same period | - | Proof | conjugates |
| H7 Ex7.3 Q3 p113 | DG7 | a of period n | a^-1 has period n | - | Proof | - |
| O31 Ex31.1A Q6 p943 | DG7 | {1,..,6} under ×7, given to be a group | order; period of 6 | - | - | 6; 2 |

## Subgroups (DG7, DG9)

Rows: C7 0, C8 8, H7 9, O15 0, O31 10 (total 27).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.3 p4-5 | DG7, DG8 | ({B,D}, ×) in WE8.2 | Show subgroup | Associativity inherited | - | Agrees |
| C8 WE8.4 p5 | DG7 | Same group | a proper or improper: {B,D}, {B,C,D}; b trivial subgroup | - | One set is not a subgroup at all | proper; neither; {B}. Agrees |
| C8 WE8.6 p6 | DG9 | Same group | Subgroups of order 1 and 2 | - | Five of order 2 | Agrees |
| C8 Ex8A Q5 p8 | DG9 | Square group of WE8.5 | Proper subgroup containing X and Y | - | - | {O,Q,X,Y} |
| C8 Ex8A Q6 p8 | DG9, DG7 | Same | How many proper subgroups | Book's "proper" includes trivial | Count | 9 (10 subgroups with the group itself; 8 proper non-trivial) |
| C8 Ex8A Q9 p8 | DG9, DG7 | Cyclic group of order 5; Z6 | a no proper non-trivial subgroup; b find one in Z6 | Set before Lagrange is taught | Direct argument needed in a | b {0,3} or {0,2,4} |
| C8 Ex8B Q6 p13 | DG9, DG10 | Cyclic group of order 8 | All proper non-trivial subgroups | - | - | orders 2 and 4: {0,4}, {0,2,4,6} |
| C8 MP8 p16 | DG9, DG7 | Diagonal matrices mod 5 under addition | a order; b inverse of diag(1,2); c three non-trivial proper subgroups | - | Product-type group | 25; diag(4,3); any three of the six subgroups of order 5 |
| H7 E7.9 p117 | DG9, DG11 | D3 | Proper subgroups | Trivial counts as proper | Cyclic subgroups of each element | {I}, three order 2, {I,P,Q}. Agrees |
| H7 Activity 7.4 p117 | DG9 | Group of Activity 7.3 | Proper subgroups | - | - | {e}, {e,a}, {e,b}, {e,f}, {e,c,d} |
| H7 Activity 7.5 p117 | DG9 | Klein group | Proper subgroups | - | - | trivial and three of order 2 |
| H7 Ex7.5 Q1 p117 | DG9, DG7 | D4 | order 8; periods; all subgroups; cyclic ones | - | - | 10 subgroups; cyclic: {I}, five of order 2, rotations |
| H7 Ex7.5 Q2 p117 | DG9 | Subgroups H, K | intersection is a subgroup; union need not be | - | Proof and example | {0,3} and {0,2,4} in Z6 |
| H7 Ex7.5 Q3 p117 | DG9 | (Z6,+) | Subgroups | - | - | {0}, {0,3}, {0,2,4}, Z6 |
| H7 Ex7.5 Q4 p118 | DG9, DG10, DG11 | Commutative G, subgroups meeting in e; units mod 36 | ST subgroup, unique products, size km; list ST, TU; cyclic or not | - | Product of subgroups (beyond syllabus theory) | ST = {1,5,13,17,25,29} cyclic (5); TU = {1,17,19,35} not cyclic |
| H7 Ex7.5 Q5 p118 | DG9, DG7 | Eight matrices with A^4 = I, B^2 = I, BA = A^3 B | simplify products; periods; the three order-4 subgroups; cyclic? | - | Abstract D4 | A, A^3 periods 4; other non-identity 2; only &lt;A> cyclic |
| H7 Ex7.6 Q9 p120 | DG9, DG6, DG7, DG12 | Units mod 20 | table; inverses; periods; all subgroups and which are isomorphic; two other sets | - | - | 8 subgroups; {1,3,7,9} and {1,9,13,17} cyclic, {1,9,11,19} Klein; J not a group; K cyclic, not isomorphic |
| O31 E1 p946-947 | DG9, DG7 | (Q,+) in (R,+); {x >= 1} in non-zero reals under × | show subgroup; show not | Subgroup test: non-empty, identity, closed, inverses | Infinite groups | second fails on inverses. Agrees |
| O31 E2 p947 | DG7, DG9 | Table on {a,b,c,d} | all non-trivial subgroups | Group itself counts as non-trivial | Lists all subsets containing a | {a,b} and the whole group. Answer agrees; one printed reason is wrong (O31-D13) |
| O31 Ex31.2A Q1 p948 | DG9 | (Z,+) in (R,+) | Show subgroup | Infinite | - | follows the test |
| O31 Ex31.2A Q2 p948 | DG9 | Rotations within all symmetries of the triangle | Show subgroup | - | - | C3 inside D3 |
| O31 Ex31.2A Q3 p948 | DG7, DG9 | {1,2,3,4} under ×5 | all proper subgroups | Trivial subgroup counts as proper | - | {1}, {1,4} |
| O31 Ex31.2A Q4 p948 | DG7, DG9 | +4 | all non-trivial subgroups | Whole group counts | - | {0,2} and the group |
| O31 Ex31.2A Q5 p948 | DG7, DG12 | C4; group of Q4 | only one proper non-trivial subgroup; relation to C4 | - | Isomorphism asked before 31.3 | {e, r2}; isomorphic |
| O31 Ex31.2A Q6 p948 | DG7, DG9 | Klein group table | all proper subgroups | Trivial counts | - | {a}, {a,b}, {a,c}, {a,d} |
| O31 Ex31.2A Q7 p948 | DG9 | {I, -I} in invertible real 2×2 matrices | Show subgroup | - | Matrix group | closed, I, -I self-inverse |
| O31 Check and review Q3 p957 | DG10, DG7, DG9 | D3 table | possible orders; trivial subgroup; all proper subgroups | - | - | 1,2,3,6; {r0}; {r0}, three of order 2, rotations |

## Lagrange's theorem (DG10)

Rows: C7 0, C8 4, H7 2, O15 0, O31 10 (total 16).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.8 p9 | DG10 | Square group; Z5 | What Lagrange says about proper non-trivial subgroups | - | Possible orders only | 2 or 4; none. Agrees |
| C8 Ex8B Q1 p13 | DG10 | Order 9 | Which could not be a subgroup order (2,3,4,6) | - | Choice | 2, 4 and 6 all qualify (C8-D4) |
| C8 MP2 p15 | DG10 | Order 12 | Possible subgroup order (6,8,9,10) | - | - | 6 (A) |
| C8 MP6 p15 | DG10 | Subgroups of orders 3 and 4 | a order is multiple of 12; b has a subgroup of order 2 | - | b: subgroup of a subgroup | by Lagrange; order-4 group always has an element of period 2 |
| H7 Discussion p117 | DG10 | Prime order | Why cyclic by Lagrange | - | - | period divides p |
| H7 Ex7.5 Q6 p118 | DG10, DG7 | p = 2^k + 1 prime | period of 2 is 2k; k a power of 2 | - | Number theory; case m = k needs a separate line | uses 2k divides 2^k |
| O31 E3 p949 | DG7, DG10, DG9 | +6 | order; possible subgroup orders; all proper subgroups | Lagrange | **Printed solution wrong (O31-D2)** | proper subgroups {0}, {0,3}, {0,2,4}; {0,1,5} is NOT closed (1+1 = 2); book's whole-group list also includes 6 |
| O31 Ex31.2B Q1 p949 | DG10 | Order 90 | possible subgroup orders | - | Necessary condition only | 1,2,3,5,6,9,10,15,18,30,45,90 |
| O31 Ex31.2B Q2 p949 | DG10 | Order 30; candidate orders 5, 3, 12, 10 | which cannot be a subgroup | - | - | order 12 |
| O31 Ex31.2B Q3 p950 | DG10 | Order 92 | no subgroup of order 6 | - | - | 6 does not divide 92 |
| O31 Ex31.2B Q4 p950 | DG10, DG7 | +11 | why only two subgroups | - | Prime order | 11 prime |
| O31 Ex31.2B Q5 p950 | DG10, DG7, DG9 | Table on eight elements | order; possible orders; non-trivial proper subgroups | - | Table is cyclic of order 8 | 8; 1,2,4,8; {e,q}, {e,p,q,u} |
| O31 Ex31.2B Q6 p950 | DG10, DG7 | {1,-1,i,-i} under ×; claimed subgroup of three | why wrong; all proper subgroups | Stem calls J a subgroup of all complex numbers (O31-D6) | - | 3 does not divide 4 (also i×i = -1); {1}, {1,-1} |
| O31 Ex31.2B Q7 p950 | DG10, DG9 | +9 | why exactly three subgroups | - | Divisors 1, 3, 9 | {0}, {0,3,6}, whole |
| O31 Ex31.2B Q8 p950 | DG10 | Order of the Rubik's cube group | number of possible subgroup orders | Lagrange gives candidates only | Divisor counting | 2^27 3^14 5^3 7^2 11, so 10080 |
| O31 Assessment Q2 p959 | DG10, DG7 | Three proper subgroups of orders 2, 3, 5 | identity; least order | - | Common element is the identity | b; 30 |

## Cyclic groups and generators (DG11)

Rows: C7 0, C8 7, H7 9, O15 0, O31 8 (total 24).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.9 p9-10 | DG11, DG10 | Cyclic group of prime order p | Show every non-identity element generates | - | Proof | Statement true; printed proof faulty (C8-D2) |
| C8 WE8.10 p10 | DG11 | Square group | Show no single element generates it | - | Periods | Agrees |
| C8 Ex8B Q2 p13 | DG11 | <2> under +6 | Construct | - | - | {0,2,4} |
| C8 Ex8B Q7 p13 | DG11, DG8, DG12 | 3 under ×7 | a table; b verify group; c isomorphic to C6 | - | - | order 3,2,6,4,5,1; 3 generates |
| C8 Ex8B Q8 p13 | DG11, DG8 | 1 under x\*y = (x+2y) mod 6 | a table generated; b not a group | "Generated" by a non-associative operation (C8-D6) | Powers taken from the left | {1,3,5}: rows 315, 531, 153; no identity, not associative |
| C8 MP3 p15 | DG11 | 5 under x\*y = (x+3y) mod 6 | Table generated | Operation on Z6 not a group | - | {2,5}, identity 2 |
| C8 MP9 p16 | DG11, DG9 | Order 15, a of period 3, b not a power of a | a elements; b powers of ab; c proper non-trivial subgroups | Period of b not given (C8-D7) | - | a^i b^j (i < 3, j < 5) for period 5 or 15; (ab)^n = a^n b^n, reduced using the period of b; {1,a,a^2}, and {1,b,..,b^4} if b has period 5 or {1,b^3,b^6,b^9,b^12} if 15 |
| H7 Discussion p112 | DG9 | - | Are cyclic groups always abelian | - | - | yes, powers commute |
| H7 Activity 7.1 p112 | DG9, DG4 | {1,2,4,8} ×15 | Show cyclic by table | - | - | generator 2 (or 8) |
| H7 E7.7 p113 | DG11 | {1,i,-1,-i} | Generators | - | - | i, -i; printed table has one wrong entry (H7-D2) |
| H7 Ex7.3 Q2 p113 | DG11, DG4 | <4> under ×7 | Table | - | - | {1,4,2} |
| H7 Ex7.3 Q4 p113 | DG11 | C5, C6, C7, C8, Cn | which elements generate; condition for a^k | - | Leads to coprimality | C5, C7 all non-identity; C8 a, a^3, a^5, a^7; gcd(k,n) = 1 |
| H7 Ex7.3 Q5 p113 | DG11, DG1 | Wheel with 20 seats, steps of n pi/10 | Why n = 9 is safe; other n | - | Context | n coprime to 20 (1,3,7,9,11,13,17,19 mod 20) |
| H7 opening of section 4, p114 | DG9 | {1,3,5,7} ×8 | Is it cyclic | - | Introduces Klein group | no |
| H7 Ex7.4 Q5 p116 | DG11 | D4 | express all in R, X; defining relations | - | Two generators | H = R^2, S = R^3, A = RX, Y = R^2 X, B = R^3 X |
| H7 Ex7.4 Q6 p116 | DG11 | D_n | generated by R, X with relations | - | General proof | 2n elements R^k, X R^k |
| O31 Ex31.1B Q2 p945 | DG11, DG9 | Rotations of a regular hexagon (C6) | all generators; abelian claim | - | - | r1, r5; yes |
| O31 Ex31.1B Q4 p945 | DG11, DG9 | <5> under ×7 | elements; abelian | Generator notation | - | {1,..,6}; yes |
| O31 Ex31.1B Q5 p945 | DG11, DG4, DG7 | <3> under +7 | table; order; claim that 3 is not the only generator | - | Prime order | {0,..,6}, 7; correct, every non-zero element generates |
| O31 Ex31.1B Q6 p945 | DG11, DG1 | <(0 1; -1 0)> under matrix × | elements, order; geometry | - | - | order 4; rotations by multiples of 90 degrees (the generator is clockwise 90) |
| O31 Ex31.1B Q7 p945 | DG5, DG11 | Table of a cyclic group on {a,b,c,d} | identity; a generator | - | - | a; c or d |
| O31 Check and review Q1 p956 | DG7, DG4, DG11, DG8 | {1,2,4,5,7,8} under ×9 | order; table; period of 5; why cyclic; abelian | - | - | 6; 6; 5 generates; yes |
| O31 Assessment Q4 p959 | DG11, DG10 | <9> under ×64 | meaning; n; subgroup orders | - | - | powers of 9; 8; 1,2,4,8 |
| O31 Assessment Q6 p960 | DG5, DG7, DG10, DG11, DG12 | Table on eight elements | identity; claimed subgroup of three; cyclic and not the square's group | - | Name of the pupil spelled two ways (O31-D10) | e; not a subgroup (3 does not divide 8); d, f, g, h have period 8; D4 is not cyclic |

## Symmetry and other named groups (DG9)

Rows: C7 0, C8 6, H7 4, O15 0, O31 4 (total 14).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.5 p5-6 | DG9, DG8 | Square | Construct symmetry group | "followed by": row then column | Diagrams and 8×8 table; associativity assumed | Table checked by script: all 64 entries agree with row-then-column |
| C8 WE8.7 p7 | DG9 | Rotations {O,P,Q,R}; Z4 | Write both tables | - | Set up for isomorphism | Agrees |
| C8 Ex8A Q1 p8 | DG9 | Regular hexagon | Order of symmetry group (choice) | - | - | 12 (D) |
| C8 Ex8A Q8 p8 | DG9, DG2 | Equilateral triangle | a construct symmetry group; b abelian? | - | - | order 6; not abelian |
| C8 Ex8B Q4 p13 | DG9, DG12 | Non-square rectangle (drawn upright) | a symmetry group; b not isomorphic to a cyclic group | - | Klein structure | identity, half turn, two reflections; all self-inverse |
| C8 MP5 p15 | DG9, DG11 | Regular five-pointed star | a number of symmetries; b describe groups generated by each element | - | Star, not a polygon | 10; trivial, four rotations give C5, each reflection order 2 |
| H7 Activity 7.2 p114 | DG9, DG12 | Four diagonal ±1 matrices | What type of group | - | - | Klein |
| H7 E7.8 p115 | DG9, DG2, DG7 | D3 table (PU means U then P) | abelian?; periods | - | Composition order | no; 1,3,3,2,2,2. Table agrees under that convention |
| H7 Activity 7.3 p115 | DG9, DG7 | Six functions under composition | abelian?; periods | x not 0, 1 | Function group isomorphic to D3 | no; e 1; a, b, f 2; c, d 3 |
| H7 Ex7.4 Q1 p116 | DG9, DG4 | Square, axes x, y, a, b | D4 table; check axioms | - | - | PU = U then P: see books-notes convention |
| O31 E2 p943-944 | DG9, DG8, DG11 | Symmetries of an equilateral triangle | show group (table); rotation subgroup table; a generator | Composition of mappings taken as associative | D3 table convention not stated (O31-D4) | D3, order 6, entry = column symmetry first then row symmetry (mirrors fixed); r1 or r2 generates C3 |
| O31 Ex31.1B Q1 p945 | DG9, DG7, DG8, DG11 | Symmetries of a square | show group, order; rotation group and two generators | - | - | order 8; r1, r3 |
| O31 Ex31.1B Q3 p945 | DG9, DG7 | D5; claim on the order of Dn | interpret; why 10; why 2n | - | General argument | symmetries of a regular pentagon; n rotations and n reflections |
| O31 Ex31.1B Q8 p945 | DG9, DG6, DG5, DG8 | All symmetries of a circle (infinite) | identity; why associative; inverses of a rotation and a reflection; rotation after rotation; why closed | - | Infinite group; names O2 (beyond) | rotation by 0; composition; rotation through -32.1 degrees; the same reflection; a rotation |

## Isomorphism (DG12)

Rows: C7 0, C8 3, H7 9, O15 0, O31 17 (total 29).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C8 WE8.11 p11-12 | DG12 | {1,2} ×3 vs WE8.2; two order-4 subgroups; rotations vs Z4 | a, b not isomorphic; c isomorphic | - | Three arguments: order, self-inverses or subgroup count, mapping generator to generator | Agrees: O-0, P-1, Q-2, R-3 (P-3, R-1 also works) |
| C8 Ex8B Q3 p13 | DG10, DG12 | Group of Q2 | Use Lagrange to show isomorphic to C3 | - | Prime order | order 3, so cyclic |
| C8 Ex8B Q5 p13 | DG11, DG12 | <3> under ×10 | a construct; b show isomorphic to a group of Q4 | - | - | a {1,3,7,9}, cyclic of order 4; b cannot match the rectangle's Klein group, only a cyclic group as mentioned in Q4(b) (J; ambiguous, C8-D5) |
| H7 E7.10 p119 | DG12 | (Z4,+) and {1,i,-1,-i} | Show isomorphic | - | Printed reason is only "one-to-one correspondence" (H7-D3) | isomorphic: 0-1, 1-i, 2-(-1), 3-(-i) |
| H7 Ex7.6 Q1 p119 | DG12 | Abelian, non-abelian | Cannot be isomorphic | - | Proof | - |
| H7 Ex7.6 Q2 p119 | DG12, DG9 | R+ under ×, R under + | Isomorphic | Infinite groups (beyond DG12) | log map | - |
| H7 Ex7.6 Q3 p119 | DG12, DG9 | diag(a,a) under +; (1 0; b 1) under × | Isomorphic | Infinite (beyond DG12) | - | a to b |
| H7 Ex7.6 Q4 p119 | DG12, DG4 | Order 4 {e,a,b,c} | four cases for ab, ba; tables | - | Classification | (a) one table, (d) three; (b), (c) impossible (checked by search) |
| H7 Ex7.6 Q5 p119 | DG12 | Z6, D3 | Isomorphic? | - | - | no |
| H7 Ex7.6 Q6 p120 | DG12, DG4 | Orders 2 and 3 | all isomorphic; Latin square | - | - | e.g. {1, w, w^2} |
| H7 Ex7.6 Q7 p120 | DG12, DG8 | Six groups of order 4 | show groups; sort by isomorphism | - | - | cyclic: i, ii, iii, vi; Klein: iv, v |
| H7 Ex7.6 Q8 p120 | DG12, DG7, DG9 | Permutations, diagonal matrices, {±1, ±i} | isomorphisms; periods; cyclic; proper subgroups; only two types | - | Permutation notation | two Klein, one cyclic |
| O31 E1 p951-952 | DG12, DG4 | Table on {p,q,r,s}; {i,-i,1,-1} under × | show isomorphic; correspondence | Reorder a table | Both cyclic of order 4 | 1-p, -1-q, i-r, -i-s. Agrees |
| O31 Ex31.3A Q1 p952 | DG12 | Rotations of a square | isomorphic to E1 groups | - | - | yes, C4 |
| O31 Ex31.3A Q2 p952 | DG12 | ×5 on {1,..,4}; +4 | show isomorphic; also to E1 | - | - | 2 matches 1; yes |
| O31 Ex31.3A Q3 p952 | DG12 | Four diagonal matrices; ×8 on {1,3,5,7} | show isomorphic; also to E1 | - | Klein against cyclic | yes; no |
| O31 Ex31.3A Q4 p952 | DG12, DG11 | Rotations of a triangle; <4> under ×7 | show isomorphic | - | - | both cyclic of order 3 |
| O31 E2 p953 | DG12, DG6 | Two six-element tables | show isomorphic | Identity, self-inverses, then a mapping | Non-abelian, order 6 | printed mapping verified as an isomorphism |
| O31 E3 p954 | DG12, DG7 | Table of ×7 on {1,..,6} | not isomorphic to the earlier groups | - | Counts self-inverses; text names the wrong example (O31-D3) | 6 is the only other self-inverse; 3 and 5 have period 6 |
| O31 Ex31.3B Q1 p954 | DG12 | Order 2 | why all isomorphic | - | General | a^2 = e |
| O31 Ex31.3B Q2 p954 | DG12 | Order 3 | why all isomorphic | - | General | cyclic |
| O31 Ex31.3B Q3 p954 | DG12, DG7 | Claimed four types of order 4 by element periods | why wrong; only two exist | - | Two claimed types cannot exist | Klein and C4 only |
| O31 Ex31.3B Q4 p954 | DG12, DG10 | Prime order p | why all isomorphic | - | Uses Lagrange | each non-identity element generates |
| O31 Ex31.3B Q5 p954 | DG12 | Abelian and non-abelian | why not isomorphic | - | Proof | isomorphism keeps commutativity |
| O31 Ex31.3B Q6 p954 | DG12 | +6; rotations of a hexagon | show isomorphic | - | - | k matches rotation by 60k degrees |
| O31 Ex31.3B Q7 p954 | DG12, DG7 | Units mod 15 under ×; rotations by k pi/4, k = 1..8 | not isomorphic | - | Rotations called "of a square" (O31-D7) | max period 4 against 8 |
| O31 Ex31.3B Q8 p954 | DG12, DG9 | Matrices (1-a a; -a 1+a) under × | isomorphic to (Z,+) | Domain of a not stated (O31-D8); infinite | Beyond DG12, which is finite order | M(a)M(b) = M(a+b), so a matches M(a) for integer a |
| O31 Check and review Q4 p957 | DG12, DG9, DG11 | ×10 on {1,3,7,9}; +4 | isomorphic with mapping; cyclic; abelian | - | - | 0-1, 1-3, 2-9, 3-7; yes; yes |
| O31 Assessment Q3 p959 | DG12 | Units mod 8 and mod 10 | not isomorphic | - | - | all self-inverse against an element of period 4 |

## Recall or outside the specification

Rows: C7 1, C8 0, H7 0, O15 1, O31 1 (total 3).

| Locator | DG code | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|---|
| C7 Before you start Q1 p1 | Prerequisite | 7, 0, 30/2, -1, 15/7 | Which are positive integers | - | Set notation recall | 7 and 30/2 |
| O15 Exploration p479 | Outside | Chinese remainder theorem, ISBN check digits, a Klein four-group table in a music context | Open research prompts | - | Not exam work | not solved |
| O31 Exploration p958 | Outside | Automorphisms, Noether's isomorphism theorems, zero-knowledge proofs | Research prompts | - | Beyond specification | not solved |
