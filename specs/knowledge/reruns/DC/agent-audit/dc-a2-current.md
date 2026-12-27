# DC audit round 2: current-specification part (dc-a2-current)

Fresh-context agent audit. Graded by the addendum in `reruns/audit-criteria.md`. Not an approval by a person.

## Verdict: accept. 0 blockers, 10 discrepancies

## Blockers

None found.

## Discrepancies

1. **roadmap §2.4, "Adding these nodes does not change the maximum flow".** The condition is missing. It is true only when the new arcs are large enough; the exception two bullets above it (H5 supply limits) and the C-4 report (r16, capacities that restrict the network) are cases where it changes. Add "when the new arcs do not restrict the flow".
2. **roadmap §2.4, "at least" values credited to "legacy schemes (L-4, L-33)" only.** The current scheme says it outright: C-15(b)(ii) and (c)(ii) take at least 28, 14, 30 and 15 (s11). Cite C-15 first.
3. **roadmap §3, method table has no row for a changed arc.** C-4(c), C-9(d) and C-14(c) (an arc removed, raised, or chosen for upgrade; 6 marks) match no row. §2.8 covers the first two. Add a row pointing to it.
4. **roadmap §2.8, "which arc to enlarge (C-14(c))" has no method.** Being in the minimum cut is not enough to pick the arc. For C-14, AD, BF, BH and CH are all in the only minimum cut (44), but AD, BH or CH gives 45 and only BF gives 46. Suggested line: the new maximum with one arc enlarged enough is the smallest cut that does not cross that arc forwards (for BF, the cut {T} against the rest, 46). The record entry itself is right.
5. **catalogues §6, "Current long chain ... → prove or judge (C-4, C-9, C-14)".** C-14 ends by choosing a pipe and deducing the effect (q17); it has no proof and no claim to judge. It also has a labelling step, which C-4 and C-9 do not ask for. Say "→ prove, judge a claim, or recommend a change". The sequence table row for C-14 is right.
6. **Clause tags for C-4 (record index and entry; catalogues §2 DC3 row).** Tagged DC4, DC5 only, but (c) turns on the minimum cut: the scheme accepts "in the minimum cut" as the reason (s5). DC3 fits as well (J). The DC3 count would become 12. The AS-compatible list does not change.
7. **catalogues §2, changes to a network: "The specification does not name them".** DC7 reads "Refine network flow problems including using nodes of restricted capacity" (spec p29), so node limits are an example and "refine" may cover arc changes. Note this possible reading beside the (J), since it bears on whether such parts are A level only.
8. **roadmap §2.8, "Why they work (upper capacities only)" cites C-9(d).** C-9 has lower capacities. The first two statements also hold with lower capacities; only the removal statement needs the restriction. Move the qualifier.
9. **catalogues §8, Context row: "units required in C-9(b)".** Units are also required in C-14(a)(ii) (s9) and C-17(c)(ii) (s14).
10. **Small items in one place.**
    - catalogues §7, "one number per arc" lists C-4, whose Figure 1 also has circled flows; C-7 or C-8 is a cleaner example. The drawn-cut row omits C-16.
    - record C-11: a second minimum cut of 50 exists, {S,A,B,C,D} {E,F,T}. Record C-15: {A,D,J} against the rest is also 37. Neither is asked for.
    - record, clipped labels: C-2 also seems to have I and G slightly clipped, C-5 has G, C-6 has F, C-8 has D. All are still readable.

## What was checked

- **Pages viewed as images:** C.pdf 1–21, Cm.pdf 1–18 (page 1 blank), AS.pdf, spec.pdf; all of them. Zoomed at 200–220 dpi: C-8, C-15 and the first C-17 network. The other figures were read at 95 dpi.
- **Specification:** all seven clauses, their AS and A level labels, section and page numbers. Correct.
- **Networks:** my own arc lists for the 17 networks (C-1 has none; C-17 has two) agree with the record on every arc, direction, bound and initial flow. All five initial flows (C-3 with its unknowns filled in, C-4, C-9, C-14, C-17) conserve and lie within bounds.
- **Recomputed by script** (linear programming, every cut enumerated; C-5 by eye):
  - sources and sinks, maximum and least feasible flow, and every cut value stated in the record;
  - both cuts of 300 in C-7, and the single cut of 27 in C-3;
  - C-4 without EG (79); every single-arc rise in C-9 and C-14; BF needing capacity 7;
  - all residual values in C-14 and C-17; least flow across every cut of the first C-17 network (12 for the two extra cuts, 11 for the scheme's cut on bare lower capacities); 19 with node E limited to 9.
- **By hand:** every scheme path and alternative path set in C-4, C-9, C-14 and C-17, and the node argument in C-17(b).
- **Schemes and reports:** every mark code, condition and report statement, row by row. All agree.
- **Printed defects:** all ten are real.
- **Totals:** 17 entries, 81 marks; C-17 part marks 9 against 11; family marks, sequences and action counts for current entries; clause counts; 39 marks for the four augmentation entries.
- **roadmap.md and catalogues.md:** every statement citing a C- entry, the scope tables, the method table against all 17 entries, and the general rules in roadmap §2.2–2.8. The current-entry figures in guide.md were also checked.

## What was not checked

- Legacy pages and textbook pages: no L-, C3, H5, O12 or O28 citation or count was checked.
- cases.md, books-notes.md, exam-record-legacy.md and correction-register.md were not opened. coverage.md was read, including its summary of audit round 1; the round 1 reports were not.
- Statements marked (J) about what a bare answer would score were read against the scheme wording only.
