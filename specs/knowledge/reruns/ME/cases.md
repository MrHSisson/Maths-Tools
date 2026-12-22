# ME case tables: textbook examples, activities and exercise questions

Topic: centres of mass and moments (AQA Further Mechanics). This file holds the **textbook** rows: Cambridge chapters 8 and 9, Hodder chapters 10 and 11, Oxford chapter 25. Notes on each book are in [books-notes.md](books-notes.md). Exam questions are recorded separately and are not in this file.

**Status.** Built by Claude from the page images. Self-checked only; not independently approved.

**Reading it.**
- One row is one worked example, activity, question or part. Parts that use the same method are sometimes joined in one row, with every answer listed.
- "Answer" is my own working, not the book's. Where the book prints an answer and it differs, the difference is noted in books-notes.md under printed defects.
- Locators: **C8 p**, **C9 p** = chapter PDF page of the Cambridge files (C8 runs on across its two split files; no print page numbers). **H p** = Hodder printed page. **O p** = Oxford printed page. The PDF-to-print offsets are in books-notes.md.
- IDs: C = Cambridge, H = Hodder, O = Oxford. WE = worked example, MP = mixed practice.
- The grouping of rows into ideas is my own (J). The content of each row is what the source gives and asks. A multi-part question appears under each idea its parts use.
- g = 9.8 m s⁻² unless the row says otherwise.

## Row counts

| Code | Idea | Cambridge ch 8 | Cambridge ch 9 | Hodder ch 10 | Hodder ch 11 | Oxford ch 25 | All |
|---|---|---|---|---|---|---|---|
| MO | Moment of a force; resultant moment | 0 | 8 | 6 | 0 | 0 | 14 |
| ME | Parallel forces: equilibrium of rods, beams and similar (supports, ties, tilting) | 0 | 2 | 13 | 0 | 0 | 15 |
| NE | Equilibrium with non-parallel forces: hinges, ladders, strings, limiting friction | 0 | 22 | 10 | 0 | 0 | 32 |
| CP | Couples | 0 | 20 | 1 | 0 | 0 | 21 |
| FS | Systems of forces in a plane: resultant, line of action, reduction | 0 | 18 | 3 | 0 | 0 | 21 |
| PL | Centre of mass of particles on a line | 6 | 0 | 0 | 0 | 0 | 6 |
| PP | Centre of mass of particles in a plane or in space | 6 | 0 | 0 | 0 | 0 | 6 |
| ST | Standard shapes used directly (rod, rectangle, triangle, sector, arc, standard solids) | 15 | 0 | 0 | 0 | 0 | 15 |
| AD | Composite of particles with rods, laminas or solids | 10 | 0 | 0 | 0 | 0 | 10 |
| CL | Composite laminas built by adding shapes | 12 | 0 | 0 | 0 | 0 | 12 |
| RM | Laminas with parts removed | 8 | 0 | 0 | 0 | 0 | 8 |
| WF | Wires and rod frameworks | 4 | 0 | 0 | 0 | 0 | 4 |
| WO | Mixed wire and lamina composites | 1 | 0 | 0 | 0 | 0 | 1 |
| 3D | Composite solids and shells | 6 | 0 | 0 | 0 | 0 | 6 |
| IL | Integration: uniform laminas | 12 | 0 | 0 | 0 | 0 | 12 |
| IR | Integration: uniform solids of revolution | 11 | 0 | 0 | 0 | 0 | 11 |
| SU | Freely suspended bodies: angle of hang | 17 | 0 | 0 | 0 | 0 | 17 |
| SF | Suspended or pivoted bodies held by an added mass or force | 5 | 0 | 0 | 0 | 0 | 5 |
| TI | Toppling on an inclined plane (no sliding) | 8 | 0 | 0 | 0 | 0 | 8 |
| TS | Sliding or toppling on an inclined plane | 2 | 0 | 3 | 0 | 0 | 5 |
| TF | Sliding or toppling under an applied force | 9 | 1 | 8 | 0 | 0 | 18 |
| MM | Modelling assumptions, explanations and stand-alone proofs | 0 | 1 | 12 | 0 | 0 | 13 |
| | **All rows** | 132 | 72 | 56 | 0 | 0 | 260 |

## MO. Moment of a force; resultant moment

Force, distance or geometry given; a moment about a named point is asked. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE9.1 | C9 p2–3 | force 15 N, 10 m from A, 30° between force and the line to A | moment about A | 75 N m | – | perpendicular distance d sin θ |
| C WE9.2 | C9 p3 | force 4 N at 10 m, obtuse angle 120° marked | moment about A | 20√3 ≈ 35 N m | – | choose the acute angle; redraw |
| C WIO9.1 | C9 p5–6 | two forces each at an angle, either side of A | choose and correct one of three solutions | 4 N m clockwise (Solution 1 has the size but no sense) | – | error spotting; printed Solution 3 is arithmetically wrong |
| C 9A-1(a–c) | C9 p6–7 | six uniform rods, weight, inclination and position of P drawn | moment of weight about P | a i 5.20 N m cw; a ii 9.06 N m cw; b i 17.7 N m acw; b ii 2.17 N m acw; c i 0; c ii 0 | weight at midpoint | P at an end, inside the rod, or at the midpoint |
| C 9A-2(a, b) | C9 p7 | four tilted uniform laminas, weight and dimensions | moment of weight about P | a i 42.0 N m cw; a ii 4.24 N m cw; b i 0.92 N m cw (from the labels; see defects); b ii 28 N m acw | weight at centre | need the horizontal offset of the centre of a tilted rectangle |
| C 9A-3(a, b) | C9 p7–8 | 4 m uniform rod of weight 50 N with one or two applied forces | net moment about P | a i 72.1 N m cw; a ii 20 N m cw; b i 68.8 N m cw; b ii 3.97 N m cw | weight not drawn: must be added | several forces, weight implicit |
| C 9A-4(a, b) | C9 p8–9 | 4 × 6 lamina, weight 150 N, one force at a corner, tilted | net moment about P | a i 219 N m acw; a ii 83.8 N m cw; b i 98.2 N m acw; b ii 168 N m cw | lamina in vertical plane | which side is 4 m is read from the drawing |
| C 9A-9 | C9 p9 | force at angle θ at distance d along a light rod | justify that component and perpendicular-distance methods agree | (F sin θ)d = F(d sin θ) | – | explanation |
| H E10.4 | H10 p231–232 | 40 N at 50° to a 1.5 m rod | moment about the end O | 46.0 N m (anticlockwise) | two methods shown | perpendicular distance or components |
| H 10.1-1(i–iv) | H10 p226 | force perpendicular to a given arm, four orientations | moment with sign | −10, +25.2, −0.945, −11.73 N m | anticlockwise positive | sense from the picture |
| H 10.1-2(i–iv) | H10 p227 | two to four forces each perpendicular to its arm | total moment | 0.48, 2.88, 6.2 N m anticlockwise; 0 | – | sum with signs |
| H 10.2-1(i–vi) | H10 p234 | force at a given angle to OP | moment about O | 6 acw; 10.7 cw; 23.0 acw; 0; 4.24 cw; 4.24 acw (N m) | – | includes a force along OP |
| H 10.2-2 | H10 p234 | three pushes on a roundabout at given angles | who wins | Hannah and David (112.08r against 112.05r): practically balanced | same radius | almost cancelling moments |
| H 10.2-3(i, ii) | H10 p234 | crane safe load 5000 kg at 25°; limit is pivot moment | load at 40° and at θ | 5920 kg; 5000 cos 25°/cos θ kg | jib moment arm ∝ cos θ | proportional reasoning |

