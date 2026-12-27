# ME Centres of mass and moments: roadmap

The readable route through the topic. Look things up in [catalogues.md](catalogues.md) (S = formulae, F = exam families, D = cross-cutting demands, T = report error themes, W = book warnings); evidence is in [cases.md](cases.md) and the three exam records. **How marks are given is counted, not summarised:** [counts.md](counts.md) lists every marking point ([P01] to [P56]) with the question parts that give the mark, refuse it or say nothing. **Two kinds of verdict are kept apart:** "stated" means the scheme or report on that page names the behaviour (a note such as "condone" or "accept", a special case, a printed alternative, a follow-through mark, or a report saying it earned or lost marks); "read" means it is inferred from what a mark is for, or from the scheme's own solution doing it. A reading is our inference (J), not something the scheme says. "Of" counts below are question parts; "do not say" means the scheme is silent; it is not a refusal, and it is not permission either: where an error makes a value wrong, the last accuracy mark for that value goes in any scheme (J).

Status: built overview first; **self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved.** Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. The marking statements were then replaced by counts (see the register, "Counted evidence pass"); a separate agent then checked that pass against the source pages (see the register, "Independent check of the counted evidence"), and another tried to overturn every point from the exam pages (see the register, "Final blocker audit: exam side"). (J) marks judgement.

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
| Ladders and supports | C-9(b) (loaded rod leaning on a smooth wall, foot on a block), C-13 (ladder on a wall top), C-15 (two supports) | 14 legacy entries in F-H: seven with a ladder, seven with other rods, poles, signs, beams or supports |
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
- A couple has no resultant force but a moment, the same about every point (S4; C9 p11, H p220–221, O p780). To show a system is a couple, show both facts (Cambridge W6; the scheme for L1-14(c) has one mark for each).
- Books: C9 pp 2–15; H pp 217–229; O pp 780–783.

### 2.2 Equilibrium of a rigid body (ME6)

- Two conditions together: resultant force zero **and** total moment zero (S5). Resolving once with two moment equations also works if the line joining the two points is not perpendicular to the resolving direction (S6, J: the condition is not printed).
- Taking moments where unknown forces act removes them (W7). Another point is a valid choice too: 16 of 39 parts say so or print such an alternative, 23 of 39 do not mention it and 0 of 39 refuse it [P33].
- Contact forces carry the modelling: at a **smooth** contact the force is along the normal; at a **rough** one there is friction as well; a **freely hinged** joint gives a force in any direction and no moment; a **clamped** end (cantilever) gives a force and a couple (O p781 Example 2; no exam entry seen, J) (S8). At a wall top or peg the **normal** reaction is perpendicular to the ladder or rod, with friction along it if the contact is rough (C-13, L1-19). A contact force drawn in the wrong direction can cost whole parts: L1-19(c) gives nothing in (i) or (ii) when the reaction and friction are not correct.
- Three non-parallel forces in equilibrium are concurrent (S7).
- Force diagrams: a missing, extra or wrong force costs a mark by a stated note in 7 of 13 parts and by a reading of what the marks are for in 5 of 13 [P30]. Three forces that do not meet at a point: 2 of 9 parts state the loss of a mark, 2 of 9 have a mark worded for the common point, and 5 of 9 are silent [P32]. One combined contact force, or components, is stated as accepted in 5 of 13 parts and refused in 0 of 13 [P31].
- Leaving out g is stated to lose marks in 4 of 24 parts and is condoned in 1 of 24 (L1-46(c), as a repeated error); 1 of 24 is read as letting it through (L1-47(a), ratio methods); 18 of 24 schemes do not say [P29]. The loss can be the whole part: L1-8(b) and L1-29(b) give no marks at all without it. Where the answer is itself a force in newtons, leaving out g makes it wrong whatever the scheme says (J); where g cancels, as in many ladder angles, it does not.
- Where students go wrong: friction drawn the wrong way (reports L1-7(a), 29(a)); a force left out or a reaction in the wrong direction (L1-46(a)); a distance or angle missing from a moment equation (L1-7(b)(i), 19(b), 29(c)); g left out (E17); the unknown not multiplied by a distance (E15) (T8–T10).
- Exam family F-H: 16 entries, 151 marks. Books: C9 pp 21–27; H pp 221–237; O pp 799–807.

### 2.3 Systems of forces (within ME6, J)

