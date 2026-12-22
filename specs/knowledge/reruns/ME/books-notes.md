# ME book notes: centres of mass and moments in the three textbook series

Companion to [cases.md](cases.md). Sources: Cambridge AQA Mechanics chapters 8 and 9, Hodder AQA Mechanics chapters 10 and 11, Oxford Further Maths chapter 25. Built by Claude from the page images; self-checked only, not independently approved. Items marked (J) are my own judgement. Page references: **C8 p**, **C9 p** = chapter PDF page; **H p**, **O p** = printed page.

## 1. Cambridge chapter 8, "Centres of mass" (C8 pp 1–57)

Files: `C8a.pdf` = pp 1–32, `C8b.pdf` = pp 33–57 (file page + 32). No print page numbers.

### 1.1 Where it starts and its sequence

- The whole chapter is labelled for A Level students only (C8 p1).
- Stated aims (p1): particles, uniform rods and symmetrical laminas; standard 2D and 3D shapes; composite bodies including bent wires; integration for uniform laminas and uniform solids of revolution; equilibrium, including suspension of a lamina and toppling or sliding of a lamina acted on by several forces.
- "Before you start" (p1) assumes: vector arithmetic; integrals of the type ∫x f(x) dx; moment of a force (A Level Mathematics Book 2, ch 19); F ⩽ μR (Book 2, ch 18).
- It opens by contrasting the particle model with bodies whose mass is spread out, and defines the centre of mass as the single point where the mass can be modelled as located (p1–2).

| Order | Section | Pages | Worked examples | Exercise |
|---|---|---|---|---|
| 1 | Systems of point masses (line, then plane) | 3–6 | 8.1–8.3 | 8A, Q1–9 |
| 2 | Standard shapes: rod, symmetrical lamina, triangle, sector, wire arc | 7–13 | 8.4–8.9 | 8B, Q1–9 |
| 3 | Composite bodies: added parts, removed parts, wires, then 3D standard solids and shells | 14–24 | 8.10–8.17, Work It Out 8.1 | 8C, Q1–14 |
| 4 | Integration: laminas, then solids of revolution | 25–34 | 8.18–8.24 | 8D, Q1–10 |
| 5 | Equilibrium of a rigid body: suspension, toppling on a slope, toppling or sliding on a slope, then under applied forces on a horizontal plane | 35–47 | 8.25–8.33 | 8E, Q1–16 |
| – | Checklist | 47–48 | – | – |
| – | Mixed practice 8 | 49–57 | – | Q1–15 |

### 1.2 Vocabulary and notation

- **Terms defined:** centre of mass (p2); rod, "uniform rod" (constant mass per unit length, p7); lamina, uniform lamina (constant mass per unit area, zero thickness, p7); median (p8); wire, "a one-dimensional but flexible solid object" (p10); composite body (p14); density as mass per unit volume, or per unit area for a lamina (p25); rigid body (p35).
- **Other words used:** moment of mass (p3–4); "light" (mass not counted, p4); framework (p17); solid of revolution, frustum (p23, p31); annulus (tip, p24); freely suspended, point of suspension (p35); limiting equilibrium, about to topple, on the point of toppling or sliding (p39–47).
- **Centre of gravity** appears once, in Key point 8.6 (p8), where the rest of the chapter says centre of mass.
- **Notation:** M = total mass; (x̄, ȳ), often as a column vector; G = centre of mass; A or V for area or volume in the integration formulae; 2α = full angle at the centre of a sector or arc; R and F for normal reaction and friction (N also used in WE 8.33); θ or α for the slope angle.

### 1.3 Formulae, definitions and key points, with conditions