## ME. Parallel forces: equilibrium of rods, beams and similar (supports, ties, tilting)

Forces at points on a light or weighted rod or beam in equilibrium. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C 9D-4 | C9 p26 | crane with counterweight 15 000 N at 4 m, loads 1000, 4000, 6000 N | how far out each load may go | 1000 N: up to 60 m (anywhere on the jib); 4000 N: 15 m; 6000 N: 10 m | jib weight ignored (J) | balance limit |
| C 9D-5 | C9 p26 | light framework, load at midpoint between supports | support forces by moments | 375 N each | symmetry | framework treated as one body |
| H E10.1 | H10 p221–222 | uniform hinged rod 3 m, 10 kg, vertical cable at B, 15 kg block at 2 m | tension; hinge force | 147 N; 98 N upwards | equilibrium | hinge force found by resolving |
| H E10.2 | H10 p223 | uniform 1.2 m, 5 kg plank on supports at A and 0.2 m from B, two particles | both reactions | 29.4 N and 49 N | moments about one support | two supports |
| H Lever | H10 p224 | load and applied force on a lever, fulcrum inside or at one end | F in terms of W, a, l | W a/(l − a); W a/l | equilibrium | general formulae |
| H 10.1-3(i) | H10 p227 | uniform 50 N, 4 m beam, strings at 1 m and at the far end | both tensions | 33.3 N, 16.7 N | equilibrium | support positions |
| H 10.1-3(ii) | H10 p227 | same beam, strings at both ends, 40 N at 3 m | tensions | 35 N, 55 N | – | added load |
| H 10.1-3(iii) | H10 p227 | same beam, strings 1 m from each end, 20 N and 40 N at the ends | tensions | 35 N, 75 N | – | loads outside the supports |
| H 10.1-4 | H10 p228 | uniform 6 m, 40 kg plank with 1.5 m over a bank; man 70 kg | how far he can walk | 0.857 m past the edge (5.36 m from the land end) | on the point of tipping about the edge | tipping limit |
| H 10.1-5 | H10 p228 | children 30 and 35 kg 2.5 m each side; father 75 kg | where he sits | 1/6 m from the fulcrum on the 30 kg child's side | balance | unknown position |
| H 10.1-6 | H10 p228 | light 2 m rod on end strings, 80 N limit, 10 kg mass | safe range of positions | from 0.367 m to 1.633 m from one end | both tensions ≤ 80 N | inequality from two limits |
| H 10.1-7(i, ii) | H10 p228 | uniform sign 50 N hung by two vertical chains, one not at an end | force diagram; tensions | 16.7 N at A, 33.3 N at B | vertical plane | lamina treated as a beam |
| H 10.1-8(i) | H10 p228 | uniform 9 m, 80 kg plank on strings at 1 m and 8 m | end mass making one tension vanish | 280 kg | tipping about the nearer string | limit case |
| H 10.1-8(ii) | H10 p228 | same | end mass making one tension double the other | 28 kg | the nearer tension is the larger | choose which is double |
| H 10.1-11(i, ii) | H10 p229 | non-uniform 10 kg rod on two strings, particles at both ends; each string can just bear the rod's weight | show a tension formula, find the other; m₁, m₂ when both about to break | g(25 + 5m₁ − m₂)/4; m₁ = 25/6, m₂ = 35/6 | both strings at 10g | algebraic tensions |

## NE. Equilibrium with non-parallel forces: hinges, ladders, strings, limiting friction

