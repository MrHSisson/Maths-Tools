# ME case tables: textbook examples, activities and exercise questions

Topic: centres of mass and moments (AQA Further Mechanics). This file holds the **textbook** rows: Cambridge chapters 8 and 9, Hodder chapters 10 and 11, Oxford chapter 25. Notes on each book are in [books-notes.md](books-notes.md). Exam questions are recorded separately and are not in this file.

**Status.** Built by Claude from the page images. Self-checked only; not independently approved. Oxford print pp 800–801 are missing from the supplied file, so there are no rows for them (including any Exercise 25.5A).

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
| MO | Moment of a force; resultant moment | 0 | 8 | 6 | 0 | 21 | 35 |
| ME | Parallel forces: equilibrium of rods, beams and similar (supports, ties, tilting) | 0 | 2 | 13 | 0 | 0 | 15 |
| NE | Equilibrium with non-parallel forces: hinges, ladders, strings, limiting friction | 0 | 22 | 10 | 0 | 21 | 53 |
| CP | Couples | 0 | 20 | 1 | 0 | 15 | 36 |
| FS | Systems of forces in a plane: resultant, line of action, reduction | 0 | 18 | 3 | 0 | 5 | 26 |
| PL | Centre of mass of particles on a line | 6 | 0 | 0 | 11 | 3 | 20 |
| PP | Centre of mass of particles in a plane or in space | 6 | 0 | 0 | 9 | 12 | 27 |
| ST | Standard shapes used directly (rod, rectangle, triangle, sector, arc, standard solids) | 15 | 0 | 0 | 2 | 8 | 25 |
| AD | Composite of particles with rods, laminas or solids | 10 | 0 | 0 | 12 | 1 | 23 |
| CL | Composite laminas built by adding shapes | 12 | 0 | 0 | 8 | 8 | 28 |
| RM | Laminas with parts removed | 8 | 0 | 0 | 6 | 10 | 24 |
| WF | Wires and rod frameworks | 4 | 0 | 0 | 0 | 7 | 11 |
| WO | Mixed wire and lamina composites | 1 | 0 | 0 | 0 | 1 | 2 |
| 3D | Composite solids and shells | 6 | 0 | 0 | 5 | 4 | 15 |
| VR | Volumes of revolution (prerequisite; no centre of mass asked) | 0 | 0 | 0 | 19 | 0 | 19 |
| IL | Integration: uniform laminas | 12 | 0 | 0 | 16 | 7 | 35 |
| IR | Integration: uniform solids of revolution | 11 | 0 | 0 | 18 | 11 | 40 |
| NU | Non-uniform bodies (variable or different densities) | 0 | 0 | 0 | 2 | 5 | 7 |
| SU | Freely suspended bodies: angle of hang | 17 | 0 | 0 | 8 | 16 | 41 |
| SF | Suspended or pivoted bodies held by an added mass or force | 5 | 0 | 0 | 1 | 3 | 9 |
| TI | Toppling on an inclined plane (no sliding) | 8 | 0 | 0 | 7 | 10 | 25 |
| TS | Sliding or toppling on an inclined plane | 2 | 0 | 3 | 2 | 2 | 9 |
| TF | Sliding or toppling under an applied force | 9 | 1 | 8 | 0 | 0 | 18 |
| MM | Modelling assumptions, explanations and stand-alone proofs | 0 | 1 | 12 | 6 | 8 | 27 |
| | **All rows** | 132 | 72 | 56 | 132 | 178 | 570 |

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
| O E25.1-1 | O25 p780 | light lamina pivoted at A; 6 N up at 5 m, 7 N through A, 8 N left 3 m below A (from the figure) | resultant moment about A | 6 N m anticlockwise | light lamina | force through the pivot has no moment |
| O 25.1A-1(a) | O25 p781 | 5 N and 4 N, each at right angles to an arm from P (3 m, 2 m; figure) | total moment about P | 23 N m anticlockwise | – | forces perpendicular to the arms |
| O 25.1A-1(b) | O25 p781 | 8 N and 10 N at right angles to arms 4 m and 3 m from P | total moment about P | 2 N m clockwise | – | opposite senses |
| O 25.1A-1(c) | O25 p781 | 3 m by 2 m rectangle from P; 8 N up the far side, 5 N along the top | total moment about P | 14 N m anticlockwise | – | forces along edges |
| O 25.1A-2(a) | O25 p781 | F = 2i + 3j N at (4, 3) | moment about (2, 1) | 2 N m anticlockwise | – | vector force and position; point not the origin |
| O 25.1A-2(b) | O25 p781 | F = 5i − 2j N at (2, 2) | moment about (1, 4) | 8 N m anticlockwise | – | negative component of position |
| O 25.1A-3 | O25 p781 | 6 m by 4 m light rectangle, forces 2, 3, 4, 5 N along the sides | resultant moment about (a) a vertex Q, (b) the centre | (a) 14 N m anticlockwise; (b) 12 N m anticlockwise | light lamina | same system, two points |
| O 25.1A-5 | O25 p781 | square side 2 m, 10 N along AB and CD, 6 N along CB and AD (figure) | total moment about A | 8 N m anticlockwise | – | two pairs of opposite forces |
| O E25.1-3 | O25 p782 | 10 N at 30° to a light rod of length 3 m, at its end | moment about A, by components and by perpendicular distance | 15 N m | light rod | two methods |
| O E25.1-4 | O25 p782–783 | light square 10 cm pivoted at A; 8√2 N diagonal at B, 2 N down at C, F at midpoint of AD | F for equilibrium | 12 N | light lamina; pivot | unknown force; reaction at the pivot not needed |
| O 25.1B-1(a) | O25 p783 | light rod; 8 N at 60° at 3 m, 4 N at 30° at 7 m | resultant moment about A | 34.8 N m anticlockwise | – | two inclined forces |
| O 25.1B-1(b) | O25 p783 | rod 10 m; 10 N at 45° at the end, 5 N at 60° below at 6 m | resultant moment about A | 44.7 N m anticlockwise | – | forces on both sides of the rod |
| O 25.1B-1(c) | O25 p783 | rod 2 m; 10 N at 30° at B, 5 N down at the midpoint | resultant moment about A | 5 N m anticlockwise | – | one perpendicular, one inclined force |
| O 25.1B-2(a,b) | O25 p783 | equilateral light lamina side 4 m, forces 6, 8, 7 N along the sides | moment about B and about the midpoint of AB | B 12√3 = 20.8 N m anticlockwise; midpoint 13√3 = 22.5 N m anticlockwise | light lamina | forces along sides of a triangle |
| O 25.1B-2(c,d) | O25 p783 | right-angled light lamina 3 m, 4 m; forces 6, 5, 4 N along the sides | moment about Q and about the midpoint of the hypotenuse | Q 9.6 N m anticlockwise; midpoint 4.5 N m clockwise | light lamina | right-angled version |
| O 25.1B-3 | O25 p783 | uniform cantilever 2 m, 10 N; string tension 45 N at 30° to the rod | resultant moment about A | 35 N m anticlockwise (string pulling upwards, J) | the wall action is not included (J) | string force |
| O 25.1B-4 | O25 p783 | uniform beam 8 m, 10 N; strings at each end at 46°, tensions 7 N | total moment about A and about a point 2 m from A | 0.28 N m and 0.14 N m, both anticlockwise (strings upwards, J) | – | same system, two points |
| O 25.1B-6 | O25 p783 | uniform cantilever 8 m, 30 N; light rods to wall points 5 m above and below, tension 10 N and thrust 12 N | resultant moment about the wall end | 37.9 N m clockwise | light rods | tension and thrust together |
| O 25.5B-24 | O25 p807 | F = 3i − j + 2k at a point | magnitude of moment about O and about P | 17.7 N m; 20.5 N m | – | 3D vector product |
| O 25.5B-25(b) | O25 p807 | one of those forces, n = 2 | magnitude of moment about B | √89 = 9.43 N m | – | 3D |
| O 25.5B-30 | O25 p807 | force at the midpoint of a light rod in 3D | AM, moment about A, angle between force and rod by two products | (4, −6, 2); (−30, −18, 6), 6√35 N m; 68.5° | light rod | vector and scalar product |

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
| O 25.1B-5 | O25 p783 | uniform trapdoor 40 N, centre 2 m horizontally from hinge; vertical 30 N at 4 m; rust couple M | X, Y and M | X = 0; Y = 10 N up; M = 40 N m clockwise | equilibrium; rusty hinge | hinge force plus resisting couple |
| O E25.5-1 | O25 p799 (continues on missing p800) | uniform ladder 120 N, smooth floor and wall, string to wall foot, 80 N three-quarters up | string tension and floor reaction | S = 200 N (printed); T = 80 N (my working; the book's line is on the missing page) | smooth contacts | extra load and a tie string |
| O E25.5-3 | O25 p802 | plank 90 cm on a fixed smooth roller radius 63 cm, string 105 cm to the axis | tension in terms of W | 0.18W | smooth contacts | geometry from tangency |
| O E25.5-4 | O25 p802–803 | uniform rod hinged, string at its lower end, both at 30° | tension and hinge force | T = 5 N; 5√3 N | smooth hinge | two ways of taking moments |
| O 25.5B-6(b) | O25 p805 | same, with a 45° string carrying its 100 N maximum | force and couple at the clamp | 127 N at 56.2° above horizontal, away from wall; 133 N m | breaking tension | string added to clamp |
| O 25.5B-8 | O25 p805 | ladder on smooth floor and wall with a load, held by a couple | prove M = (Wa + wx) cos α | proof (wall reaction is zero) | smooth contacts | couple replaces friction |
| O 25.5B-9 | O25 p805 | hinged rod 10 kg at 30° with a horizontal string, end higher or lower | tension in each case | 84.9 N both | hinge | two positions |
| O 25.5B-10 | O25 p805 | rod on rough ground and a smooth peg 2 m high | total reaction at A; least μ | 51.9 N; √3/5 = 0.346 | rough ground, smooth peg | peg reaction normal to rod |
| O 25.5B-13 | O25 p805 | beam 50 N hinged at wall, horizontal rope at lower end, 20° down | tension; hinge force and direction | 68.7 N; 85.0 N at 36.1° above horizontal | hinge | horizontal rope |
| O 25.5B-14 | O25 p805 | light rod on two inclined strings, 10 N at x m | both tensions and x | 7.32 N, 5.18 N; x = 2.20 m | light rod | unknown load position |
| O 25.5B-15 | O25 p806 | rod on rough ground and smooth fixed cylinder at 60° | exact μ when about to slide | √3/7 (rod taken as tangent at B, J) | smooth cylinder, rough ground | tangency needed |
| O 25.5B-16 | O25 p806 | ladder at 60° with μ = 0.8 at both ends; person at the top | greatest weight that can reach the top | 0.524W if 60° is measured from the wall; no limit if from the floor (J: wording open) | limiting friction at both ends | friction at both ends |
| O 25.5B-17 | O25 p806 | horizontal beam against rough wall, string 72 cm above, 100 kg at end | tension, thrust, μ | 2160 N; 1680 N; 0.218 (12/55) | limiting | wall friction |
| O 25.5B-18 | O25 p806 | square lamina touching a rough wall at one corner, horizontal force W at a far corner | show μ ≥ 1; find θ | F/N = 1; θ = 18.4° | rough wall | lamina rather than rod |
| O R-8 | O25 p809 | ladder 8 m, 24 kg, μ = 0.3, smooth wall, tan θ = 2; 24 kg object | how far up it can go | 5.6 m | limiting friction | load position |
| O R-9 | O25 p809 | rod at 60° on rough floor and a smooth movable peg at 2 + x m | x when about to move | √3 − 3/2 = 0.232 | μ = 0.5 | peg position unknown |
| O R-10 | O25 p809 | rod resting on a fixed semicircular prism, rough at both contacts | prove sin² θ = μ/(μ² + 1) | proof | same μ at both | two rough contacts |
| O A-8 | O25 p811 | ladder 20 kg, smooth wall and ground, 1 m string; 80 kg man | tension; how far up with 250 N limit | 34.6 N; 2.33 m | smooth contacts | breaking tension |
| O A-17 | O25 p812 | hinged rod 4 kg at 50° to the wall, horizontal force at B | T; hinge force | 23.4 N; 45.6 N at 59.2° above horizontal | hinge | 3 + 7 marks |
| O A-18 | O25 p812–813 | ladder 8 m, 20 kg, μ = 0.3 both, 65°; woman 50 kg; daughter at foot | how far she climbs; least daughter mass | 5.94 m; 19.2 kg | limiting at both | counter-load at the foot |
| O A-24 | O25 p814 | ladder, smooth wall, child W just reaches top; man 4W | how far the man can climb | 13a/8 along the ladder | limiting friction | μ found first |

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
| O E25.1-2 | O25 p781 | uniform cantilever 4 m, 20 N, 15 N at free end | force and couple at the clamp | 35 N up; 100 N m anticlockwise | clamped; uniform | couple as an unknown support action |
| O 25.1A-4 | O25 p781 | uniform cantilever 6 m, 20 kg, 10 kg at the midpoint | force and couple at the clamp | 294 N up; 882 N m anticlockwise | clamped | masses, so g needed |
| O 25.1A-6 | O25 p781 | two opposite forces F, lines d apart, A at distance x from the nearer | moment about A; show it does not depend on A | Fd clockwise | – | general proof |
| O E25.5-5 | O25 p803–804 | two 3D forces at given points form a couple with a third force at O | third force, couple moment, magnitudes | F3 = −5i − j + 3k, √35 N; M = −27i − j, 27.0 N m (book prints another value, see defects) | – | vector product |
| O 25.5B-6(a) | O25 p805 | cantilever 8 kg, 2 m, 10 kg at the end | force and couple at the clamp | 176 N up; 274 N m opposing the weights | clamped | couple |
| O 25.5B-20 | O25 p806 | footbridge fixed at A, hinged at B, with a person; force at B three times that at A | couple at A | 400 N m in the same sense as the loads about A | fixed end | couple with two supports |
| O 25.5B-21 | O25 p806 | rod with forces at 45° and 60° and its weight forming a couple, U = √2 N | weight and couple | 1 + √3 N; 2√3 − 2 = 1.46 N m anticlockwise | – | resultant zero condition |
| O 25.5B-23 | O25 p806 | drum in a rough V of two 20° planes, couple applied | greatest couple for equilibrium | 68.4 N m (drum climbs one plane before both slip; 85.1 N m if both contacts are assumed limiting) | μ = 0.5 | loss of contact decides |
| O 25.5B-26 | O25 p807 | two 3D forces and a third at O forming a couple | resultant, third force, couple magnitude | 3i − j − 3k; √19 N; √146 = 12.1 N m | – | 3D couple |
| O 25.5B-27 | O25 p807 | three plane forces with constants m, n forming a couple | m, n, couple and magnitude | m = −1.5, n = −1; 81 N m clockwise | – | zero resultant finds constants |
| O 25.5B-28 | O25 p807 | two 3D forces and H at O forming a couple | H, couple, magnitudes | H = −3i − 4j + 3k, √34 N; M = −11i + 9j + 13k, √371 N m | – | 3D couple |
| O R-11 | O25 p809 | cantilever 20 kg, 10 m, with a 30 N support at the end | force and couple at A | 166 N up; 680 N m anticlockwise (beam to the right) | fixed end | support plus clamp |
| O R-13 | O25 p809 | three forces on a rod reducing to a couple | a, b, c and the couple | a = 2, b = 2√3/3, c = 8√3/3; 4√3/3 N m anticlockwise (angles taken above the rod, J) | light rod | unknown components |
| O A-19 | O25 p813 | hinged horizontal rod, string to 1.2 m above, breaking at 40 N, couple P at hinge | range of P; hinge force in each case | P from 8.64 to 47.0 N m; 58.8 N vertical and 47.3 N at 47.4° | g = 9.8 given | couple and string together |
| O A-29 | O25 p814 | two 3D forces and a third at O forming a couple | force, couple, magnitudes | F3 = −5i − j + 3k, √35 N; M = −13i + 4j − 2k, √189 N m | – | 4 marks |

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
| C 9D-1(a–c) | C9 p25 | forces along sides of three rectangles | resultant magnitude; AP | √17 N, 12 m on BA produced, beyond A; √13 N, 14/3 m beyond A; √149 N, 10.2 m on AB produced, beyond B | P on the line AB produced where needed | routine set |
| C 9D-8(a, b) | C9 p27 | two forces on a crate; force and couple at centre | their sizes; where a third 400 N force goes to leave a single force at O | 600 N and 300 N m cw; 1.75 m from A if upward (0.25 m if downward) | direction of third force not stated | inverse: cancel a couple |
| C MP9-3 | C9 p29 | two 3D forces; point P | magnitude about P (multiple choice) | C (6√11) | – | multiple choice |
| C MP9-10(a, b) | C9 p31 | three 2D forces equivalent to force at O plus couple 24 N m | two values of a; F for each | a = 3 or −21; (7, 0) or (7, −24) | sense of couple not given | AQA 2013 reprint |
| C MP9-12(a–c) | C9 p31 | light rod ends, force at midpoint in terms of a | show vector PM; moment about P; a from magnitude 5√2 | (−3, a + 6, 3 − a); a = −1 or −2 | – | AQA 2012 reprint |
| C MP9-13 | C9 p31 | equal moments about A and B | show line of action parallel to AB | (AB) × F = 0 | F non-zero | proof |
| H E10.3 | H10 p225 | like and unlike parallel forces P, Q at a and a + b from O | single equivalent force and its line | (i) P + Q at (Pa + Q(a+b))/(P+Q); (ii) P − Q at (Pa − Q(a+b))/(P−Q) | P ≠ Q in (ii) | general resultant |
| H 10.1-9 | H10 p229 | resultant of X at P and 4 N at Q lies 2 m from P, 4 m from Q | X and resultant Y | X = 8, Y = 12 | parallel forces | inverse (figure mislabels Y) |
| H 10.1-10 | H10 p229 | four parallel forces on a bar | resultant size, direction, line | 2 N downward, 7.5 m from A (beyond B) | – | line of action off the bar |
| O 25.5B-7 | O25 p805 | light 3, 4, 5 cm triangle with 15, 20, 25 N along its sides | force and couple needed at A | no force; 0.6 N m couple | light lamina | forces proportional to sides give a pure couple |
| O 25.5B-22 | O25 p806 | three forces at points on a light rectangle | show equivalent to a force on a given line; to a force at O and a couple | 13 N on 12y − 5x = 31; 13 N and 31 N m clockwise | light lamina | reduction both ways |
| O 25.5B-25(a) | O25 p807 | three forces with parameter n at three points | show total moment about O is independent of n | M = 8i + j | light object | parameter cancels |
| O 25.5B-29 | O25 p807 | three plane forces equivalent to force at O plus 96 N m couple | two values of n; Z in each | n = 6, Z = 14i; n = −42, Z = 14i − 48j | – | two senses of the couple |
| O R-12 | O25 p809 | forces 6, 10, 8 N round an equilateral lamina | line of action of the resultant; force at O and couple | x + √3 y = 25; couple 25√3 = 43.3 N m anticlockwise | light lamina | line of action |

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
| H E11.1 | H11 p246 | light rod with 8 kg at O, 5 kg at 1.2 m, 4 kg at 1.8 m | centre of mass | 13.2/17 = 0.78 m from O | light rod | g cancels |
| H 11.1-1(i) | H11 p249 | light rod: 5 kg at O, 1 kg at 1.2 m right | centre of mass from O | 0.2 m right | signed positions | diagram read |
| H 11.1-1(ii) | H11 p249 | 2 kg at 1.2 m left, 2 kg at 0.6 m left, 4 kg at O, 6 kg at 0.6 m right | centre of mass | at O | signed positions | answer zero |
| H 11.1-1(iii) | H11 p249 | 3 kg at 2.4 m left, 7 kg at O | centre of mass | 0.72 m left of O | signed positions | negative coordinate |
| H 11.1-1(iv) | H11 p249 | 3 kg at O, 2 kg at 1.2 m, 5 kg at 1.9 m | centre of mass | 1.19 m right of O | – | three masses |
| H 11.1-1(v) | H11 p249 | 1 kg at 0.8 m left, 2 kg at O, 5 kg at 0.6 m right | centre of mass | 0.275 m right of O | signed positions | origin inside |
| H 11.1-1(vi) | H11 p249 | O at left end; 7, 6, 5, 4, 3 kg at 20, 30, 40, 50, 60 cm | centre of mass | 36 cm from O | – | five masses |
| H 11.1-1(vii) | H11 p249 | O at right end with 5 kg; 3 kg at 2.2 m, 2 kg at 1.2 m, 3 kg at 1.0 m left | centre of mass | 12/13 = 0.92 m left of O | all to one side | origin at end |
| H 11.1-1(viii) | H11 p249 | 8 kg at 0.6 m left, 4 kg at O, 3 kg at 1.3, 1.6, 2.0 m right | centre of mass | 33/70 = 0.47 m right of O | signed positions | five masses |
| H 11.1-4 | H11 p249 | Earth 5.98e24 kg, Moon 7.38e22 kg, separation 3.84e5 km | centre of mass from Earth's centre | about 4.68e3 km | bodies as points | standard-form data |
| H 11.1-10 | H11 p250 | masses m1 and m2 at the ends of a light rod length l | position of the centre of mass | m2 l/(m1 + m2) | light rod | algebraic answer |
| O 25.2A-1(a–c) | O25 p785 | three or four masses on one axis | coordinates of the centre of mass | (a) (6.6, 0); (b) (4.1, 0); (c) (0, 3.9) | particles | x-axis and y-axis versions |
| O 25.2A-3 | O25 p785 | 2 kg and 3 kg on the x-axis; 4 kg to be placed | position of the 4 kg so the centre is at (4, 0) | (4.5, 0) | particles | unknown position |
| O A-1(a) | O25 p811 | 1, 2, 3, 4 kg on a light rod | distance of G from A | 0.9 m | light rod | 3 marks |

## PP. Centre of mass of particles in a plane or in space

Masses at coordinates. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.3 | C8 p4–5 | 3 particles by coordinates | CoM coordinates | (4.92, 4.58) | particles in a plane | baseline, column vectors |
| C 8A-5 | C8 p5 | 3 particles read from a grid diagram | CoM | (4.30, 3.70) | – | data read from diagram |
| C 8A-6 | C8 p5 | 4 particles, masses as multiples of m, grid | CoM | (29/7, 32/7) | – | symbolic masses |
| C 8A-7 | C8 p5–6 | 4 particles incl. m/2, grid | CoM | (44/9, 47/9) | – | fractional mass |
| C 8A-8 | C8 p6 | 3 particles, position vectors, two negative entries | position vector of CoM | (−1.25, 2.25) cm | – | negative coordinates |
| C 8A-9 | C8 p6 | 3 particles, one position (x, y) unknown, CoM given | x, y | (5, 3) | – | inverse: unknown position |
| H E11.6 | H11 p252–253 | square plate side 2 m, 3 kg, with 1, 2, 4, 5 kg at corners | centre of mass | (1, 1.4) | uniform plate | column-vector layout |
| H 11.2-1(i) | H11 p257 | 2m (1,1), 3m (3,0), 4m (2,−2), m (4,3) | centre of mass | (2.3, −0.3) | – | negative coordinate |
| H 11.2-1(ii) | H11 p257 | seven masses symmetric about the y-axis | centre of mass | (0, 1.75) | symmetry | symmetry removes one coordinate |
| H 11.2-1(iii) | H11 p257 | eight masses on the two axes | centre of mass | (1/24, 1/6) | – | masses on axes |
| H 11.2-1(iv) | H11 p257 | 2m (1,1), 3m (−4,−1), 2m (−5,−2), 2m (−1,−3), m (−5,−4) | centre of mass | (−2.7, −1.5) | – | mostly negative coordinates |
| H 11.2-3(i) | H11 p258 | letter C of 9 bulbs 200 g on light wire, spacing 30 cm | centre of mass from bottom left | (20, 60) cm | light frame | equal masses |
| H 11.2-3(ii) | H11 p258 | letter A of 12 bulbs | centre of mass | (30, 65) cm | light frame | symmetry in x |
| H 11.2-3(iii) | H11 p258 | letter S of 11 bulbs | centre of mass | (30, 60) cm | light frame | rotational symmetry |
| H 11.2-4 | H11 p258 | fairground ride: 60 and 62 kg at 4 m, 65 and 75 kg at 6 m on light arms | radius of circle described by the centre of mass | 0.231 m | light arms | distance, not coordinates |
| O E25.2-1 | O25 p785 | 3, 2, 4, 1 kg at four points | centre of mass | (5.7, 3.3) | particles | plane coordinates |
| O 25.2A-1(d) | O25 p785 | 6, 12, 15 kg at three points with negative coordinates | centre of mass | (48/11, −29/11) | particles | negative coordinates |
| O 25.2A-2 | O25 p785 | 7, 8, 5 kg with position vectors | position vector of centre of mass | 4.15i + 1.55j | particles | vector notation |
| O 25.2A-4 | O25 p785 | 6, 4, 10 kg, the third at (a, b); centre given | a and b | a = 4, b = 2 | particles | unknown coordinates |
| O 25.2A-5 | O25 p785 | 0.5, 1.5, 1, 2 kg, the last at ai + bj; centre given | a and b | a = 6, b = 7 | particles | unknown coordinates in vector form |
| O 25.2A-6 | O25 p785 | four masses, centre at (0, −1); three positions given | position of the fourth (5 kg) | (−13.6, −8.4) | particles | reverse problem with negative answers |
| O 25.2B-1 | O25 p787 | 2, 4, 6, 9 kg at the vertices of a light 5 m by 3 m rectangle | distances from AB and from AD | 2.14 m; 2.38 m | light framework | answer as distances from sides |
| O 25.2B-2 | O25 p787 | masses at two vertices and the centre of a 10 by 5 rectangle | centre of mass | (130/17, 40/17) = (7.65, 2.35) | light | includes a central mass |
| O 25.2B-5 | O25 p787 | 5, 4, 2, 3 kg at vertices of 4 m by 3 m rectangle; m on CD puts G at the centre | m and position of E | m = 4; 1 m from C (3 m from D) | light framework | same data as assessment Q10 |
| O R-1 | O25 p809 | 2, 4, 6, 8 kg at vertices of 5 m by 3 m rectangle | distances from AB and AD | 2.1 m; 2.5 m | light framework | as 25.2B Q1 with one mass changed |
| O A-10 | O25 p812 | 5, 4, 2, 3 kg at vertices, m on CD so G is the centre | m and E | m = 4; 1 m from C | light framework | repeats 25.2B Q5; 7 marks |
| O A-13 | O25 p812 | 3, 5, m1, m2 kg at four points; G given | m1 and m2 | 1; 2 | particles | two unknown masses |

## ST. Standard shapes used directly (rod, rectangle, triangle, sector, arc, standard solids)

A single uniform body; quote its centre of mass unless the question asks for the result itself to be shown or proved, or names integration. (J)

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
| H 11.2-5(i) | H11 p258 | uniform triangle (1,1), (7,1), (1,4) | centre of mass | (3, 2) | uniform | centroid as mean of vertices |
| H 11.5-7(i) | H11 p285 | triangle (0,0), (a,0), (0,b) | centre of mass | (a/3, b/3) | uniform | quote |
| O E25.3-1 | O25 p789 | wire 2.1 m bent into an arc of radius 1.4 m | position of centre of mass | 1.27 m from the centre on the symmetry line | uniform wire | arc; angle from arc length |
| O 25.3A-1 | O25 p789 | arcs: radius and length; radius and angle in degrees; semicircle by diameter | centre of mass of each | (a) 2.18 m; (b) 3.92 m; (c) 1.15 m from the centre | uniform wire | three ways of giving the angle |
| O 25.3A-2 | O25 p789 | sectors: radius and angle; radius and area; area and angle | centre of mass of each | (a) 1.25 m; (b) 2.24 m; (c) 1.79 m | uniform | sector data given indirectly |
| O 25.3A-3 | O25 p789 | semicircle of diameter 1.6 m; quadrant radius 1.4 m | centre of mass | 0.340 m from the diameter; 0.840 m from the centre on the bisector | uniform lamina | standard lamina results |
| O 25.3A-4 | O25 p789 | triangle vertices (three cases) | coordinates of centre of mass | (7, 3); (3, 2); (6, 4) | uniform lamina | mean of vertices |
| O 25.3A-5 | O25 p789 | isosceles triangle 13, 13, 10 cm; equilateral side 10 cm | position of centre of mass | 4 cm from BC on the axis; 2.89 cm from a side | uniform | triangle from side lengths |
| O 25.3A-6 | O25 p789 | right triangle (0,0), (a,0), (0,b) with G at (5, 4) | a and b | a = 15, b = 12 | uniform | reverse |
| O A-6 | O25 p811 | minor segment, radius 60 cm, chord 60 cm | distance of G from circle centre | 55.2 cm | uniform lamina | sector minus triangle, 8 marks |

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
| H E11.2 | H11 p247 | uniform rod 2 m, 5 kg; 4 kg and 6 kg at its ends | centre of mass of the whole system | 17/15 = 1.13 m from the 4 kg end | uniform rod | rod has its own mass (book words it as the rod's centre of mass) |
| H D247 | H11 p247 | same system | check balance at 1 2/15 m from A | moments balance | – | discussion point |
| H E11.3 | H11 p247–248 | rod 1.1 kg, 1.2 m, centre of mass 0.48 m from A | mass at B to move centre of mass to midpoint | 0.22 kg | non-uniform rod with known centre of mass | unknown mass; two choices of origin |
| H E11.4 | H11 p248–249 | squash racquet as 150 g at 20 cm and 50 g at 55 cm | centre of mass | 28.75 cm (about 29 cm) | model as two point masses | parts replaced by their centres of mass; printed working mixes m and cm |
| H 11.1-2 | H11 p249 | uniform see-saw 4 m, 10 kg; children 20 kg and 25 kg at the ends | centre of mass of plank and children | 24/11 = 2.18 m from the 20 kg end | uniform | two loads on a weighted plank |
| H 11.1-3 | H11 p249 | bar 1 m, 10 kg; 50 kg and 60 kg at the ends | distance of the centre of mass from the centre of the bar | 1/24 m (4.2 cm) towards the 60 kg | uniform bar | weightlifting context |
| H 11.1-5 | H11 p249 | uniform rod 1.5 m, 1 kg; disc radius 0.25 m, 0.2 kg at one end | centre of mass from the free end | 11/12 = 0.92 m | disc touches rod end so its centre is 1.75 m along | part's own centre of mass needed |
| H 11.1-6 | H11 p250 | rod 2 m, 3 kg whose centre of mass is off centre, corrected by a 200 g mass placed 5 cm from the middle | where is the rod's own centre of mass | 1/300 m = 3.3 mm from the middle, on the side away from the added mass | combined centre of mass at the middle | inverse: unknown centre of mass of the body |
| H 11.1-7 | H11 p250 | four uniform coaxial discs, thickness 2 cm, radii 6, 5, 4, 3 cm, stacked | height of centre of mass | 127/43 = 2.95 cm above the base | same material; mass proportional to r² | stack; heights 1, 3, 5, 7 cm |
| H 11.1-8 | H11 p250 | lamp: base 4 cm thick, rod 1.75 m and 0.25 kg standing on it; centre of mass to be no higher than 12 cm | least mass of base | 1.99 kg (1.9875) | rod stands on top of base (J); uniform parts | inequality |
| H 11.1-9 | H11 p250 | uniform pole 5 m with 1 kg brackets at 0, 0.5, 1, 1.5, 2, 3, 4, 5 m; centre of mass 2.44 m from the first | mass of pole | 42 kg | brackets as point masses | unknown mass of the body itself |
| H 11.2-2 | H11 p257 | square card 10 cm, 5 g, with 1, 2, 3, 4 g at A, B, C, D | centre of mass from axes AB and AD | 5 cm along AB, 19/3 = 6.33 cm along AD | uniform card | card as a mass at its centre |
| O A-1(b) | O25 p811 | rod now uniform, mass m; G at 0.85 m | m | 5 | uniform rod | unknown rod mass |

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
| H E11.9 | H11 p256–257 | square side 2a with semicircles radius a on the top and right edges | centre of mass | (28 + 9π)a/(6(4 + π)) = 1.31a in each coordinate | uniform; symmetry about y = x | curved parts; one coordinate only |
| H 11.2-5(ii) | H11 p258 | staircase of six unit squares | centre of mass | (7/6, 7/6) | uniform | squares summed |
| H 11.2-5(iii) | H11 p258 | hexagon (0,0), (2,0), (5,1), (2,2), (1,5), (0,2) | centre of mass | (1.6, 1.6) | uniform; symmetric about y = x | needs splitting into triangles |
| H 11.2-6(i) | H11 p259 | T shape: 3 × 1 cm bar on 1 × 3 cm stem | centre of mass relative to top-left corner | 1.5 cm across, 1.5 cm down | uniform card | y measured downwards |
| H 11.5-6(i) | H11 p284 | 8-vertex lamina on a grid | centre of mass | (2, 29/12) | uniform; symmetry | area 8 |
| H 11.5-6(ii) | H11 p284 | 8-vertex lamina on a grid | centre of mass | (3, 8/3) | uniform; symmetry | area 8 |
| H 11.5-6(iii) | H11 p284 | 12-vertex lamina on a grid | centre of mass | (2, 55/24) | uniform; symmetry | area 8 |
| H 11.5-6(iv) | H11 p284 | 12-vertex lamina on a grid | centre of mass | (3, 21/8) | uniform; symmetry | area 8 |
| O 25.2B-4 | O25 p787 | light lamina made of a square with two rectangles, point masses 8, 12, 12 kg at the part centres | show G lies on a given line; distances from two edges | on AD by symmetry; 4.625 cm from each | light lamina (J: masses given, not areas) | symmetry argument asked |
| O 25.3B-1(a) | O25 p792 | L-shape from six vertices | coordinates of G | (5.3, 6.4) | uniform | coordinates |
| O 25.3B-1(b) | O25 p792 | trapezium from four vertices | coordinates of G | (58/11, 42/11) | uniform | split into rectangle and triangle |
| O 25.3B-1(c)(i) | O25 p792 | rectangle with a semicircle on one side | coordinates of G | (5, 5.12) | uniform | adds semicircle |
| O 25.3B-2(a) | O25 p793 | rectangle 5 m by 2 m with a triangle 3 m on the end | G from O | (43/13, 1) | uniform | arrow shape |
| O 25.3B-2(b) | O25 p793 | three rectangles forming a notched shape (figure) | G from O | (4.625, 3.375) | uniform | dimensions read from figure |
| O 25.4B-8(a) | O25 p798 | semicircle radius r plus isosceles triangle height h with G at O | show h = r√2 | proof by equal moments | uniform | condition on G |
| O A-7 | O25 p811 | polygon lamina with two triangles on a rectangle (figure) | coordinates of G | (1.54, 0.641) | uniform | 6 marks |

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
| H E11.7 | H11 p253–254 | disc radius 15 cm with hole radius 5 cm centred 20 cm from the left edge | centre of mass | 14.375 cm from the left edge (0.6 cm left of centre) | uniform (stated in the solution only; J) | uncut = remaining + removed |
| H 11.2-6(ii) | H11 p259 | 3 × 4 cm rectangle with a 1 cm square hole 1 cm from top and left | centre of mass relative to top-left corner | 1.5 cm across, 2.05 cm down (45/22) | uniform card | hole |
| H 11.2-10 | H11 p260 | solid cylinder height 25, radius 10 with a cylinder height 22, radius 9 removed (vase) | centre of mass | 8.78 cm above the base on the axis | open end upward (from picture) | 3D hollow by subtraction |
| H 11.2-13 | H11 p260 | semicircle radius 4 with a radius-2 semicircle removed on the right and one added below on the left | centre of mass | (−1, 4/π) | uniform | add and remove curved parts |
| H 11.5-8(iii) | H11 p285 | quarter disc with the region under the parabola removed | centre of mass to 3 d.p. | (0.447, 0.516) | uniform | removal of an integrated region |
| H 11.5-10(iii) | H11 p286 | region A removed from region B (pendant) | centre of mass | (9/8, 0) | uniform | removal |
| O E25.3-3 | O25 p791 | 6 m by 4 m rectangle with a 2 m by 1 m hole that has one corner at the centre (hole centre (4, 1.5)) | distances of G from A | (2.91, 2.05) m | uniform | moment of whole = hole + remainder |
| O 25.3B-1(c)(ii) | O25 p792 | rectangle with a circular hole | coordinates of G | (5, 3.27) with the hole alone; (5, 5.39) if the semicircle stays (J: wording open) | uniform | circle removed |
| O 25.3B-5 | O25 p793 | disc radius 9 cm, hole radius 3 cm; G moved 0.5 cm | position of hole centre | 4 cm from the disc centre, opposite side to G | uniform | reverse |
| O 25.3B-6(a) | O25 p793 | 5 m square with 2 m corner square removed | distance of G from that corner | 3.94 m | uniform | diagonal distance |
| O 25.3B-6(b) | O25 p793 | semicircle diameter 24 cm with a circular hole diameter 6 cm at 4 cm | exact position of G | (128 − 4π)/(7π) = 5.25 cm from the straight edge | uniform | exact form |
| O 25.3B-7 | O25 p793 | 10 cm by 5 cm rectangle, semicircle diameter 6 cm removed from base (prism) | height of G above AB | 2.98 cm | uniform prism | cross-section |
| O 25.5B-5(a) | O25 p804 | L-shaped lamina: square side 4 with a corner square side 2 removed (printed units mixed) | distances of G from two sides | 5/3 from AB and AF | uniform | see defects (cm and m) |
| O R-3 | O25 p809 | disc radius 12 cm with a triangular hole between the centre and two half-radii at 120° | position of G | 0.0714 cm from O, away from the hole | uniform | triangle removed from circle |
| O A-5 | O25 p811 | 36 cm by 28 cm rectangle with a semicircular arch radius 10 cm (prism) | height of G above base | 15.8 cm | uniform prism | 5 marks |
| O A-23(b,c) | O25 p813 | hole radius r | FG for r = 0.2; r for FG = 1 m | 0.802 m; 0.391 m | uniform | reverse with radius |

## WF. Wires and rod frameworks

Mass proportional to length. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.14 | C8 p16–17 | wire bent into three sides of a rectangle (120 cm) | distance from line AD | 28.1 cm | mass ∝ length; CoM off the wire | baseline frame |
| C WE8.15 | C8 p17 | semicircular arc plus diameter | distance from diameter | 1.17 cm | mass ∝ length | arc formula in a frame |
| C 8C-6 | C8 p22 | wire as three sides of rectangle | distance from AD | 6.43 cm | uniform | routine |
| C 8C-7 | C8 p22 | triangular framework of rods 5, 12, 13 | distance from AB and AC | 1.5 cm; 5 cm | equal density per length | frame differs from triangular lamina |
| O 25.2B-6 | O25 p787 | square framework side 2 m, four rods with different line densities | distances of G from two sides | 1.03 m from OY; 1.11 m from OX | rods | non-equal densities |
| O 25.2B-7 | O25 p787 | wire right-angled triangle 24, 10, 26 cm at 10 g per cm | distances of G from the legs | 10 cm from OY; 3 cm from OX | uniform wire | line density |
| O 25.2B-8 | O25 p787 | rectangle made of two bent uniform rods, one twice as heavy | distance of G from O | (0.68, 0.32); 0.752 m | uniform rods | two rods of different density |
| O 25.3B-3(a) | O25 p793 | 3 m wire bent into a triangle 0.5, 1.2, 1.3 m | distances from AB and AC | 0.5 m from AB; 0.15 m from AC | uniform wire | side lengths weight the midpoints |
| O 25.3B-3(b) | O25 p793 | same wire as the perimeter of a sector of radius 1 m | distance from circle centre | 0.612 m | uniform wire | two radii and an arc |
| O A-2 | O25 p811 | triangle of three rods with stated masses, sides 3, 4, 5 m | distances from AB and AC | 0.9 m; 1.6 m | uniform rods | masses not proportional to lengths |
| O A-15(a) | O25 p812 | 3 m rod bent into a 1.2, 0.5, 1.3 m triangle | coordinates of G | (0.5, 0.15) | uniform | same data as 25.3B Q3(a) |

## WO. Mixed wire and lamina composites

Different formulae for different parts. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WIO8.1 | C8 p19–20 | sector lamina (200 g) with arc of wire (300 g) on rim, angle π/3 | choose the correct equation from four | Solution 4 | α = π/6; lamina and arc formulae differ | multiple choice, find the errors |
| O A-21 | O25 p813 | 60° sector lamina with a rod along its arc; lamina twice the rod's mass | show G is 14/π cm from O | proof | uniform | sector and arc results together |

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
| H E11.14(i) | H11 p272–273 | hemispherical bowl 1 cm thick, inside radius 9 cm | centre of mass | 3(10⁴ − 9⁴)/(8(10³ − 9³)) = 4.76 cm | uniform; bowl = solid minus solid | thick shell; negative mass alternative |
| H 11.4-7(i–iii) | H11 p277 | clown: solid cone radius r height h on solid hemisphere radius r | table; equation for ȳ; h : r when centre of mass is at O | ȳ = (h² − 3r²)/(4(h + 2r)); h : r = √3 : 1 | same density | structured table |
| H 11.4-9(i–ii) | H11 p278 | closed thin container: disc base, cylinder radius 3 height 18, cone height 4 | table; height of centre of mass | ȳ = 9.56 cm (631/66) | thin uniform material; areas weight parts | shell composite |
| H 11.4-12(iii) | H11 p279 | glass bowl as solid depth 9 cm minus one of depth 8.8 cm | show centre of mass 4.45 cm below rim | 4.45 cm | needs the same k (volumes as h²); the word 'similar' would give 3.96 | removed solid |
| H 11.4-12(iv) | H11 p279 | base radius 3, stem 8 cm, bowl depth 9, masses 1 : 1 : 2 | distance of centre of mass from base | 7.28 cm | base of negligible thickness | given masses |
| O E25.3-4 | O25 p792 | hemispherical shell and conical shell, radius 5, height 12 cm | distance of G from the common face centre | 1.2 cm inside the cone (1.17) | shells, same material | two choices of origin; negative distance |
| O 25.3B-4 | O25 p793 | example 4 toy made solid | new position of G | 0.784 cm from the face, in the cone | uniform solids | solid instead of shell |
| O 25.3B-10 | O25 p793 | cone height 6a, radius 2a, top removed to leave radius a | distance of frustum G from base centre | 33a/28 | solid | removal of a similar cone |
| O 25.5B-19(a) | O25 p806 | solid hemisphere and solid cone joined | show x = (h² − 3r²)/(8r + 4h) | proof | same density | show-that |

## VR. Volumes of revolution (prerequisite; no centre of mass asked)

A region rotated about an axis; its volume is asked. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| H E11.10 | H11 p263 | region under y = x² + 2 from x = 1 to 3 about the x-axis | volume | 1366π/15 = 286 | – | volume only |
| H E11.11 | H11 p263–264 | sphere radius 2 cm from x² + y² = 4 | volume | 32π/3 = 33.5 cm³ | – | volume only |
| H 11.3-1(i) | H11 p265 | y = 2x, x = 1 to 3, about x-axis | sketch; volume | 104π/3 | – | linear |
| H 11.3-1(ii) | H11 p265 | y = √x to x = 4 | sketch; volume | 8π | – | root |
| H 11.3-1(iii) | H11 p265 | y = 2x + 1, x = 1 to 5 | sketch; volume | 652π/3 | – | linear with intercept |
| H 11.3-1(iv) | H11 p265 | y = 1/x, x = 1 to 3 | sketch; volume | 2π/3 | – | reciprocal |
| H 11.3-1(v) | H11 p265 | y = 3eˣ, x = 0 to 1.5 | sketch; volume | 9π(e³ − 1)/2 = 270 | – | exponential |
| H 11.3-1(vi) | H11 p265 | y = cos x, x = 0 to π/2 | sketch; volume | π²/4 | hint gives cos² identity | trigonometric |
| H 11.3-2(i) | H11 p266 | y = x³, y-axis, y = 8 about y-axis | sketch; volume | 96π/5 | – | x in terms of y |
| H 11.3-2(ii) | H11 p266 | y = 2x − 1, y-axis, y = 5 | sketch; volume | 18π | region from y = −1 | cone |
| H 11.3-2(iii) | H11 p266 | x² + y² = 9, y = 1 to 3 | sketch; volume | 28π/3 | – | cap of a sphere |
| H 11.3-3 | H11 p266 | triangle with vertices O, (h, 0), (h, r) rotated about x-axis | line OB; show cone volume | y = rx/h; πr²h/3 | – | proof |
| H 11.3-4 | H11 p266 | region between y = x² − 4 and the x-axis | volume about x-axis | 512π/15 | – | region below axis |
| H 11.3-5 | H11 p266 | hemispherical bowl radius 6 cm, water 4 cm deep | volume in litres | 224π/3 cm³ = 0.235 litres | – | spherical cap context |
| H 11.3-6 | H11 p266 | ellipse x²/a² + y²/b² = 1 about x-axis; egg = half ellipsoid + hemisphere | diagram; show 4πab²/3; egg volume | 2πb²(a + b)/3 | a > b | text cites Figure 11.43 for Figure 11.40 |
| H 11.3-7 | H11 p266 | ellipse about y-axis; photograph of galaxy with diameter 10000 light years | diagram; estimate volume in m³ | depends on measurements from the photo (about 4e59 m³ if near round) (J) | measure from a blurred photograph | estimation |
| H 11.3-8 | H11 p267 | region bounded by y² = 8x, x = 0, y = 4 | show volume about y-axis 16π/5; volume about x-axis | 16π | – | same region, two axes |
| H 11.3-9 | H11 p267 | region between y = 2x − x² and y = x/2 | volume about x-axis | 27π/40 | meet at x = 1.5 | difference of squares |
| H 11.3-10(i–iii) | H11 p267 | circle x² + (y + 1)² = 5; minor arc above x-axis rotated (rugby ball) | A, B and y²; volume; volume of similar ball 30 cm long | (±2, 0); 11.3; 4.76e3 cm³ | integral of √(5 − x²) needs substitution | scale factor cubed |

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
| H E11.17 | H11 p281 | semicircular lamina radius r | centre of mass by integration | 4r/(3π) = 0.424r from centre | uniform | standard result derived |
| H E11.18 | H11 p282 | region under y = 4 − x² in the first quadrant | centroid | (0.75, 1.6) | uniform | both coordinates |
| H 11.5-1(a) | H11 p283 | region between y = 4 − x² and x-axis | sketch, strip, centroid | (0, 1.6) | symmetry | guided |
| H 11.5-1(b) | H11 p283 | between y = eˣ and y = −eˣ, x = 0 to 1 | centroid | (1/(e − 1), 0) | symmetry | strip height is 2y |
| H 11.5-1(c) | H11 p283 | y² = 4x up to x = 4 | centroid | (2.4, 0) | symmetry | strip length is 2y |
| H 11.5-1(d) | H11 p283 | y = sin x, 0 to π | centroid | (π/2, π/8) | symmetry | trigonometric square |
| H 11.5-2 | H11 p283–284 | right triangle OA = 6, OB = 12 cm | area; line AB; centre of mass by integration; verify thirds | 36; y = 12 − 2x; (2, 4) | uniform | verification of triangle result |
| H 11.5-3 | H11 p284 | under y = 1/x from x = 0.5 to 2 | centroid | (1.5/ln 4, 0.75/ln 4) = (1.08, 0.541) | uniform | logarithm |
| H 11.5-4 | H11 p284 | region between y = x²(3 − x) and x-axis | sketch; centroid | (1.8, 54/35) | not symmetrical | both integrals |
| H 11.5-5(i–iii) | H11 p284 | region between y² = 4x and x = 4 | strips parallel to x-axis; centre of mass by dy | (2.4, 0) | strip runs from curve to x = 4, so the p283 formula must be adapted | dy integration |
| H 11.5-8(i) | H11 p285 | quarter disc radius 1 centred (1,0) | ȳ and hence centre of mass | ((3π − 4)/(3π), 4/(3π)) | uniform | uses 4r/(3π) |
| H 11.5-8(ii) | H11 p285 | region under y = x², 0 to 1 | centre of mass | (3/4, 3/10) | uniform | integration |
| H 11.5-10(i–ii) | H11 p286 | regions between y = ±(1 − x²) and y = ±(1 − x²/4) | centres of mass | (3/8, 0); (3/4, 0) | uniform | two regions |
| H 11.5-11 | H11 p286 | area between y = x^(3/2) and y = 2x | centre of mass | (40/21, 10/3) | uniform | two boundaries |
| H 11.5-12 | H11 p286 | region between y = 4 − x², y = x² and the y-axis | centre of mass | (3√2/8, 2) | x ≥ 0 side taken (J) | two curves; midpoint of strip |
| H 11.5-13 | H11 p286 | region under y = 4 − x² above y = ±2x − x² | centre of mass | (0, 2) | uniform; symmetry | three boundaries |
| O E25.4-1 | O25 p795 | region under y = 12/x, 2 ≤ x ≤ 6 | G of lamina | (3.64, 1.82) | uniform; x-axis boundary | two moment integrals |
| O 25.4A-1 | O25 p796 | four curves with x-axis boundary | G of each lamina | (a) (2/ln 3, 3/ln 3); (b) (1.5, 1.2); (c) (9/16, 7/10); (d) (1/2, 1/10) | uniform | x-axis boundary |
| O 25.4A-2 | O25 p796 | y² = x with x = 4; y = 9 − x² above axis; y² = x³ with x = 4 | G of each lamina | (a) (12/5, 0); (b) (0, 18/5); (c) (20/7, 0) | uniform | region symmetric about an axis; strips of length 2y |
| O 25.4A-4 | O25 p796 | semicircle x² + y² = 4 (then r²), x ≥ 0 | G of lamina | (8/(3π), 0); (4r/(3π), 0) | uniform | circle equation |
| O A-4(a) | O25 p811 | y = √x, 1 ≤ x ≤ 4 | G of lamina | (93/35, 45/56) | uniform | 8 marks |
| O A-16(a) | O25 p812 | region under y = eˣ, 0 to 2 | exact G of lamina | ((e² + 1)/(e² − 1), (e² + 1)/4) | uniform | exponential |
| O A-26(a) | O25 p814 | quarter ellipse | coordinates of G | (4a/(3π), 4b/(3π)) | uniform | parametric or substitution |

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
| H E11.12 | H11 p269 | solid hemisphere radius r | centre of mass by integration | 3r/8 from the centre of the base | uniform | standard result derived |
| H E11.13 | H11 p269–271 | region under y = 2eˣ, x = 0 to 2, about x-axis | centre of mass | (3e⁴ + 1)/(2(e⁴ − 1)) = 1.54 | uniform | integration by parts |
| H 11.4-1(i) | H11 p276 | y = 2x, x = 1 to 3; V given | diagram with a disc; centre of mass | x̄ = 30/13 | V given | printed 'x = 1 and = 3' |
| H 11.4-1(ii) | H11 p276 | y = √x to x = 4; V = 8π | centre of mass | x̄ = 8/3 | V given | root |
| H 11.4-1(iii) | H11 p276 | y = 2x + 1, x = 1 to 5 | centre of mass | x̄ = 601/163 = 3.69 | V given | frustum |
| H 11.4-1(iv) | H11 p276 | y = 1/x, x = 1 to 3 | centre of mass | x̄ = 1.5 ln 3 = 1.65 | V given | logarithm |
| H 11.4-1(v) | H11 p276 | y = 3eˣ, x = 0 to 1.5 | centre of mass | x̄ = 1.08 | V given | by parts |
| H 11.4-1(vi) | H11 p276 | y = cos x, 0 to π/2 | centre of mass | x̄ = (π²/16 − 1/4)/(π/4) = 0.467 | V given | by parts with identity |
| H 11.4-2(i) | H11 p276 | y = x³, y-axis, y = 8 about y-axis | centre of mass | ȳ = 5 | V given | y-axis |
| H 11.4-2(ii) | H11 p276 | y = 2x − 1, y-axis, y = 5 | centre of mass | ȳ = 3.5 | V given | cone, checks standard result |
| H 11.4-2(iii) | H11 p276 | x² + y² = 9, y = 1 to 3 | centre of mass | ȳ = 12/7 | V given | spherical cap |
| H 11.4-3(i–iii) | H11 p276 | region between y = x²(2 − x) and x-axis | sketch; volume; centre of mass | 128π/105; x̄ = 5/4 | uniform | limits from roots |
| H 11.4-4(i–iii) | H11 p276 | y² = 4x from x = 1 to 4; rotate about x-axis and about y-axis | sketch; volume and centre of mass for each | 30π, x̄ = 2.8; y from 2 to 4, 62π/5, ȳ = 105/31 | uniform | same curve, two axes |
| H 11.4-5 | H11 p277 | water 6 cm deep in a light hemispherical bowl radius 12 cm | height of centre of mass above the bottom | 3.9 cm | light bowl | cap of sphere |
| H 11.4-6(i–ii) | H11 p277 | quarter of ellipse x²/9 + y²/4 = 1 about x-axis | volume and centre of mass | 8π; x̄ = 9/8 | uniform | ellipse |
| H 11.4-8(i–ii) | H11 p277 | line (0,2) to (4,1) about x-axis (frustum) | describe; volume; show x̄ | 28π/3; 11/7 | uniform | frustum |
| H 11.4-10(i–ii) | H11 p278 | region under y = (4 − x)√x rotated about x-axis | volume; centre of mass | 64π/3; x̄ = 1.6 | uniform; cm | [MEI] |
| H 11.4-12(i–ii) | H11 p279 | y = kx² up to y = h about y-axis | volume; show ȳ = 2h/3; distance below top | πh²/(2k); h/3 | uniform | general parabola |
| O E25.4-2 | O25 p796 | same region rotated about the x-axis | exact G | (3 ln 3, 0) | uniform solid | y² integrals |
| O 25.4A-3 | O25 p796 | four regions rotated about the x-axis | G of each solid | (a) x = 3; (b) x = 1.5 ln 3; (c) x = 5/3; (d) x = 8/3 | uniform | solids |
| O 25.4A-5 | O25 p797 | semicircle rotated 180° about the x-axis to a hemisphere | coordinates of G | x = 3/8; 3r/8 | uniform solid | half-turn gives the whole hemisphere |
| O 25.4A-6 | O25 p797 | y = mx, 0 ≤ x ≤ h, rotated | G of the cone | 3h/4 from the vertex | uniform solid | general cone |
| O 25.5B-11(a) | O25 p805 | y = x²/2 and y = √x, 0 to 2, rotated | exact G | x = 5/3; x = 4/3 | uniform | integration |
| O 25.5B-12(a) | O25 p805 | y = 12/x, 4 to 6, rotated | exact G | x = 12 ln 1.5 = 4.87 | uniform | integration |
| O R-6(a) | O25 p809 | piecewise curve y = x² then y = 1, rotated | G of the solid | x = 125/66 = 1.89 | uniform | two pieces |
| O A-4(b) | O25 p811 | same region rotated | G of solid | (14/5, 0) | uniform | 5 marks |
| O A-12 | O25 p812 | triangle rotated to a cone | show by integration G is at 0.75h | proof | uniform | 6 marks |
| O A-16(b) | O25 p812 | same region rotated | exact G of solid | x = (3e⁴ + 1)/(2(e⁴ − 1)) | uniform | exponential |
| O A-26(b) | O25 p814 | that region rotated | G of solid | (3a/8, 0) | uniform | half ellipsoid |

## NU. Non-uniform bodies (variable or different densities)

Density or thickness differs between parts (each part uniform; no row has a density that varies with position). (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| H 11.2-12 | H11 p260 | hemisphere radius R joined to cone radius R height H; hemisphere twice as dense | show distance from common face | (H² − 6R²)/(4(H + 4R)) towards the cone | uniform parts | density ratio; algebraic |
| H 11.4-11(i) | H11 p279 | cone length 10 density ρ on hemisphere radius 4 density 8; centre of mass 11 from tip | ρ | 32/35 | uniform parts | inverse density |
| O E25.3-2 | O25 p790–791 | rectangle, semicircle and triangle; then rectangle twice as dense | G for both | (3.49, 2.51); (3.33, 2.18) | uniform parts | density change |
| O 25.3B-8 | O25 p793 | square 6 cm plus triangle height 4.5 cm of twice the thickness | distance of G from PQ | 4.93 cm | uniform parts | thickness as density |
| O 25.3B-9 | O25 p793 | solid cone and cylinder, radius 5, height 9 cm; cylinder twice as dense | distance of G from the vertex | 12.5 cm | solids | density ratio |
| O A-11 | O25 p812 | handle and blade rectangles of different densities | m so G is on a given edge; distance from base | 4.5; 0.1125 m | area densities | unknown density |
| O A-20(a) | O25 p813 | cone density 1 joined to hemisphere density ρ | G in terms of ρ | (0.03 − 0.0324ρ)/(0.12 + 0.144ρ) m from O towards the cone | solids | density parameter |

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
| C 8E-13(a) | C8 p46 | wire bent to quarter circle, hung from end A | angle of chord AB to vertical | 15.3° | wire; uniform not printed (J) | arc formula then geometry |
| C MP8-4(b) | C8 p50 | two-rectangle lamina hung from C | angle BC to vertical | 43.2° | – | chain |
| C MP8-5(c) | C8 p50 | composite hung from D | angle DC to vertical | 32.6° | – | chain |
| C MP8-14(c) | C8 p56 | semicircle+triangle hung from A | angle AB to vertical, nearest degree | 18° | – | chain |
| C MP8-15(d) | C8 p57 | quarter ellipse hung from origin | point on curve vertically below O | (a/√2, b/√2) | G below O (ȳ given in tip) | reverse: find boundary point on the vertical |
| H E11.5 | H11 p251–252 | letter J pendant of three rectangles (5 × 1, 1 × 2.5, 3 × 1 cm) | centre of mass; angle when hung from M, the midpoint of AB; ring position to hang level | (2.2, 2.6); 8.5° unrounded (book prints 9°); 2.2 cm from A | uniform; hangs freely | premature rounding changes the angle |
| H E11.8 | H11 p255 | uniform triangle (4,4), (1,1), (5,1) hung from (4,4) | angle of the base to the horizontal | G = (10/3, 2); 18.4° | freely suspended | centroid from medians |
| H 11.2-7(i–ii) | H11 p259 | pendant disc 4m radius 2 cm with edging m whose centre of mass is 1 cm below centre; ring misplaced at 10° round | centre of mass; angle of diameter to vertical when hung from the ring | 0.2 cm below O; 9.1° | symmetry about diameter | suspension point off the axis |
| H 11.2-8 | H11 p259 | 5 × 8 cm rectangle with triangle ABE removed (E midpoint of BC), hung from A | angle of AD to vertical | G = (20/9, 44/9); 24.4° | plate; uniform not printed (J) | removal then suspension |
| H 11.2-9(i–iii) | H11 p259 | rectangle a × 2a, mass 10m, with m, 2m, 3m, 4m at corners | centre of mass; angle of diagonal AC when hung from A; mass at D that makes AC vertical | (a/2, 6a/5); 3.9°; 2m | [MEI] | inverse: unknown mass |
| H E11.14(ii) | H11 p272–273 | light handle 18 cm from a rim point, along a diameter; hung from its end | angle of handle to vertical | 9.65° (about 10°), with OB = 28 cm | handle light; rim point taken at outer radius (not stated) | light part changes nothing but the pivot |
| H 11.5-9(i–iii) | H11 p286 | letter P: 1 × 6 rectangle with half ring radii 2 and 1 | areas and centres; centre of mass; angle of AO when hung from A | (1.156, 3.440); 24.3° | uniform; [MEI] | semicircles |
| H 11.5-10(iv) | H11 p286 | pendant hung from (0,1) | angle of OY to vertical | 48.4° | freely suspended | follows part iii |
| O E25.2-2 | O25 p786–787 | light rectangle 3 m by 2 m, masses at two vertices and two midpoints, hung from O | centre of mass; angle of one side with the vertical | G (1.73, 1.31); 37.1° | light framework; freely suspended | particles, then suspension |
| O 25.2B-3 | O25 p787 | square side 2.4 m, masses at corners and centre; hung from A | distances from AD and AB; angle of AB with vertical | 1.2 m; 1.44 m; 50.2° | light | symmetry gives one coordinate |
| O E25.4-3 | O25 p797–798 | semicircular lamina diameter 2a hung from P | angle of PQ with the vertical | 23.0° | freely suspended | standard sector result |
| O 25.4B-1 | O25 p798 | solid hemisphere, solid cone, hemispherical shell, conical shell hung from the rim | angle of the radius OP with the vertical | (a) 20.6°; (b) 33.7°; (c) 26.6°; (d) 41.6° | freely suspended | solid against shell |
| O 25.4B-2 | O25 p798 | isosceles triangle 13, 13, 10 cm hung from L | angle of LM with the vertical | 38.7° | freely suspended | triangle |
| O 25.4B-3 | O25 p798 | quarter-circle sector hung from P | angle of OP with the vertical | 36.4° | freely suspended | sector |
| O 25.4B-4 | O25 p798 | solid cylinder joined to solid cone, same r, h; hung from the far rim | angle between string and axis | arctan(16r/(11h)) | same material | algebraic |
| O 25.4B-5 | O25 p798 | semicircle plus equilateral triangle on its diameter | (a) exact distance of G from O; (b) angle of OP with vertical when hung from P | (a) 2a/(3(2√3 + π)); (b) 5.76° | uniform lamina | exact form |
| O 25.4B-7 | O25 p798 | two semicircular laminas of masses m and 2m forming a circle | OG; show hang angle is arctan(4/(9π)) | OG = 4r/(9π) | uniform halves | different masses; show-that |
| O 25.4B-8(b) | O25 p798 | same design, 2r = h = 15 cm, hole radius 5 cm centred on AB 5 cm from O; hung from the apex | angle of AZ with the vertical | 12.4° formally (hole on side OB); the printed hole does not fit inside the shape (see defects) | as printed | composite with hole, then suspension |
| O R-2 | O25 p809 | rectangle 12 by 8 cm with a quarter-rectangle removed; hung from A | G; angle of AB with vertical | (5, 10/3) from A; 33.7° | uniform | removal then suspension |
| O R-4 | O25 p809 | region between y² = x and x = 4, hung from (4, 2) | angle between thread and x-axis | 51.3° | uniform | integration then suspension |
| O A-3 | O25 p811 | 2, 4, 6, 9 kg at vertices of a rectangle, hung from A (printed units mixed) | angle of AB with vertical | 42.0° if AB = 5 m; 89.4° as printed | light framework | 6 marks; see defects |
| O A-9 | O25 p812 | semicircular wire hung from one end | angle of diameter with vertical | 32.5° | uniform wire | arc result |
| O A-14 | O25 p812 | 60 by 30 cm rectangle with triangle BCE removed, hung from E | angle of AD with vertical | 21.8° | uniform | removal then suspension |
| O A-15(b) | O25 p812 | that framework hung from B | angle of AB with vertical | 12.1° | freely suspended | suspension added |

## SF. Suspended or pivoted bodies held by an added mass or force

Moments about the point of suspension or pivot. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.26(c) | C8 p36–37 | hung from D, mass kM added at C, AB horizontal | exact k | 2/9 | G of new system below D; moments about line through D | added particle to set an orientation |
| C WE8.28(c) | C8 p38–39 | hung from E, mass kM at C, AB horizontal | exact k | 1/3 | same | chain |
| C 8E-13(b) | C8 p46 | wire hung from A held with AB vertical by upward tangential force at arc midpoint, mass 200 g | force | 1.29 N | moments about A; tangent at midpoint parallel to AB | applied force keeps orientation |
| C MP8-7 | C8 p51–52 | right triangle lamina hinged at P, side PR horizontal, string at R at 50° | tension | 21.3 N | moments about hinge | hinge + string |
| C MP8-8 | C8 p52 | semicircular wire pivoted at A, AB vertical, horizontal force at B | X | 1.25 N | moments about pivot; wire CoM 2r/π | pivot + force on wire |
| H 11.4-10(iii) | H11 p278 | solid hung with axis horizontal by strings at x = 0.5 (45°) and x = 2 | angle of second string | 74.6° | three forces concurrent | equilibrium after integration |
| O 25.4B-6 | O25 p798 | 2 kg board 1 m by 0.5 m with three particle boxes; hung from midpoint of top edge | G; angle of BC with horizontal | (0.45, 0.35); 18.4° (board weight included, J) | particles on a lamina | board mass as well as boxes |
| O A-22 | O25 p813 | sign: square plus triangle 6 kg, hinged, horizontal string | tension; hinge force | 71.9 N; 92.9 N at 39.3° above horizontal | uniform lamina | G of lamina then moments |
| O A-28 | O25 p814 | 1 m, 1 kg rod bent into three sides; particle at D; hung from A with C below | m | 0.7 | uniform rod | mass chosen to set the hang |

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
| H 11.2-11(i) | H11 p260 | bricks 20 × 5 cm glued, each 5 cm to the right of the one below | centre of mass for 1 to 5 bricks | (10, 2.5), (12.5, 5), (15, 7.5), (17.5, 10), (20, 12.5) | uniform; glued | pattern in n |
| H 11.2-11(ii) | H11 p260 | same | greatest number without tipping | 5 (with 5 the centre of mass is exactly over the edge) | support is the bottom brick's base | limiting case |
| H 11.2-11(iii) | H11 p260 | offset 2 cm | centre of mass for n bricks; greatest number | (n + 9, 2.5n); 11 (limiting) | same | general term |
| H 11.2-11(iv) | H11 p260 | offset 0.5 cm | greatest height of the centre of mass | 102.5 cm (41 bricks, limiting) | same | height asked |
| H E11.15 | H11 p274 | hollow cone 45 cm on a disc radius 20, height 5 cm, disc twice the cone's mass | centre of mass; steepest slope without toppling | 25/3 cm; 67.4° | no sliding assumed, not stated | shell plus solid cylinder |
| H 11.4-9(iii–iv) | H11 p278 | container on a tipping boat deck, not slipping; then filled to top of cylinder | toppling angle; effect of liquid | 17.4°; less likely (centre of mass falls) | no slipping | comment part |
| H 11.4-12(v) | H11 p279 | glass on a tilting tray, no sliding | greatest angle | 22.4° | no sliding | follows part iv |
| O 25.5B-1 | O25 p804 | rectangle 5 cm base, 10 cm high on a rough plane | angle at which it topples | 26.6° | does not slide | rectangle |
| O 25.5B-2 | O25 p804 | isosceles triangle 12, 12, 6 cm standing on its short side | greatest angle without toppling | 37.8° | does not slide | triangle |
| O 25.5B-5(b) | O25 p805 | that lamina on a slope in two orientations (figures) | greatest slope angle for each | 45°; 54.5° | does not slide | which corner is downhill changes the answer |
| O 25.5B-11(b) | O25 p805 | each solid on its flat face on a slope | exact angle of toppling | arctan 6; arctan(3√2/2) | does not slide | distance measured from the flat face |
| O 25.5B-12(b) | O25 p805 | that solid on its smaller face | angle at which it topples | 60.4° | does not slide | smaller end down |
| O R-5 | O25 p809 | solid hemisphere radius 24 cm, flat face on a slope | greatest angle without toppling | 69.4° | does not slide | solid hemisphere |
| O R-6(b) | O25 p809 | that solid on its flat face | greatest angle without toppling | 42.1° | does not slide | composite from integration |
| O R-7 | O25 p809 | frustum (half the cone removed by height) lying on its curved face | prove it does not topple if cos θ ≥ √(28/45) | proof: G at 45h/56 from the vertex | horizontal plane | slant surface contact |
| O A-25 | O25 p814 | rectangle 50 by 30 cm with a corner triangle removed (prism) | least base length x to stand | 25(√3 − 1) = 18.3 cm | horizontal surface | toppling on level ground |
| O A-27 | O25 p814 | trapezium prism, 4 cm face on the slope (figure), height 6, top 10 cm | angle of toppling | 30.3° | does not slip | narrow face down |

## TS. Sliding or toppling on an inclined plane

Compare the friction condition with the toppling condition. (J)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C WE8.31(a,b) | C8 p42–43 | cylinder d 0.6, h 1.8 on incline; μ = 2/9 | max angle without sliding; show slides first | 18.4°; slides at 12.5° | compare tan⁻¹μ with topple angle | baseline slide/topple on incline |
| C MP8-6(c) | C8 p51 | same cone, μ = 6/13 | topple or slide first | slides first (24.8° < 26.6°) | – | compare μ with r/h̄ |
| H E10.8 | H10 p240–241 | 3 kg block 0.4 × 0.8 m on a tilting slope, μ 0.6 | what happens | topples at 26.6° before sliding (31.0°) | angle slowly increased | compare angles |
| H 10.3-3(i–iii) | H10 p242 | block 30 cm high, 10 cm along slope, μ 0.25 | sliding angle, toppling angle, which first | 14.0°; 18.4°; slides | – | three-step routine |
| H 10.3-6(i–iii) | H10 p242 | 10 × 20 × 50 cm cuboid on a slope | which face for least/most likely to topple; effect on sliding; μ ranges for any orientation | 50 cm along slope with 10 cm height; 10 cm along slope with 50 cm height; sliding unaffected; μ < 0.2 slides, μ > 5 topples | edge parallel to line of slope | orientation as variable |
| H E11.16 | H11 p275 | solid cone height h radius r on a tilting rough plane, topples before sliding | possible values of μ | μ > 4r/h (book writes ≥) | angle slowly increased | algebraic condition |
| H 11.4-8(iii–iv) | H11 p277 | frustum placed on a rough slope on either end; μ = 0.6 | limiting angle without sliding for each end; comment on no-sliding assumption | large end 51.8°, small end 22.4°; large end slides first at 31.0°, small end topples first | wording says minimum where maximum is meant | compare with friction |
| O 25.5B-3 | O25 p804 | right-angled triangle, 6 cm side on the slope, 12 cm side upright at the lower end | angle to topple; least μ not to slide then | 26.6°; μ = 0.5 | rough | adds friction condition |
| O 25.5B-4 | O25 p804 | cone, solid then hollow, on a rough slope | greatest angle before toppling; least μ for the hollow cone to topple first | tan θ = 4r/h; 3r/h; μ > 3r/h (at equality both happen together) | rough | solid against shell |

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
| H D245 | H11 p245 | mobile drawn to scale; uniform card shapes; light rods and strings | does it balance; where is its centre of mass | yes if each rod balances about its string; vertically below the point of suspension P (J) | light rods | discussion point |
| H D275 | H11 p275 | same cone as a shell | how the result changes | centre of mass h/3 up, so μ > 3r/h | – | discussion point |
| H 11.4-7(iv) | H11 p277 | h/r smaller than √3 | position taken when placed on the hemisphere | rights itself to stand upright | – | stability argument |
| H 11.4-11(ii) | H11 p279 | same solid on a horizontal plane, on the hemisphere or on the cone's side | whether it tips | neither: rights itself on the hemisphere; rests on the cone side (foot 10.2 along a slant of 10.8) | initial placing as described | discussion of stability |
| H Act11.1 | H11 p279 | semicircular protractor hung from a corner | find centre of mass; ratio on axis of symmetry | about 0.42 : 0.58 of the radius | uniform | practical |
| H 11.5-7(ii–iii) | H11 p285 | triangle PQR cut into strips parallel to QR; foot D of perpendicular | explain why G is on the median; show PG : GP' = 2 : 1 | each strip's midpoint lies on the median; combine the two right triangles | uniform | proof |
| O 25.3A-7 | O25 p789 | parallelogram lamina | prove G is where the two midlines cross | by symmetry of strips, or two triangles | uniform | proof |
| O 25.3B-11 | O25 p793 | isosceles trapezium, parallel sides a and b | prove distance from AB is h(a + 2b)/(3(a + b)); why it holds for any trapezium | proof; horizontal shearing leaves each strip's height and mass | uniform | general result |
| O 25.5-intro | O25 p799 | coplanar forces and couples | conditions for equilibrium | forces sum to zero in two directions; total moment zero | coplanar | statement, no question |
| O 25.5B-19(b) | O25 p806 | toy on its hemisphere, tilted | explain what happens for G in hemisphere, in cone, at O | returns upright; tips further; stays | rough level surface | stability |
| O Expl-1 | O25 p810 | drawbridge model (figure) | investigate tension as the bridge is raised and as a load crosses, drawing a graph for each | open task; two graphs | modelling | investigation |
| O A-20(b) | O25 p813 | solid rests at any tilt on the hemisphere | ρ | 25/27 | neutral equilibrium | G at O |
| O A-23(a) | O25 p813 | rectangle plus triangle with a circular hole on the axis | explain why G is on CF | symmetry | uniform | 1 mark |
| O A-23(d) | O25 p813 | same | why FG cannot be 1.1 m | would need r = 0.431 m, but r cannot exceed 0.4 m | uniform | limit from geometry |