| Ref | Content | Conditions printed | Page |
|---|---|---|---|
| Text | Two identical particles: centre of mass at the midpoint. Unequal: x̄ = (m₁x₁ + m₂x₂)/(m₁ + m₂); divides the join in ratio m₂ : m₁ | particles | 3 |
| KP 8.1 | M x̄ = Σmᵢxᵢ | particles on a straight line | 3 |
| KP 8.2 | M(x̄, ȳ) = Σmᵢ(xᵢ, yᵢ) | particles in a plane | 4 |
| KP 8.3 | Uniform rod: midpoint | uniform | 7 |
| KP 8.4 | Symmetrical uniform lamina: on any axis of symmetry; at the intersection if more than one | uniform, symmetrical | 7 |
| Text | Rectangle: mean of the four vertices | rectangle | 8 |
| KP 8.5 | Triangle: medians meet at the mean of the vertices | uniform triangular lamina (text above) | 8 |
| KP 8.6 | Triangle: 2/3 along a median from the vertex. "Will be given in your formula book" | triangular lamina | 8 |
| KP 8.7 | Sector of radius r, angle 2α radians: 2r sin α/(3α) from the centre, on the axis of symmetry. Formula book | radians; α is half the angle | 10 |
| KP 8.8 | Wire bent into a circular arc: r sin α/α from the centre. Formula book | uniform wire; radians; α half the angle | 11 |
| KP 8.9 | Composite body: M(x̄, ȳ) = Σmᵢ(x̄ᵢ, ȳᵢ), M = Σmᵢ | parts' centres of mass used | 14 |
| Text | Removed part: M(x̄, ȳ) = m₂(x₂, y₂) − m₁(x₁, y₁), M = m₂ − m₁ | m₂ is the lamina before removal | 16 |
| Text | Wire bent into straight sections: point masses at the middle of each section | uniform wire | 16 |
| KP 8.10 | Solid hemisphere 3r/8 from centre; hemispherical shell r/2 from centre; solid cone or pyramid h/4 above base; conical shell h/3 above base (both on the line from the base centre to the vertex). Formula book | standard uniform bodies (J: "uniform" is not repeated inside the box) | 17–18 |
| KP 8.11 | x̄ = ∫x f(x) dx / ∫f(x) dx; ȳ = ½∫f(x)² dx / ∫f(x) dx, limits 0 to a | uniform lamina bounded by y = f(x), x = 0, x = a, y = 0 | 25 |
| KP 8.12 | x̄ = ∫πxy² dx / ∫πy² dx; centre of mass on the axis of revolution | uniform solid of revolution about the x-axis, 0 to a | 29 |
| KP 8.13 | Freely suspended rigid body hangs with its centre of mass vertically below the point of suspension | freely suspended | 35 |
| KP 8.14 | Topples if the centre of mass is vertically above a point of the plane outside the line of contact | "sufficient friction to prevent sliding" | 40 |
| Text | Stable if the vertical through G falls within the line of contact; limiting if G is vertically above the end of the line of contact | rough incline | 39 |
| Text | Equilibrium of a rigid body: resultant force zero and resultant moment zero | rigid body | 35 |
| Text | On a slope, normal reaction and friction act where the weight's line meets the plane; at toppling they act at the point toppled about | rigid body on incline | 42 |
| Rewind | F ⩽ μR; F = μR when about to slide | friction | 42 |

The chapter checklist (p47–48) repeats most of these. It gives only the x̄ integral for laminas (no ȳ) and does not list the four 3D standard results of KP 8.10.

### 1.4 Printed warnings, tips and method notes

- **Common error** (p10): α is half the angle at the centre of the sector; halve before using the formula. **Common error** (p11): the same for the wire arc, angle in radians.
- Tip (p25): use standard results where possible; integration is needed for non-standard shapes or non-uniform density, and to derive some standard results.
- WE 8.21 side note (p30): when the question says "show by integration", the formula-book result cannot simply be quoted.
- WE 8.7 side note (p10): keep at least four significant figures in intermediate coordinates for a 3 s.f. answer.
- WE 8.8 side note (p10) and WE 8.9 side note (p11): work in radians.
- WE 8.12 and 8.13 side notes (p15–16): areas can stand for masses when the lamina is uniform; check the answer looks sensible against the diagram.
- WE 8.14 side note (p17): the centre of mass of a wire need not lie on the wire.
- WE 8.25 and 8.27 side notes (p35, p38): draw the line from the suspension point through G as the vertical; rotating the page may help.
- WE 8.24 side note (p33): take care with signs in integration by parts.
- Tip (p40): use a diagram to place the centre of mass above the line of contact.

