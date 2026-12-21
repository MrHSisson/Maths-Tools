# ME · Layer 2 working draft

**Unverified.** Harry requested an early draft on 21 December 2026. [Layer 1b](README.md) awaits independent review. Reconcile every claim after that decision. No approved mapping or teaching decision follows from this file.

[Exam lookup](exam-lookup.md) gives provisional principal demands and locators for each collection.

References use chapter PDF positions before splitting. C- and L- numbers denote entries in the private exam inventory. Exam evidence applies only to the named items.

## Specification

7367 PDF 21–22 covers particle systems (ME1), composite bodies (ME2), lamina integration (ME3), bodies of revolution about the x-axis (ME4), sliding, toppling, suspension and inclined planes (ME5), and rigid-body equilibrium with moments and couples (ME6). The AS Mechanics sequence in 7366 PDF 16–18 ends at MD. No ME requirement is inferred for AS.

## Reasoning and boundaries

- **ME-K1 · Choose weights.** For total mass $M>0$, $M\bar{\mathbf r}=\sum m_i\mathbf r_i$. Use a common origin. A removed portion subtracts both mass and first moment. For uniform material of the same density, use lengths for wires, areas for thin laminas of equal thickness and volumes for solids. Unlike pieces need their own mass factors. Symmetry constrains the centre only when it also preserves mass distribution. C8 pp 3–11 and 14–18, O25 pp 6–11 and C-1.
- **ME-K2 · Integrate the appropriate element.** For a uniform lamina between $y=f(x)$ and $y=g(x)$ with $f\ge g$, vertical strips have area $(f-g)\,dx$ and midpoint height $(f+g)/2$. Integrate $x(f-g)$ and $(f^2-g^2)/2$ over the interval, dividing each result by total area for the corresponding coordinate. For a uniform solid generated about the x-axis, a perpendicular washer contributes volume $\pi(R^2-r^2)\,dx$ for outer and inner radii $R,r$. Its axial first moment uses the factor $x$. If the region crosses the axis, first find the actual radial extent of the rotated section to avoid double counting. C8 pp 26–32, H11 pp 18, 23–25 and 36–39, O25 pp 16–18.
- **ME-K3 · Decide how equilibrium can fail.** Under gravity alone a freely suspended body in equilibrium has its mass centre vertically aligned with the suspension point. For a body supported on a plane, solve equilibrium and test the friction bound and whether the reaction acts within the support. With plane contact, limiting sliding uses $|F|=\mu R$ and impending toppling moves the resultant to an edge. Compare admissible thresholds for the same loading. Neither equality follows merely from rest. C8 pp 35–38 and 40–44, H10 pp 22–28.
- **ME-K4 · Balance forces and moments.** The moment about a point uses $\mathbf r\times\mathbf F$, with $\mathbf r$ directed from that point to the force application. Shifting along the line of action adds a multiple of $\mathbf F\times\mathbf F=0$. Equal opposite forces on different parallel lines form a couple with zero resultant and a moment independent of origin. Equilibrium requires zero net force and zero net moment. Choosing a pivot through an unknown force removes that force from its moment equation. C9 pp 2–4, 11–12 and 16–24, H10 pp 2–10 and 14–18, O25 pp 2–5.

## Variations and publisher comparison

Cambridge C8 and C9 separate mass distribution from moments, while H10 precedes H11 and O25 opens with moments. C8 pp 26–32 and O25 pp 16–18 combine strip and rotation methods. H11 pp 17–23 treats volumes before the later centre calculations. A volume calculation alone is insufficient for an axial centre unless symmetry already fixes it. H11 p 23 includes a y-axis rotation. Keep the explicit ME4 boundary at the x-axis. Missing Oxford print 800–801 prevents a complete comparison for section 25.5.

## Exercise sets to compare

These are provisional starting points by reasoning step. A set can include other demands. Use the private inventory for visible labels and the page images to check individual items.

| Step | Sets and chapter PDF pages | Distinction to check |
|---|---|---|
| K1 | C8 8A pp 5–6, 8B pp 11–13 and 8C pp 20–24, H11 11.1 p 5 and 11.2 pp 13–16, O25 25.2A–B pp 7 and 9 and 25.3A–B pp 11 and 14–15 | Distinguish point masses, wire and lamina. A uniform wire weights lengths even if it encloses an area. |
| K2 | C8 8D pp 33–34, H11 11.3 pp 21–23, 11.4 pp 32–35 and 11.5 pp 39–42, O25 25.4A–B pp 18–20 | Identify the mass element first. H11 links a volume calculation in 11.3 to a centre calculation in 11.4. The latter also needs a first moment. |
| K3 | C8 8E pp 45–47 and H10 10.3 pp 25–28 | Locating the centre and testing the line of action against a support edge are separate steps. Test sliding independently where relevant. |
| K4 | C9 9A pp 6–9 and 9B pp 12–15, H10 10.1 pp 10–14, O25 25.1A–B pp 3 and 5 | A non-zero couple can remain even when the resultant force vanishes. Test both conditions for equilibrium. |
| K4 | C9 9C pp 19–20 and 9D pp 25–27, H10 10.2 pp 18–21, O25 25.5 and 25.5B pp 21–27 with a gap | Choose a moment origin. A magnitude alone can lose the direction needed when combining moments. |
| Mixed | C8 pp 49–57, C9 pp 29–32, O25 pp 28–29 and 31–34 | Check whether a centre is an intermediate result needed to locate a weight in an equilibrium calculation. |

## Assessment evidence

- **C-1 · C p 1, Cm pp 2 and 14.** A comparison of coordinates, worth B1. For three identical squares in the displayed positions, two centres lie in the right column while only one lies in the upper row. Equal weighting makes the horizontal mean larger. The report identifies equality as the most common incorrect choice, without attributing a cause.
- **C-2 · C p 1, Cm pp 2 and 14.** A vector product earns M1. The intermediate A1 accepts either sign of the resulting vector. The printed route to R1 requires the correct moment order in the exact magnitude argument. The report records lost final credit for reversal, and a distinction between merely taking a scalar product and using it to obtain the angle for an exact alternative solution.
- **C-3 · C p 1, Cm pp 2–3 and 14.** Part (a) carries B1 M1 M1 A1 R1. The scheme tolerates missing density in earlier work but requires a complete argument for final reasoning credit. The report records attempts to use the sector result where integration was required. Different orientations can support a valid derivation.
- **C-4 · C p 2, Cm pp 3–4 and 14.** In (a), M1 A1 A1 R1 allows omission of density in early integrals. The final independence argument needs the density factor visible. The report identifies use of a lamina for a solid, changing the element being integrated.
- **C-7(a) and C-14(b) · C pp 3–4 and 8–9, Cm pp 5, 10–11 and 14–15.** In both derivations the uniform density cancels in the ratio. The schemes still require it in the working for full credit. The C-14 report records very few full-credit responses in (b). These requirements concern the evidence for a derivation, even where the final centre is independent of density.

These are selected comparisons. Further scheme and report pairings and individual exercise assignments remain open.
