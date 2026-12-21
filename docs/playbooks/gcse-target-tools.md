# GCSE target tools
- **Stage:** conceptual
- **Updated:** 2026-12-21

## Intention
Give the site one tool for every GCSE skill from grade 1 to 9, laid out as provisional cards so we can build towards it slowly.

## Decisions and rules
- The end goal is a tool for each skill. Nothing here is on the live site: the cards are provisional, in the Project plan only, with no route and no registry entry.
- The structure follows the MathsLinks skill list (155 skills, codes 1A–8P, I and O unused). Four groups are merged as Maths Genie merges them: 1A+1B, 1C+1D, 3S–3W and 4E+4F. That gives 148 targets.
- Two targets were created by us because their Corbett topics fit no skill and are real gaps: **NEW-A Collecting Data** and **NEW-B Money**. They have no code or grade yet. Binary and Dimensional Analysis were left out as not GCSE Maths.
- The sub-tools are the Corbett Maths topic names, verbatim, each placed under one best-fit tool (478 of 480 topics). They are provisional; a built tool may group them differently.
- Targets are grouped into 77 threads: a run of targets on one idea that climbs through the grades. A thread holds one idea (Pythagoras is on its own, right-angled trigonometry is on its own, the sine and cosine rules are together). Thread boundaries are a first grouping and are to be revisited later.
- Each target is marked Covered, Partial or Gap against our live tools: 32 Covered, 13 Partial, 105 Gap (counts as of 2026-12-21; the cards hold the live picture).
- Our existing tools are paired to targets, not changed. Several span more than one target.
- **Suggested splits, documented and not done.** These tools each cover more than one thread. Do not split them until Harry decides: Indices (powers and roots, index laws), Percentages (percentages of amounts, percentage change and reverse), Expanding Brackets (expanding, quadratic expressions) and Algebra Tiles (simplifying, expanding). Tools that span several targets inside one thread (Ratio Manipulation, Equations of Lines, Circle Properties, Perimeter & Area, Completing the Square, Simultaneous: Substitution) are fine as they are.

## Workflow
1. Open the GCSE target tools group in the site view of the Project plan. Pick a thread, then a target.
2. When Harry chooses a target to build, check its status and the tool paired to it.
3. Build it as a normal tool from a brief (`docs/reference/building-a-tool.md`), behind `enabled: false`, with the provisional sub-tools as the starting point for its sub-tools.
4. When it is built, move its card's state in the plan and re-pair the target to the new tool. Do not delete provisional cards.

## References
- `src/projectPlan/targetTools.json`
- `src/projectPlan/targetTools.ts`
- `specs/target-tools/`
- `docs/playbooks/building-a-tool.md`

## For agents
The provisional cards are generated from `src/projectPlan/targetTools.json` by `src/projectPlan/targetTools.ts` and added through `withCatalogue` (once, when their id is not already in the stored plan). They sit in the site tree as their own group, "GCSE target tools (provisional)": section card, thread cards, target cards (`target:<code>`) and provisional sub-tool cards (`target:<code>:<corbett video>`). Targets are plain cards; the state (Covered, Partial, Gap) and the paired tool are in each card's overview. The plan holds up to 3000 nodes (it was 1500; the provisional cards added about 700).

The readable record is in `specs/target-tools/`: threads, targets with every Corbett topic, the Corbett to MathsLinks pairing, and the three-way table with Maths Genie. Matches between a skill and a Corbett topic are either by link (MathsLinks links a file that is on that topic's row) or by name (my judgement); the pairing file says which. Do not add routes, registry entries or tools from these cards without Harry's decision.