Resolve in two directions and take moments. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE9.3 | C9 p3–4 | uniform rod pivoted at A, 60° to vertical, force at B perpendicular to rod | the force | 13 N (2 s.f.) | length not given; take moments about pivot | unknown length cancels |
| C WE9.4 | C9 p4–5 | rectangle 30 × 40 cm, 15 kg, tilted 35°, corner on ground, horizontal force at far corner | force | 24 N | moments about the ground corner | resolve both forces into the lamina's directions |
| C 9A-5 | C9 p9 | hinged uniform rod, 1 N force, force at 30° at end | F | 48.5 N | equilibrium, horizontal | moments about hinge |
| C 9A-6 | C9 p9 | pendulum held by force perpendicular to string | F | 2.94 N (0.3g) | moments about the fixed end | particle on a string |
| C 9A-7 | C9 p9 | non-uniform rod, forces at 30° and 60° at the ends plus a horizontal force (no diagram) | mass and CoM position | 1.14 kg; 7.76 m from A | assumes both inclined forces act upwards (J) | non-uniform: CoM unknown |
| C 9A-8 | C9 p9 | beam on rough floor at 45°, string at 60° to beam | tension | mg/√6 | moments about floor end | no diagram |
| C WE9.12 | C9 p21 | uniform ladder 12.5 m, smooth wall, foot 3.5 m out, about to slip | μ | 7/48 ≈ 0.15 | limiting friction at ground | baseline ladder |
| C WE9.13(a) | C9 p21–22 | model crane jib, 40 kg load, tie at 50°, jib at 60° to the vertical cable | tension | 1.77 kN (book prints 100 N; see defects) | moments about pivot | pivot reaction avoided |
| C WE9.16 | C9 p24–25 | cylinder in a V of two rough 20° planes with an applied couple of 500 N m | μ | no value exists: the largest couple for these data is about 3.4 N m (see defects) | limiting equilibrium | couple with contact forces; defective example |
| C 9D-2(a–c) | C9 p26 | uniform ladder length L, foot D from smooth wall, about to slip | μ for six (L, D) pairs | 0.157; 0.129; 0.138; 0.177; 0.110; 0.143 | μ = D/(2√(L² − D²)) | routine set |
| C 9D-3 | C9 p26 | ladder with a person at 7 m, 30° to vertical, about to slip | μ | 0.385 | smooth wall | added load |
| C 9D-6 | C9 p26 | roller about to go up a ledge, horizontal force at centre | force | 1.68 kN | moments about ledge edge; ground reaction zero | tipping over a step |
| C 9D-7 | C9 p26 | hinged hanging rod pulled by horizontal force to 60° | F in m, g | (√3/2)mg | moments about hinge | – |
| C 9D-9(a, b) | C9 p27 | climber with feet on wall, rope at CoM perpendicular to body at 60° | tension; wall reaction | 636 N; 368 N at 30° above horizontal | three forces | reaction size and direction |
| C 9D-10(a, b) | C9 p27 | hinged horizontal girder, load at D, cable to wall | two modelling assumptions; tension | e.g. uniform rod, light inextensible cable, smooth hinge; 615 N | equilibrium | modelling asked |
| C MP9-1 | C9 p29 | hinged shelf held by chain at 45°, tension given | shelf length (multiple choice) | D (36 cm) | uniform | inverse: length |
| C MP9-4 | C9 p29–30 | uniform ladder 10 m, foot 2 m out, about to slip | μ (multiple choice) | B (0.102) | smooth wall | multiple choice |
| C MP9-5 | C9 p30 | roller about to go up ledge, force 2 kN | weight W | 8/3 kN | moments about ledge | inverse of 9D-6 |
| C MP9-8 | C9 p30 | roller, general r, h | show F = W tan(arccos((r − h)/r)) | shown | – | general proof |
| C MP9-9(a–d) | C9 p31 | uniform rod, smooth ground, rough peg, 20°, about to slip | diagram; ground reaction; peg reaction and friction; μ | R = 19.6 N; N = 36.8 N; F = 13.4 N; μ = tan 20° = 0.364 | limiting at peg only | AQA 2010 reprint |
| C MP9-11 | C9 p31 | cylinder in a V of 15° planes, μ 0.55, couple 200 N m about to move it | radius r | 12.1 m from a full analysis (it rolls up one plane first); the book's WE 9.16 method gives 1.48 m | see defects | couple in V-groove; assumption fails |
| C MP9-14(a, b i–ii) | C9 p31–32 | ladder with man at 6 m, 69° to floor | diagram; show wall reaction 256 N; μ | 256 N; 0.261 | smooth wall; man a particle | AQA 2012 reprint |
| H E10.5 | H10 p232–233 | sign on a light hinged rod, string at 25°, 10 kg | tension; hinge force | 116 N; 116 N at 25° above horizontal | light rod, freely hinged | resolve after moments |
| H E10.6 | H10 p233 | uniform 4 m, 15 kg ladder at 60°, smooth wall | wall reaction, ground normal and friction | 42.4 N; 147 N; 42.4 N | equilibrium | three unknowns |
| H 10.2-4(i–iii) | H10 p235 | uniform 5 kg beam hinged at A, force T at the end, three set-ups | T | 42.4 N; 27.7 N; 30.1 N | equilibrium | angle of rod and of force vary |
| H 10.2-5(i–vii) | H10 p235 | uniform 3 × 2 sign, 20 N, hinge at A, string from C at 30° | components; show moment expression and T = 9.28; hinge components; check by perpendicular distance | H = 8.04 N, V = 15.4 N; angle ACD 33.7°, d = 3.23 m | lamina hinged at a corner | two methods for one moment |
| H 10.2-6(i–iv) | H10 p236 | crane jib, 50 kg at A, tie at 55°, jib at 70° to the vertical | T; pivot reaction components; check moments about A; what if a rope snaps | T = 1405 N; 638 N along the jib and 1611 N across it | jib weight ignored | reaction in jib axes |
| H 10.2-7(i–v) | H10 p236 | uniform 50 kg, 6 m plank at 60° on smooth wall | diagram; moments about A; wall reaction; friction and what it says about μ; moments about B | S = F = 141 N; μ ≥ 0.289 | equilibrium, not stated limiting | inequality on μ |
| H 10.2-8(i–iii) | H10 p236 | uniform 20 kg ladder, angle 60° or 45° | S, F, R; least μ | (a) 56.6, 56.6, 196 N, μ ≥ 0.289; (b) 98, 98, 196 N, μ ≥ 0.5 | smooth wall | two angles |
| H 10.2-9(i–iii) | H10 p237 | handbrake lever, pivot, cable force T | diagram; F for T = 1000 N; T for F = 10 N | F = 162 N; T = 61.7 N | light lever, free pivot | two-arm lever with angles |
| H 10.2-10(i–iv) | H10 p237 | window cleaner's ladder on a smooth sill edge at 60° | show sill reaction 3g; foot forces; least safe μ; how high with μ = 0.9 | 25.5 N friction and 103 N normal; μ ≥ 0.511; with 0.9 it never slips (see defects) | reaction perpendicular to ladder | edge support, climbing person |
| H 10.2-11(i, ii) | H10 p237 | 8 m, 180 N ladder, woman 720 N at x m, 20° to vertical | show F = 90(1 + x) tan 20°; μ for her to stand anywhere | μ ≥ 0.328 | worst case x = 8 | monotonic condition |

## CP. Couples

A pair (or system) of forces with zero resultant. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE9.5(a, b) | C9 p11 | equal opposite 10 N at ends of 4 m rod | sum of moments about centre; describe motion | 40 N m cw; rotates about centre | – | definition example |
| C WE9.6 | C9 p11–12 | four parallel forces on a bar | show a couple; moment | 44 N m | resultant zero | more than two forces |
| C 9B-1(a–c) | C9 p12–13 | six parallel-force diagrams | couple or not; moment and sense | a i 40 N m cw; a ii no (same line); b i 10 N m acw; b ii no (resultant 22 N); c i 19 N m cw; c ii 17 N m acw | – | includes non-couples |
| C 9B-2(a, b) | C9 p13–14 | four force sets along the edges of rectangles | couple or not; moment and sense | a i no; a ii 18 N m acw; b i no; b ii 12 N m cw | resultant must vanish | two directions |
| C 9B-3(a–c) | C9 p14 | rectangle sides, force size F, required couple M | draw lines of action | forces on the pair of sides separated by M/F (3, 4, 2, 2, 4 m; sense from sign); M = 0 needs one common line | – | inverse: design a couple (six cases) |
| C 9B-4 | C9 p14 | four parallel forces | show a couple; moment | 6 N m cw | resultant zero | – |
| C 9B-5 | C9 p14–15 | forces on a 40 × 20 cm lamina with unknowns X, Y; lamina rotates about centre | X, Y; show a couple at centre | X = 6 N, Y = 1 N; 3 N m cw | no translation | unknown forces from zero resultant |
| C 9B-6 | C9 p15 | couple M on a rod of length X held by end clamps | clamp force | M/X each | forces perpendicular to rod | algebraic |
| C 9B-7 | C9 p15 | forces on the four wheels of a car | single force at centre and couple | 3550 N; 280 N m (anticlockwise as drawn) | – | force plus couple |
| C WE9.8 | C9 p16–17 | two forces at points (vector form) | show a couple; moment and sense | 10 N m cw | 2D | vectors |
| C WE9.11(a–c) | C9 p19 | three 3D forces and points | show a couple; moment about O and about P | √141 ≈ 12 N m both | resultant zero | shows independence of point |
| C 9C-3 | C9 p20 | two forces (2D vectors) | show a couple; moment | 7 N m cw | – | – |
| C 9C-4 | C9 p20 | two forces | show a couple; moment | 10 N m cw | – | – |
| C 9C-5 | C9 p20 | three forces | show a couple; magnitude | 15 N m | – | three forces |
| C 9C-8 | C9 p20 | two forces with unknown components form a couple | a, b, magnitude | a = −6, b = 4; 26 N m | resultant zero | inverse |
| C 9C-9 | C9 p20 | three forces with one unknown vector | x, y, magnitude | x = 0, y = 4; 13 N m | resultant zero | inverse |
| C 9C-13 | C9 p20–21 | couple in general | prove moment independent of reference point | Σ(rᵢ − a) × Fᵢ = Σrᵢ × Fᵢ since ΣFᵢ = 0 | – | proof |
| C MP9-2 | C9 p29 | light rod, forces form a couple | moment (multiple choice) | B (150 N m) | resultant zero | multiple choice |
| C MP9-6(a–c) | C9 p30 | three 3D forces | resultant; moment about origin; explain couple | 0; (−4, 12, 2) N m; zero resultant, non-zero moment | – | AQA 2011 reprint |
| C MP9-7(a, b) | C9 p30 | four 3D forces with a, b, c; reduces to couple | a, b, c; magnitude | 1, −1, −3; √3 N m | resultant zero | inverse |
| H E-couple | H10 p220–221 | two equal opposite forces d apart | show moment is Fd about any point | Fd about O, A and B | anticlockwise positive | text demonstration |

