# ME Centres of mass and moments: roadmap

The readable route through the topic. Look things up in [catalogues.md](catalogues.md) (S = formulae, F = exam families, D = cross-cutting demands, T = report error themes, W = book warnings); evidence is in [cases.md](cases.md) and the three exam records.

Status: built overview first; **self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved.** (J) marks judgement.

**Sources consolidated:** AQA 7367 section 3.3.5 (ME1–ME6); 108 exam entries, 290 part rows, 969 marks (current pack 16 entries, two legacy packs 92); Cambridge chapters 8–9, Hodder chapters 10–11, Oxford chapter 25 (570 case rows from 346 numbered questions, plus 92 worked examples and the activities and discussion points). Gaps are listed in [coverage.md](coverage.md), the largest being Oxford print pp 800–801.

## 1. Where the topic sits

**A level only.** AS Further Mathematics (7366) mechanics lists MA to MD and has no centres of mass or moments section ([coverage](coverage.md)). Cambridge marks both chapters "A Level only" (C8 p1, C9 p1); Hodder and Oxford print no level labels.

**What the specification names (print pp 22–23):**

| Clause | Wording |
|---|---|
| ME1 | "Centre of mass for a system of particles." |
| ME2 | "Centre of mass for a composite body." |
| ME3 | "Centre of mass of a lamina by integration." |
| ME4 | "Centres of mass of bodies formed by rotating a region about the x-axis." |
| ME5 | "Conditions for sliding and toppling. Problems including suspension and on an inclined plane." |
| ME6 | "Determine the forces acting on a rigid body in equilibrium. Use of moments and couples." |

So toppling, sliding, suspension, the inclined plane, moments and couples are **named**. Ladders, hinges, frameworks, wires, vectors, three dimensions, lines of action and the word "uniform" are **not named**.

**Not named, and what the sources show:**

| Item | Current pack | Legacy packs and books |
|---|---|---|
| A uniformity assumption to be stated | asked: C-4(b), C-13, C-14(a) | uniformity explained: L1-12(e), 23(d), 40(d) |
| Ladders and supports | C-9(b) (loaded rod leaning on a smooth wall, foot on a block), C-13 (ladder on a wall top), C-15 (two supports) | common (F-H) |
| 3D vector moment **r** × **F** | **asked: C-2** | 13 further legacy entries, including 3D couples; Cambridge ch 9 and Oxford p803 teach it, Hodder ch 10 does not |
| 3D couples and systems of forces | none | L1-6, 14, 22, 25, 37, 42; L2-12, 17, 22, 28 (F-J). Whether a current paper would set them is not settled (J) |
| Line of action, reducing a system to one force | none (D-LOA) | 11 legacy entries; Cambridge ch 9, Hodder ch 10, Oxford 25.5B |
| Wires, rods as frameworks | none | L1-28, 41, 48; Cambridge ch 8, Oxford 25.2–25.3; a bent wire is a composite body (J: within ME2) |
| Sector and arc formulae | none needed them | Cambridge and Oxford teach them; C-3(a)'s report notes students quoting the sector formula where integration was wanted |
| Rotation about the y-axis | none | Hodder ch 11 only. **ME4 names the x-axis** |
| Density varying with position | none | mentioned in a tip (C8 p25) and a warning (O p790); no question sets it. Rows have only different uniform parts |

**Comes from elsewhere:** moments of perpendicular forces, resolving, and F ≤ μR from A level Mathematics (C8 p1, C9 p1); the vector product from Further Mathematics (C9 p1); volumes of revolution (Hodder gives them a section of their own, H p261–267).

## 2. The ideas in the order students meet them

The books disagree on the order: Cambridge does centres of mass before further moments; Hodder and Oxford do moments first. The order below is moments first (J).

### 2.1 Moments and couples (ME6)

- A moment is force × **perpendicular** distance to the line of action, about a **named** point, with a sense (S1, S2; H p220, O p780). For an angled force, resolve or find the perpendicular distance (S3).
- A couple has no resultant force but a moment, the same about every point (S4; C9 p11, H p220–221, O p780). To show a system is a couple, show both facts (W6; L1-14(c) report).
- Books: C9 pp 2–15; H pp 217–229; O pp 780–783.

### 2.2 Equilibrium of a rigid body (ME6)