### 1.5 Level labels

A Level only, stated for the whole chapter (p1). No section is separately marked AS or extension. Exercise question numbers are printed in different colours (black, green, blue, red, purple); the key to the colours is not in the supplied pages. Items tagged as AQA past questions: 8E Q16 (2013); Mixed Q6 (2011), Q9 (2015), Q10 (2010), Q11 (2007), Q12 (2008), Q13 (2012), Q14 (2006). Mixed Q15 has no tag.

### 1.6 Representations and diagrams

- Number-line diagrams of masses with arrows from an origin (p3–4).
- Grid diagrams with coordinates or column vectors labelled at points (p5–6, p20–22); shaded laminas on a unit grid, which must be read for dimensions.
- Dimensioned outline drawings with vertex letters; dashed lines for joins and axes of symmetry.
- 3D sketches (cone, hemisphere on cylinder, hat, frustum, rocket).
- Graphs of y = f(x) with the region shaded; the solid of revolution sketched along the x-axis.
- Suspension figures: a red or dashed line labelled "vertical" drawn through the suspension point and G, so the body is shown unrotated (p36–39).
- Incline figures: body drawn tilted with the weight arrow through G, shown in three states (stable, limiting, toppling, p39–40); force diagrams with R, F, W (p42–43).
- Cross-sections of boxes, cubes and blocks with an applied force at a labelled point and angle (p43–47, p53–56).

### 1.7 Printed defects and oddities

| Where | Printed | Should be | Effect |
|---|---|---|---|
| p16, WE 8.13 diagram | side BC labelled 30 cm | 5 cm (same as AD), or no label | misleading dimension; the working uses 5 |
| p16, WE 8.13 answer | "units" | cm | none |
| p15–16, WE 8.12 | full disc whose diameter is BC, "joined to" the rectangle, mass = 600 + 100π | the left half of the disc lies over the rectangle, so this is only right if the two laminas are overlaid (J) | ambiguity: a joined semicircle would give a different answer |
| p17, WE 8.15 side note | r sin α / a | r sin α / α | none |
| p26, rearranged formulae | second line reads A x̄ = ½∫f(x)² dx | A ȳ = … | wrong formula if copied |
| p27, WE 8.18 | integrand x⁴ + 8x² + 16x | x⁴ + 8x² + 16 | none; the next line integrates correctly |
| p33, WE 8.24 | first by-parts line subtracts ∫(sin 2x)/4 dx | it should be added | none; the following lines are correct |
| p33, WE 8.24 | x̄ = 1.10 "radians" | a length on the x-axis, no angle unit | wrong unit |
| p34, 8D Q5 diagram | curve peaks level with the tick 4 | maximum of x√(5 − x) is about 4.30 | sketch only |
| p39, WE 8.28(b) side note | G will be vertically below G | vertically below E | garbled |
| p43, WE 8.32 question | show that k = 18/19 | 18/49 (the worked answer) | the "show that" target is wrong |
| p44–45, WE 8.33 | "moment of T"; mg × h = … | the force is W; h = 5 | labels only |
| p45, 8E preamble | x-axis horizontal, y-axis vertical for Q1–4 | a freely hung lamina has GX vertical, so these axes cannot describe the hanging position (J) | read the questions as angles within the lamina |
| p53, Mixed Q10(c) | θ is not restricted | the inequality μ < cos θ/(cos θ − sin θ) assumes θ < 45° | missing condition |
| p56, Mixed Q14 diagram | point labelled (x, 0) | (x̄, 0) | label only |

### 1.8 Coverage and exercise counts

All 57 pages viewed. Worked examples 8.1–8.33 (33), Work It Out 8.1. Exercises: 8A 9, 8B 9, 8C 14, 8D 10, 8E 16, Mixed practice 15: **73 numbered questions**, every one with at least one row in cases.md. No answers section is supplied. The "Focus on … Proof 2" page referred to on p8 (triangle centre of mass proof) is not supplied.
