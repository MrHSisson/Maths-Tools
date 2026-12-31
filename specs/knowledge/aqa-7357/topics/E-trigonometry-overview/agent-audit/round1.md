# Trigonometry overview: audit round 1

A fresh-context agent that did not write the page. Checked: every line of overview.md and guide.md against the roadmap, catalogues, books-notes, chapter-ends, coverage and guide of the three chapter E records, and chapter E of [chapters.json](../../../chapters.json). No textbook page was opened. The first-pass folders were not opened. The same agent then applied the findings, so the fixes have not been checked by anyone else.

**Result: 1 blocker, 17 discrepancies. All fixed in the page.**

Section numbers are those of the page as audited; sections 5 to 7 are now 6 to 8.

## Blocker

| ID | Page said | Records say |
|---|---|---|
| B1 | Section 3, Modelling, "AS introduces": bearings and surveys (J) | They are GCSE skills (J): Year 1 roadmap 1.1 and catalogues 2. The page's own section 1 also says GCSE, so it contradicted itself on a level |

## Discrepancies: levels

| ID | Page said | Fix |
|---|---|---|
| D1 | E3: "A2 adds exact values (see section 2)", but section 2 did not mention that the index lists exact values under A2 without separating degrees from radians | Said in section 2; the E3 row now says radians by the owner's decision |
| D2 | E1: triangle rules shown only as AS | Also GCSE |
| D3 | E7: only radian equations given as A2 | Equations that need an A2 identity added |
| D4 | E8: "(J)" sat on the fact that the books set AS proofs | The fact is printed; the AS tag is the judgement |
| D5 | Stopping at the calculator's answer: AS only | Also A2 (Cambridge Year 2 chapter 7 p12) |
| D6 | Second sine-rule angle mistake: AS, with no (J) | (J) added, as in section 1 |
| D7 | Chords and segments given as A2 with no (J) | (J): not named in the index |
| D8 | Section 2 left out bearings and elevation | Added |

## Discrepancies: content

| ID | Page said | Fix |
|---|---|---|
| D9 | H6 stood for two chapters (Year 1 and Year 2) with no warning | Warning added at the first use |
| D10 | Formulae mostly missing; those shown had no conditions | One short table with level and condition; links to the full lists |
| D11 | Error tables did not say they are a selection. "Do not copy" entries such as CD-6, HD-2, C-D8 and C-D11 are not in them | Said so, with links to the full "do not copy" lists |
| D12 | H-D8: no correct interval | −α to 2π − α added |
| D13 | Common mistakes left out the wrong area angle, early rounding, the sign from the quadrant, tan⁻¹ read as 1/tan and the cosine compound sign | Added |
| D14 | Later calculus needs only radians and double angles | Small and compound angles added (sine from first principles) |
| D15 | Needs missing: sin x = sin(180° − x) for the second sine-rule answer; equations in radians for modelling | Added |
| D16 | What the books say about the formula book left out | Added as the books' claims, not checked against AQA |
| D17 | Whether an AS paper may set an identity proof was not listed as open | Added to the gaps |

## Checked and right

- The remaining level tags, and all chapter and section references.
- Every printed-error code in section 6: its record, place and correction.
- The owner's decision is labelled as a decision, not specification wording. The open point (angles beyond 90°) is stated as open and matches Year 1 roadmap 6.
- The remaining gaps and dependencies.

The page and guide also said that the Year 1 blocker fix was not rechecked. That was true when written; it has since [passed](../../E-trigonometry-year-1/agent-audit/recheck-blocker.md), and both now say so.