- Two conditions together: resultant force zero **and** total moment zero (S5). Resolving once with two moment equations also works if the line joining the two points is not perpendicular to the resolving direction (S6, J: the condition is not printed).
- Take moments where unknown forces act (W7).
- Contact forces carry the modelling: at a **smooth** contact the force is along the normal; at a **rough** one there is friction as well; a **freely hinged** joint gives a force in any direction and no moment; a **clamped** end (cantilever) gives a force and a couple (O p781 Example 2; no exam entry seen, J) (S8). At a wall top or peg the **normal** reaction is perpendicular to the ladder or rod, with friction along it if the contact is rough (C-13, L1-19).
- Three non-parallel forces in equilibrium are concurrent (S7).
- Where students go wrong: friction drawn the wrong way (reports L1-7(a), 29(a)); a force left out or a reaction in the wrong direction (L1-46(a)); a distance or angle missing from a moment equation (L1-7(b)(i), 19(b), 29(c)); g left out (E17); the unknown not multiplied by a distance (E15) (T8–T10).
- Exam family F-H: 16 entries, 151 marks. Books: C9 pp 21–27; H pp 221–237; O pp 799–807.

### 2.3 Systems of forces (within ME6, J)

- Replace a system by its resultant (same components) acting on a line that gives the same moment about a chosen point, or by a force at a chosen point plus a couple (S9, S10).
- If the resultant is zero and the moment is not, the system is a couple.
- Where students go wrong: senses mixed (L1-10(b)(ii)); the total resultant used where one component was needed (L1-43(a)(ii), 27(b)(i)); the resultant given where the balancing force was asked (E67); components not matched, leaving too few equations (E66, E70) (T11, T13).
- Exam family F-I: 17 entries, 145 marks; only C-5 and C-10 (one mark each) are current. No formula for a line of action is boxed in Cambridge (C9 pp 22–23 shows the method by example).

### 2.4 Vector moments

- **M** = **r** × **F** with **r** from the point moments are taken about to any point on the line of action; resultant Σ**r** × **F** (S11).
- Where students go wrong: **F** × **r** (C-2 report; E68; many L1 entries); the scalar product taken as the moment (C-2; using it to find the angle, then |**r**||**F**| sin θ, is valid for a magnitude); the wrong **r** (E40); sign and numerical slips (E41, E55, E56) (T12).
- Exam family F-J: 14 entries, 117 marks; one current (C-2, 3 marks).

### 2.5 Centres of mass of particles (ME1)

- M x̄ = Σmx, and the same in y and z (S12). A rigid light body carrying particles is the same calculation; if the body has mass it is one more particle at its own centre of mass.
- Where students go wrong: a particle left out (E58); answering from the wrong end or midpoint (C-8 report) (T1, T2).

### 2.6 Composite bodies (ME2)

1. Split into parts whose centres of mass are known (S16–S20), using symmetry first (S13).
2. Choose what stands for mass (S14): length for a uniform wire, area for a uniform lamina, surface area for a uniform shell, volume for a uniform solid; multiply by density or thickness where parts differ; use the masses when they are given.
3. A removed part: whole = remaining + removed (S15).
4. Σmx = (Σm)x̄ for each coordinate, from a stated line or point.

- Conditions that matter: the standard results are for **uniform** bodies; the triangle result is for a lamina, **not** a triangular wire; for a sector or arc α is **half** the angle, in radians (W1, W2); shell results are for the curved surface only.
- Where students go wrong: masses taken from areas when masses were given (L1-23(a)); double thickness ignored (L1-49(a)); density ratio dropped (E38, E54); a hole added rather than subtracted, wrong circle areas (L1-52); distance measured from the wrong reference (L1-36(b), 40(c)) (T1, T2).
- Exam: F-A (11 entries, 38 marks) stops at the position; F-C (18, 167) goes on to hang or hold the body.
- Books: C8 pp 3–24; H pp 246–260, 271–274; O pp 784–793.

### 2.7 Integration (ME3, ME4)

| | Uniform lamina under y = f(x) | Uniform solid, region rotated about the x-axis |
|---|---|---|
| "Mass" | ∫y dx | ∫πy² dx |
| First moment | ∫x y dx, and ∫½y² dx for ȳ | ∫πx y² dx; G is on the axis |
| Result | S21 | S25 |

