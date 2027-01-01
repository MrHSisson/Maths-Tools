Strand: Maths

## 2027-01-01 — Audit menu by specification, with every sub-tool

The audit page's menu is now specification part (DA–DG, MA–ME), then Practice and Exam, then each sub-tool under its tool. Network Fundamentals, Network Modelling, Spanning Tree, Travelling Salesperson and Route Inspection no longer show as one "Whole tool" row, and the Dimensional Analysis exam tool is listed. The AS versions of "Max flow = min cut" and "Supersource / supersink" open the right page.

Agent: Claude Code
Notes: Menu built in src/audit/menu.ts; src/tests/auditMenu.test.ts checks every tool lists its sub-tools. Marks saved against the old "Whole tool" row or the old flows "Explain and justify" row are no longer shown.
