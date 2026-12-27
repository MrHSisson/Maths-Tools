# DC round 2 audit: textbooks (dc-a2-books)

**Verdict: no blockers. 12 discrepancies.** Fresh context; the first-round reports, the correction register and Git history were not opened.

## Blockers

None. Every number in cases.md agrees with the page or with the recomputation.

## Discrepancies (wrong or incomplete, but harmless)

| # | Location | What is wrong | Page or working | Suggested correction |
|---|---|---|---|---|
| 1 | cases.md, C3 WE3.3, "What differs" | Says "one arc crossed twice". The example lists node sets and draws no curve. | C3 p5–6. The feature is in WE3.8 (p14) and 3A Q6 (p9). | "16 cuts; some have backward arcs" |
| 2 | cases.md, C3 WE3.6, "Conditions" | Says one route runs backwards. Three printed routes do. | C3 p12: S-A-D-B-C-E-T and S-A-D-B-C-F-T go against BD; S-A-D-E-C-F-T goes against CE. | "three routes run backwards along an arc" |
| 3 | books-notes, "Where the books differ", Recording paths | C3 is given as "list". It also prints tables. | C3 p12 (path and flow table), p13 (path and flow table) | "table of path and flow (p12, p13)" |
| 4 | roadmap §6 (C3 Year 2 line) and books-notes "C3 marks…" | p1 and p16 are cited for lower capacities being Year 2. Those pages name only augmentation and node restrictions; the p16 checklist omits lower capacities. | The evidence is the Year 2 mark on section 2, p11–12. | Cite p11–12 for lower capacities |
| 5 | catalogues §3, potential flow / backflow row | H5 "backflows" is listed as a name for the two label numbers. H5 calls the numbers potential increase and decrease; a backflow there is the reduction of flow along an arc. | H5 p80; p82–83 | Move H5 p80 to the potential increase/decrease row; give backflow its own meaning for H5. Make the same change to the "Augmentation labels" row in books-notes. |
| 6 | catalogues §3 | Missing Oxford terms: cut set, source set X, sink set Y, capacitated network, feasibility condition, unsaturated. (The first three are in books-notes only.) | O12 p392–394; O28 p864 | Add rows |
| 7 | catalogues §4 "Augmentation ends"; roadmap 2.6 step 5 | O28 p866 only defines a flow-augmenting path. The stopping rule is later. | O28 p868, and the strategy steps on p872 | Cite p868, p872 |
| 8 | catalogues §4 "Consequence" | Omits two books that state it. | H5 p78; O28 p864 | Add both |
| 9 | catalogues §5 style lists | (a) "Read a network" omits H5 Ex5.1 Q4, O12 12.7B Q1, Q3, Q4, and O28 28.2B Q4, Q5, so O28 is wrongly "—". (b) "Effect of a change" omits C3 3B Q8 (second node limit), H5 Ex5.3 Q6 (one arc forced) and O28 28.2B Q7 (minima removed). (c) MP9 is listed under lower capacities with no flag that it is infeasible as printed. | The "Asked" column of cases.md, checked against the pages | Add the entries; add ⚠ to MP9 |
| 10 | catalogues §2, textbook sections | DC4 omits O28 p876 (28.2B Q1, Q2, Q4, Q5). DC5 omits O28 p873–877 and H5 p86–88. DC6 omits O28 p877 (28.2B Q6–8). | O28 p873–877; H5 p86–88 | Extend the ranges |
| 11 | roadmap 2.4, "Adding these nodes does not change the maximum flow" | Too general. It contradicts the exception two bullets above it: supply limits give 27, not 29. | H5 p84 Ex5.2 Q1, recomputed: 27 with limits, 29 with totals | Add "when no supply or demand limit is stated" |
| 12 | roadmap 2.2 and books-notes, "crossed twice" | Omits the odd case: an arc crossed three times counts once, because two crossings cancel. A reader of a drawn curve needs the parity rule. | C3 p5 | "Crossed an even number of times: does not count; an odd number: counts once, in the net direction" |

Optional additions, not errors in the folder:

- O12 p397 Example 5: the solution diagram's two dashed supersink arcs have an arrowhead at the D and E ends as well as one pointing to T (seen at high zoom). This is a printed drawing defect that books-notes does not list.
- cases.md C3 3B Q9 gives no solution for the new potentials on FT. With extra m = min(3, x − 8): increase 6 − m, decrease 2 + m.

## Checked

- **Pages:** all 57 textbook pages viewed as images (C3 1–21, H5 75–89, O12 392–398, O28 864–877). High zoom only for: C3 3A Q6, 3B Q8, MP8, MP10; O12 Example 5; all of O12 12.7A Q1.
- **cases.md:** all 106 rows read against the page for givens, demand, conditions and solution.
- **Script:** arc lists were read off the figures afresh and every S–T cut listed by brute force. Minimum cut, least flow and a feasibility test were computed for the networks behind these rows:
  - C3: WE3.2–3.4, WE3.6–3.8; 3A Q1–10; 3B Q1–4, Q8–9 (x from 8 to 19); MP2–MP10.
  - H5: Example 5.1, 5.2, 5.3; Ex5.1 Q1–4, Q6; Fig 5.13; Ex5.2 Q1–6; Ex5.3 Q1–7.
  - O12: Example 5; 12.7A Q1–5 (with all 12 drawn-cut values); 12.7B Q1–4.
  - O28: Examples 1–5; 28.2A Q1–8; 28.2B Q1–8.
- **Results that matter most:** C3 MP9 infeasible (nodes C and E: at least 7 out, at most 5 in), with a cut of 8 below the printed 14; MP10 118, then 113; 3B Q9 min(22, x + 13); H5 Ex5.2 Q1 27 or 29, Q4 47 either way; Ex5.3 Q2 27 or 30; O28 28.2A Q6b infeasible; 28.2B Q3 11 or 12, Q5 16 or 18, Q7 23 or 24, Q8 31 either way.
- **By hand only:** the remaining rows (C3 BYS Q1, WE3.1, WE3.5, 3B Q5–7, MP1, MP11; H5 opening task, Ex5.1 Q5; O12 Examples 1–4), and the arc, node and route sub-answers that are not a maximum or a cut value.
- **books-notes.md:** every listed printed defect was confirmed on its page.
- **roadmap.md and catalogues.md:** every statement citing a textbook was checked against its page. The method rules (conservation, cut value, bounds, saturation, infeasibility tests, zero start, removing or raising an arc, node splitting) were tested by reasoning and no counterexample was found.
- **Style lists:** every textbook style list was compared with every cases.md row.

## Not checked

- Exam entries (C-, L-), the exam records, mark schemes and reports, including where roadmap or catalogues cite them beside a book.
- Specification wording and its page numbers. The pages were rendered but not viewed.
- The Oxford answer sheets, which are not in the sources.
- Chain rows built only on exam entries.