## FS. Systems of forces in a plane: resultant, line of action, reduction

Resultant and position of its line of action. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE9.7 | C9 p16 | two forces at points (vectors), moments about P | net moment | 15 N m acw (book prints 8; see defects) | 2D | moment about a general point |
| C WE9.9 | C9 p17–18 | 3D force through a point | moment about origin | (−17, 14, 5) N m | r × F | vector product |
| C WE9.10 | C9 p18–19 | three 3D forces at points | magnitude of resultant moment about P | √155 ≈ 12 N m (book prints 24; see defects) | r measured from P | 3D about a general point |
| C 9C-1(a–c) | C9 p20 | one to three 2D forces at points | moment about origin | a i 9, a ii −11; b i 7, b ii 7; c i 1, c ii 13 N m (acw positive) | x F_y − y F_x | routine set |
| C 9C-2 | C9 p20 | same as Q1 | repeat by cross product | same values along k | – | method comparison |
| C 9C-6 | C9 p20 | three 3D forces at points | magnitude of resultant moment about origin | 9√2 ≈ 12.7 N m | – | 3D |
| C 9C-7 | C9 p20 | three 3D forces; point P | magnitude about P | √5361 ≈ 73.2 N m | – | shift of origin |
| C 9C-10 | C9 p20 | four forces; a couple and a force added give equilibrium | couple M, force components a, b | a = −4, b = −3; M = 14 N m acw | equilibrium | inverse |
| C 9C-11 | C9 p20 | three 3D forces with unknowns a, b; zero resultant | a, b; prove equilibrium | a = 3, b = −2; moment also zero | equilibrium needs both | proof |
| C 9C-12 | C9 p20 | moment r × F | prove independent of the point chosen on the line of action | (r + λF) × F = r × F | – | proof |
| C WE9.14(a, b) | C9 p22–23 | forces along the sides of a 6 × 3 rectangle | single equivalent force; where its line cuts AB | √10 ≈ 3 N at 71.6°; AP = 7 m (beyond A) | equate force and moment | reduction to one force |
| C WE9.15(a–c) | C9 p23–24 | two forces on a light rod at angles; add P to make a couple | P; largest couple; sense | 2√2 N perpendicular to rod; 6√2 N m; acw | P applied anywhere on rod | optimise position |
| C 9D-1(a–c) | C9 p25 | forces along sides of three rectangles | resultant magnitude; AP | √17 N, 12 m; √13 N, 14/3 m; √149 N, 10.2 m | P on the line AB produced where needed | routine set |
| C 9D-8(a, b) | C9 p27 | two forces on a crate; force and couple at centre | their sizes; where a third 400 N force goes to leave a single force at O | 600 N and 300 N m cw; 1.75 m from A if upward (0.25 m if downward) | direction of third force not stated | inverse: cancel a couple |
| C MP9-3 | C9 p29 | two 3D forces; point P | magnitude about P (multiple choice) | C (6√11) | – | multiple choice |
| C MP9-10(a, b) | C9 p31 | three 2D forces equivalent to force at O plus couple 24 N m | two values of a; F for each | a = 3 or −21; (7, 0) or (7, −24) | sense of couple not given | AQA 2013 reprint |
| C MP9-12(a–c) | C9 p31 | light rod ends, force at midpoint in terms of a | show vector PM; moment about P; a from magnitude 5√2 | (−3, a + 6, 3 − a); a = −1 or −2 | – | AQA 2012 reprint |
| C MP9-13 | C9 p31 | equal moments about A and B | show line of action parallel to AB | (AB) × F = 0 | F non-zero | proof |
| H E10.3 | H10 p225 | like and unlike parallel forces P, Q at a and a + b from O | single equivalent force and its line | (i) P + Q at (Pa + Q(a+b))/(P+Q); (ii) P − Q at (Pa − Q(a+b))/(P−Q) | P ≠ Q in (ii) | general resultant |
| H 10.1-9 | H10 p229 | resultant of X at P and 4 N at Q lies 2 m from P, 4 m from Q | X and resultant Y | X = 8, Y = 12 | parallel forces | inverse (figure mislabels Y) |
| H 10.1-10 | H10 p229 | four parallel forces on a bar | resultant size, direction, line | 2 N downward, 7.5 m from A (beyond B) | – | line of action off the bar |

## PL. Centre of mass of particles on a line

Masses at positions on a line or light rod. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.1 | C8 p3–4 | light bar, 3 point masses at end, middle, end (g) | distance of CoM from one end | 0.317 m | bar light; units to kg, m | baseline; end mass has zero arm |
| C WE8.2 | C8 p4 | light rod, two known masses, one unknown at end, CoM given | the unknown mass | 0.125 kg | light rod | inverse: unknown mass |
| C 8A-1 | C8 p5 | light rod, two masses at given points | CoM distance from A | 1.51 m (98/65) | light | routine |
| C 8A-2 | C8 p5 | light rod, one unknown mass 30 cm from the far end, CoM at middle | mass | 3 kg | light | inverse; position measured from the other end |
| C 8A-3 | C8 p5 | light rod, masses at both ends, CoM distance from one | rod length | 72 cm | light | inverse: unknown length |
| C 8A-4 | C8 p5 | masses m, 2m, 3m at distances 2x, 3x, 4x; CoM given | x | 7.5 | light | algebraic masses and positions; m cancels |

## PP. Centre of mass of particles in a plane or in space

Masses at coordinates. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.3 | C8 p4–5 | 3 particles by coordinates | CoM coordinates | (4.92, 4.58) | particles in a plane | baseline, column vectors |
| C 8A-5 | C8 p5 | 3 particles read from a grid diagram | CoM | (4.30, 3.70) | – | data read from diagram |
| C 8A-6 | C8 p5 | 4 particles, masses as multiples of m, grid | CoM | (29/7, 32/7) | – | symbolic masses |
| C 8A-7 | C8 p5–6 | 4 particles incl. m/2, grid | CoM | (44/9, 47/9) | – | fractional mass |
| C 8A-8 | C8 p6 | 3 particles, position vectors, one negative entry | position vector of CoM | (−1.25, 2.25) cm | – | negative coordinates |
| C 8A-9 | C8 p6 | 3 particles, one position (x, y) unknown, CoM given | x, y | (5, 3) | – | inverse: unknown position |

