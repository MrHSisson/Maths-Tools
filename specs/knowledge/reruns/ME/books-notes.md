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
| p31, WE 8.22 | first line has π in the numerator, ∫πx(rx/h)² dx, but not in the denominator | ∫π(rx/h)² dx below | none on the answer 3h/4; matters because π must be kept in a derivation |
| pp22, 26, 40, 41, 45, 46: WE 8.18, 8.29, 8.30; 8C Q3, the rod in Q5; 8E Q8, Q11–13 (lamina, rod, cones, wire) | "uniform" not printed | uniform | uniform not printed; assumed (J). The answer needs it |

### 1.8 Coverage and exercise counts

All 57 pages viewed. Worked examples 8.1–8.33 (33), Work It Out 8.1. Exercises: 8A 9, 8B 9, 8C 14, 8D 10, 8E 16, Mixed practice 15: **73 numbered questions**, every one with at least one row in cases.md. No answers section is supplied. The "Focus on … Proof 2" page referred to on p8 (triangle centre of mass proof) is not supplied.

## 2. Cambridge chapter 9, "Moments and couples" (C9 pp 1–32)

File `C9.pdf`; no print page numbers.

### 2.1 Where it starts and its sequence

- A Level only (C9 p1). Aims: calculate moments; use couples; use vector methods for moments; model situations solved with moments.
- "Before you start" (p1): resolving forces (A Level Mathematics Book 2, ch 18); moments of perpendicular forces (ch 19); centre of mass of a uniform rod or lamina (chapter 8 of this book); the cross product (Further Mathematics Book 2).
- It starts from the Mathematics idea of turning effect and moves to forces that are not perpendicular to the line to the pivot.

| Order | Section | Pages | Worked examples | Exercise |
|---|---|---|---|---|
| 1 | Moments (F d sin θ, resultant moment, components on rods and laminas) | 2–9 (p10 blank) | 9.1–9.4, Work It Out 9.1 | 9A, Q1–9 |
| 2 | Introduction to couples | 11–15 | 9.5, 9.6 | 9B, Q1–7 |
| 3 | Vector methods (2D, then r × F in 3D) | 16–21 | 9.7–9.11 | 9C, Q1–13 |
| 4 | Problem solving (ladders, crane, single equivalent force, couple with a force, rolling friction couple) | 21–27 | 9.12–9.16 | 9D, Q1–10 |
| – | Checklist | 27–28 | – | – |
| – | Mixed practice 9 | 29–32 | – | Q1–15 |

### 2.2 Vocabulary and notation

- Moment ("turning effect"), pivot, line of action, clockwise / anticlockwise, resultant moment, newton metres (p1–3).
- Uniform lamina, uniform rod, non-uniform rod (p2).
- **Like forces** (parallel, same direction), **unlike forces** (parallel, opposite), **couple**, torque, sense of a couple (p11–12).
- Vector cross product, M = r × F; position vector, displacement vector (p17–18).
- "Single force that could replace the system" and "equivalent" (p22, p27); the word *resultant* is used for moments and for forces.
- Notation: bold i, j, k and column vectors; square-bracket column vectors in one AQA reprint (p31); R, R_x, R_y, R_H, R_v for reactions; F for friction or an applied force.

### 2.3 Formulae, definitions and key points, with conditions

| Ref | Content | Conditions printed | Page |
|---|---|---|---|
| KP 9.1 | Moment of F about P = F d sin θ, where d is any distance from P to the line of action along a segment making angle θ with it. Units N m | d and θ as in the figure | 2 |
| KP 9.2 | Resultant moment = difference of the clockwise and anticlockwise sums, in the sense of the larger | – | 3 |
| Tip | In equilibrium: zero resultant force and zero resultant moment about any point | equilibrium | 3 |
| KP 9.3 | On a rod, use the components perpendicular to the rod; parallel components pass through the point | point on the rod | 4 |
| Text | Couple: two unlike forces of equal magnitude not acting along the same line. Three or more parallel forces can also form a couple | – | 11 |
| KP 9.4 | A couple has a turning effect but no translation; it makes a rigid body rotate; its moment is the same about every point | rigid body | 11 |
| Text | M = r × F, r from the point of reference to any point on the line of action | – | 17 |
| KP 9.5 | Resultant moment ΣMᵢ = Σ(rᵢ × Fᵢ) about an arbitrary centre O | – | 17 |
| Text | The resultant moment generally depends on the point chosen; for a couple it does not | – | 19 |

