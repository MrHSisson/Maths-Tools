Strand: Maths

## 2026-12-21 — Technique Library stripped, answers never printed twice

Agent: Claude Code
Notes: The Technique Library page, its eleven preview pages and the technique spec template are removed. The Techniques guide (`docs/design/TECHNIQUES_GUIDE.md`) is now the one place a move's wording lives, and it can be read in the Project plan under Techniques. Separately, a closing step that only restates the result the step before it reached ("Answer:", "Write the final answer:", "The solutions are:") is dropped: Data Units, File Sizes, Standard Form (multiply and divide, add and subtract), Surds, Collecting Like Terms, Circle Properties, Solving Trig Equations and Factor Theorem were doing it. A new check in the generator tests fails any tool that does it again.
