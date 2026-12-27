# ME Centres of mass and moments: catalogues

Lookup layer for the rerun. Status: built overview first; **self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved.** Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. The readable route is in [roadmap.md](roadmap.md); marking points are counted in [counts.md](counts.md), built from [parts.csv](parts.csv) and [points.csv](points.csv) (that pass was checked against the source pages by a separate agent; see the register).

**Locators.** Textbook: **C8 p**, **C9 p** = chapter PDF page of Cambridge chapters 8 and 9 (no print numbers); **H p** = Hodder printed page (chapters 10, 11); **O p** = Oxford printed page (chapter 25). Item ids such as C 8E-14 or H 11.2-7 are rows of [cases.md](cases.md). Exams: **C-n** current pack, **L1-n** and **L2-n** legacy packs; part rows and page locators are in the three exam records. Grouping into ids, families and themes is judgement (J). Counts were recounted by script from the records.

## 1. Per-book starting points and sequence

| Book | Starts from | Sequence (pages) | Level label | Detail |
|---|---|---|---|---|
| Cambridge (C8, then C9) | Particle model is not enough for spread-out mass (C8 p1–2) | Ch 8: point masses 3–6; standard shapes 7–13; composites, wires, solids, shells 14–24; integration 25–34; equilibrium, suspension, toppling 35–47; mixed 49–57. Ch 9: moments 2–9; couples 11–15; vector methods 16–21; problem solving 21–27; mixed 29–32 | "A Level only", both chapters (C8 p1, C9 p1) | [books-notes](books-notes.md) §1.1, §2.1 |
| Hodder (H10, then H11) | See-saw and the rigid body model (H p218–219); mobile (H p245) | Ch 10: moments, couples, equilibrium 217–229; angled forces 230–237; sliding and toppling 238–244. Ch 11: one dimension 246–250; 2D and 3D shapes 250–260; volumes of revolution (no centres of mass) 261–267; solids, hanging, toppling 267–279; plane regions 279–286; key points 287–288 | No level labels in the supplied pages | §3.1, §4.1 |
| Oxford (O25) | Moments as met in Mathematics, then couples (O p779–780) | 25.1 moments and couples 780–783; 25.2 particles and laminas 784–787; 25.3 standard shapes and composites 788–793; 25.4 integration and suspension 794–798; 25.5 equilibrium 799–807; review 808–809; exploration 810; assessment 811–814. **Print pp 800–801 missing** | No level labels; exploration headed "Going beyond the exams" (O p810) | §5.1 |

Cambridge teaches centres of mass before further moments; Hodder and Oxford teach moments first (books-notes §6).

## 2. Vocabulary and notation

| Id | Term or notation | Meaning as used | Where |
|---|---|---|---|
| V1 | Moment, turning effect; torque | Turning effect of a force about a point; units N m | C9 p1–3; H p220; O p780; the word "torque" at C9 p11 and O p780 |
| V2 | Line of action | The line along which a force acts; moment distances are measured to it | C9 p2; H p220; O p803 |
| V3 | Sense; anticlockwise positive | Sign convention for moments ("usually" in H) | H p220, p244; O p780 |
| V4 | Couple; like / unlike forces | Zero resultant force with a non-zero moment; the pair form is two equal unlike forces on different lines | C9 p11–12; H p220–221; O p780 |
| V5 | Rigid body; particle | A body with size whose forces need not act at one point | C8 p35; H p219 |
| V6 | Centre of mass, G, (x̄, ȳ), r̄ | Single point where the mass can be modelled as located. *Centroid*: in Hodder, the centre of mass of a lamina of the same shape as a plane region, with negligible thickness (used in Example 11.18 and Exercise 11.5); in Oxford, the point where a triangle's medians intersect | C8 p2; H p246, p279, p287; O p784, p788 |
| V7 | Centre of gravity | Appears once in Cambridge (KP 8.6, C8 p8); not seen in Oxford | books-notes §1.2, §5.2 |
| V8 | Uniform (rod, lamina, solid) | Constant mass per unit length, area or volume | C8 p7, p25; H p268, p279 |
| V9 | Lamina; wire; framework; shell | Flat body of negligible thickness; one-dimensional body; joined rods; hollow body with negligible wall | C8 p7, p10, p17; H p271, p279 |
| V10 | Area density σ or ρ; volume density ρ | Mass per unit area or volume | H p280; H p268; O p794–795 |
| V11 | Composite body | Parts replaced by particles at their own centres of mass | C8 p14; H p248 |
| V12 | Solid of revolution; frustum | Region turned about an axis; cone with the top cut off | C8 p23, p31; H p261 |
| V13 | Freely suspended; point of suspension | Hung so that it can turn without a moment from the support | C8 p35; O p797 |
| V14 | Limiting equilibrium; about to slide / topple / tip | The boundary case | C8 p39–47; H p239 |
| V15 | Freely hinged | Joint that can exert a force in any direction but no moment | H p222 |
| V16 | **r** × **F** (vector moment) | **r** from the reference point to any point on the line of action | C9 p17; O p803 |
| V17 | 2α | Full angle at the centre of a sector or arc; α is the half-angle, radians | C8 p10–11; O p788 |
| V18 | R, F, μ; R_H, R_V or X, Y | Normal reaction, friction, coefficient; hinge components | C8 p42; H p222, p227; O p803 |
| V19 | "Show that", "prove", "use integration", "state an assumption", "fully justify" | Exam command forms; see §7.2 | C-2, C-4, C-9(b)(iii), C-14 |

## 3. Formulae, definitions and variants, with conditions and where printed

Exam entries named in the last column are examples, not complete lists.

### 3.1 Moments and equilibrium