No formula is given in the chapter for the line of action of a single equivalent force: the method (equate force components and moments of the two systems) is shown only in WE 9.14 (p22–23).

### 2.4 Printed warnings, tips and method notes

- WE 9.2 (p3): redraw the diagram when it is unclear which angle is needed; round to an accuracy that suits the data.
- WE 9.3 (p4): introduce a length (2x) when none is given; take moments about the pivot to remove unknown reactions; convert grams to kilograms; with g = 9.8, give 2 s.f.
- WE 9.4 (p5), 9.13 (p22), 9.16 (p24): take moments about the point where unknown forces act.
- WE 9.6 (p12): to prove a couple, show the resultant force is zero and the moment is not.
- WE 9.12 (p21): too many unknowns, so take moments to remove a reaction; use the 7-24-25 triple.
- Tip (p20): equilibrium means zero resultant force and zero moment.
- The book prints no "Common error" box in this chapter.

### 2.5 Level labels

A Level only for the whole chapter (p1). Question numbers are colour-coded as in chapter 8; no key supplied. AQA-tagged questions: Mixed Q6 (2011), Q9 (2010), Q10 (2013), Q12 (2012), Q14 (2012), Q15 (2013).

Scope (corrected at synthesis): AQA 7367 ME6 reads "Determine the forces acting on a rigid body in equilibrium. Use of moments and couples.", so couples are named. Vectors are not named, but current-paper entry C-2 asks a 3D r × F moment.

### 2.6 Representations and diagrams

- Force arrows with a marked angle and a distance along a dashed segment (p2–3).
- Rods and laminas drawn tilted with only some forces shown; the weight often has to be added (p7–9).
- Parallel-force "comb" diagrams on a horizontal bar for couples (p11–13); forces along the edges of rectangles (p13–14, p25).
- i–j axis sketches for vector examples (p16).
- Ladder, crane, cylinder-in-groove, roller-and-ledge, hinged girder and shelf figures; a plan view of a car (p15).

### 2.7 Printed defects and oddities

| Where | Printed | Should be | Effect |
|---|---|---|---|
| p4, WE 9.3 | 3g × cos 30° − F × 2x = 0 | 3g x cos 30° − 2xF = 0 (the x is missing) | none on the answer |
| p5–6, Work It Out 9.1, Solution 3 | 6 × 2 sin 60° − 4 × 3 sin 30° = −4 | the expression equals +4.4; the sines are also attached to the wrong forces | error-spotting item; no solution given as fully correct (Solution 1 has no sense) |
| p6–8, 9A Q1–3 diagrams | several are not to scale (for example Q1(b) positions, Q3(a)(ii) angle labelled 60° drawn near 30°) | work from the labels | picture can mislead |
| p7, 9A Q2(b)(i) | side labelled 25° below horizontal but drawn near 36° | with the labels the weight is 0.06 m right of P (clockwise); as drawn it is left of P | the sense of the answer depends on which is trusted |
| p16, WE 9.7 | net moment 8 N m anticlockwise from 2×2 − 1×1 + 1×3 + 2×1 | 15 N m anticlockwise about (1, 3) | wrong answer and wrong working |
| p17, text after WE 9.8 | "more than once force" | more than one force | none |
| p16, WE 9.8 question | "find the moment of the sense of the couple" | find the moment and sense | none |
| p18–19, WE 9.10 | third force given as −2i + 3j − 2k but worked as 2i + 3j − 2k; answer 24 N m | \|(3, 5, 11)\| = √155 ≈ 12 N m | wrong answer |
| p19, WE 9.11(c) text | the displacement lines name the forces of WE 9.10 | the forces of WE 9.11 | labels only; the arithmetic is right |
| p21–22, WE 9.13(a) | T sin 50° × 1 = 40 cos 60° × 4; T ≈ 100 N | the load is 40g N and its moment arm about C is 4 sin 60°: T = 160g sin 60°/sin 50° ≈ 1.77 kN | answer wrong by a factor of about 17 |
| p24–25, WE 9.16 | couple 500 N m; vertical equation uses R sin 20° for each normal and takes the two reactions equal; μ = 0.7 | a normal to a 20° plane has vertical part R cos 20°; with friction opposing the couple the two reactions are unequal; the largest couple these data allow is r W sin 20° ≈ 3.4 N m. The printed equation gives μ = 17, not 0.7 (0.7 would fit a couple of 20 N m) | unusable as an example |
| p31, Mixed Q11 | same groove model with 200 N m, find r | for μ = 0.55 > tan 15° the cylinder rolls up a plane when the couple reaches W r sin 15°, giving r ≈ 12 m; copying WE 9.16 gives 1.48 m | unreliable question |
| p9, 9A Q7 | no directions for the 30° and 60° forces | both upward must be assumed | under-specified |
| p27, 9D Q8(b) | "create"; third force direction not stated | "crate"; up gives 1.75 m, down 0.25 m from A | two answers |

