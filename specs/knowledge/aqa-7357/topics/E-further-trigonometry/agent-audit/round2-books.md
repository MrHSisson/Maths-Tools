# E further trigonometry: round 2 audit (textbooks)

Second fresh-context audit, by an agent. The correction register, the round 1 report, the first-pass folder and Git history were not opened. Severity follows `specs/knowledge/reruns/audit-criteria.md`, addendum. Not an independent approval.

**Verdict: accept. 0 blockers, 9 discrepancies.**

## Blockers

None. No row result, formula, condition, domain, range or root set was found that would produce a wrong question or wrong working.

## Discrepancies

| # | Where | What is wrong | Evidence | Suggested correction |
|---|---|---|---|---|
| 1 | catalogues 2, "Reciprocal values and triangles" (AS "no", basis "wording") and "Proofs and reasoning" (AS "no", basis "wording") | Contradicts roadmap 1.1, which rightly lists C MP5b, C MP10c, H6 Ex6.1 Q1 and Q8 (first group) and H6 discussion p2 (second group) as AS or GCSE content. None of them uses a reciprocal function or a new identity | C2 p10, p11; H6 p2, p4, p5 | "no, except the rows listed in roadmap 1.1 (J)" in both rows |
| 2 | catalogues 2, "Modelling and geometry" (AS: "the triangle work in degrees only") | Leaves out the supporting algebra (C MP10a, MP15a) that roadmap 1.1 lists, and C MP4a-b, which has no unit | C2 p10-12 | Add "and the supporting algebra"; "in degrees or with no unit" |
| 3 | roadmap 1.1, first bullet | The list of rows needing only AS or GCSE content omits Q6 Q6 (cos x = 1/4, x acute, exact tan x). It is the same task as C BYS1 and H6 Ex6.1 Q8, which are listed | Q6 p1 | Add Q6 Q6 |
| 4 | cases.md, "Level": "Every row whose working or answer needs an exact value in radians says 'owner's decision'" | Not every row does. Without the tag: C Ex8A Q5b and Q5c (need tan π/4 = 1, as in the tagged Q5a), C Ex8C Q9 (its result says "exactly π/2"), C WE8.10b and Q8 Q9(ii) (sin u = 1 at π/2), H8 Ex8.1 Q11(ii) (√3/4 comes from the values at π/6). All are A level anyway, so no level is wrong | Script over the 323 rows, then read | Tag these six, or say "most rows; the decision covers every such row", as already done for degrees |
| 5 | roadmap 6 "Missing mark scheme"; books-notes, note under the third defect table; coverage "Not read" | Only S8 is said to have gaps. S6's mark scheme also stops early: it ends at Q14(ii), so there is none for Q6 Q14(iii) (the worked solution is on S6 p4) | S6 p7 | Add Q6 Q14(iii) in all three places |
| 6 | books-notes, "Faults of these copies": "S6 gives the intended statements" | True of Q13 and Q14(iii). S6 never prints the interval of Q14(ii). The lower end −π/2 is an inference from S6's four roots, though a sound one: −11π/16 and 9π/16 fall outside and all four printed roots fall inside | Q6 p2; S6 p4, p7 | Say the lower end is inferred from the four roots |
| 7 | cases-practice, Q8 Q9(ii): "a true minimum exists only when k² > 13" | Edge case: at k = √13 the function is undefined at one point and unbounded above, but it still has the least value 1/(2√13). The condition is right if f must be defined on the whole interval, which the question says | Recomputed | "f is defined on the whole interval only when k² > 13; the minimum is then 1/(k + √13)" |
| 8 | roadmap 4, "An equation", step 6: "rewrite in sin and cos at the end" | "At the end" fits C WE8.11 only. In H6 Ex6.2 Q7(i)-(iii), H6 Ex6.3 Q6, C Ex8D Q9 and Q6 Q7 the rewrite is the first step | H6 p10, p12; C2 p8; S6 p2 | "use their identities, or rewrite in sin, cos or tan (first, or once the ratio is found)" |
| 9 | books-notes and catalogues 8.2 | Printed slips not listed. (a) H6 p5, Ex6.1 Q12(v): "x + 30" without a degree sign, the same slip as H-D21. (b) C2 p1, WE8.9b: the working starts from 0 < x < 2π, but the question's interval is closed; no root is affected. (c) C1 p9, WE8.7a: the side note says replace cos²x with 1 − sin²x, but the working is in A | Zoomed or full-size pages | Add them. In the Q12(v) row, note the missing degree sign |

Too small to number: roadmap 2.3 and catalogues F12 say "no question in the sources has a zero coefficient". This is true of the R-form questions; the expansion in C Ex8A Q1(d) does have a zero coefficient of cos x.

## Printed defects checked

All 17 Cambridge (C-D1 to C-D17) and 23 Hodder (H-D1 to H-D23) entries were found on their pages and are real, and each "right" version is correct. Recomputed: C-D5, C-D8, C-D10, H-D1, H-D6, H-D8, H-D10, H-D12, H-D15, H-D16.

## The owner's decision

Exact values in degrees are GCSE; radian measure is A2, so exact values in radians are A level. The statement is the same in roadmap 1.1, catalogues 2, guide, cases.md and books-notes, and each labels it as the owner's decision, not specification or book wording. 76 rows carry the radian form and 15 the degree form. No degree-only row is tagged A level and no radian row is tagged GCSE. H8 Summary Q4 (mixed units) names its two radian parts correctly. The only gap is discrepancy 4.

## What was checked

- **Pages:** all 69 pages of the eight files viewed at 100 dpi (Q6 and Q8 at about 45), with zooms on H6 p5, H6 p9 and S6 p2. The SHA-256 starts match the guide.
- **Rows against pages:** every page read against the rows. Every worked example, exercise question and part, mixed practice part, activity, discussion point, opening prompt and exam practice question has a row. No omission found.
- **Equations:** every row with an equation to solve, including each sub-part of the multi-part rows, solved again with my own root finder over the stated interval, allowing for ends, repeated roots and undefined points. All root sets agree.
- **Other results:** exact values, R forms, extremes and where they occur, transformations, domains and ranges, inverse compositions, triangle and modelling rows recomputed by hand or script. Identities and expansions tested numerically at random angles; the small-angle results compared to second order. All agree. A numerical test is not a proof.
- **Counts:** 323 rows, unique IDs, the counts by group and book, every style line in catalogues 5.2 (each row used exactly once), the kinds in 5.1 and the units in 5.3 recounted and correct.
- **Statements:** every formula and condition in roadmap 3, the tables in 2.4, 2.6 and 2.7, the scope labels against the chapter index, and the page references in roadmap, catalogues, books-notes and chapter-ends.

## What was not checked

- The AQA specification and formula booklet (not among the sources), so scope was tested only against the chapter index's summary wording, and Cambridge's formula-book statement remains unverified.
- Cambridge chapter 7, "Focus on… Proof 1", and Support and Extension Sheets 8 (not supplied).
- The coverage file's account of its own earlier checks (for example, 242 numerical checks): the scripts were not looked at.
- Open-ended prompts have no single answer; only their descriptions were checked.