| Id | Statement | Conditions | Printed | Exam examples |
|---|---|---|---|---|
| S1 | Moment of F about O = F × d, d the **perpendicular** distance from O to the line of action; equivalently F r sin θ, r the distance from O to a point on that line (usually where the force is applied) and θ the angle between that segment and the line of action (so d = r sin θ) | Always name the point; zero if the line passes through it | H p220, p230–231 (writes l for d and d for r); O p780, p782; C9 p2 (writes d for r) | C-5, C-10 |
| S2 | Resultant moment = signed sum of the moments about the **same** point | 2D, one sense taken positive | C9 p3; O p780 | L1-27, L2-1 |
| S3 | For an angled force, take components or the perpendicular distance | On a rod, the component along the rod has no moment about a point on the rod | C9 p4; H p230–232; O p782 | L1-21, L1-39 |
| S4 | A couple has zero resultant force and a non-zero moment that is the same about every point; two equal unlike forces d apart give F d | Rigid body; three or more forces can also form a couple | C9 p11; H p220–221; O p780 | L1-31, L2-7, L2-15, C-10 |
| S5 | A rigid body in equilibrium has zero resultant force **and** zero total moment about any point | One moment point is enough once the forces sum to zero (H p221) | C8 p35; C9 p3; H p221, p244; O p799 | all ladder and beam entries |
| S6 | Coplanar equivalent conditions: resolve once and take moments about two points | The line joining the two points must not be perpendicular to the resolving direction. **Not printed** on O p799, which says only that equivalent conditions exist (J) | O p799 | – |
| S7 | Three non-parallel forces in equilibrium have concurrent lines of action | Exactly three forces | H p239 | L2-8(a), L1-60(c) |
| S8 | A freely hinged joint can exert a force in any direction but no moment; a clamped end (cantilever) exerts a force and a couple | Hinge: negligible friction. Clamp: end held fixed | H p222; O p781 Example 2 | hinge: L1-53, L1-60; no clamped exam entry seen (J) |
| S9 | A system of coplanar forces is replaced by one force by matching both the resultant and the moment about a point | Resultant non-zero | C9 p22–23 (worked example); H p224–225 (parallel forces); no boxed formula in C9 | L2-1, L2-19, L1-57 |
| S10 | Force at a chosen point plus a couple: the force is the resultant, the couple is the original moment about that point | – | used in exercises (C 9B-7, O 25.5B-22) (J: statement is mine) | L1-10(c), L1-43(b), L2-1(c) (plain case), L2-30 (inverse) |
| S11 | Vector moment **M** = **r** × **F**; resultant moment Σ**r**ᵢ × **F**ᵢ | **r** from the point moments are taken about to a point on that force's line of action; order matters | C9 p17 (KP 9.5); O p803, p808 | C-2, L2-12, L2-28 |

### 3.2 Centres of mass

Where only the position is needed, quoting a standard result (S16–S20) is read as earning the mark in 8 of 8 parts, since no scheme rules on it in words [P05]. Where the standard result itself is to be shown or proved, or integration is named, integrate: refusal of a quotation is read in 1 of 9 parts and quoting is not mentioned in 8 of 9 [P04] (M10). For a region or solid given by a curve that is not a standard shape, integrate.

| Id | Statement | Conditions | Printed | Exam examples |
|---|---|---|---|---|
| S12 | M x̄ = Σmᵢxᵢ (and ȳ, z̄); M = Σmᵢ | Particles, or parts replaced by particles at their own centres of mass | C8 p3–4, p14; H p247, p250–251, p287; O p784 | L1-13, L2-9 |
| S13 | A uniform symmetrical body has its centre of mass on every axis of symmetry; a uniform rod's is at its midpoint | Uniform **and** symmetrical; for particles, the masses must be symmetrical, not only the frame (L2-25(b) report) | C8 p7; H p248; O p788 | L1-28(a), L2-5(a) |
| S14 | What may stand for mass: length (uniform wire), area (uniform lamina), surface area (uniform shell), volume (uniform solid). With different densities or thicknesses, multiply by density or thickness | Same density throughout for the bare measure | C8 p15–16, p25; H p253–254, p272; O p790, p793 | L2-16, L2-23, L1-33(b), L1-49(a) |
| S15 | Removed part: whole = remaining + removed | Same material | C8 p16; H p253–254, p273; O p791 | L1-52, L2-4 |
| S16 | Uniform triangular lamina: intersection of the medians, two thirds along each median from the vertex; mean of the vertices | **Uniform lamina.** Not the same for a triangular wire frame (C 8C-7) | C8 p8 (formula book); H p254; O p788 | L1-44(b) |
| S17 | Uniform sector, angle 2α: 2r sin α/(3α) from the centre on the axis of symmetry | α half the angle, radians | C8 p10; O p788. Not found in H11 | none needed it; C-3(a) reports students quoting it instead of integrating |
| S18 | Uniform wire arc, angle 2α: r sin α/α from the centre | α half the angle, radians | C8 p11; O p788 | none found |
| S19 | Uniform semicircular lamina: 4r/(3π) from the straight edge | Uniform lamina (a semicircular wire is 2r/π: S18 with α = π/2, J) | H p256 | C-3(a) (derive), L1-44 |
| S20 | Uniform solid cone or pyramid h/4 above the base; uniform conical shell h/3; solid hemisphere 3r/8 from the plane face; hemispherical shell r/2 from the plane of the rim | Uniform; "hollow" results are for the curved surface with no base | C8 p17–18; H p256, p271–272; O p792 (shells) | L2-8, L2-4, L2-16 |
| S21 | Lamina under y = f(x): A x̄ = ∫x y dx, A ȳ = ∫½y² dx, A = ∫y dx | Uniform; region between the curve, the x-axis and two ordinates, with f(x) ≥ 0 (J: sign condition not printed as such) (C8 prints 0 to a) | C8 p25 (KP 8.11); H p280, p288; O p794 | C-11, L1-20, L2-29 |
| S22 | Region symmetric about the x-axis: strip length 2y, ȳ = 0 | Symmetry about the axis | O p795; needed in H 11.5 Q1(b), (c) | L1-44(a) (the last mark is for explaining the 2); L1-26 and C-3(a) use the same idea about the y-axis |
| S23 | Horizontal strips: A = ∫x dy, A x̄ = ∫½x² dy, A ȳ = ∫y x dy | Region between the curve and the **y-axis**; a strip not starting on the axis needs adapting (H 11.5 Q5, J) | H p283, p288 | not required by any entry; accepted as an alternative in L1-26(a) (strip width 2x; L1m pp43–44) |
| S24 | Region between two curves: strip height f − g, strip centre at (f + g)/2 | No formula for this was found printed (rule pages C8 p25, H p280–283, p287–288, O p794–795 read); it is practised in H 11.5 Q10–13 (J: statement is mine) | exercises only | none found |
| S25 | Solid of revolution about the x-axis: x̄ = ∫πx y² dx / ∫πy² dx; G on the axis | **Uniform** solid; the region reaches the x-axis, so the solid has no hole (J); rotation about the x-axis | C8 p29 (KP 8.12); H p268, p287; O p796 | C-4, C-7, C-14, C-16, L1-11 |
| S26 | About the y-axis: (∫πx² dy) ȳ = ∫πy x² dy | Outside the ME4 wording ("about the x-axis") | H p287; H 11.4 Q2, Q4, Q12 | none found |