### 2.8 Coverage and exercise counts

All 32 pages viewed (p10 is blank). Worked examples 9.1–9.16 (16), Work It Out 9.1. Exercises: 9A 9, 9B 7, 9C 13, 9D 10, Mixed practice 15: **54 numbered questions**, every one with at least one row in cases.md. No answers section supplied. Mixed Q15 reprints C8 8E Q16 word for word (both tagged AQA 2013).

## 3. Hodder chapter 10, "Moments of forces" (H10a, H10b; print pp 217–244)

H10a.pdf holds print pp 217–237, H10b.pdf pp 238–244. Locators are print pages.

### 3.1 Where it starts and its sequence

It starts from a see-saw (p218) and introduces the rigid body model as the reason the particle model is no longer enough (p219). Equilibrium with zero resultant force is recalled from the book's chapter 3 (p221).

| Order | Section | Pages | Examples | Exercise |
|---|---|---|---|---|
| 1 | Introduction to moments: rigid bodies, sense, couples, equilibrium, levers, single equivalent parallel force | 217–229 | 10.1–10.3 | 10.1, Q1–11 |
| – | Experiment with a balancing rule and pulley | 229–230 | – | – |
| 2 | The moment of a force which acts at an angle: hinges, ladders | 230–237 | 10.4–10.6 | 10.2, Q1–11 |
| 3 | Sliding and toppling | 238–244 | 10.7, 10.8 | 10.3, Q1–9 |
| – | Key points and learning outcomes | 244 | – | – |

There is no mixed or review exercise in the supplied pages.

### 3.2 Vocabulary and notation

Moment ("turning effect"), fulcrum, pivot, pivot edge, rigid body / body, rigid body model, particle model, line of action, sense (positive anticlockwise, negative clockwise), couple, resultant, equivalent force, class 1 and class 2 lever, freely hinged, light inextensible string, on the point of sliding / toppling / tipping / turning. G for centre of mass; F, R friction and normal reaction; R_H, R_V hinge components; S wall reaction; μ.

### 3.3 Formulae, definitions and key points, with conditions

| Ref | Content | Conditions | Page |
|---|---|---|---|
| Definition | Moment of F about O = Fd, d the perpendicular distance from O to the line of action; unit N m; always name the point; zero if the line passes through it | 2D | 220, 244 |
| Convention | Anticlockwise positive, clockwise negative ("usually") | 2D | 220, 244 |
| Text | Two equal opposite forces on different lines have moment Fd about every point; any system with zero resultant force and non-zero total moment is a couple and rotates a rigid body | rigid body | 220–221 |
| Text | Equilibrium: resultant force zero and total moment zero (checking one point is enough) | – | 221, 244 |
| Note | A freely hinged joint can exert a force in any direction but no moment | negligible friction in the hinge | 222 |
| Text | The single force equivalent to two parallel forces has their sum and a line found by equating moments; with unlike forces it may lie outside them or reverse | forces not forming a couple (the P = Q case is not discussed here) | 224–225 |
| Text | Moment of an angled force = Fd sin α (here d is the length OA to the point of application, not the perpendicular distance, and α the angle between OA and the force), or the moment of the perpendicular component alone | the parallel component passes through O | 230–232, 244 |
| Text | A surface's resultant contact force must act through a point on both surfaces | – | 238 |
| Text | Sliding limit: F = μR. Toppling limit: pivot at the lowest contact point E; centre of mass directly above E and the resultant reaction acts vertically through E | the second holds when gravity and the contact are the only forces | 238–239 |
| Text | Three non-parallel forces in equilibrium are concurrent | three forces | 239 |
| Text | Under an applied force the normal reaction acts somewhere in the contact area and, at toppling, through the edge turned about | – | 239 |

### 3.4 Printed warnings, tips and method notes

- Hint (p220): the force and its perpendicular make a "T" (for turning).
- Note (p221): for a couple the moment is the same about any corner or point.
- Notes (p223): choose the point to minimise unknowns; a uniform plank's weight acts at its centre; a force through the point has no moment.
- Notes (p233): take moments about the foot of a ladder to remove two unknowns.
- Discussion points ask about the value of g (p218) and about why an assumed upward hinge component is justified (p232).
- No boxed "common error" warning appears in this chapter.

