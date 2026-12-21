# Worked solutions and techniques
- **Stage:** developing
- **Updated:** 2026-12-18

## Intention
Show a worked example one meaningful step at a time, with a diagram where it helps.

## Decisions and rules
- Each step should show a move a teacher would write.
- Finish with the answer.
- Each move is explained the same way everywhere: the wording is in `docs/design/TECHNIQUES_GUIDE.md`. Tools write their own steps in that shape; there is no shared builder to wire up.
- A developing picture is chosen at the same time as the working is rewritten, for the same tool.

## Workflow
1. Find the move in the guide. If it is missing and a second tool needs it, add it there first.
2. Rewrite the tool's steps to match, and add or fix the picture in the same pass.
3. Check the steps end on the correct answer, on phone and laptop.

## References
- `docs/design/TECHNIQUES_GUIDE.md`
- `src/shared/techniques/` (old builders, being retired)
- `docs/playbooks/pictures.md`
- `docs/reference/toolshell.md`

## For agents
Follow `docs/design/TECHNIQUES_GUIDE.md` for working wording. The old shared builders in `src/shared/techniques/` are being retired tool by tool.

## Rollout (working and picture, one tool at a time)
Picture: the core representation from `docs/reference/pictures.md`; "has" = already there. Order: tools whose moves are most inconsistent first.

| Tool | Moves to align | Picture |
|---|---|---|
| solving-linear-equations | **working done 2026-12-21** | algebra tiles or balance (to do) |
| simultaneous-equations-elimination / -substitution | both simultaneous rows | none needed; substitution has graph |
| expanding-brackets | labels done 2026-12-21; has FOIL and grid diagrams | none more |
| completing-the-square | **working done 2026-12-21** | area model (to do) |
| collecting-like-terms | collect | algebra tiles |
| equations-of-lines | gradient, equation of a line | has graph |
| surds | simplify, rationalise (standard fold hides products) | none |
| iterations | substitute | none |
| add-subtract-fractions | common denominator, simplify | bar model |
| multiply-divide-fractions | multiply, divide, simplify | area model |
| fractions-of-amounts | labels done 2026-12-21 | bar model (to do) |
| percentages | percentage of, change | bar model / double number line |
| ratio-sharing | share in a ratio | has bar model |
| ratio-manipulation, speed-distance-time | scale | has ratio table |
| recipes, best-buys | scale, best buy | ratio table |
| indices, estimation | index laws, estimate | none |
| rounding, standard-form, decimals, integers | round, standard form | has number line / place value / counters |
| angle tools, bearings | angle fact | has diagrams |
| perimeter-and-area | perimeter / area | has shapes |