### 3.3 Suspension, toppling, sliding

| Id | Statement | Conditions | Printed | Exam examples |
|---|---|---|---|---|
| S27 | A freely suspended body hangs with G vertically below the point of suspension | Freely suspended; only weight and the support act | C8 p35 (KP 8.13); H pp 251–252, 255, 272–273; O p797 | L1-23, C-3(b) |
| S28 | Held by an added mass or force: take moments about the point of suspension | – | C8 p36–39 (examples) | L1-12(d), L1-49(b) |
| S29 | On a slope with no sliding, a body topples if the vertical through G falls outside the line of contact; limiting when G is vertically above the lower end of contact | **Sufficient friction to prevent sliding**; gravity and contact the only forces | C8 p39–40 (KP 8.14); H p238–239, p274; O p808 | C-14(c)(i), C-16(b), L2-14(b) |
| S30 | F ≤ μR; F = μR when about to slide. With only weight and contact on a slope, it slides when tan α > μ | No applied force for the tan form; the body starts at rest and has not already toppled | C8 p42–43; H p239–240 | L1-15(c), C-4(c) |
| S31 | Which happens first: find both critical values and compare. Slides first if the sliding value is reached first | The inequality is strict; equality gives both at once (H p241 discussion) | H p239–240; C8 p43–45 | L1-21(c), L2-31(c), C-9(b)(iii) |
| S32 | Under an applied force at the point of toppling, normal reaction and friction act at the edge turned about | – | H p239; C8 p42 | L1-5, L2-11 |

## 4. Question styles in textbook worked examples and exercises

570 rows in [cases.md](cases.md). A multi-part question has a row in each idea it uses, so the counts are rows, not questions. Columns: Cambridge ch 8, ch 9, Hodder ch 10, ch 11, Oxford.

