# Composite shapes: recap and trapezia — lesson plan

**Status:** superseded by the combined deck (see `composite-shapes.md`, Revision 12); implemented (build script `composite-shapes-recap.build.ts`; reuses `composite-shapes.build.ts` and `composite-shapes-art.ts`).
**Audience:** the class that met Composite shapes, did well, struggled with trapezia and did not reach the worksheet. Seen infrequently, so the recap is deliberate.
**Lesson:** 60 minutes: 20 recap, 20 trapezia, 20 worksheet (the first lesson's pinned worksheet, unchanged: answers 63, 87, 78, 84, 64, 81, 54, 50).

## Teaching sequence

| Min | Slide | What happens |
| --- | --- | --- |
| – | Title, objective | Three success criteria: recall single areas, use the trapezium formula, split / find lengths / add or subtract. |
| 0–20 | Quick recall (5 min timer, on request) | Rectangle, triangle, parallelogram with a sloping side, a right-angled triangle given by its three sides. |
| | Three steps | Split, find missing lengths, add or subtract; heights are at right angles. |
| | Model + question: add | Box with two identical triangles (52), then a parallelogram on a rectangle (70). New shapes and numbers, not last lesson's. |
| | Find the mistake | The sloping side used as the height, on a new triangle (18, 12, 15: 108; wrong 135). |
| | Model + question: subtract | Square cut-out (144), then a triangular cut-out with no help (164). |
| 20–40 | Parts of a trapezium | The parallel sides a and b, the height h, and the sloping sides that are not used. |
| | Why it works | Two copies make a parallelogram of base a + b and height h: 5, 9, 4 gives 28. By click. |
| | Model | Four lines of working, sloping side marked as the distractor (14, 8, 4: 44). |
| | Two questions | Right-angled with a marked sloping side (11, 8, 4: 38); on its side (10, 4, 6: 42). |
| | Find the mistakes | Ali used the sloping side, Beth forgot to halve (15, 9, 4: 48; wrong answers 60 and 96). |
| 40–60 | Before you start, worksheet | The formulas on one slide, then the picture worksheet (print it, or answers on a click). |

## The traps

1. Using the sloping side as the height (model, right-angled, mistakes).
2. Forgetting the half (mistakes, every model line says "Halve it").
3. Not seeing the parallel sides when the trapezium is turned (on its side).
4. Not finding the trapezium's height from a total (practised on the worksheet, questions 7 and 8).

All answers recomputed in the build script from each picture's own outline. No decimals anywhere. No number asked in the recall is shown or worked elsewhere in the deck (`assertFreshNumbers`), and no answer matches a worksheet answer.
