# DC chain check (dc-chaincheck)

Fresh audit of `chains.md` and `styles.md`, plus the lines changed by commit 48088df in `roadmap.md`, `catalogues.md`, `books-notes.md`, `cases.md` and the two exam records.

## Blockers

None found.

## Discrepancies

1. **styles.md, "Judge a claim", Shared.** "The answer has to end by saying whether it is right" is a marking rule across chains, and C-2(c)(ii) is a counterexample: the question already says the claim is wrong and its E1 needs only a valid explanation. Delete it, or limit it to C-2(c)(i), C-4(c), C-6(c) and C-9(d).
2. **styles.md, "Change the network", Shared.** "The minimum cut says what happens" is too general. In C-14(c) the minimum cut (SABC, 44) contains AD, BF, BH and CH, so it does not pick out one arc; roadmap §2.8 says that being in a minimum cut is not enough. The C-17(c)(iv) scheme argues from the flow through the node. Delete it, or add that caveat.
3. **chains.md, chain 4, legacy note.** L-5, L-10 and L-12 are named as opening with the same ask (2 marks). L-14(a)(i) and L-17(a)(i) also ask it, with lower capacities, for 1 mark, as in the current chain. Add them.
4. **chains.md, chain 10, legacy variations "None with these asks".** L-23(a)(i), (ii) ask for the sources and the sinks (1 + 1). L-13(b)(i), (ii), L-14(a) and L-17(a) ask for a cut value and then what follows (1 + 1). Say "None as a whole question" and name these.
5. **chains.md, chain 16, legacy note.** It says L-13, L-15 and L-19 open with a cut and what follows. L-13 opens with super nodes; its cut is part (b).
6. **chains.md, L-34.** It is placed under "Augment from zero flow", but the question gives no starting point. styles.md says so; the chains entry does not. Add the note.
7. **styles.md, "Show that a flow is the maximum", legacy list.** Confirm or verify parts are missing, for example L-2(c), L-4(c), L-18(d)(iii), L-20(b), L-22(d)(ii), L-27(c)(ii), L-28(b), L-31(b), L-36(b). Add them, or say the list gives examples.
8. **chains.md, "to settle" (possible addition).** How the theorem must be cited varies: C-2(c)(i) and C-7(c) need a reference to it, C-9(c) accepts naming or explaining it, C-17(c)(iii) concludes by it. Not listed as a question to settle.
9. **C-15(a)(ii).** The scheme's "OE" is not recorded. Trivial.

## Verified

- **Chains 1–17:** parts, order, givens, arcs, asks, marks and the meaning of each mark match the question and scheme pages.
- **Legacy-only entries:** marks and asks match. All 36 legacy entries are placed exactly once, and part marks sum to each total.
- **"To settle" items 1–8** are all real. The groupings are real, apart from the notes in 3–6.
- **General rules:** none found beyond 1 and 2. No count across chains found.
- **Recomputed by cut enumeration:** maxima for C-2 (79), C-3 (27), C-4 (110), C-6 (54), C-7 (275), C-8 (90), C-9 (79), C-11 (50), C-14 (44), C-15 (37), C-17 (13 and 22), L-23 (124), L-30 (16), L-36 (650, or 700 with the added arc). All agree.

## Second task: lines changed by 48088df

No blockers and no wrong changed line found.

- **Current and legacy record lines** agree with the pages, including the added cuts (C-11, C-15), report notes and printed-defect notes (L-1, L-5, L-6, L-13, L-25, L-36).
- **Specification:** the DC1–DC7 wording was read; the DC7 quotation is exact, and DC5–DC7 are A level only (AS stops at DC4).
- **Books:** each changed page reference was checked in C3, H5, O12 and O28: labels, backflow, cut set and source/sink sets, feasibility, unsaturated, theorem consequence, how augmentation ends, page ranges, and the exercise codes added to the catalogue.
- **MP9 is infeasible as printed.** Arcs EB, CD and ET must carry at least 3 + 1 + 3 = 7 out of {C, E}, but only BC (at most 5) enters it.
- **3B Q8, Ex5.3 Q6 and 28.2B Q7** do ask about a changed network or condition.

## Coverage

- **Viewed as images, every page:** C.pdf (21), Cm.pdf (18), L1.pdf (63), L1m.pdf (73, reports included).
- **Viewed for the changed lines:** C3 pdf pages 1–20; H5 pp77–88; O12 pp392–398; O28 pp864–877; the A-level and AS specification pages.
- **Not opened as images:** C3 pdf page 21; the opening pages of the H5 chapter (before p77); book answer pages.
- **Not checked:** unchanged lines in `roadmap.md`, `catalogues.md`, `books-notes.md`, `cases.md` and the exam records, except where a chain rests on them; `correction-register.md` and the other audit reports (not opened, as instructed).
- **Not recomputed:** maxima of legacy entries other than L-23, L-30 and L-36; these were compared with the schemes only.