- Replace a system by its resultant (same components) acting on a line that gives the same moment about a chosen point, or by a force at a chosen point plus a couple (S9, S10).
- If the resultant is zero and the moment is not, the system is a couple.
- For a line of action, use the component at right angles to the intercept: the scheme says the equation must use it in 1 of 9 parts (L1-27(b)(i)); in 2 of 9 the loss for using the whole resultant is read from what the mark is for; 6 of 9 do not say [P37]. Either direction may be taken as positive if it is kept throughout (7 of 17 parts say so, 0 of 17 refuse it) [P34]. A magnitude left negative loses the mark in 3 of 8 parts [P35].
- Where students go wrong: senses mixed (L1-10(b)(ii)); the total resultant used where one component was needed (L1-43(a)(ii), 27(b)(i)); the resultant given where the balancing force was asked (E67); components not matched, leaving too few equations (E66, E70) (T11, T13).
- Exam family F-I: 17 entries, 145 marks; only C-5 and C-10 (one mark each) are current. No formula for a line of action is boxed in Cambridge (C9 pp 22–23 shows the method by example).

### 2.4 Vector moments

- **M** = **r** × **F** with **r** from the point moments are taken about to any point on the line of action; resultant Σ**r** × **F** (S11).
- **F** × **r** in place of **r** × **F** costs marks but not all of them: 10 of 13 parts refuse full marks [P39], and the same 10 of 13 still give some [P40]. The loss is one mark in eight of them (C-2, L1-9(b), 14(b), 25(b)(i), 32(b), 42(b), L2-17(b)(i), 24) and two or more in L1-6(b) and L1-22(a). The other 3 of 13 do not say [P40].
- A position vector reversed, or taken from the origin when the moment is about another point, loses marks in 3 of 3 parts that show it [P56]. It is stated in 1 of 3 [P56]: L1-25(b)(i) gives 3 of its 4 marks for a reversed vector and 2 for one from the origin. The other 2 of 3 are read from marks worded for the displacement from the point [P56].
- The scalar product may be used to reach an angle in 2 of 2 parts (C-2 if the final magnitude is exact, L1-32(d)) [P42].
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
- How it is marked: with no masses given, areas or lengths with no density written are stated as accepted in 6 of 20 parts; in 8 of 20 this is read from the scheme's own working; 0 of 20 refuse it [P12]. With masses given, using areas instead is condoned in 1 of 12 parts (L1-18(b)) and loses marks in 1 of 12 (L1-47(a)); 10 of 12 do not say, and the reports call it an error in four of those [P13]. Symmetry earns the reason mark in 8 of 8 parts [P16]; another reason is refused in 3 of 8 and accepted in 1 of 8 (a calculation, L2-25(b)) [P17]. "How did you use uniform?": the centre of mass of each lamina is at its middle, 3 of 3 [P18]. The two coordinates swapped still earn most of the marks in 4 of 6 parts [P14]. A distance found from the opposite edge or another point and left there earns part marks (L1-12(b) 2 of 3, L1-13 2 of 5).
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
- **Only the position is needed** (stated, found or used inside a later step): quote the standard result. No scheme rules on it in words; 8 of 8 parts are read as giving the mark, because the solution writes the distance down or the mark is for the distance only [P05].
- **The standard result itself is asked for**, or integration is named: integrate. Integration is not named in C-3(a), whose method marks are for an integral. No scheme says in words that quoting is refused: in 1 of 9 parts (C-3(a)) it is read from the method marks, and the report notes students doing it when integration was wanted; in 8 of 9 the marks are all for integrals and quoting is not mentioned [P04]. Cambridge says the formula-book result cannot be quoted when a question says "show by integration" (C8 p30, W3). [books-notes](books-notes.md) records no such statement in Hodder; Oxford's strategy box allows first principles or a quoted formula (O p797).
- **A region or solid given by a curve** that is not a standard shape: integrate.
- Starting from the general integral formulae (S21, S25) is stated as earning marks in 7 of 24 parts; in 17 of 24 it is what the scheme's own solution does [P07]. Building the integral from strips is also stated as accepted in 4 of 24 and refused in 0 of 24 [P08]; the L1-20 and L1-26 reports say it led to errors or unfinished work. A standard area or volume quoted inside the working is stated as accepted in 3 of 16 parts (C-3(a), C-14(b), L1-33(a)); in 4 of 16 the scheme's own solution does it; 0 of 16 refuse it [P06].
- **Density.** Leaving it out of the method marks is condoned in so many words in 6 of 25 parts, five of them current [P02]; in the other 19 of 25 it is read, mostly from solutions that never write a density [P02]. Full marks are refused without it, and the schemes say so, in 4 of 25, all current "show" or "prove" parts: C-3(a), C-4(a)(i), C-7(a), C-14(b) [P01]. Full marks without it are stated in 1 of 25 (L1-44(a)(i)) and read in 19 of 25 (C-11(a) and 18 legacy) [P01]. So on the current paper write the density in a show or prove argument.
- **π.** Cancelling it from the start is stated as accepted in 2 of 10 solids (C-14(b) if a fraction is used from the outset, L1-33(a)), read as accepted in 3 of 10, and stated as refused at the last mark in 1 of 10 (C-7(a)); 4 of 10 do not say [P03].
- **Calculator.** Integrals written with their limits and followed straight by their values, with no antiderivative, are stated to be enough in 1 of 29 parts [P09]: the C-7(a) report says calculator evaluation was expected and would earn full marks. In 8 of 29 it is read from the schemes' own solutions, which do it [P09]: C-4(a)(i), C-11(a), C-14(b) and five Legacy 2 parts. None of the 29 refuses it in so many words, but the Legacy 1 schemes, L2-29(b) and L2-29(c) have a mark worded for the integration itself. So on the current paper the integral, its limits and its value are what must be seen. With symbolic limits, as in C-3(a), show the antiderivative (J).
- A lamina integral used for a solid keeps the method mark for the moment integral in 1 of 10 parts, where the scheme condones it (C-7(a)), and lost every mark in 1 of 10, where the report says so (L1-33(a)) [P10]. In 6 of 10 the loss is read from a method mark worded for the integral of xy² or an appropriate one; 2 of 10 do not say [P10]. Leaving the ½ out of the ȳ integral keeps the method mark by a printed note in 1 of 7 parts (L1-3(b)) and by a reading in 1 of 7 (L1-26(a)) [P11].
- Where students go wrong: lamina integrals for a solid (R8, R17, E31, E18) or the reverse (E62); density left out (R16, R30); no concluding statement about independence of k (R10); ½ omitted (E63, L1-20(c)(i)); (0.4x)² written as 0.4x² (E33) (T4–T6).
- Exam: F-B (2, 18), and integration is the first stage in much of F-D and F-E (D-INTL 9 entries, D-INTS 10).
- Books: C8 pp 25–34; H pp 267–286; O pp 794–798.