## ST. Standard shapes used directly (rod, rectangle, triangle, sector, arc, standard solids)

A single uniform body; quote its centre of mass. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.4 | C8 p7–8 | rectangle by 4 vertices (tilted) | CoM | (5.5, 5) | uniform lamina; symmetry | mean of vertices |
| C 8B-1 | C8 p11 | rectangle by 4 vertices | CoM | (5.5, 4) | uniform | routine |
| C 8B-2 | C8 p11 | square by 3 vertices | CoM | (3.5, 3.5) | uniform | must pick the diagonal (fourth vertex not given) |
| C WE8.5 | C8 p9 | right isosceles triangle, two sides 6 cm, diagram | distance of CoM from hypotenuse | √2 ≈ 1.4 cm | uniform; median | one third of the median from the side |
| C WE8.6 | C8 p9 | triangle by vertices | CoM | (19/3, 17/3) | uniform triangular lamina | mean of vertices |
| C WE8.7 | C8 p9–10 | triangle by three side lengths on axes | CoM | (4.08, 1.66) | uniform | cosine rule to get the third vertex first |
| C 8B-3 | C8 p11 | equilateral triangle side 3 at origin, edge on x-axis | CoM | (1.5, √3/2) | uniform; assumes above axis (J) | symmetry or vertices |
| C 8B-4(a–e) | C8 p11–12 | five triangles by vertices | CoM | a (3, 2); b (2, 4); c (2/3, 5/3); d (−1/3, 1/3); e (−3, −1/3) | uniform | routine set |
| C 8B-6(a–d) | C8 p12 | four triangles drawn with side lengths | vertex coordinates then CoM | a (2, 4/3); b (3, 4/3); c (2.83, 0.645); d (4.94, 1.96) cm | uniform | right angle, isosceles, foot of perpendicular, three sides (cosine rule) |
| C WE8.8 | C8 p10 | quarter disc radius 5 | distance OG from centre | 20√2/(3π) = 3.00 cm | uniform; 2α is the full angle, radians | sector formula, α = π/4 |
| C 8B-5 | C8 p12 | semicircular lamina radius 5 | distance from centre | 20/(3π) = 2.12 cm | uniform | α = π/2 |
| C WE8.9 | C8 p11 | wire 5 cm bent into arc of radius 8 | angle at centre and OG | 0.625 rad; 7.87 cm | uniform wire | arc length gives angle; then halve it |
| C 8B-7 | C8 p12 | arc radius 10, angle π/4 | distance from centre | 9.74 cm | uniform wire | arc formula, α = π/8 |
| C 8B-8 | C8 p12 | arc length 5, angle π/6 | distance from centre | 9.44 cm | uniform wire | radius must be found from arc length |
| C 8B-9 | C8 p12–13 | arc CoM at 0.9r from centre | angle at centre, by numerical method, 2 d.p. | 1.57 rad (α = 0.787) | sin α = 0.9α | inverse; transcendental equation |

## AD. Composite of particles with rods, laminas or solids

A body of known mass with particles attached. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.10 | C8 p14 | uniform rod with mass, 3 known-position masses + 2 kg at unknown C | AC | 2.65 m | rod CoM at midpoint | inverse position |
| C WE8.11 | C8 p14–15 | rectangular lamina (mass 2m) + 3 point masses | CoM | (16.4, 19) cm | lamina acts at centre; m cancels | lamina plus particles |
| C 8C-2 | C8 p22 | uniform rod with mass + 3 particles | distance from A | 0.616 m | – | routine |
| C 8C-3 | C8 p22 | rectangular lamina with mass + 2 particles placed from diagram | distances from AB, AD | AD 16.25 cm; AB 10.8 cm | – | one position measured from the far side |
| C 8C-4 | C8 p22 | uniform rod; added 1 kg must move CoM to 5a/12 | where to add it | 5a/24 from X | – | inverse position in terms of a |
| C 8C-5 | C8 p22 | rod + disc centred at end B + mass m at A, CoM given | m | 5.5 kg | disc mass acts at rod end | inverse mass |
| C 8C-8 | C8 p22 | triangular lamina (vertices, mass) + 2 particles | CoM | (35/9, 154/45) | lamina acts at centroid | triangle plus particles |
| C MP8-1 | C8 p49 | uniform rod with mass, end masses, 5 kg at C, CoM given | AC | 1.9 m | – | as WE8.10 |
| C MP8-2 | C8 p49 | light rectangular lamina, 3 particles | CoM | (74/7, 54/7) | lamina light: ignored | light versus uniform body |
| C MP8-3 | C8 p49–50 | uniform board (mass, centre) + 4 particles | CoM | (20/3, 58/15) | board modelled as lamina, tools as particles | modelling stated |

## CL. Composite laminas built by adding shapes

Uniform parts (or parts of stated mass) combined. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.12 | C8 p15–16 | rectangle plus full disc with its diameter on a short side (same density) | distances from AB, AD | 10 cm; 20.2 cm | areas as masses; symmetry gives one coordinate | the disc half overlaps the rectangle and is counted twice (see notes, defects) |
| C WE8.26(a) | C8 p36 | rectangle + isosceles triangle | distances from AB, AE | 28/3 cm; 5 cm | areas | first part of a suspension chain |
| C WE8.28(a) | C8 p38–39 | two rectangles with common symmetry axis | distances from AB, AF | 9⅓ cm; 5 cm | areas | first part of a chain |
| C 8C-1(a) | C8 p20 | grid figure: rectangle with side tab | CoM | (41/18, 2) | uniform lamina | add two rectangles |
| C 8C-1(b) | C8 p21 | grid L shape | CoM | (29/14, 11/7) | uniform | add |
| C 8C-1(c) | C8 p21 | grid T shape | CoM | (37/14, 17/7) | uniform | add |
| C 8C-1(f) | C8 p21 | grid irregular quadrilateral | CoM | (2.13, 1.87) | uniform | must split into triangles |
| C 8C-9 | C8 p22–23 | rectangle + semicircle on a short side | distance from AD | 19.0 cm | same density | semicircle formula |
| C 8C-10 | C8 p23 | shop sign: rod (mass) + trapezium lamina (mass) | distances from AB, BC | AB 0.114 m; BC 0.661 m | two different masses, not one density | trapezium split; masses given so areas only split the lamina |
| C MP8-4(a) | C8 p50 | two rectangles side by side, different heights | position from AB, AF | 2.875 cm; 5.125 cm | uniform | first part of suspension |
| C MP8-5(a,b) | C8 p50 | rectangular lamina (mass) with square lamina (mass) stuck on it | explain 4 cm from AB; distance from AD | symmetry; 6.26 cm | two masses given; overlap is intended (square attached on top) | explanation by symmetry |
| C MP8-14(b i–iii) | C8 p56–57 | semicircle + isosceles triangle ("ice cream" sign) | distances from C | 0.8 m; show ≈1.41 m; 1.04 m | uniform | state / show / find |