| Id | Idea (rows: C8/C9/H10/H11/O = all) | Variants seen, with examples |
|---|---|---|
| Q-MO | Moments (0/8/6/0/21 = 35) | Perpendicular distance or components (C9 WE9.1, H E10.4, O E25.1-3); redraw to find the angle (C9 WE9.2); choose and correct a solution (C9 WIO9.1); unknown force for balance (O E25.1-4); vector force at a point, about a point other than the origin (O 25.1A-2); 3D magnitude (O 25.5B-24, 25, 30) |
| Q-ME | Parallel forces on rods and beams (0/2/13/0/0 = 15) | Two support forces (H E10.2, H 10.1-3); tipping limit (H 10.1-4, 10.1-6); one tension vanishing or doubled (H 10.1-8); non-uniform rod (H 10.1-11); levers (H Lever) |
| Q-NE | Non-parallel forces: hinges, ladders, strings, friction (0/22/10/0/21 = 53) | Ladders and limiting friction (C9 WE9.12, 9D-2, O 25.5B-10, 16); hinged beams and signs (H E10.5, 10.2-5); crane or jib (C9 WE9.13, H 10.2-6); step or peg (C9 9D-6, MP9-9); couple at a clamp or with friction (O 25.5B-8, C9 WE9.16); show-that with a general result (C9 MP9-8, O R-10) |
| Q-CP | Couples (0/20/1/0/15 = 36) | Couple or not, moment and sense (C9 9B-1, 2); design forces to make a couple (9B-3); show a system is a couple (WE9.6, 9C-3 to 5); unknowns from the couple condition (9C-8, 9; O 25.5B-27); force and couple at a clamp (O E25.1-2, 25.1A-4); 3D couples (O 25.5B-26, 28); proofs of independence (C9 9C-13, O 25.1A-6) |
| Q-FS | Systems of forces in a plane (0/18/3/0/5 = 26) | Resultant moment about a point (C9 WE9.7, 9.9); single equivalent force and its line (WE9.14, 9D-1, H E10.3, H 10.1-10, O R-12); where a third force goes (9D-8); largest couple by position (WE9.15); prove equilibrium or independence (9C-11, 12) |
| Q-PL | Particles on a line (6/0/0/11/3 = 20) | Find G (C8 WE8.1, H 11.1-1); unknown mass, position or length (WE8.2, 8A-2 to 4); algebraic answer (H 11.1-10) |
| Q-PP | Particles in a plane or space (6/0/0/9/12 = 27) | Column vectors (WE8.3, H E11.6); data from a diagram (8A-5); symbolic or fractional masses (8A-6, 7); unknown position or mass (8A-9, O 25.2A-4 to 6, O A-13); answer as distances from sides (O 25.2B-1) |
| Q-ST | Standard shapes (15/0/0/2/8 = 25) | Rectangle and triangle by mean of vertices (WE8.4–8.7); sector and arc, angle given or derived (WE8.8, 8.9, 8B-8, 9; O 25.3A-1, 2); reverse problems (O 25.3A-6) |
| Q-AD | Particles with rods, laminas, solids (10/0/0/12/1 = 23) | Body has its own mass (WE8.11, H E11.2); where to add a mass (8C-4, 5); two loads on a plank or bar, find the centre of mass (H 11.1-2, 3); unknown centre or mass of the body (H 11.1-6, 9); least mass, an inequality (H 11.1-8) |
| Q-CL | Composite laminas, adding (12/0/0/8/8 = 28) | Rectangles, triangles, semicircles (8C-1, H 11.2-5); trapezium split (8C-10); grid shapes (H 11.5-6); show G lies on a line (O 25.2B-4); condition on a dimension (O 25.4B-8(a)) |
| Q-RM | Parts removed (8/0/0/6/10 = 24) | Hole or notch (WE8.13, H E11.7, O E25.3-3); reverse: where is the hole (O 25.3B-5); region removed found by integration (H 11.5-8(iii)) |
| Q-WF | Wires and frameworks (4/0/0/0/7 = 11) | Straight sections as particles at midpoints (WE8.14, 8C-6); arc in a frame (WE8.15); frame differs from triangular lamina (8C-7); different line densities (O 25.2B-6, 8) |
| Q-WO | Mixed wire and lamina (1/0/0/0/1 = 2) | Choose the correct equation (C8 WIO8.1); sector and arc together (O A-21) |
| Q-3D | Composite solids and shells (6/0/0/5/4 = 15) | Shell plus disc or annulus (WE8.16, 8C-13); solid minus solid (8C-12, H 11.4-12); frustum by removing a cone (O 25.3B-10); find a dimension ratio (8C-14, H 11.4-7); thick shell, negative mass (H E11.14) |
| Q-VR | Volumes of revolution only (0/0/0/19/0 = 19) | Prerequisite; no centre of mass asked (H 11.3, H E11.10–11.11) |
| Q-IL | Lamina integration (12/0/0/16/7 = 35) | Both coordinates (WE8.20, H E11.18); symmetry gives one (WE8.19, H 11.5-1); parametric (C8 MP8-15, O A-26(a)); horizontal strips (H 11.5-5); two or three boundaries (H 11.5-10 to 13); derive a standard result (8D-9, MP8-14, H 11.5-2) |
| Q-IR | Solid of revolution integration (11/0/0/18/11 = 40) | Show-that or derive standard result (WE8.21, 8.22, O A-12); frustum (WE8.23, 8D-6); by parts or trigonometric (WE8.24, 8D-10, H 11.4-1); about the y-axis (H 11.4-2, 4, 12) |
| Q-NU | Different densities or thicknesses (0/0/0/2/5 = 7) | Density ratio given or unknown (H 11.2-12, 11.4-11(i), O A-11, A-20). No row has a density that varies with position; it is only mentioned, in a tip (C8 p25) and a warning (O p790) |
| Q-SU | Freely suspended, angle of hang (17/0/0/8/16 = 41) | Angle of a named side, chord or line with the vertical (WE8.25, 8E-1 to 6); angle with the horizontal (H E11.8); suspension point off an axis (H 11.2-7); unknown mass from the angle (H 11.2-9); reverse: which point is below (C8 MP8-15(d)); solid and shell compared (O 25.4B-1). In exercise sets: C8 8E and Mixed 8; H 11.2 Q7–9, 11.5 Q9–10; O 25.2B, 25.4B, Review, Assessment |
| Q-SF | Held by an added mass or force (5/0/0/1/3 = 9) | Mass to make a side horizontal (WE8.26(c), 8.28(c)); force to hold an orientation (8E-13(b)); strings and hinge (C8 MP8-7, O A-22); three concurrent forces (H 11.4-10(iii)) |
| Q-TI | Toppling on a slope, no sliding (8/0/0/7/10 = 25) | Maximum angle (WE8.29, O 25.5B-1, 2); inverse dimension (8E-12); stack of bricks (H 11.2-11); which face or end downhill changes it (O 25.5B-5(b), 12); slant face contact (O R-7); level-ground stability (O A-25). Locations: C8 8E and Mixed 8; H 11.2 Q11, 11.4; O 25.5B, Review, Assessment |
| Q-TS | Slide or topple on a slope (2/0/3/2/2 = 9) | Compare angles (WE8.31, H E10.8, H 10.3-3); choose the face (H 10.3-6); condition on μ (H E11.16); least μ (O 25.5B-3, 4) |
| Q-TF | Slide or topple under an applied force (9/1/8/0/0 = 18) | Horizontal force (WE8.32, 8E-15, 8E-16); inclined pull or push (WE8.33, 8E-14); optimise the angle (C8 MP8-13); classify a given (θ, P) (H 10.3-8); rotation about an end (H 10.3-7). No Oxford row |
| Q-MM | Modelling, explanations, proofs (0/1/12/6/8 = 27) | Modelling assumption (C9 WE9.13(b)); discussion and experiment (H ch 10, 11); stability arguments (H 11.4-7(iv), O 25.5B-19(b)); prove a standard or general position (H 11.5-7, O 25.3A-7, 25.3B-11) |

Textbooks supply no answer sections; the answers in cases.md are working done for this Knowledge Base.

## 5. Exam chains, counted across every entry

108 entries, 290 part rows, 969 marks: C 16 / 30 / 85, L1 60 / 181 / 579, L2 32 / 79 / 305. Each entry is in exactly one family, chosen by its main demand (J).

| Family | Main demand | C | L1 | L2 | Entries | Marks |
|---|---|---|---|---|---|---|
| F-A | Position of a centre of mass only (no integration, nothing hung or tipped) | 4 (4 marks) | 6 (30) | 1 (4) | 11 | 38 |
| F-B | Lamina by integration, nothing further | 0 | 1 (8) | 1 (10) | 2 | 18 |
| F-C | Composite without integration, then hung or held | 0 | 13 (122) | 5 (45) | 18 | 167 |
| F-D | Integration or derivation, then hung | 3 (22) | 3 (39) | 3 (38) | 9 | 99 |
| F-E | Integration, then toppling | 3 (28) | 4 (52) | 1 (10) | 8 | 90 |
| F-F | Standard or composite solid on a slope, no integration | 0 | 1 (10) | 4 (40) | 5 | 50 |
| F-G | Block or body under applied forces: slide, topple or neither | 1 (12) | 4 (43) | 3 (39) | 8 | 94 |
| F-H | Rigid body in equilibrium: ladders, rods, beams, supports | 2 (14) | 11 (108) | 3 (29) | 16 | 151 |
| F-I | Coplanar force systems: moment, resultant, line of action, couple | 2 (2) | 9 (91) | 6 (52) | 17 | 145 |
| F-J | Three-dimensional vector forces and moments | 1 (3) | 8 (76) | 5 (38) | 14 | 117 |
| **All** | | **16 (85)** | **60 (579)** | **32 (305)** | **108** | **969** |

