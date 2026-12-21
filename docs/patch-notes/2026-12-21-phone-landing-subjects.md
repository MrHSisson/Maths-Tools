Strand: Maths

## 2026-12-21 — Phone landing page: no Generators, no Classroom, a two-part subject switch

On a phone (or View as: Mobile) the landing page no longer lists the Generators category (`hideOnMobile` in the registry), and the Classroom tab is gone. The subject drop-down is now a two-part switch, GCSE Maths | A-Level (`src/components/LandingPage.tsx`). A remembered Classroom tab falls back to GCSE Maths on a phone. Laptops and sideways tablets are unchanged: three tabs, Generators listed.

Also brings in Codex's refreshed Maths Tools icon (branch `codex/maths-app-icon`, the upright calculator with the recessed display) so it ships with this branch.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
