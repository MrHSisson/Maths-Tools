Strand: Maths

## 2027-01-01 — Network Fundamentals: new terminology questions

Network terminology now asks: Level 1, count nodes and arcs, explain a weight and total the network (roads, rail times or cable costs); Level 2, every degree, the odd nodes and the sum of degrees; Level 3, path or cycle, spanning tree, and Eulerian or semi-Eulerian. Every network has seven nodes, and the network size and distance options no longer apply to this sub-tool.

From the audit: the working on Studio pages (every Decision and Mechanics skill tool) now ends with the answer, and the step line stops at the last step. Network Fundamentals can print questions (with their tables) and no longer asks for the phone to be turned in full screen.

Networks and matrices was rebuilt the same way: Level 1 converts a network to a table or back, Level 2 completes a part-drawn network and a part-filled table from each other, Level 3 is Level 1 with directed arcs and a From / To table. The one size option is small (3–5 nodes) or large (6–8). Cells still to be filled are now empty, not dashed. Studio pages now show a question’s part-filled table (Least distances Level 2 was showing direct distances).

The table now sits under the question (filled, part-filled, or empty to complete), tables are ruled in black like an exam paper, directed networks are drawn in the same style as the others, and these networks keep most of their optional arcs.

Level 3 now has pairs joined both ways (two arcs). Level 2 tints, in the table, the cells to fill and the values whose arcs need drawing; added arcs and values show in green. On a phone each working step is split: look it up on one picture, record it on the other; a laptop keeps one step per row with the large picture fixed. On a phone the table and network swipe side by side in the picture panel; on a laptop the table shrinks so the question never scrolls. Printed networks are larger.

Least distances now has two levels: one shortest route where the obvious way loses, and a least-distance table with blank cells to fill and routes to give. Level 1 teaches the method (a route to beat, shortest arcs out first, stop a path once it is no longer shorter); Level 2 is practice and just states each shortest route. The whole-table level is gone (the travelling salesperson tool has it).

Agent: Claude Code
Notes: Questions in src/shared/decision/networkTerms.ts. New DecisionProblem field promptLines sets a prompt out on separate lines.