## RM. Laminas with parts removed

A hole or cut-out treated as negative mass. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.13 | C8 p16 | rectangle 7×5 with square hole placed by dimensions | distances from AB, AD | 2.44 cm; 3.31 cm | negative mass | baseline removal |
| C WE8.30(a) | C8 p41 | rectangle with square removed from a corner (size from labels) | CoM | (8.41, 4.04) cm | negative mass | first part of toppling |
| C 8C-1(d) | C8 p21 | grid rectangle with rectangular hole | CoM | (22/9, 35/18) | uniform | subtract |
| C 8C-1(e) | C8 p21 | grid rectangle with triangular hole | CoM | (2.41, 1.96) | uniform | subtract triangle centroid |
| C 8C-1(g) | C8 p22 | grid T shape with circular hole | CoM | (3.49, 4.16) | uniform | add then subtract circle |
| C 8C-1(h) | C8 p22 | semicircle + triangle with square hole, grid | CoM | (4.18, 4.57) | uniform | three components, one negative |
| C 8E-7(a) | C8 p45 | equilateral lamina side 25 with corner triangle side 10 removed | distance from AB | 5.57 cm | areas ∝ side² | similar-shape removal |
| C 8E-8(a) | C8 p45–46 | rectangle with quarter disc removed from a corner | distances from AB and DE | 4.09 cm; 8.64 cm | negative mass | sector formula inside removal |

## WF. Wires and rod frameworks

Mass proportional to length. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.14 | C8 p16–17 | wire bent into three sides of a rectangle (120 cm) | distance from line AD | 28.1 cm | mass ∝ length; CoM off the wire | baseline frame |
| C WE8.15 | C8 p17 | semicircular arc plus diameter | distance from diameter | 1.17 cm | mass ∝ length | arc formula in a frame |
| C 8C-6 | C8 p22 | wire as three sides of rectangle | distance from AD | 6.43 cm | uniform | routine |
| C 8C-7 | C8 p22 | triangular framework of rods 5, 12, 13 | distance from AB and AC | 1.5 cm; 5 cm | equal density per length | frame differs from triangular lamina |

## WO. Mixed wire and lamina composites

Different formulae for different parts. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WIO8.1 | C8 p19–20 | sector lamina (200 g) with arc of wire (300 g) on rim, angle π/3 | choose the correct equation from four | Solution 4 | α = π/6; lamina and arc formulae differ | multiple choice, find the errors |

## 3D. Composite solids and shells

Volumes or surface areas (or given masses) weight the parts. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.16 | C8 p18 | conical shell closed by a disc, same density per area | distance from base | 5.78 cm | mass ∝ surface area; shell CoM h/3 | shell plus disc |
| C WE8.17 | C8 p19 | solid hemisphere + solid cone, same density | show CoM is 27r/10 from vertex | 27r/10 | mass ∝ volume | show-that |
| C 8C-11 | C8 p23 | cylinder (mass) topped by wider hemisphere (mass) | height of CoM above ground | 14.3 cm | masses given, not volumes; solid hemisphere 3r/8 | masses given |
| C 8C-12 | C8 p23 | frustum = cone 50 cm minus top cone 30 cm | distance from base | 8.37 cm | volumes ∝ height³ | solid removal |
| C 8C-13 | C8 p23–24 | hat: conical shell + annular brim, same fabric | height of CoM above brim | 7.83 cm | slant height given; find height | shell + annulus |
| C 8C-14 | C8 p24 | hemisphere + cone with CoM in the join plane | show h = √3 r | h = √3 r | same density | inverse show-that |

## IL. Integration: uniform laminas

Region under a curve or between curves. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.18 | C8 p26–27 | lamina under y = x² + 4, 0 to 2 | CoM | (1.125, 2.8) | uniform; x̄ and ȳ formulae | baseline |
| C WE8.19 | C8 p27–28 | triangle under y = 6 − x | CoM by integration | (2, 2) | symmetry gives ȳ = x̄ | use of symmetry |
| C WE8.20 | C8 p28–29 | right triangle legs a, b | by integration; distances from both legs | b/3, a/3 | uniform | algebraic; second coordinate by swapping roles |
| C 8D-1 | C8 p33 | right triangle legs 8, 5 | line equation; CoM by integration | y = 5 − 5x/8; (8/3, 5/3) | uniform | line first |
| C 8D-2 | C8 p33 | under y = 2√x, 0 to 1 | CoM by integration | (3/5, 3/4) | uniform | fractional power |
| C 8D-4 | C8 p34 | under y = 8 − x | CoM by integration | (8/3, 8/3) | uniform | routine |
| C 8D-7(a–c) | C8 p34 | under y = kx², 0 to 3 | area in k; x̄; ȳ in k | 9k; 9/4; 27k/10 | uniform | parameter cancels in x̄ |
| C 8D-8 | C8 p34 | under y = 9 − x², −3 to 3 | ȳ only | 3.6 | x̄ = 0 by symmetry | symmetric limits |
| C 8D-9 | C8 p34 | quarter disc as y = √(R² − x²) | CoM by integration, in R | (4R/3π, 4R/3π) | uniform | derivation of a standard result |
| C MP8-9(a i,ii) | C8 p52 | triangle under y = a − x | explain CoM on y = x; CoM by integration | (a/3, a/3) | uniform | explanation plus integration |
| C MP8-14(a i,ii) | C8 p56 | semicircle radius r | set up the given integral; prove 4r/3π | proof | strips of height 2√(r² − x²) | proof of standard result |
| C MP8-15(a–c) | C8 p57 | quarter ellipse | area by parametric integration; curve form; x̄ | πab/4; y² = b²(a² − x²)/a²; 4a/3π | uniform | parametric area then Cartesian moment |

## IR. Integration: uniform solids of revolution

Region rotated about an axis. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.21 | C8 p29–30 | quarter circle radius 2 rotated (hemisphere) | show x̄ = 3/4 by integration | 3/4 | must integrate, not quote | show-that |
| C WE8.22 | C8 p30–31 | cone height h | show CoM h/4 from base by integration | h/4 | choose line through origin | derivation of standard result |
| C WE8.23 | C8 p31–32 | under y = x/2 + 3, 0 to 4, rotated (frustum) | x̄ | 2.33 | uniform solid | frustum |
| C WE8.24 | C8 p32–33 | under y = sin x, 0 to π/2, rotated | x̄ | π/4 + 1/π = 1.10 | uniform solid | double angle and by parts |
| C 8D-3 | C8 p33–34 | cone height 3r, radius r | show 9r/4 from vertex by integration | 9r/4 | uniform | show-that |
| C 8D-5 | C8 p34 | toy y = x√(5 − x) rotated | CoM | x̄ = 3 cm, on axis | uniform | context model |
| C 8D-6 | C8 p34 | y = x + 6, 0 to 4, rotated | CoM of frustum | x̄ = 114/49 = 2.33 | uniform | frustum |
| C 8D-10 | C8 p34 | y = cos x, 0 to π/2, rotated | x̄ | π/4 − 1/π = 0.467 | uniform | by parts |
| C MP8-6(a) | C8 p51 | cone y = x/8 to x = 8h | show CoM 6h from origin | 6h | integration | first part of chain |
| C MP8-12(a) | C8 p54 | cone y = x/2 to x = 2r | show 3r/2 from origin | 3r/2 | integration | first part of chain |
| C MP8-13(a) | C8 p55 | frustum y = x + 3r, 0 to 2r, volume given | distance of CoM from O by integration | 57r/49 | uniform | volume supplied |