### 5.1 Chain shapes and every member

**F-A**

| Shape | Members |
|---|---|
| One-mark choice from a composite or rod with particles | C-1 (compare x̄, ȳ), C-6 (disc on rectangle), C-8 (particles on a light rod, distance from the midpoint), C-12 (rod with end masses) |
| Particles to coordinates, or a mass from a given coordinate then the other coordinate | L1-13, L1-30, L1-59 |
| Lamina with particles to coordinates | L1-17 |
| Shapes combined or removed, one distance (sometimes after a symmetry reason) | L1-18 (reason, distance), L1-52 (disc with disc removed), L2-2 (rod and plate) |

**F-B**

| Shape | Members |
|---|---|
| y = k√x: show x̄, find ȳ, use y = x to find k | L1-3 |
| Triangle under y = kx: area, x̄, ȳ | L2-18 |

**F-C**

| Shape | Members |
|---|---|
| Symmetry reason, distance, angle of hang (order of the first two varies; L1-40 adds how uniformity was used) | L1-1, L1-28, L1-35, L1-36, L1-40, L2-5, L2-25 |
| One or two distances, then angle of hang | L1-41 (framework of particles), L1-47, L1-48 (bent rod), L2-13, L2-21, L2-32 |
| Distances, angle of hang, how uniformity was used | L1-23 |
| Distances, angle, added particle to set an orientation, how uniformity was used | L1-12 |
| Distance, then an angle of hang determines an unknown mass | L1-55 |
| Distances, then two string tensions | L1-8 |
| Folded lamina: new centre, then the couple that holds it | L1-49 |

**F-D**

| Shape | Members |
|---|---|
| Show or find G by integration (lamina), then angle of hang | C-3, C-11, L2-26, L2-29, L1-20 (area in k, then x̄; k from ȳ; then angle) |
| Solid of revolution: (volume), G, then angle of hang | C-7, L1-38, L2-10 |
| Derive the semicircle result, combine with a triangle, hang | L1-44 |

**F-E**

| Shape | Members |
|---|---|
| Solid of revolution by integration, then toppling angle or slide-or-topple on a slope | C-4 (independence of k, assumption, slides first), C-14 (assumption, proof, topple angle, range of μ), C-16, L2-14, L1-15 (forces diagram, maximum angle, which first) |
| Integration, composite of two densities, then toppling gives the density ratio | L1-33 |
| Lamina by integration, then a prism of that section topples | L1-26 |
| Frustum by integration, then a force at the rim: show P, least P, its direction | L1-11 |

**F-F**

| Shape | Members |
|---|---|
| Forces diagram, maximum angle (or show tan θ), show, or decide (L2-8(c)), which happens first | L1-45, L2-8 |
| Solid with a part removed: show G, then toppling angle | L2-4 |
| Two parts of different densities: a toppling condition fixes a height or gives an equation | L2-16, L2-23 |

**F-G**

| Shape | Members |
|---|---|
| Show slides before toppling iff μ < k; find k | L1-5 |
| P to topple, show P to slide, inequality if it slides first (L1-21 then asks the effect of the mass) | L1-21, L1-39 |
| Show P to slide, P to topple, inequality | L2-11, L2-31 |
| Cuboid on a slope with a horizontal force: P to topple, P to slide | L2-20 |
| Inequality to slide, lines of action at toppling, P, which first | L1-58 |
| Two blocks and a leaning rod: reaction, show the wall force, greatest mass with neither sliding nor toppling | C-9 |

**F-H**

| Shape | Members |
|---|---|
| Ladder: diagram or given value, moments, μ, angle, how far a person can go, or the holding force needed | L1-7, L1-24, L1-29, L1-46, L1-51, L1-56, L2-6, C-13 (proof with assumptions, resting on a wall top) |
| Rod or pole on a peg, rim or bowl: geometry with contact forces | L1-2, L1-19, L2-3 |
| Hinged beam or rod with rope or applied force | L1-53 (breaking tension), L1-60 (hinge reaction, angle, a point on its line of action) |
| Composite sign against a wall and ground | L1-34 |
| Centre of mass first, then two supports | L2-9, C-15 |

**F-I**

| Shape | Members |
|---|---|
| Resultant (magnitude or components), then line of action, couple or both | L1-27, L1-43, L1-50, L1-54, L1-57, L2-1, L2-19 |
| Line of action given (parallel to an axis): a zero component gives one unknown, moments give the other; L1-10 then asks the couple at O | L1-10, L2-27 |
| Force-and-couple equivalence or a system that is a couple: find unknowns | L1-4, L1-16, L1-31, L2-7, L2-15, L2-30 |
| One-mark moment or couple | C-5, C-10 |

**F-J**

| Shape | Members |
|---|---|
| Moment of a force about a point by **r** × **F**, then magnitude, angle or reasoning (L2-24 stops at the moment vector) | C-2, L1-9, L1-25, L1-32, L2-17, L2-24 |
| Forces forming a couple: resultant, or unknown force or constants, then the moment (L1-14 also explains why it is a couple; L2-22 stops at the force) | L1-14, L1-37, L1-42, L2-12, L2-22, L2-28 |
| Equivalent force and couple, or the extra force for equilibrium | L1-6 (defective, §8), L1-22 |

## 6. Demands that cut across families

Each list is complete for the 108 entries; an entry can be in several. Counts by script from these lists.