- Why the ½y²: a vertical strip has its own centre of mass half way up. A region symmetric about the x-axis has strips of length 2y and ȳ = 0 (S22); between two curves use height f − g and strip centre (f + g)/2 (S24, not printed as a formula).
- Read where the answer is measured from: the vertex, the plane face or the y-axis (C-4(a)(ii) and C-16(b) need the distance from the face; C-7(a) gives it directly).
- Quote a standard result when the position is only needed, stated or found and no derivation is asked. When a part asks you to **show or prove the standard result itself**, or names integration, integrate: integration need not be named (C-3(a)). For a region or solid given by a curve that is not a standard shape, integrate. C-4(a)(i), C-14(b) and W3 name integration. Where the standard result is to be derived, the booklet **centre-of-mass** result earns nothing on the current paper, though a standard area or volume may be quoted (C-3(a), C-14(b) reports). The general integral formulae (S21, S25) may be quoted as the starting point (L1-44(a)(i) scheme and report); the L1-20 and L1-26 reports say candidates who started from first principles instead made more errors. Keep the density (and π) in a show or prove argument: it is required for the last mark in C-3(a), C-4(a)(i), C-7(a), C-14(b) (M1).
- State the integrals with their limits; a calculator may evaluate them unless the question asks for the integration itself (C-7(a) report; the exception is J).
- Where students go wrong: lamina integrals for a solid (R8, R17, E31, E18) or the reverse (E62); density left out (R16, R30); no concluding statement about independence of k (R10); ½ omitted (E63, L1-20(c)(i)); (0.4x)² written as 0.4x² (E33) (T4–T6).
- Exam: F-B (2, 18), and integration is the first stage in much of F-D and F-E (D-INTL 9 entries, D-INTS 10).
- Books: C8 pp 25–34; H pp 267–286; O pp 794–798.

### 2.8 Suspension and holding (ME5)

- A **freely** suspended body hangs with its centre of mass vertically below the point of suspension (S27). Draw the line from the pivot through G and call it vertical; the body need not be redrawn rotated (C8 p35–38).
- Then use the right-angled triangle on the two distances of G **from the pivot**, and check which line the angle is asked against and whether it is the vertical or the horizontal. In D-SUS, 20 entries ask against the vertical and 4 against the horizontal; L1-49 and L1-55 ask for a couple or a mass.
- If an added mass or force holds the body in a set position, take moments about the pivot (S28).
- Where students go wrong: horizontal for vertical or the complement (R7, R20, E52, L1-1(c), 12(c)); distances taken from the wrong side or edge (E28, L1-40(c)); wrong triangle (E8) (T2, T3).
- Books: C8 pp 35–39; H pp 251–252, 255, 272–273; O pp 786–787, 797–798. Hodder and Oxford have no separately headed suspension section: Hodder teaches it through worked examples (Examples 11.5, 11.8 and 11.14(ii); H pp 251–252, 255, 272–273), and Oxford in Example 2 (O p786–787) and, with a key point and Example 3, inside 25.4 (O p797–798).

### 2.9 Sliding and toppling (ME5)

**On a slope, only weight and contact.**

- Slides when tan α > μ (S30). Topples when the vertical through G passes outside the line of contact, **provided friction is enough to stop sliding** (S29).
- For each, find the critical angle; whichever is reached first as the angle increases happens (S31). Slides first: μ < the tangent of the toppling angle. Topples first: μ > it.

**Under an applied force.**

1. Sliding: resolve both ways and put F = μR. The applied force changes R when it has a component perpendicular to the surface (an angled force, or a horizontal force on a slope); a horizontal force on level ground does not.
2. Toppling: the reaction acts at the edge turned about (S32); take moments there.
3. Compare the two values of the force. If toppling is impossible for some direction of the force, say so: an inequality such as μ < cos θ/(cos θ − sin θ) holds only for θ < 45° (J; L1-21(c)).

- Where students go wrong: distance of G or radius not found (E34, E35); wrong ratio for the angle (R13, L1-45(b)); weight drawn from the base centre (E11); forces not concurrent in a diagram (E10); body redrawn on level ground (E46); a force omitted in the toppling moment (R28, E47); inequality reversed or no explicit comparison (L1-5, 15(c), E74); μ ≥ for μ > (R36) (T3, T8, T9, T14).
- Exam: F-E (8, 90), F-F (5, 50), F-G (8, 94). Toppling appears in 21 entries (D-TOPG 12, D-TOPF 9) and is compared with sliding in 12 (D-CMP).
- Books: C8 pp 39–47; H pp 238–244 and 274–279; in the supplied pages Oxford has no teaching section for it, only a summary line (O p808) and questions in 25.5B, the review and the assessment.

