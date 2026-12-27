# DC audit: textbooks (dc-a1-books)

Scope: C3, H5, O12, O28 (57 pages); `cases.md`, `books-notes.md`, and the statements in `roadmap.md` and `catalogues.md` that rest on them.

**Verdict: return for correction** (1 blocker).

## Blockers

### B1. Dummy-arc capacity rule is stated without its supply-limit exception

- **Where:** `books-notes.md` warning 5 ("only need to be **at least** large enough") and the "Dummy arcs" row of "Where the books differ"; `roadmap.md` §3, row "Several sources or sinks" ("capacities at least the totals"); `catalogues.md` §4, row "Supersource/supersink arcs" ("capacity at least the total out of that source / into that sink"). `roadmap.md` §2.4 first bullet says "must be ... at least the total"; its second bullet then gives a case where that is false.
- **What is wrong:** when a supply limit is given, the new arc carries the limit, which can be below the total leaving that source. Using the total then gives a wrong maximum.
- **Evidence:** H5 p84 Ex5.2 Q1. Availabilities 8, 12, 10; outgoing capacities total 10, 14, 12. Recomputed maximum with the limits: **27** (as `cases.md` has it). With arcs "at least the totals": **29**. (Ex5.2 Q4 also gives limits below the totals, 20 < 27 and 30 < 35; its maximum is 47 either way.)
- **Correction:** in all four places add "unless a supply limit is given (or a demand limit, J); the new arc then takes the limit". In §2.4 make the second bullet an exception to the first.

## Discrepancies

- **D1.** `cases.md`, H5 p84 Ex5.2 Q2, "Checked (mine)" 15 is wrong. It reuses the Ex5.1 Q1 network (Fig 5.6), whose maximum is **27**. The source is B (the arrow on AB points towards A) and the sink is E; the drawn cut, {A,B,C,D} against {E,F,G,H}, has value 27, and a flow of 27 exists. 15 is the maximum of one of the Ex5.1 Q2 networks.
- **D2.** `cases.md`, O12 p393 Example 1: "6n/11a" should be 6 nodes, **10 arcs** (counted at high zoom).
- **D3.** `books-notes.md`, "Repeated networks", is incomplete: (a) the O28 p873 Example 4 network is the O12 p397 supersource illustration (labels C and D swapped); (b) O28 28.2A Q1 reuses the shape of O12 12.7A Q1a; (c) O28 28.2A Q4 reuses the shape of O12 12.7A Q4.
- **D4.** Unlisted printed slip: O28 p864 states that inflow equals outflow at **every** node, with no exception for S and T. H5 p75 (Note) does the same; H5 p76 then gives the exception. Neither is in the defect tables. Related locator: `roadmap.md` §2.1 cites H5 p75 for the form with the exception; it is on p76.
- **D5.** `catalogues.md` §5, augmentation row: O28 28.2B Q2, Q3 and Q5 explicitly ask for flow augmentation but appear only under supersource and node-limit styles. All 106 rows do appear somewhere (confirmed).

## Confirmed

- **`cases.md`:** 106 rows (C3 39, H5 26, O12 17, O28 24). Figures checked from page images; maxima and cut values recomputed by script. All values and descriptions agree except D1 and D2.
- **C3 MP9** has no feasible flow as printed: confirmed, as are the node-by-node test passing and the cut that contradicts the stated maximum.
- **Printed defects** listed for the books (C3 11, H5 5, O12 4, O28 7): all checked and real.
- **`books-notes.md` warnings 1–4** and the order-of-teaching and "differ" tables: agree with the pages (warning 5 and the dummy-arc row: B1).
- **"Alternative answers":** H5 Ex5.2 Q4 split between sinks is not unique (confirmed by script).
- **`roadmap.md` §2, §3, §5, §6** book statements and **`catalogues.md` §1–§5, §7** book references: no further error found.

## Checked and not checked

- **Viewed:** every page of my part: C3 21, H5 15, O12 7, O28 14 (57), with zooms where an arrow, weight or arc count was in doubt. Nothing sampled.
- **Not checked:** the exam record files and every claim resting on exam entries or reports (C- and L- ids, counts in `roadmap.md` §4 and `catalogues.md` §6 and §8 report rows); specification page references in `roadmap.md` §1; the random-network script claims in `coverage.md`; `guide.md`.
- **Not opened:** correction register, other audit files, first-pass and old record folders, Git history.
- Nothing edited except this report; nothing committed.
