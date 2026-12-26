# Binary operations (DG): proposed practice tools

Status: a proposal for Harry, December 2026. From `specs/knowledge/reruns/DG`. Nothing is built.

Exam weight (current pack, 26 entries): properties from a formula 6, building a table 5, using a given table 3, groups and structure 8, one-markers 4.

| # | Tool | Sub-tools | Level | Main sources |
|---|---|---|---|---|
| 1 | Modular arithmetic | residues; add, multiply and powers mod n; solve an equation; when division fails | AS (start here) | C-23, textbook §2.2 |
| 2 | Cayley tables | complete from a rule; complete from properties; read identity, inverses, self-inverses, symmetry; closed or not | AS | C-5, C-9, C-11, C-14, C-17, C-20, C-22 |
| 3 | Properties of an operation | closed; commutative (prove or disprove); associative (prove or disprove); identity; inverse; unknown in the rule | AS | C-2, C-4, C-6, C-13, C-15, C-24 |
| 4 | Groups | is it a group; order and period; generators and cyclic; subgroups | A level | C-7, C-8, C-10, C-12, C-16, C-25, C-26 |
| 5 | Lagrange and isomorphism | possible subgroup orders; judge a claim; match two groups; symmetry groups of polygons | A level | C-1, C-8, C-10, C-19, C-21 |

**Build order:** 1, 2, 3, then 4 and 5. Tools 2 and 3 cover most AS marks.

**What makes them work.**
- One shared engine: a finite set, an operation, and its table, with closure, identity, inverses, commutativity and associativity computed. Every answer and counterexample is checked by computer, never assumed.
- Proofs are written as model lines with a mark per line; the tool cannot mark a student's proof.
- Operation families with known behaviour (a + b + k mod n, ab + k, affine rules, 2×2 matrices of a fixed shape, rotations and reflections), so both "prove" and "disprove" questions can be produced on purpose.
- A Cayley table picture that can highlight a row, a column and the diagonal (check `npm run -s lesson -- find` for an existing one first).

**Questions for Harry.** Should modular arithmetic be its own tool or the first sub-tool of Cayley tables? Are matrices in scope from the start? AS only first?