### 3.5 Level labels

None printed (no AS / A-level / extension marks in the supplied pages). Exercise questions carry coloured bars (green, amber, red) down the margin; no key is supplied. One question is tagged [MEI] (10.3 Q7, p243).

### 3.6 Representations and diagrams

Right-angle marks between a force and its moment arm; force diagrams redrawn beside the situation figure; before/after pairs for replacing two forces by one; component triangles; block-on-slope three-state strip (in equilibrium, about to topple, toppling, p238); rig drawings for the experiments; photographs for discussion.

### 3.7 Printed defects and oddities

| Where | Printed | Should be | Effect |
|---|---|---|---|
| p221, centre of the page | the letter a is missing: "P × /2 + P × /2 = P" | Pa/2 + Pa/2 = Pa | in the supplied image; unreadable without the margin note |
| p224, lever cases 1 and 2 | the letter a is missing from both moment equations | F(l − a) − Wa = 0, F = Wa/(l − a); Fl − Wa = 0, F = Wa/l | formulae unreadable as supplied (may be a fault of this copy) |
| p225, Figure 10.22 | the distance is labelled x | the margin box calls it y | naming only |
| p229, Figure 10.29 (10.1 Q9) | the resultant arrow is labelled X N | Y N | the question cannot be read from the figure alone |
| p237, 10.2 Q10(iv) | μ = 0.9, "how far up before it begins to slip" | the least μ needed at the top is 0.511, so it never slips | the question's premise is wrong or the value is (J) |
| p239–240, Example 10.7 | question gives μ = 0.9; figure box and solution use 0.4 | one value | with 0.9 the sliding force is 17.6 N; the conclusion (slides) is unchanged |
| p240, Example 10.7 | toppling "needs to exceed 29.5 N" | 24.5 N, as the line above finds | wrong figure in the conclusion |
| p241, 10.3 Q2 | "A force is P is applied" | a force P is applied | none |
| p242, 10.3 Q5 | the θ at which sliding and toppling coincide lies outside the drawn range (≈ 131.6°, a downward force) | – | answer is surprising; worth knowing (J) |

### 3.8 Coverage and exercise counts

All 28 pages viewed (21 + 7). Examples 10.1–10.8 (8). Exercises 10.1 11, 10.2 11, 10.3 9: **31 numbered questions**, matching the inventory's Q1–11, Q1–11, Q1–9, each with at least one row. Two experiments and ten discussion points also have rows. No answers section supplied.

## 4. Hodder chapter 11, "Centre of mass" (H11a, H11b; print pp 245–288)

### 4.1 Where it starts and its sequence

Starts p245 with a mobile as a discussion point. Page numbers below are printed pages.

| Pages | Section | Exercise |
|---|---|---|
| 246–250 | 1 The centre of mass: one dimension, composite bodies | 11.1 (pp 249–250), Q1–10 |
| 250–260 | 2 Two- and three-dimensional bodies: points, composites, removal, triangle, table of standard shapes | 11.2 (pp 257–260), Q1–13 |
| 261–267 | 3 Calculating volumes of revolution (no centres of mass) | 11.3 (pp 265–267), Q1–10 |
| 267–279 | 4 Centres of mass of solids of revolution by integration; standard solids and shells; hanging, toppling, sliding or toppling | 11.4 (pp 276–279), Q1–12 |
| 279–286 | 5 Centres of mass of plane regions: lamina integrals, strips both ways | 11.5 (pp 283–286), Q1–13 |
| 287–288 | Key points 1–7; learning outcomes | – |

The inventory's set for 11.1 ("Q1–5") is incomplete: the exercise runs to Q10, over pp 249–250 (PDF pages 5–6 of H11a), so the brief's instruction to check Q1–10 was right.

### 4.2 Vocabulary and notation

"Centre of mass"; particle model and rigid body model (p246); "composite body" (p248); "lamina" (plural "laminae"), "uniform", area density σ, "centroid" (the centre of mass of a lamina of the same shape and negligible thickness, p279); "median" (p254); "solid of revolution", "rotational symmetry" (p261); "elementary discs" and "elementary strips" (p261); density ρ (p268); "shells (hollow bodies with negligible wall thickness)" (p271). Position written as (x̄, ȳ), as column vectors (pp 252–253, 280) and as **r̄** in the key points. "c.o.m." in table headings.

