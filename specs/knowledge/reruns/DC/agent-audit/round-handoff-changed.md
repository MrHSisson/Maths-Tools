# DC: changed-lines check

## Blockers

None.

## Discrepancies

None.

## Checked

- Every DC line in the diff: catalogues.md §4, chains.md chain 17(b), the C-17(b) record, the guide.md status line, and roadmap.md §2.7, §2.8 and §3.
- C.pdf pp15, 19 and 20 and Cm.pdf p13, as page images. The C-17 first network matches the record. The chain row carries the scheme's one condition (explain using a cut).
- By script:
  - C-17: feasible flows run from 12 to 13. The cut {S,A,B,C} gives 11 from the printed bounds. {S,A,B,C,D,E} and {S,A,B,C,D,E,F} give 12, and no other cut reaches 12. The printed flow of 12 is feasible and conserved.
  - C-14: the only minimum cut is {S,A,B,C}, value 44. Enlarging AD, BH or CH gives 45; BF gives 46.
- By argument: the lower bound on net flow across a cut; only a direct S to T arc crosses every cut forwards.
- Searched the DC files for the old forms ("least flow", the enlarging rule): none found.

## Not checked

- The status line's report of an earlier audit: the register and earlier reports were not opened.
- Lines that did not change, including C-17(c).
- The textbook page citations on unchanged lines.