| Id | Demand | Entries |
|---|---|---|
| D-SUS | Hung from one point, angle or unknown found (26) | L1-1, 12, 20, 23, 28, 35, 36, 38, 40, 41, 44, 47, 48, 49, 55; L2-5, 10, 13, 21, 25, 26, 29, 32; C-3, 7, 11. (L1-8 hangs from two strings and is not counted.) |
| D-ANGV | Of those, angle asked against the vertical | L1-20, 23, 35, 36, 38, 40, 41, 44, 47, 48; L2-5, 10, 13, 21, 25, 26, 29, 32; C-3, 11 |
| D-ANGH | Angle asked against the horizontal | L1-1, 12, 28; C-7 |
| D-TOPG | Toppling on a slope under gravity and contact only (12) | L1-15, 26, 33, 45; L2-4, 8, 14, 16, 23; C-4, 14, 16 |
| D-TOPF | Toppling with an applied force (9) | L1-5, 11, 21, 39, 58; L2-11, 20, 31; C-9 |
| D-CMP | Sliding compared with toppling (12) | L1-5, 15, 21, 39, 45, 58; L2-8, 11, 31; C-4, 9, 14 |
| D-INTL | Lamina by integration (9) | L1-3, 20, 26, 44; L2-18, 26, 29; C-3, 11 |
| D-INTS | Solid of revolution by integration, all about the x-axis (10) | L1-11, 15, 33, 38; L2-10, 14; C-4, 7, 14, 16 |
| D-EXP | A reason or explanation in words (16 parts in 15 entries) | L1-1(a), 2(a), 12(e), 14(c), 18(a), 21(d), 23(d), 25(b)(ii), 28(a), 35(b), 36(a), 40(a)(d); L2-5(a), 17(b)(ii), 25(b) |
| D-ASM | A modelling assumption asked (3) | C-4(b), C-13, C-14(a) |
| D-FD | A force or line-of-action diagram asked (14) | L1-2, 7, 15, 19, 29, 45, 46, 51, 53, 58, 60; L2-3, 6, 8 |
| D-LAD | Described as a ladder (8); C-9(b) is also a loaded rod leaning on a smooth wall | L1-7, 24, 29, 46, 51, 56; L2-6; C-13 |
| D-LOA | Line of action, a point on it or its axis intercept (11): asked (9) or given (2: L1-10, L2-27) | L1-10, 16, 27, 43, 50, 54, 57, 60; L2-1, 19, 27 |

No current-pack entry asks for the line of action of a resultant (D-LOA has no C member).

## 7. Errors and pitfalls

### 7.1 Examiner reports, by theme

Current-report errors are R1–R36 ([exam-record-current §4](exam-record-current.md)); Legacy 2 errors are E1–E77 ([exam-record-legacy2](exam-record-legacy2.md)); Legacy 1 errors are cited by entry and part (report column of [exam-record-legacy1](exam-record-legacy1.md)). No report is printed for C-10, C-11, C-12, C-13, C-15 or C-16.

| Id | Theme | Current | Legacy 2 | Legacy 1 |
|---|---|---|---|---|
| T1 | Wrong mass model: areas not used or used wrongly, thickness or density dropped, a part or particle omitted or added twice, Σmx = (Σm)x̄ not used | R1 (x̄ = ȳ) | E5, E7, E37, E38, E54, E58 | L1-12(a)(b) areas for masses, triangle's centre; 17 lamina ignored; 18(b) areas (condoned); 23(a) masses from areas unasked; 30 masses halved or lamina treated, x̄ and ȳ swapped; 47(a) areas as masses; 48(b)(i) wrong centre for combined rods, rectangle's area; 49(a)(ii)(iii) double thickness ignored; 52 circle areas, hole added, 5π remainder; 55(b); 59(a) other methods less successful |
| T2 | Wrong distance or reference point | R11, R14, R19, R21 | E20, E28, E29, E34, E35, E39 | L1-1(c) distance from the top edge; 18(b) 6 for 8 cm; 33(b)(i) 3.5r for 2.5r; 35(c) placing X and G; 36(b) 5 for 35 cm; 40(c) not subtracted from 10; 55(a) sometimes 3 cm |
| T3 | Wrong angle or trigonometry; rounding instruction | R7, R13, R20, R32, R33 | E8, E30, E51, E52, E76 | L1-1(c) vertical for horizontal, not nearest degree; 8(b) angles to a point distance; 12(c) vertical for horizontal; 15(b)(ii) r/d ratio; 36(c) nearest degree; 41(c) sine or cosine for tangent, inverted; 45(b) inverted ratio; 47(b) trigonometry; 51(b) sin and cos where tan suffices; 55(c) triangle, cancelling; 56 calculator angle; 60(b) hinge-force direction for rod's angle |
| T4 | Wrong kind of formula or method: lamina formula for a solid or solid for lamina, quoting where integration or derivation is required, hand integration where not needed | R5, R6, R8, R17, R18 | E18, E31, E43, E62 | L1-3(a) 3D formulae; 26(a) first principles; 33(a) 2D formula |
| T5 | Integration, algebra and arithmetic slips | R31 | E19, E32, E33, E44, E59, E63, E64, E65, E69 | L1-2(c) algebra to reach the result; 9(c) squaring, quadratic; 11(a) volume recalculated, π left in; 20(a) integral not evaluated; 20(c)(i) ½ lost; 26(a) limits, unfinished; 38(b) π lost; 44(a)(ii) integration; 44(b)(iii) semicircle area; 46(c) later slips |
| T6 | "Show that" or "prove": conclusion, density, π, full working | R9, R10, R16, R30 | E21, E36 | L1-3(a), 27(a), 32(c), 37(a)(ii) full working; 5 reason for the inequality; 15(a) formulae before cancelling π; 34(a) result not related to the line CH; 53(b) no reason the angle must be larger |
| T7 | Explanation in words missing or wrong | R29 (accepted; wording preference) | E6, E60, E61 | L1-1(a) symmetry not stated; 2(a) smoothness not given; 12(e) "centre of mass" for "centre of the lamina"; 18(a) uniformity for symmetry; 23(d); 36(a) "symmetrical" or equal area; 40(a) a moment equation |
| T8 | Forces diagram and contact forces | – | E2, E4, E10, E11, E46, E72 | L1-2(b) reaction not through O; 7(a), 29(a) friction wrong way; 15(b)(i), 45(a) not concurrent; 19(a) friction at the wrong contact; 46(a) force omitted or wrong direction; 53(a) hinge reaction; 56(a) ladder's weight omitted; 58(a) block drawn turned 45° |
| T9 | Moment equations: distance, angle or force missing; wrong pairing; no moments at all; choice of point | R15, R23, R24, R26, R27, R28 | E1, E13, E14, E15, E16, E47, E48, E73 | L1-4(a) non-perpendicular distance; 7(b)(i), 19(b), 24(b), 29(c) distance or angle missing; 21(a) P sin θ; 31(b) midpoint gives three moments; 34(b)(i) force omitted; 54(b)(i) weak with moments |
| T10 | g omitted or misused | – | E17 | L1-5 (0.4 for 0.4g); 8(b) |
| T11 | Signs, senses and conventions | – | E9, E25, E71 | L1-4(a) sign errors and ±d; 10(b)(ii) senses mixed; 16(a) sign or magnitude; 27(b)(i) inconsistent directions; 31(a) signs |
| T12 | Vector moments: **F** × **r**, scalar product, determinant slips, wrong vector **r**, magnitude for vector | R2, R3, R4 | E26, E40, E41, E55, E56, E57, E68 | L1-4(a) order of **r** × **F**; 4(b) magnitudes for vectors; 6(b) signs, **F** × **r**; 6(c) signs not reversed, magnitudes, x = z = 0 missed; 9(a), 14(b), 22(a), 25(b)(i), 32(b), 42(b) order or determinant slips; 10(b)(ii), 43(a)(ii) **r** × **F** used where a 2D moment was quicker; 32(d) scalar and vector products mixed; 37(b) a determinant missing |
| T13 | Resultants, equivalent systems and couples; conditions not set up | – | E3, E45, E53, E66, E67, E70 | L1-10(c) couple not understood; 14(c) zero resultant and moment not both cited; 16(a) cancelling not commented; 16(b)(i) a left in; 16(b)(ii) "8d"; 27(b)(i) magnitude for x-component; 27(b)(ii) vector equation; 37(a)(i) sum given for F; 43(a)(ii) total resultant for x-component; 49(b) couple; 50 superimposed diagrams, unasked working; 54(b)(i) magnitude not stated; 54(c) no sketch; 57(a), (b)(i) not tackled |
| T14 | Toppling, sliding and inequalities | R12, R34, R35, R36 | E12, E22, E23, E24, E74, E75 | L1-5, 21(c) reversed; 15(c) no explicit comparison; 34(b)(ii) handling inequalities; 39(b)(c) "=" or wrong sign; 53(b) inequality |
| T15 | Not attempted or no strategy | R22, R25 | E27, E42, E50, E77 | L1-57(a), (b)(i) |