### 2.8 Suspension and holding (ME5)

- A **freely** suspended body hangs with its centre of mass vertically below the point of suspension (S27). Draw the line from the pivot through G and call it vertical; the body need not be redrawn rotated (C8 p35–38).
- Then use the right-angled triangle on the two distances of G **from the pivot**, and check which line the angle is asked against and whether it is the vertical or the horizontal. In D-SUS, 20 entries ask against the vertical and 4 against the horizontal; L1-49 and L1-55 ask for a couple or a mass.
- If an added mass or force holds the body in a set position, take moments about the pivot (S28).
- How it is marked: a wrong earlier centre of mass used correctly still earns marks in 21 of 45 later parts by a printed follow-through and in 6 of 45 by a reading of what the marks are for; 0 of 45 refuse it [P21]. Sometimes that is only the method mark, or only if earlier method marks were earned. The complementary angle as the final answer is stated to lose marks in 6 of 32 parts [P22]; in the other 26 of 32 the loss of at least one mark is read, because a mark is for the angle asked [P22]. It is not normally worth zero: an upside-down tangent ratio is stated to keep the method mark in 9 of 31 parts, is read as keeping it in 16 of 31 ("use of tan" has its own mark), and 6 of 31 do not say [P23]. Sine or cosine with the hypotenuse found is stated as acceptable in 2 of 31 parts (C-7(b), L2-21(b)), read as acceptable in 2 of 31, and refused in 0 of 31 [P51]. The right angle reached from the wrong distances earns nothing in L1-1(c). Too many figures when a rounding is asked: the report says it cost the last mark in 1 of 15 parts (C-14(c)(i)) and it is read as costing it in 3 of 15; 2 of 15 print "anything rounding to" and so accept it, and 1 of 15 is read as accepting it [P24].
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

- How it is marked: working with F = μR at the limit is stated as accepted in 5 of 15 parts, is what the scheme's own solution does in 7 of 15, and is refused in 0 of 15 [P25]. In the **final** answer, equality included where the scheme is strict is stated to be wrong or to lose a mark in 3 of 8 parts (C-14(c)(ii), L1-39(c), L2-11(c)); 5 of 8 do not say [P26]. Where the scheme's answer is itself ≥, L1-58(b)(ii) allows an equals sign, and L1-19(d) condones ≥ where the scheme has an equation for μ. A reversed inequality is stated to lose marks in 3 of 11 parts (L1-5, L1-39(c), L2-11(c)); in the other 8 of 11 the loss of at least the last mark is read, because that mark is for the correct inequality [P27]. Values with no closing comparison or statement are stated to lose a mark in 6 of 13 parts of this and other kinds, and read as losing one in 3 of 13 [P28].
- Where students go wrong: distance of G or radius not found (E34, E35); wrong ratio for the angle (R13, L1-45(b)); weight drawn from the base centre (E11); forces not concurrent in a diagram (E10); body redrawn on level ground (E46); a force omitted in the toppling moment (R28, E47); inequality reversed or no explicit comparison (L1-5, 15(c), E74); μ ≥ for μ > (R36) (T3, T8, T9, T14).
- Exam: F-E (8, 90), F-F (5, 50), F-G (8, 94). Toppling appears in 21 entries (D-TOPG 12, D-TOPF 9) and is compared with sliding in 12 (D-CMP).
- Books: C8 pp 39–47; H pp 238–244 and 274–279; in the supplied pages Oxford has no teaching section for it, only a summary line (O p808) and questions in 25.5B, the review and the assessment.