## 3. Choosing a method from what is given

| Given or asked | Start with |
|---|---|
| Particles or parts with masses or sizes, position wanted | Σmx = (Σm)x̄ (2.5, 2.6); symmetry first |
| Curve or region, "use integration" | strip or disc integrals (2.7); decide lamina or solid first |
| A standard shape's position is to be **used, stated or found** (alone, or in a composite, a suspension or a toppling step) | quote the standard result (S16–S20) |
| The **standard result itself** is to be shown or proved, or integration is named | derive it by integration (2.7); integration need not be mentioned (C-3(a)) |
| "Suspended (or hangs) in equilibrium from …", "freely suspended" | G below the pivot (2.8) |
| "Placed on a plane, angle increased" | critical angles for toppling and for sliding (2.9) |
| Force applied until the body moves | two critical forces and compare (2.9) |
| Body at rest under several forces, unknown forces or μ | force diagram, moments about the point with most unknowns, then resolve (2.2) |
| Several forces at given points; "single force", "line of action", "couple" | resultant and moment about one point (2.3) |
| Position vectors in three dimensions | **r** × **F** (2.4) |

## 4. How the topic is examined

| Family | Entries (current) | Marks (current) |
|---|---|---|
| F-A position of a centre of mass only | 11 (4) | 38 (4) |
| F-B lamina by integration | 2 (0) | 18 (0) |
| F-C composite, then hung or held | 18 (0) | 167 (0) |
| F-D integration or derivation, then hung | 9 (3) | 99 (22) |
| F-E integration, then toppling | 8 (3) | 90 (28) |
| F-F solid on a slope without integration | 5 (0) | 50 (0) |
| F-G slide, topple or neither under applied forces | 8 (1) | 94 (12) |
| F-H rigid body equilibrium | 16 (2) | 151 (14) |
| F-I coplanar force systems | 17 (2) | 145 (2) |
| F-J 3D vector forces and moments | 14 (1) | 117 (3) |
| **All** | **108 (16)** | **969 (85)** |

Chain shapes and every member: catalogues §5.

**Current pack (16 entries, 85 marks).** Six one-mark multiple-choice entries (C-1, 5, 6, 8, 10, 12). The other ten are: one 3D moment (C-2); six chains that find a centre of mass by integration and then hang or tip the body (C-3, 4, 7, 11, 14, 16); the block-and-rod problem, which starts from a composite centre of mass (C-9, 12 marks); a ladder proof (C-13); and a centre of mass followed by support forces (C-15).

**A typical long chain:** establish G (integration or parts) → sometimes an assumption or a distance → hang it (an angle) **or** tip it (a toppling angle). Some tipping chains then bring in friction (which happens first, or a range for μ or a shape constant): C-4 and C-14 among the six current integration chains; C-3, 7, 11 stop at the angle of hang and C-16 at the toppling angle.

## 5. How students go wrong: the short list

From the reports (catalogues §7.1 gives every item).

1. Wrong mass measure or a part dropped (T1).
2. Distance from the wrong point; angle against the wrong line (T2, T3).
3. Lamina and solid formulae confused (T4).
4. Density or conclusion missing from a proof (T6).
5. Force diagrams and moment equations with a missing or wrong force, distance or angle (T8, T9).
6. **F** × **r** (T12).
7. Inequalities for slide-or-topple reversed, or not compared (T14).

## 6. Boundaries and cautions

- **Uniform** is a condition, not a decoration: without it the midpoint, symmetry and standard results do not apply (C-12 is defective for omitting it).
- **Toppling analysis assumes no sliding**, and the sliding test assumes no toppling; a full answer to "what happens" compares both.
- **Freely** suspended and **smooth** or **freely hinged** contacts fix which forces can have moments.
- Do not reuse L1-6 or L2-19 as printed, or C9 WE 9.16 / Mixed Q11 and O p804 Example 5 as printed (catalogues §8).
- ME4 is about the x-axis. Hodder's y-axis work goes beyond the wording (J).
- Legacy questions come from earlier specifications: their 3D systems, lines of action and frameworks show what has been asked, not what the current paper will ask (J).