## SU. Freely suspended bodies: angle of hang

The centre of mass is vertically below the point of suspension. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.25 | C8 p35–36 | lamina, G and suspension point A by coordinates | angle between line y = 8 and vertical | 53.1° | freely suspended: G below A | baseline |
| C 8E-1 | C8 p45 | G(5, 8), hung from X(10, 10) | angle GX to y = 10 | 21.8° | freely suspended | routine |
| C 8E-2 | C8 p45 | G(4, 4), X(12, 16) | angle GX to y = 16 | 56.3° | – | routine |
| C 8E-3 | C8 p45 | G(7, 1), X(3, 5) | angle GX to y = 5 | 45° | – | routine |
| C 8E-4 | C8 p45 | G(25, 10), X(20, 15) | angle GX to y = 15 | 45° | – | routine |
| C 8E-5 | C8 p45 | rectangle 15×10 hung from a vertex | longer side to vertical | 33.7° | uniform | G at centre |
| C 8E-6 | C8 p45 | rectangle 18×25 from a vertex | shorter side to vertical | 54.2° | uniform | G at centre |
| C WE8.26(b) | C8 p36–37 | composite from (a), hung from D | angle DB to vertical | 28.1° | free suspension | chain |
| C WE8.27 | C8 p37–38 | wire 20 cm bent 1–18–1, hung from end A | angle AB to vertical | 6.02° | mass ∝ length | wire, find G then angle |
| C WE8.28(b) | C8 p39 | composite, hung from E | angle EB to vertical | 28.1° | free suspension | chain |
| C 8E-7(b) | C8 p45 | truncated triangle hung from A | angle AB to vertical | 24.0° | – | chain from removal |
| C 8E-9(a,b) | C8 p46 | sign: rectangle (10 kg) + disc (5 kg) fixed on it; hung from mid DC | distances; angle AD to vertical | AB 20 cm, AD 33⅓ cm; 9.46° | disc is added mass | chain |
| C 8E-13(a) | C8 p46 | wire bent to quarter circle, hung from end A | angle of chord AB to vertical | 15.3° | uniform wire | arc formula then geometry |
| C MP8-4(b) | C8 p50 | two-rectangle lamina hung from C | angle BC to vertical | 43.2° | – | chain |
| C MP8-5(c) | C8 p50 | composite hung from D | angle DC to vertical | 32.6° | – | chain |
| C MP8-14(c) | C8 p56 | semicircle+triangle hung from A | angle AB to vertical, nearest degree | 18° | – | chain |
| C MP8-15(d) | C8 p57 | quarter ellipse hung from origin | point on curve vertically below O | (a/√2, b/√2) | G below O (ȳ given in tip) | reverse: find boundary point on the vertical |

## SF. Suspended or pivoted bodies held by an added mass or force

Moments about the point of suspension or pivot. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.26(c) | C8 p36–37 | hung from D, mass kM added at C, AB horizontal | exact k | 2/9 | G of new system below D; moments about line through D | added particle to set an orientation |
| C WE8.28(c) | C8 p38–39 | hung from E, mass kM at C, AB horizontal | exact k | 1/3 | same | chain |
| C 8E-13(b) | C8 p46 | wire hung from A held with AB vertical by upward tangential force at arc midpoint, mass 200 g | force | 1.29 N | moments about A; tangent at midpoint parallel to AB | applied force keeps orientation |
| C MP8-7 | C8 p51–52 | right triangle lamina hinged at P, side PR horizontal, string at R at 50° | tension | 21.3 N | moments about hinge | hinge + string |
| C MP8-8 | C8 p52 | semicircular wire pivoted at A, AB vertical, horizontal force at B | X | 1.25 N | moments about pivot; wire CoM 2r/π | pivot + force on wire |

## TI. Toppling on an inclined plane (no sliding)

Vertical through the centre of mass meets the edge of the base. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.29 | C8 p40–41 | rectangle 10×8 on short side on incline, no sliding | maximum angle | 38.7° | enough friction; G above lowest edge | baseline |
| C WE8.30(b) | C8 p41 | L-shaped lamina on point of toppling about A | angle of plane | 47.5° | limiting equilibrium | composite base |
| C 8E-8(b) | C8 p45–46 | quarter-disc-removed lamina with G above A | angle of plane | 41.6° | equilibrium, G vertically above A | chain |
| C 8E-10 | C8 p46 | cylinder h 0.5, r 0.1 on end, about to topple | angle | 21.8° | no sliding | solid |
| C 8E-11 | C8 p46 | cone r, height 5r, base on plane | angle | 38.7° | no sliding | solid, G at h/4 |
| C 8E-12 | C8 p46 | cone radius 50 cm, height h m, topples at 30° | exact h | 2√3 m | no sliding | inverse; mixed cm and m |
| C MP8-6(b i,ii) | C8 p51 | cone from (a) on rough incline | draw forces; maximum angle | weight, normal, friction; 26.6° | no sliding | force diagram asked |
| C MP8-12(b i,ii) | C8 p54–55 | rocket: cylinder (ρ) + cone (kρ); on plane tanθ = 2/3 about to topple | show CoM (6+5k)r/(6+2k); find k | k = 3/2 | no sliding | two densities; inverse from toppling |

## TS. Sliding or toppling on an inclined plane

Compare the friction condition with the toppling condition. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.31(a,b) | C8 p42–43 | cylinder d 0.6, h 1.8 on incline; μ = 2/9 | max angle without sliding; show slides first | 18.4°; slides at 12.5° | compare tan⁻¹μ with topple angle | baseline slide/topple on incline |
| C MP8-6(c) | C8 p51 | same cone, μ = 6/13 | topple or slide first | slides first (24.8° < 26.6°) | – | compare μ with r/h̄ |
| H E10.8 | H10 p240–241 | 3 kg block 0.4 × 0.8 m on a tilting slope, μ 0.6 | what happens | topples at 26.6° before sliding (31.0°) | angle slowly increased | compare angles |
| H 10.3-3(i–iii) | H10 p242 | block 30 cm high, 10 cm along slope, μ 0.25 | sliding angle, toppling angle, which first | 14.0°; 18.4°; slides | – | three-step routine |
| H 10.3-6(i–iii) | H10 p242 | 10 × 20 × 50 cm cuboid on a slope | which face for least/most likely to topple; effect on sliding; μ ranges for any orientation | 50 cm along slope with 10 cm height; 10 cm along slope with 50 cm height; sliding unaffected; μ < 0.2 slides, μ > 5 topples | edge parallel to line of slope | orientation as variable |