### 4.3 Formulae, definitions and key points

| Page | Content | Condition as printed or needed |
|---|---|---|
| 247, 250–251, 287 | M x̄ = Σ mᵢxᵢ, and the same for y and z; M r̄ = Σ mᵢrᵢ, M = Σ mᵢ | particles, or parts replaced by their centres of mass |
| 248 | The centre of mass of a symmetrical body lies on the axis of symmetry | uniform body assumed |
| 253–254 | A removed part is handled as uncut = remaining + removed | uniform |
| 254 | Triangle: centroid on each median, two thirds of the way from the vertex | uniform lamina |
| 256 | Solid cone or pyramid h/4 from base; hollow cone or pyramid h/3; solid hemisphere 3r/8; hollow hemisphere r/2; semicircular lamina 4r/(3π) | uniform; "lies on its line of symmetry"; hollow means open, without a base (J) |
| 262, 265, 287 | V = ∫ π y² dx about the x-axis; V = ∫ π x² dy about the y-axis | the other variable written in terms of the variable of integration |
| 268, 287 | (∫ y² dx) x̄ = ∫ x y² dx; V x̄ = ∫ π x y² dx; about y: (∫ π x² dy) ȳ = ∫ π y x² dy | "uniform density", solid of revolution about that axis |
| 271 | Table: solid sphere (4πr³/3, height r above the lowest point), solid hemisphere (2πr³/3, 3r/8), solid cone (πr²h/3, h/4) | uniform |
| 272 | Shells: hemisphere area 2πr², r/2; cone area πrl with l = √(r² + h²), h/3 | curved surface only, negligible thickness |
| 273 | A hollow can be treated as a solid of negative mass | same density |
| 274–275 | On the point of toppling the centre of mass is vertically above the lowest point of contact; no sliding needs μ ≥ tan α | no sliding, or compare the two |
| 280, 288 | A = ∫ y dx; A x̄ = ∫ x y dx; A ȳ = ∫ y²/2 dx | region between the curve and the x-axis, σ constant |
| 283, 288 | A = ∫ x dy; A x̄ = ∫ x²/2 dy; A ȳ = ∫ y x dy | region between the curve and the y-axis |

Key point 1 (p287) states the defining property: the moment about any point of the whole mass at the centre of mass equals the sum of the moments of the parts.

### 4.4 Printed warnings, tips and method notes

- "Always start by drawing diagrams" for areas and volumes (p262).
- Leave π in unless a decimal is asked (p263); substitute constants late (p271); check the answer against the diagram (p271).
- Hint: cos²x identity (p265). Hint: rotate the page instead of redrawing the hanging diagram (p273).
- Find the area first (p282); choose the strip direction that gives the easier integral, writing x in terms of y for horizontal strips (p283).
- A trap the text flags only once, at 11.5 Q1(c) on p283 ("Take care over the length of the strip"), and not at Q1(b) or Q5 (J): for a region symmetric about the x-axis the strip height is 2y, and for a strip that does not start at the axis the p283 and p288 formulae must be adapted.

### 4.5 Level labels

None printed (no AS / A-level / extension marks in the supplied pages). Exercises carry green, amber and red bars with no key supplied. [MEI] tags: 11.2 Q9, 11.4 Q10, 11.5 Q9.

### 4.6 Representations and diagrams

Masses on a light rod with signed distances; point masses on axes; shapes on squared grids; shaded composite shapes with dimensions; tables of "mass / distance of centre of mass" per part (pp 272, 274, 277, 278); solids of revolution with one elementary disc; regions with one elementary strip and a dot at its centre; hanging-body diagram drawn twice (level and as it hangs, p273); tilted body with the vertical through the centre of mass and the angle α marked at both G and the plane (pp 274–275).

### 4.7 Printed defects and oddities

