Strand: Maths

## 2027-01-01 — Minimum Spanning Tree: two levels, with maximum trees

Kruskal, Prim and Prim on a table now have two levels. Level 1 teaches the algorithm on a 5–6 node network, step by step. Level 2 is practice on an 8–9 node network set in context, with a Tree Types option (minimum, maximum, both ticked by default) at both levels; the working is there at both levels, largest edge first for a maximum tree. The setting, tie, network size and "ask for" options are gone. On a phone the edge list sits in the working step, not under the network. A full-screen picture now stays open when a phone is turned, and the network tools no longer ask for it to be turned.

On the Studio design the table now sits under the question, switching between table and network steps happens only on a phone, the colour key appears only in the working, and questions and worked answers can be printed. Printed networks are all drawn at one scale, so a small network prints small instead of being stretched to fill the space.

Prim on a table is now worked from bare dots: only the chosen edges are drawn. The table is marked as on an exam paper (numbered columns, lines through used rows, ringed entries), and on a laptop it has the whole picture area of the question, with the dots on a second page as on a phone.

Prim on a table has many more edges (about five a vertex at Level 2): only the tree is drawn, so the extra ones cost nothing visually.

On a phone each edge of Prim on a table is two steps (the table, then the network), and the Reveal answer card has Table and Network pages.

Spanning trees is removed: Network terminology already asks whether a set of arcs is a spanning tree.

New Changing the tree (in place of Constrained trees): what a forced, free, banned or newly offered link, or a removed place, does to a tree already found (Levels 1–2), and building from a link that already exists, on a network or a table (Level 3).

Network Fundamentals is audited and switched on for the public (from the next merge).

Audited tools (Network Fundamentals, Minimum Spanning Tree) now open in the Studio design for everyone, with no switch back to Classic, and carry a Studio tag (from the next merge).

Agent: Claude Code
Notes: Generator in src/tools/Decision/MinimumSpanningTree.tsx; new DecisionProblem field maximum (the validator checks it). The level-by-level and exam-setting options and the two-minimum-trees exchange were removed.