E49 is in no theme: that part was generally done well and the report records no error. Reports also record strengths; they are in the record rows, not here.

### 7.2 Marking expectations (from schemes and reports)

The full table is [counts.md](counts.md): every point, the parts it could arise in, and the page each verdict was read on. The M ids are kept because other files use them; each line below only points to its counts.

- "Stated" and "read" are used as in the roadmap's opening note: a reading is inferred from what a mark is for or from the scheme's own solution, not something the scheme says.
- **M1 Density and π.** Full marks without the density: 4 of 25 parts state a refusal, all four current; 1 of 25 states they are given; 19 of 25 are read as giving them [P01]. Method marks without it: 6 of 25 state it, 19 of 25 read [P02]. π cancelled from the start: 2 of 10 state it is accepted, 3 of 10 read, 1 of 10 states a refusal [P03].
- **M2 Vector product order.** **F** × **r**: 10 of 13 parts state that full marks are lost [P39]; the same 10 of 13 state that some are kept [P40]. Reaching the angle by the scalar product: 2 of 2 state the marks are given (C-2 needs an exact final answer) [P42]. A wrong position vector: 1 of 3 states a loss of marks, 2 of 3 read [P56].
- **M3 Uniform.** 3 of 3 parts give the assumption mark for "uniform" [P19]; 1 of 3 says other wording is accepted, and its report prefers "uniform" [P20].
- **M4 Follow-through.** From a wrong centre of mass: 21 of 45 later parts state it, 6 of 45 are read as giving marks, 18 of 45 do not say [P21]. The complementary angle: 6 of 32 state a loss of marks, 26 of 32 read [P22]; an inverted ratio keeps the method mark in 9 of 31 stated and 16 of 31 read [P23]. From a wrong force or moment: 27 of 40 state that marks are given, 13 of 40 do not say [P43].
- **M5 Printed answers.** A missing key line or argument: 13 of 76 parts state the loss of a mark, 15 of 76 read [P44]. Checking the printed value (stated): 2 of 76 limit the marks, 1 of 76 allows it [P45]. Using it later after failing to show it: 2 of 34 say yes, 32 of 34 do not say [P46]. Integrals with limits and values but no antiderivative: 1 of 29 states it earns full marks (C-7(a)), 8 of 29 read from the scheme's own solution, three of them current [P09]. A lamina integral for a solid: 1 of 10 states every mark was lost, 6 of 10 are read as refusing the method mark, 1 of 10 states it is condoned [P10]. No working at all: 2 of 176 state full marks, 1 of 176 is read as giving them, 1 of 176 is read as refusing the last [P47]. The answer without the reason asked for: 1 of 3 states a refusal, 2 of 3 read [P55].
- **M6 Slide or topple.** No closing comparison or statement: 6 of 13 parts state the loss of a mark, 3 of 13 read [P28]. Equality in the final answer where the scheme is strict: 3 of 8 state it is wrong or loses a mark, 5 of 8 do not say [P26]. Limiting equation used in the working: 5 of 15 state it is accepted, 7 of 15 read [P25]. Reversed inequality: 3 of 11 state a loss of marks, 8 of 11 are read as losing at least the last mark [P27].
- **M7 Accuracy.** More figures than asked: refusal of the last mark is stated in 1 of 15 parts and read in 3 of 15; acceptance is stated in 2 of 15 and read in 1 of 15 [P24]. Two figures where no accuracy is asked (all stated): 7 of 40 accept, 2 of 40 refuse [P48]. Three or more figures from g = 9.8: 1 of 7 states a refusal of the last mark, and it is the only current one; 6 of 7 are read as accepting [P53]. A rounded earlier answer carried on: 1 of 7 states it is accepted, 5 of 7 read, and 1 of 7 is read as refusing (current) [P54]. A decimal where an exact form is asked: 1 of 3 states a refusal, 1 of 3 read [P52].
- **M8 Units.** An answer in N cm where no unit is named is stated as refused in 1 of 1 part (L1-49(b), the accuracy mark) [P50]. No other units instruction was noted in the schemes.
- **M9 A defective question.** C-12 accepts 2.5 m without incorrect working (1 of 8 parts where a body could be left out) [P15].
- **M10 Quoting.** A standard result to be proved: 1 of 9 is read as refusing a quotation, 8 of 9 do not say [P04]. A standard area or volume inside the working: 3 of 16 state it is accepted, 4 of 16 read [P06]. The general integral formulae as a start: 7 of 24 state it earns marks, 17 of 24 read [P07].

