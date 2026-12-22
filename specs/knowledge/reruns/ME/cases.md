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
| TS | Sliding or toppling on an inclined plane | 2 | 0 | 0 | 0 | 0 | 2 |
| TF | Sliding or toppling under an applied force | 9 | 0 | 0 | 0 | 0 | 9 |
| | **All rows** | 132 | 0 | 0 | 0 | 0 | 132 |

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