| Where | Printed | Should be | Effect |
|---|---|---|---|
| p249, Example 11.4 | (0.15 + 0.05) x̄ … ⇒ x̄ = 28.75 with masses in kg and distances mixed between m and cm | one unit throughout | units only |
| p250, text | "as in Figure 11.13" for the point-mass plot | Figure 11.12 | wrong cross-reference |
| p252, Example 11.5 | angle 9° from rounded coordinates | 8.5° | premature rounding |
| p266, 11.3 Q6 | "Figure 11.43 shows the ellipse" | Figure 11.40 | wrong cross-reference |
| p275, Example 11.16 | "a rough plan"; μ ≥ 4r/h | plane; "topples before it slides" needs μ > 4r/h (J) | typo; boundary case |
| p274, Example 11.15 | no statement about sliding | "assuming it does not slide" (J) | 67.4° needs μ above 2.4 |
| p272–273, Example 11.14 | OB = 28 cm assumes the handle starts at the outer radius | say which rim point (J) | 27 cm would give 10.0° |
| p276, 11.4 Q1(i) | "the lines x = 1 and = 3" | x = 3 | missing letter |
| p277, 11.4 Q8(iii) | "the minimum value of α for which S does not topple" | maximum | as printed the answer would be 0 |
| p279, 11.4 Q12(iii) | the scooped-out block is "similar" | the same curve y = kx² cut at a smaller depth (J) | geometric similarity gives 3.96 cm, not the printed 4.45 cm |
| p282 Figure 11.57, p288 Figures 11.71–11.72 | the strip position on the axis is labelled δ | the general value of x or y | labelling only |
| p286, margin note on the salinon | refers to "the circle with AB as diameter" and "this figure" | no such figure or points are on the page (J: note misplaced) | none for the mathematics |
| p253 Example 11.7 (only the solution says uniform); p259, 11.2 Q8 | "uniform" not printed | uniform | uniform not printed; assumed (J). The answer needs it |

### 4.8 Coverage and exercise counts

All 44 pages viewed (22 + 22). Examples 11.1–11.18 (18), Activity 11.1 (1), three discussion points. Exercises 11.1 10, 11.2 13, 11.3 10, 11.4 12, 11.5 13: **58 numbered questions**, each with at least one row. Exercise 11.3 and Examples 11.10–11.11 ask only for volumes (rows under VR). No answers section supplied.

## 5. Oxford chapter 25, "Centres of mass and stability" (O25; print pp 779–814)

`O25.pdf` has 34 pages: print pp 779–799, then 802–814. **Print pp 800–801 are missing** (between PDF pages 21 and 22). Locators are print pages.

### 5.1 Where it starts and its sequence

It starts from moments as already met in Mathematics (the chapter opener, p779, points back to the moments chapter there) and adds couples before any centre of mass.

| Pages | Section | Examples | Exercises |
|---|---|---|---|
| 779 | Chapter opener: aims, prior knowledge, careers | – | – |
| 780–783 | 25.1 Moments and couples | 1–4 | 25.1A Q1–6; 25.1B Q1–6 |
| 784–787 | 25.2 Centre of mass for point masses and laminas | 1–2 | 25.2A Q1–6; 25.2B Q1–8 |
| 788–793 | 25.3 Centres of mass for laminas and solids: standard results, composites, removal | 1–4 | 25.3A Q1–7; 25.3B Q1–11 |
| 794–798 | 25.4 Further topics: integration for laminas and solids of revolution, suspension | 1–3 | 25.4A Q1–6; 25.4B Q1–8 |
| 799–807 | 25.5 Equilibrium: coplanar systems, ladders, hinges, the vector product | 1, 3, 4, 5 seen (2 is on the missing pages) | 25.5A not seen; 25.5B Q1–30 (pp 804–807) |
| 808–809 | Chapter summary, skills checklist, review | – | Review Q1–13 |
| 810 | Exploration ("Going beyond the exams") | investigation | – |
| 811–814 | Assessment with mark tariffs | – | Q1–29 |

Toppling and sliding have no section of their own: they appear in 25.5B, the review, the assessment and the summary (p808). Suspension is taught at p787 (Example 2) and p797. So stability questions sit inside mixed sets.

### 5.2 Vocabulary and notation

Moment, torque, pivot, resultant moment, couple, cantilever, "clamped", "coplanar", framework, lamina, "light", "uniform", frustum, "freely suspended", "topple". "Breaking strain" is used for the greatest tension in a string (pp 811, 813). Positive anticlockwise, negative clockwise; units written N m or Nm. Centre of mass G(x̄, ȳ); total mass M; area or volume density ρ; semi-angle α of an arc or sector; **r** × **F** for the vector moment with **r** = **QP** (from the point Q about which moments are taken to the point P of application). The term "centre of gravity" was not seen.

### 5.3 Formulae, definitions and key points