The Legacy 2 pack prints no assessment objective codes.

### 7.3 Books' own warnings

| Id | Warning | Where |
|---|---|---|
| W1 | Common error: using the whole sector angle as α | C8 p10 |
| W2 | Common error: the same for the wire arc; work in radians | C8 p11 |
| W3 | "Show by integration" means the formula-book result cannot be quoted | C8 p30 |
| W4 | Keep four significant figures in intermediate coordinates for a 3 s.f. answer | C8 p10 |
| W5 | The centre of mass of a wire need not lie on the wire | C8 p17 |
| W6 | To prove a couple, show the resultant is zero and the moment is not | C9 p12 |
| W7 | Choose the moment point to remove unknown forces; convert units | C9 p4, p21; H p223, p233; O p783, p799 |
| W8 | Always draw a diagram; check the answer against it | H p262, p271; O p782 |
| W9 | Leave π in; substitute constants late | H p263, p271 |

No boxed "common error" warning was found in C9, Hodder or Oxford (books-notes §2.4, §3.4, §5.4).

## 8. Printed defects and source conflicts

Full lists: [exam-record-current §5](exam-record-current.md), legacy records "Printed defects", [books-notes](books-notes.md) §1.7, §2.7, §3.7, §4.7, §5.7. The ones that would mislead if reused:

| Where | Problem |
|---|---|
| L1-6 | Force at C printed j + 2k; the scheme uses −j + 2k. As printed, part (c) has no solution |
| L2-19 | Second force printed −i + 4j; the scheme uses −3i + 4j. As printed the "show that" is false (intercept 26/3, not 53/6) |
| L2-28(a)(i) scheme | Prints −5i − 4j − 3k; correct −5i − 4j + 3k |
| L2-17(b) | Question sentence has no verb |
| C-8 report | Says 28 cm is from A; it is from B |
| C-12 | Rod not stated uniform |
| C8 p26 | Second rearranged formula prints x̄ for ȳ |
| C8 p43, WE 8.32 | "Show that k = 18/19"; the value is 18/49 |
| C8 p45, 8E preamble | Fixed axes cannot describe a hanging lamina (J) |
| C9 p16, WE 9.7 | Answer 8 N m; correct 15 N m anticlockwise |
| C9 p18–19, WE 9.10 | Data changed in the working; about 12 N m, not 24 |
| C9 p21–22, WE 9.13(a) | Load's g missing and wrong trigonometry; about 1.77 kN, not 100 N |
| C9 p24–25, WE 9.16 and Mixed Q11 | Groove-cylinder couple model wrong (wrong component, equal reactions assumed); do not use |
| H p221, p224 | The letter a is missing from moment equations in the supplied image |
| H p239–240, E10.7 | μ is 0.9 in the text and 0.4 in the figure; 29.5 N for 24.5 N |
| O p804, Example 5 | Moment printed −27i + 17j + 24k; correct −27i − j (27.0 N m) |

**Repeats.** C8 8E Q16 and C9 Mixed Q15 are word for word the same: count once.

**Book reprints of legacy-pack entries** (matched on data; the books' own year tags agree that they are AQA reprints). They are not independent evidence that a chain is common.

| Book item | Entry | Book item | Entry |
|---|---|---|---|
| C8 8E Q16; C9 Mixed Q15 | L1-5 | C8 Mixed Q14 | L1-44 |
| C8 Mixed Q6 | L1-15 | C9 Mixed Q6 | L1-14 |
| C8 Mixed Q10 | L1-21 | C9 Mixed Q9 | L1-19 |
| C8 Mixed Q11 | L1-39 | C9 Mixed Q10 | L1-4 |
| C8 Mixed Q12 | L1-33 | C9 Mixed Q12 | L1-9 |
| C8 Mixed Q13 | L1-11 | C9 Mixed Q14 | L1-7 |

C8 Mixed Q9 (tagged 2015) has no counterpart among the 108 entries. Other repeats between the exam packs and the books were not searched for systematically. Near-repeats within Oxford: books-notes §6. No two books disagree on a standard result they both print (books-notes §6, J).

## 9. Limits

- Oxford print pp 800–801 are missing; no statement is made about Exercise 25.5A or Example 2 of section 25.5.
- Books supply no answers; textbook answers are this Knowledge Base's working.
- Cambridge and Hodder exercise colour keys are not supplied, so no difficulty grading is taken from them.
- Exam paper years are not printed. Legacy entries come from earlier specifications; their presence does not show that the current paper would ask the same (J).
- The formulae booklet was not supplied; its contents are reported only as books and reports describe them.