## 3. Choosing a method from what is given

| Given or asked | Start with |
|---|---|
| Particles or parts with masses or sizes, position wanted | Σmx = (Σm)x̄ (2.5, 2.6); symmetry first |
| Curve or region that is not a standard shape, or "use integration" | strip or disc integrals (2.7); decide lamina or solid first |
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

**The six current integration chains:** each finds G by integration first. Three then hang the body and stop at the angle (C-3, 7, 11); three tip it (C-4, 14, 16). Of the tipping three, C-14 and C-16 ask for the toppling angle, and C-4 and C-14 bring in friction (a range for a shape constant, a range for μ) and ask for an assumption. In the legacy packs the six F-D entries (L1-20, 38, 44; L2-10, 26, 29) hang the body and the five F-E entries (L1-11, 15, 26, 33; L2-14) tip it.

Forms, command words, contexts, routes and report errors are counted part by part in [counts.md](counts.md).

### 4.1 Printed answers, working and accuracy

- A printed answer reached without the line, argument or correct working the scheme asks for is stated to lose a mark in 13 of 76 parts (4 current, 9 legacy), where a named line or item has to be seen [P44]. In 15 of 76 (3 current, 12 legacy) the loss is read from a mark worded "from correct working" or "a reasoned argument"; 48 of 76 do not say [P44]. [counts.md](counts.md) lists the line each scheme wants.
- Checking the printed value instead of deriving it is limited in 2 of 76 parts (L1-22(b)(i), L2-15) and allowed in 1 of 76 (L2-19(b)) [P45].
- A printed earlier result may be used after failing to show it: 2 of 34 parts say so and 0 of 34 refuse it [P46].
- A correct final answer with no working is stated to earn full marks in 2 of 176 parts (C-14(c)(ii), L1-28(b)) and read as earning them in 1 of 176 (L2-1(a), once both components are seen) [P47]. In 1 of 176 the last mark is read as refused (C-9(b)(iii): its mark is for the answer from correct working, and the question asks for full justification); 172 of 176 do not say [P47]. That covers no working, not wrong working: L1-1(c) gives nothing for the right angle from wrong distances.
- Where the question asks for a reason as well, the answer alone is stated to lose marks in 1 of 3 parts (L1-21(d), both marks) and read as losing one of two in 2 of 3 (L1-25(b)(ii), L2-17(b)(ii), where one mark is for the reason) [P55].
- **Accuracy with g.** The one current part that works out forces with g = 9.8, C-15(b), refuses three figures at the last mark, which is for two-figure answers (stated, 1 of 7 [P53]). The older schemes do the opposite: no note rules on it, but their own answers have three figures or more in 6 of 7 parts [P53]. So use two figures for the final force on the current paper (one part only, so not a proven rule).
- Otherwise, where no accuracy is asked, a two-figure answer is stated as accepted in 7 of 40 parts and as losing a mark in 2 of 40 (L1-8(b), L2-31(c)) [P48]. Where an exact form is asked, a decimal is stated to miss full marks in 1 of 3 parts (C-2) and read as losing the last mark in 1 of 3 (C-11(a)) [P52].
- An earlier answer rounded to three figures is stated as acceptable in 1 of 7 parts (L1-12(c), a listed value) and is what the scheme's own solution does in 5 of 7, all legacy [P54]. The exception is current: the C-14(c)(ii) report calls using the tangent of the rounded angle a common error, since the exact ratio was already known; the loss of a mark is read (1 of 7) [P54].
- L1-13 refuses an unsimplified fraction in the final coordinates, though it accepts one in the lines before.
- "Uniform" earns the assumption mark in 3 of 3 parts, all current [P19]; other wording for constant density is stated as accepted in 1 of 3 (C-14(a)) and refused in 0 of 3 [P20].

## 5. How students go wrong: the short list

From the reports (catalogues §7.1 gives every item; the last table of [counts.md](counts.md) counts each error by part). The order is by theme, not by frequency.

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