| Page | Content | Condition as printed or needed |
|---|---|---|
| 780, 808 | Moment = F × d, d the perpendicular distance; anticlockwise positive; resultant is the signed sum | about a named point |
| 780, 808 | Couple: two equal and opposite forces not in the same line; moment F × d about any point | – |
| 782 | Angled force: components, or perpendicular distance; both give F l sin θ | l from the point to where the force acts (end of the rod), so l sin θ is the perpendicular distance; θ between force and rod |
| 784, 808 | M = Σ mᵢ; M x̄ = Σ mᵢxᵢ; M ȳ = Σ mᵢyᵢ | point masses |
| 788 | Symmetry; triangle: medians, two thirds from the vertex; arc: r sin α / α; sector: 2r sin α / (3α) | uniform; α in radians, half the angle; "listed in your formula booklet" |
| 790 | mass = area × area density; density may differ between parts | laminas |
| 792 | Conical shell h/3 from the base, hemispherical shell r/2; formula booklet gives 3D results, usable without proof | shells; same axis |
| 794, 808 | M = ρ∫y dx; M x̄ = ρ∫xy dx; M ȳ = ρ∫½y² dx | uniform; curve, x-axis, x = a, x = b; y ≥ 0 is needed but not stated (J) |
| 795 | For a region symmetric about the x-axis the strip length is 2y and ȳ = 0 | symmetry |
| 796, 808 | x̄ = ∫xy² dx / ∫y² dx; ȳ = 0 | uniform solid, rotation through 360° about the x-axis |
| 797, 808 | Freely suspended: G vertically below the point of suspension (or the axis) | equilibrium |
| 799, 808 | Coplanar equilibrium: components zero in two different directions and total moment of forces and couples zero; "equivalent conditions" such as one direction and moments about two points | the line joining the two points must not be perpendicular to the resolving direction; this is **not printed** (J) |
| 803, 808 | Moment of F at P about Q is **r** × **F** | vectors |
| 808 | No toppling on a plane if the line of action of the weight falls within the side in contact | the summary states no friction condition; sliding is separate |

### 5.4 Printed warnings, strategies and method notes

- Strategy boxes: draw a clear diagram and take account of direction (p782); summarise data in a table (p786, p790); take distances from the correct axes (p786); use symmetry and standard results (p790); work from first principles, or quote a formula if you can recall it accurately (p797).
- Reaction at the pivot does not appear when moments are taken there, but it exists (p783).
- Area density may vary across a shape (p790). Distances measured from a chosen origin can be negative (p792).
- Choose resolving directions and the moment point to keep the algebra simple (p799); margin notes "avoid S and T in this equation" (p802).
- Moment about a point is really about an axis through it perpendicular to the plane (p803).
- No box headed as a common error was seen.

Points a solver can trip on that the book does not flag (J):
- 25.5B Q23 (p806, drum in a V): with μ = 0.5 > tan 20°, the drum leaves one plane before both contacts can slip. The greatest couple is 68.4 N m; assuming both contacts limiting gives 85.1 N m.
- 25.5B Q16 (p806): "at an angle of 60° against a wall". Measured from the wall the answer is 0.524W; measured from the floor the ladder never slips.
- 25.5B Q15 (p806): the geometry is fixed only if the rod is a tangent at B.
- 25.5B Q5(b) (p805): the two pictured orientations put different corners downhill (45° and 54.5°).
- 25.3B Q1(c) (p792): it is not clear whether (ii) keeps the semicircle of (i).
- Review Q13 (p809): the sides of the rod on which the angled forces lie are not given.

### 5.5 Level labels

No AS, A-level or extension mark was seen. The exploration page is headed "Going beyond the exams" (p810). Each section splits into "Fluency and skills" (A exercises) and "Reasoning and problem-solving" (B exercises). Assessment questions carry mark tariffs.

### 5.6 Representations and diagrams

Force arrows on arms with right-angle marks; force resolved on a rod and the perpendicular to an extended line of action (p782); point-mass grids; data tables per part (mass, x, y); composite laminas with G₁, G₂ and dashed joins; thin-strip and thin-disc diagrams (pp 794–796); tension/weight and reaction/weight pairs for a hanging body (p797); ladder, roller, hinge and wall figures; a vector **r**, **F** figure with the perpendicular x (p803); L-shape drawn tilted on a slope in two orientations (p805); trapezium prism on a wedge (p814).

### 5.7 Printed defects and oddities