## TF. Sliding or toppling under an applied force

Force applied to a body resting on a plane. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.32 | C8 p43–44 | box 0.35 kg, 0.18 × 0.245, horizontal force at top edge | show k such that slides first if μ < k | 18/49 (question misprints 18/19) | compare forces for slide and topple | horizontal force, horizontal plane |
| C WE8.33(a–c) | C8 p44–45 | cube side 10 m, force at mid-height at θ < 45° above horizontal | W to topple; show W to slide; inequality for μ | mg/cosθ; μmg/(cosθ + μ sinθ); μ < cosθ/(cosθ − sinθ) | θ < 45° given | inclined force; general θ |
| C 8E-14 | C8 p46–47 | lamina 30×20 on plane, force at top corner 30° below horizontal, no slipping | F to topple, in m | (√3/2)mg | no sliding | force pushes down |
| C 8E-15(a,b) | C8 p47 | 10 kg lamina 25×50, μ 0.2, horizontal force at top corner | F to slide; F to topple | 19.6 N; 24.5 N | limiting cases | two separate thresholds |
| C 8E-16 | C8 p47 | cereal box 0.4 kg, 0.2 × 0.28, horizontal force at top | k | 5/14 | CoM on central vertical | AQA 2013 reprint |
| C MP8-9(b i,ii) | C8 p52–53 | isosceles right triangle lamina, force at apex along the hypotenuse direction | show P = √2W/3 to topple; k | k = 1/2 | normal reaction reduced by force | AQA 2015 reprint; oblique force |
| C MP8-10(a–d) | C8 p53 | cube side 2a, force at mid-face at θ | P to topple; show P to slide; inequality; effect of doubling mass | mg/cosθ; as shown; μ < cosθ/(cosθ − sinθ) (θ < 45°; all μ if θ ≥ 45°); unchanged, m cancels | θ not restricted in question | AQA 2010 reprint; explain part |
| C MP8-11(a–c) | C8 p53–54 | block base 4a, height 8a, rope at top edge midpoint at θ | P topple; show P slide; inequality when tanθ = 1 | W/(4cosθ); shown; μ < 1/3 | – | AQA 2007 reprint |
| C MP8-13(b i–iii) | C8 p55–56 | inverted frustum standing on small face, force at top rim at θ below horizontal, about to topple | show P; minimum P; θ for minimum | 3W/(2(cosθ + sinθ)); 3W/(2√2); 45° | no sliding | AQA 2012 reprint; optimise P |
| C MP9-15 | C9 p32 | cereal box, horizontal force at top | k for slide before topple | 5/14 | identical to C 8E-16; counted once as a task | reprint (AQA 2013) |
| H E10.7 | H10 p239–240 | 2 kg block 0.5 × 0.2 m, horizontal P at top, μ printed both 0.9 and 0.4 | slide or topple | slides (7.84 N with μ = 0.4; topple needs 24.5 N) | compare critical forces | defective example |
| H 10.3-1(i–iii) | H10 p241 | 4 kg block 70 × 40 cm, P at top, μ 0.7 | P to slide, P to topple, which | 27.4 N; 34.3 N; slides | – | three-step routine |
| H 10.3-2(i–iv) | H10 p241 | 2 kg cuboid 6 × 10 cm, P at top | P(μ) to slide; P to topple; ranges of μ | 19.6μ N; 5.88 N; slides first if μ < 0.3; topples first if μ > 0.3 | – | condition on μ |
| H 10.3-4 | H10 p242 | horizontal push at mid-face of a 50 cm cube, μ 0.4 | what happens | slides (P = 0.4W against W to topple) | no weight given | algebraic |
| H 10.3-5(a, b; i–iii) | H10 p242 | 4 cm, 60 N cube, μ 0.9, P at top edge at θ to vertical | slide force, topple force, which; θ where equal and P | 60°: 41.0 and 22.0 N, topples; 80°: 47.3 and 25.9 N, topples; equal at θ = 131.6°, P = 361 N | the equal case needs P to push downwards | parametric angle (J) |
| H 10.3-7(i–v) | H10 p243 | uniform 3 m, 150 N plank pulled up and along at one end | R; show P for sliding; line of R when turning; show P = 75/cos θ; μ–θ condition | μ < tan θ | turning about the far end | slide versus rotate about an end |
| H 10.3-8(i, ii) | H10 p243 | 4 cm, 100 g cube, P at top edge at θ to the face, μ 0.3 | what happens for two (θ, P) | (i) stays at rest; (ii) topples | check both limits | given force, classify |
| H 10.3-9 | H10 p243–244 | cube side l, weight W, force T at top edge, tan θ = 3/4 below horizontal | show T = 2.5W at tipping | shown | no slip | proof |

## MM. Modelling assumptions, explanations and stand-alone proofs

Words or a proof asked rather than a number. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE9.13(b) | C9 p22 | same crane | a modelling assumption about the jib | jib light (weight neglected) | – | model statement |
| H D217 | H10 p217 | photograph of a tower crane with fixed counterweight and movable load | why the counterweight is needed | to give a moment opposing the load's about the tower, so the net moment the tower carries stays small | – | discussion point |
| H D218 | H10 p218 | see-saw with weights written as multiples of g | does the value of g matter; would it balance on the Moon | g cancels; yes | both sides use the same g | discussion point |
| H D220 | H10 p220 | pliers and adjustable spanner | compare as tools for tightening nuts | longer handle gives a larger moment for the same force (J) | – | discussion point |
| H D226 | H10 p226 | sailing boat stays | why are they needed | they supply moments that hold the mast against wind (J) | – | discussion point |
| H Exp10.1 | H10 p229–230 | metre rule on a smooth central pivot with hung masses, then a pulley | record moments; what happens if tilted; effect of an inclined string | moments balance using perpendicular distances; with the pivot at the centre it stays where released (J) | uniform rule pivoted at centre | practical activity |
| H D232 | H10 p232 | hinge force drawn with an upward vertical component | why upwards | the value found is positive; T's vertical part is less than the weight | – | discussion point |
| H D233 | H10 p233 | sign example result R = T at the same angle | is it chance | no: symmetry of the three forces, the weight acting midway | uniform, symmetric | discussion point |
| H D238-bus | H10 p238 | bus on a tilting ramp | what happens; does loading matter | tips when the vertical through its centre of mass leaves the wheels; load position changes the angle (J) | – | discussion point |
| H Exp10.2 | H10 p238 | cereal packet pushed high or low, broad or narrow side | which is likeliest to topple or slide; investigate | high push on a narrow base topples; low push slides | – | practical activity |
| H D238-slope | H10 p238 | cereal packet on a tilting slope; comparison with bus | topple or slide first | depends on μ against b/h | – | discussion point |
| H D239 | H10 p239 | block toppling in figure 10.57 | why it topples | weight's line passes outside the pivot edge, so there is a resultant moment | – | discussion point |
| H D241 | H10 p241 | slope example | can sliding and toppling happen at the same angle | yes, when μ = b/h | – | discussion point |