| Where | Printed | Should be | Effect |
|---|---|---|---|
| p790, Example 2 | lamina named OABCD; A is not marked on the figure | label A at the foot of the triangle's upright | naming only |
| p785, 25.2A Q5 | masses "placed on coordinates axes" at points that are not on the axes | "in the coordinate plane" | none on the answer |
| p791, Example 2(b) | y = 2.17 | 2.18 from unrounded values (the book rounds 14.1 and 4.27 first) | rounding carried into the answer |
| p798, 25.4B Q8(b) | hole of radius 5 cm centred on AB, 5 cm from O, in a pendant of half-width 7.5 cm | a hole that fits | the hole crosses the edge; the formal answer 12.4° describes no real object |
| p802, Example 3 | cos 73.8° | 73.7° (2θ from unrounded θ) | rounding only |
| p804, Example 5 | **M** = −27**i** + 17**j** + 24**k**, magnitude 39.9 N m | **M** = −27**i** − **j**, magnitude 27.0 N m (checked by script) | **wrong worked answer** |
| p804, 25.5B Q5(a) | square removed of side 2 cm from a square with AB = 4 m | one unit throughout | as printed there is effectively no change to the square |
| p811, Assessment Q3 | AB = 5 cm and BC = 3 m | AB = 5 m (J) | 42.0° becomes 89.4° as printed |
| p813, Assessment Q23 | hole radius "r cm" with every length and the values of r used in metres | r m | unit clash |
| p798, 25.4B Q2, Q3; p804, 25.5B Q2–4; p809, Review Q7 | "uniform" not printed | uniform | uniform not printed; assumed (J). The answer needs it |
| p811, Assessment Q4(b) | "coordinates of the uniform solid formed by …" | coordinates of the centre of mass of the solid | wording only; answer (14/5, 0) |

### 5.8 Coverage and exercise counts

All 34 supplied pages viewed. Examples seen: 25.1 four, 25.2 two, 25.3 four, 25.4 three, 25.5 four (**17**), plus one exploration investigation. Exercise questions: 25.1A 6, 25.1B 6, 25.2A 6, 25.2B 8, 25.3A 7, 25.3B 11, 25.4A 6, 25.4B 8, 25.5B 30 (**88**), Review 13, Assessment 29: **130 numbered questions**, each with at least one row in cases.md. **Not read:** print pp 800–801 (end of Example 1, Example 2 if it is there, and any Exercise 25.5A), so no comparison of 25.5A with the other exercises is possible. No answers section supplied.

## 6. Differences and conflicts between the books

No two books were found to disagree on a standard centre of mass result they both print. The differences are in scope, order and conditions. All judgements here are mine (J).

| Point | Cambridge (C8, C9) | Hodder (H10, H11) | Oxford (O25) |
|---|---|---|---|
| Order | centres of mass (ch 8) before further moments (ch 9) | moments (ch 10) before centres of mass (ch 11) | moments and couples, then centres of mass, then equilibrium |
| Arc and sector results | given (KP 8.7, 8.8) and drilled | not found in ch 11; semicircular lamina only | given (p788) |
| Source of standard results | "formula book" | table p256, shells p272 | "formula booklet" |
| Lamina integrals | region bounded by y = f(x), x = 0, x = a, y = 0; checklist omits ȳ | strips in both directions (dx and dy) | x-axis boundary, a to b; symmetric regions with strips 2y |
| Volumes of revolution | inside the centre of mass integrals | a full section of its own (11.3) before the centres | inside the centre of mass integrals |
| Toppling | section on stability; "sufficient friction to prevent sliding" | ch 10 compares sliding and toppling under forces; ch 11 on slopes | no teaching section; summary statement only (p808), practice in mixed sets |
| Vector moments r × F | ch 9, 2D and 3D | not in ch 10 | p803 and 25.5B, mainly 3D |
| Couples | ch 9 section; rolling friction couple (WE 9.16) | brief (pp 220–221) | full treatment, including clamped cantilevers |

Reprints and near-repeats (count once where the brief asks): C8 8E Q16 and C9 Mixed Q15 are word for word the same. Within Oxford, 25.2B Q5 and Assessment Q10 use the same data; 25.3B Q3(a) and Assessment Q15(a) are the same triangle with the two legs relabelled; Review Q1 is 25.2B Q1 with one mass changed; Assessment Q3 (p811) uses the data of 25.2B Q1 and adds suspension from A; Review Q4 (p809) uses the lamina of 25.4A Q2(a) (p796) and adds suspension from (4, 2).

One solving difference to watch: the groove-cylinder couple model in C9 (WE 9.16, Mixed Q11) and Oxford 25.5B Q23 are the same situation. In each, when μ exceeds tan of the plane angle, the body leaves one plane before both contacts slip (section 2.7).
