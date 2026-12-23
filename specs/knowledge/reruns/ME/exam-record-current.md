# ME exam record, current papers: centres of mass and moments

Status: self-checked, not independently approved. Sources: the A-level specification pages supplied (spec.pdf, 2 pages, print 22–23), the current question pack **C** (9 pages, entries C-1 to C-16) and its scheme and report pack **Cm** (15 pages: p1 blank, schemes pp 2–13, reports pp 14–15). Every page of all three was viewed as an image. Every part was solved from the question page before Cm was opened. The legacy packs (L1, L2) and the textbooks are outside this file.

Labels: **(J)** marks my judgement or grouping. Question text is described in my own words. Scheme codes and AO numbers are as printed (some Cm tables print "AO1.1b", others "1.1b").

## 1. What the specification asks

Source: A-level Further Mathematics 7367, version 1.1 (19 October 2017), section 3.3.5 "ME: Centres of mass and moments", spec.pdf pp 1–2 (print 22–23). Exact wording of each clause:

| Clause | Print page | Wording |
|---|---|---|
| ME1 | 22 | "Centre of mass for a system of particles." |
| ME2 | 22 | "Centre of mass for a composite body." |
| ME3 | 23 | "Centre of mass of a lamina by integration." |
| ME4 | 23 | "Centres of mass of bodies formed by rotating a region about the x-axis." |
| ME5 | 23 | "Conditions for sliding and toppling. Problems including suspension and on an inclined plane." |
| ME6 | 23 | "Determine the forces acting on a rigid body in equilibrium. Use of moments and couples." |

**AS.** The two ME specification pages supplied are A-level only. At synthesis the AS Further Mathematics (7366) mechanics pages supplied with other topics were viewed (version 1.2, printed pp 16–18): AS section 3.3 lists 3.3.1 MA, 3.3.2 MB, 3.3.3 MC and 3.3.4 MD, then goes on to the statistics option. It has no centres of mass or moments section. **ME is therefore A-level only.**

What the six clauses do not mention (read on the two pages): uniform density, a stated-assumption demand, vector-product moments in three dimensions, rotation about the y-axis. All but the last are nevertheless assessed in C (C-4(b), C-13, C-14(a); C-2).

## 2. Entries, one row per question part

Page locators are PDF pages of C (question) and Cm (scheme, report). "Clause" is my primary assignment (J).

### C-1 to C-8

| Entry and part | Marks | Given and asked | My answer (solved first) | Conditions and assumptions | What differs from similar parts (J) | Scheme marking points (codes as printed) | Examiner report |
|---|---|---|---|---|---|---|---|
| **C-1** (ME2; q p1, ms p2, rep p14) | 1 | MCQ. Uniform lamina of three equal squares on axes: two side by side on the x-axis, the third on top of the right-hand one. Choose the true relation between x̄ and ȳ (equal, x̄ > ȳ, x̄ < ȳ, x̄ = ȳ/3). | With unit squares the centres are (½,½), (3/2,½), (3/2,3/2), so x̄ = 7/6, ȳ = 5/6: **x̄ > ȳ** | Uniform (given); squares identical | Comparison only, no side length, no number to compute (C-6 asks for a number) | B1 AO2.2a, second option | Answered very well. Most common wrong choice: x̄ = ȳ |
| **C-2** (ME6; q p1, ms p2, rep p14) | 3 | Force vector (2, −4, 3) acts at point (3, 5, −1). Show the magnitude of its moment about the origin is k√6, k a positive integer to be found. No units given. | r × F = (11, −11, −22); magnitude 11√6, **k = 11** | Moment about O is r × F; exact surd wanted | Three-dimensional vector product. C-5 is the 2D scalar case with one mark; C-10 is a couple | M1 3.1a calculates a vector product; A1 1.1b (11, −11, −22) or its negative; R1 2.1 reasoned argument to 11√6 from using **r × F** | More challenging for some; a good number fully correct. Errors: F × r instead of r × F (lost the R mark); most common wrong approach, the scalar product of the two given vectors. Some used the scalar product to get the angle between them and then the magnitude of the moment; most of these could not give an exact answer, a few did and got full marks |
| **C-3(a)** (ME3; q p1, ms p2, rep p14) | 5 | Uniform semicircular lamina, radius a. Show the centre of mass is 4a/(3π) from the straight edge. Integration is not named in the question. | Area πa²/2; moment about the edge = ∫ from −a to a of ½(a² − x²) dx = 2a³/3; ȳ = **4a/(3π)** | Uniform (given) | Standard result to be derived, symbolic radius. C-11(a) finds both coordinates of a lamina under a curve | B1 3.1b equation of circle radius a; M1 3.3 equation including an integral for the centre of mass (condone missing density); M1 1.1a correct integral (condone missing density); A1 1.1b 2a³/3 or a³/3; R1 2.1 complete argument to 4a/(3π), **must include the density** | Some simply used the formula-booklet sector formula instead of integrating. Integrators generally progressed well, with the straight edge on the x-axis or the y-axis. Some integrated to find the semicircle's area, which was excessive (the circle-area formula would do) |
| **C-3(b)** (ME5; q p1, ms p3, rep p14) | 3 | The same lamina hangs in equilibrium from one end of the straight edge. Find the acute angle between the straight edge and the vertical, nearest degree. | Vertical through the pivot passes through G: tan θ = (4a/(3π))/a = 4/(3π), **θ = 23°** (22.997°) | Freely suspended (J: "freely" is not printed); uses (a) | Angle asked against the vertical; C-7(b) asks a solid's face against the horizontal | M1 3.4 equation for an angle; A1 1.1b tan θ = 4/(3π) or 3π/4; A1 1.1b AWRT 23° | Done very well; useful right-angled-triangle diagrams seen. A few obtained 67° (the complement) |
| **C-4(a)(i)** (ME4; q p2, ms p3, rep p14) | 4 | Region bounded by y = kx, the x-axis and x = 5 rotated 360° about the x-axis to give a solid cone. Use integration to show the position of the centre of mass is independent of k. | ∫πk²x² dx = 125πk²/3, ∫πk²x³ dx = 625πk²/4, x̄ = **15/4** from the vertex at O; k cancels | Uniform density (asked for in (b)) | Parameter in the curve; the demand is a conclusion (independence), not only a number. C-14(b) is a numerical cone "prove" | M1 3.3 integral(s) for the centre of mass (condone lack of ρ); A1 1.1b two correct integrals (condone lack of ρ or missing dx); A1 1.1b evaluates at least one, to 125/3 or 625/4; R1 2.1 reasoned argument that x̄ is independent of k, **must include ρ** | More challenging. Errors: incorrect integrals, for example as if for a uniform lamina; π or ρ left out; 15/4 obtained but no concluding statement of independence of k, losing R1 |
| **C-4(a)(ii)** (ME4; q p2, ms p3, rep p14) | 1 | State the distance from the base of the cone to the centre of mass. | 5 − 15/4 = **5/4** | Base is the face at x = 5 | Re-references the answer to the other end of the solid | B1F 3.4 5/4 OE, follow through their x̄ | Generally well answered; some benefited from follow-through. Errors: some incorrectly restated the value they had obtained in (a). A few used the formula-booklet height of the centre of mass |
| **C-4(b)** (ME4; q p2, ms p3, rep p14) | 1 | State one assumption made about the cone. | It is uniform (constant density) | — | Assumption asked after the calculation; C-14(a) asks it before | B1 3.5b "States uniform" | Vast majority correct |
| **C-4(c)** (ME5; q p2, ms p4, rep p14) | 4 | Cone placed with its plane face on a rough inclined plane, μ = 0.8; the slope is raised from 0°. Find the range of k for which it slides before it topples. | Slides when tan α > 0.8; topples when tan α > (5k)/(5/4) = 4k; slides first if 0.8 < 4k, **k > 1/5** (J: k > 0 is implicit; for negative k the same solid arises and the condition is on the size of k) | Rough plane, μ = 0.8; radius 5k; height of G 5/4; uses (a) | Unknown is the shape parameter and the answer is an inequality. C-14(c) asks the converse (topples first, find μ) | B1 3.3 tan α = 0.8 or AWRT 38.7°; M1 3.3 expression for tan α at toppling using 5k and their 5/4; A1 1.1b correct expression; R1 2.2a k > 1/5 | Printed as "Part (d)" (there is no (d)). Completed well by some. A few reached tan θ = 0.8 for sliding, but far fewer could deal with toppling. Errors: several obtained tan θ = k/4 instead of 4k; many did not identify the correct distances |
| **C-5** (ME6; q p2, ms p4, rep p14) | 1 | MCQ. Force (3i + 4j) N at point (0, 2). Magnitude of the moment about O: 6, 8, 10 or 14 N m. | x·F_y − y·F_x = 0 − 6, magnitude **6 N m** | Coordinates taken in metres (J: no length unit printed) | 2D moment from components; only the x-component contributes | B1 1.1b 6 N m | Many good responses, but the sentence comparing with other MCQs reads "not as many for the other multiple choice questions" (see defects). Most common wrong answers: 8 N m and 10 N m |
| **C-6** (ME2; q p3, ms p4, rep p14) | 1 | MCQ. Uniform disc (6 kg, diameter 8 cm) fixed on a uniform 4 kg rectangle 20 cm by 8 cm, touching three sides including the short side AD. Distance of the centre of mass from AD: 4, 5.6, 6.4 or 8.8 cm. | (6×4 + 4×10)/10 = **6.4 cm** | Both uniform (given); masses given, so no area weighting | Two overlapping bodies weighted by given masses, not by area | B1 1.1b 6.4 cm | Done very well; vast majority correct |
| **C-7(a)** (ME4; q p3, ms p5, rep pp14–15) | 5 | Region under y = 4 − x² in the first quadrant rotated 360° about the x-axis; uniform solid. Show the centre of mass is 5/8 from the circular face. | Limits 0 to 2: ∫πy² dx = 256π/15; ∫πxy² dx = 32π/3; x̄ = **5/8**, measured from x = 0, which is the circular face | Uniform (given) | Curve, not a line; limits must be deduced from the intercept; the face is at x = 0 so no subtraction is needed (contrast C-4(a)(ii), C-16(b)) | B1 2.2a correct limits (may appear anywhere); B1 3.3 mass or volume (PI by 256/15); M1 1.1a expression containing an integral for the centre of mass (condone ∫xy dx, condone missing ρ); A1 1.1b right-hand integral (PI by 32/3); R1 2.1 reasoned argument **including the density and π** | Majority gained a number of marks. Errors: many obtained the value but never mentioned the density, required for the last mark; a few formed wrong integrals, often for a lamina rather than a solid. Many integrated by hand in full, which was fine, but stating the integrals and evaluating them on a calculator was the anticipated approach and would have gained full marks |
| **C-7(b)** (ME5; q pp3–4, ms p5, rep p15) | 2 | The solid hangs in equilibrium from a point on the edge of the circular face. Angle between that face and the horizontal, nearest degree. | Base radius 4, G 5/8 along the axis. Face makes atan(5/32) = 8.9° with the vertical, so **81°** with the horizontal | Freely suspended (J); radius from y(0) = 4; uses (a) | Angle asked against the horizontal, so the small triangle angle must be complemented | M1 3.4 trigonometric equation using two of 4, 5/8 and AWRT 4.05; A1 1.1b correct angle. Typical solution tan θ = 32/5, 81° | Not done as well as (a). Errors: inappropriate distances often used; some gave 9° instead of 81° |
| **C-8** (ME1; q p4, ms p5, rep p15) | 1 | MCQ. Light rod AB of 40 cm with 5 kg at A, 4 kg at the midpoint, 1 kg at B. Distance of the centre of mass from the **midpoint**: 4, 8, 12 or 28 cm. | From A: (4×20 + 1×40)/10 = 12, so **8 cm** from the midpoint (28 cm from B) | Light rod; point particles | Asked from the midpoint, not an end (C-12 asks from B) | B1 1.1b 8 cm | Many correct. Most common error: 28 cm, which the report calls the distance from A; it is the distance from **B** (12 cm is the distance from A) |

### C-9 to C-16

| Entry and part | Marks | Given and asked | My answer (solved first) | Conditions and assumptions | What differs from similar parts (J) | Scheme marking points (codes as printed) | Examiner report |
|---|---|---|---|---|---|---|---|
| **C-9(a)** (ME2; q p4, ms p6, rep p15) | 2 | Two blocks of square cross-section: 9 kg with side 20 cm, 1 kg with side 4 cm sitting on top at the right-hand end. Distance of the combined centre of mass from the left face AF. | (9×10 + 1×18)/10 = **10.8 cm** | Each block uniform (J: the question does not say so; the scheme takes each centre at its middle) | Masses given, weighting not by area; feeds (b)(iii) | M1 3.3 equation for the distance from AF (condone one error in their distances); A1 1.1b correct distance | Done well by many, though some did not go further. Question as a whole: very challenging for many, a significant number did not attempt the later parts |
| **C-9(b)(i)** (ME6; q pp4–5, ms p6, rep p15) | 1 | Uniform 1 m rod, 12 kg, one end on a smooth vertical wall, the other on the block at B; rod at 60° to AB; particle m kg fixed 75 cm from B; body on rough ground, μ = 0.3. Write down the vertical reaction on the rod at B. | **(12 + m)g** (wall is smooth, so gives no vertical force) | Wall smooth; g left symbolic | "Write down": one-step vertical resolution | B1 1.1b R = (12 + m)g | Done well by many, though some did not go further |
| **C-9(b)(ii)** (ME6; q p5, ms p6, rep p15) | 3 | Show the horizontal reaction on the rod at B is g(6 + 0.75m)/√3. | Moments about B: P sin 60° × 1 = 12g × 0.5 cos 60° + mg × 0.75 cos 60°; horizontal force at B = P = **g(6 + 0.75m)/√3** | Horizontal equilibrium: force at B equals the wall force | Printed answer; the unknown wanted is at B but the quickest equation finds the wall force | M1 3.4 moments about any point on the rod with at least two correct terms; A1 1.1b correct moment equation; R1 2.1 reasoned argument to the printed expression (AG) | Those who realised moments were needed generally made progress. Errors: in a number of cases the force at the top of the rod was found but not stated to equal the horizontal reaction at B; some tried approaches with no moments at all |
| **C-9(b)(iii)** (ME5; q p6, ms p7, rep p15) | 6 | Greatest m for which the block neither slides nor topples; full justification. | On the block: weight 10g at 10.8 cm from AF; at B (16 cm from AF, 20 cm up) a force H towards the side away from the wall and (12 + m)g down. Ground: N = (22 + m)g. Sliding: H ≤ 0.3N gives m ≤ 23.6. Toppling about E: 20H ≤ 10g×9.2 + (12 + m)g×4 gives m ≤ 15.17. So **max m = 15.2** (3 s.f.) | Ground μ = 0.3; the block tips about E (the edge away from the wall); Newton III reverses both forces from the rod | Two separate limits computed and compared; combines ME2, ME6, friction and toppling. The rod's vertical force acts inside the base and helps to resist toppling | M1 3.3 equation or inequality with at least three terms for toppling, moments about E with the moment of the horizontal force correct; A1 1.1b correct; A1 1.1b m for toppling AWRT 15; M1 3.3 equation or inequality for sliding using F = μR (condone omission of the block's mass); A1 1.1b m for sliding AWRT 24; R1 2.2a m AWRT 15 from correct working | Few good complete solutions; many did not attempt it or made very little progress. A number handled sliding and got the correct mass. Errors: a few used the right approach but not the correct reaction force; toppling attempts used an incorrect distance or mass, or omitted one of the forces on the body |
| **C-10** (ME6; q p6, ms p7, no report) | 1 | MCQ. Couple of two 7 N forces at right angles to the ends of a 20 cm rod. Magnitude of the moment: 1.4, 2.8, 140 or 280 N m. | 7 × 0.2 = **1.4 N m** | Equal, opposite, parallel forces; cm to m | The only couple in C | B1 1.1b 1.4 N m | None printed |
| **C-11(a)** (ME3; q p6, ms p8, no report) | 4 | Uniform lamina bounded by y = x² + 1, x = 0, x = 4, y = 0. Exact coordinates of the centre of mass. | Area 76/3; ∫xy dx = 72, x̄ = 54/19; ∫½y² dx = 1886/15, ȳ = 943/190: **(54/19, 943/190)** | Uniform (given) | Both coordinates; curve has a non-zero intercept, so the region has four boundaries | B1 1.1b mass or area (PI); M1 1.1a equation for x̄ with appropriate integral (condone missing density); M1 1.1a likewise for ȳ; A1 1.1b both exact values "written as fractions" | None printed |
| **C-11(b)** (ME5; q p7, ms p8, no report) | 3 | Hung from the point where the curve meets x = 4. Angle between the vertical and the longest straight edge, nearest degree. | Pivot (4, 17); longest edge is x = 4 (length 17, against 4 and 1). tan α = (4 − 54/19)/(17 − 943/190) = 220/2287, α = 5.49°, **5°** | Freely suspended (J); uses (a) | The reference edge must be identified from its length; the answer lies just below 5.5° (J: 3 s.f. coordinates 2.84, 4.96 give 5.503°, which rounds to 6°) | M1 3.4 diagram showing centre of mass, suspension point and angle (PI); M1 1.1a trigonometric equation using their coordinates; A1F 1.1b correct angle, follow through from (a). Typical solution 5° | None printed |
| **C-12** (ME1; q p7, ms p8, no report) | 1 | MCQ. Rod AB, 2 kg, 4 m (not stated uniform), 5 kg at A and 3 kg at B. Distance of the centre of mass from B: 1.5, 1.6, 2.4 or 2.5 m. | Assuming a uniform rod: (2×2 + 5×4)/10 = **2.4 m** | Uniform rod needed and not stated | Rod has mass (C-8 rod is light) | B1 1.1b. Note "CSO Intended answer is 2.4 m but 2.5 m without incorrect working is permitted" (2.5 = 5×4/8 is the value with the rod's mass left out, J) | None printed |
| **C-13** (ME6; q p8, ms p9, no report) | 8 | Ladder, 4 m, 20 kg, foot on horizontal ground, resting on the top of a 1.5 m wall, at angle α; on the point of slipping; μ = 0.5 at both contacts. Show cos α sin²α = 3/10, stating assumptions. | Wall force S normal to the ladder, friction S/2 up along it; ground N and N/2 towards the wall. Moments about the foot: S × 1.5/sin α = 20g × 2 cos α. Resolving: S = 8g/sin α. Hence **cos α sin²α = 0.3** (roots α ≈ 38.1° and 70.2°, J) | Ladder uniform (to be stated, B1); rigid is implicit (J); limiting friction at both contacts at once | Reaction at a wall top is perpendicular to the ladder, not horizontal; friction at two contacts; assumption earns a mark | B1 3.3 states ladder assumed uniform; M1 3.3 resolves horizontally or parallel to the ladder; M1 3.3 resolves vertically or perpendicular; A1 1.1b two correct force equations; M1 3.3 moments about the base or any point using their distance from base to wall top; A1 1.1b correct moments equation; M1 3.4 uses F = μR and eliminates three forces; R1 2.1 complete argument (AG) | None printed |
| **C-14(a)** (ME4; q p8, ms p10, rep p15) | 1 | Triangle (0,0), (8,0), (0,4), units cm, rotated about the x-axis to form a solid cone. State an assumption needed to find the centre of mass. | It is uniform | — | As C-4(b), asked first | B1 AO3.3 "uniform"; accept other suitable descriptions such as consistent density | Many acceptable responses. Some described the meaning ("consistent density throughout"); the report would rather students used the word "uniform" |
| **C-14(b)** (ME4; q p8, ms p10, rep p15) | 5 | Using integration, prove the centre of mass is 2 cm from the plane face. | y = 4 − x/2; volume 128π/3; ∫πxy² dx = 256π/3; x̄ = **2** from the face at x = 0 | Uniform | Line with negative gradient, so the plane face is at the origin end (C-4 has the vertex at O) | B1 AO1.1b equation of line; B1 AO1.1b mass (PI by completed integral; condone missing ρ; condone cancelled π if a fraction is used from the outset); M1 AO3.3 equation for the centre of mass using their line and mass (same condonations); A1 AO1.1b integration and correct equation for x̄; R1 AO2.1 rigorous argument, correct notation throughout, **density must be included** | Many obtained 2; very few gained full marks because density was not included, which a "prove that" requires. Most common errors: setting up or evaluating the integrals. Some found the volume by integration, though the standard formula was acceptable |
| **C-14(c)(i)** (ME5; q p9, ms p11, rep p15) | 2 | Plane face on a rough board that is tilted gradually. Angle at which the cone topples, nearest degree. | tan θ = 4/2 = 2, **63°** | No sliding before toppling; uses radius 4 and h̄ = 2 | Toppling angle of a cone from its face; C-16(b) is the same move for another solid | M1 AO3.4 equation for the angle (accept tan α = 2/4; PI by 26.6° or 27°); A1 AO1.1b correct angle | Most gained at least one mark. Errors: 27° often seen; the nearest-degree instruction had to be followed for the second mark |
| **C-14(c)(ii)** (ME5; q p9, ms p11, rep p15) | 3 | Range of possible values of μ between cone and board (given that it topples). | No sliding up to the toppling angle needs μ ≥ tan θ = 2; strictly toppling first: **μ > 2** | Rough board | Converse of C-4(c): find μ knowing which happens first | M1 AO3.3 expressions for R and F in a friction equation or inequality; A1F AO1.1b correct coefficient (only follow through tan α = ½; PI by equation or inequality with μ and 2); A1 AO2.2a correct inequality. "NMS 3/3". Typical solution μ > 2 | Full marks very challenging; many got the method mark with friction and normal reaction but could not use them correctly. Common errors: using tan 63° instead of carrying forward their value of tan from (c)(i); some concluded μ ≥ 2 |
| **C-15(a)** (ME1; q p9, ms p12, no report) | 2 | g = 9.8. Uniform rod AB, 4 m, 22.5 kg, with a 20 kg particle 0.3 m from B. Distance of the centre of mass from A. | (22.5×2 + 20×3.7)/42.5 = **2.8 m** | Uniform rod (given) | Position of a particle given from the other end | M1 AO1.1a equation for the centre of mass; A1 AO1.1b | None printed |
| **C-15(b)** (ME6; q p9, ms p12, no report) | 4 | Body horizontal on supports C (0.5 m from A) and D (1 m from B). Magnitudes of both support forces. | Moments about C: 2.5 R_D = 416.5 × 2.3, R_D = 383.18 N; R_C = 33.32 N: **33 N and 383 N** (380 N to 2 s.f.) | g = 9.8; uses (a) | The only part in C with a body resting on two supports | M1 AO1.1a a moment equation; A1F AO1.1b correct equation, FT their centre of mass "provided both M1 marks have been awarded"; A1F AO1.1b one correct reaction (more than 2 s.f. allowed, same proviso); A1F AO1.1b both reactions correct to 2 s.f. (same proviso). Typical 380 N and 33 N | None printed |
| **C-16(a)** (ME4; q p9, ms p13, no report) | 5 | Region bounded by the positive x-axis, x = 2 and y = ½x², rotated about the x-axis; uniform solid. Find its centre of mass. | Volume 8π/5; ∫πxy² dx = 8π/3; x̄ = **5/3** from O, on the axis | Uniform (given) | Result is measured from the vertex; C-7(a) from the face | M1 AO1.1a integral for mass; A1 AO1.1b correct mass; M1 AO1.1a integral of form ∫xy² dx; A1 AO1.1b its value; A1F AO1.1b centre of mass, FT their mass if both M1s awarded | None printed |
| **C-16(b)** (ME5; q p9, ms p13, no report) | 2 | Plane face on a rough incline, no sliding; angle raised to α at the point of toppling. Find α to 0.1°. | Face radius 2, G 2 − 5/3 = 1/3 above the face: tan α = 6, **α = 80.5°** | No sliding (given); uses (a) | Needs the distance from the face, not x̄ | M1 AO3.1b trigonometry with their centre of mass; A1F AO1.1b angle to the accuracy, FT if all M1 marks awarded. Typical tan α = 2/(2 − 5/3), 80.5° | None printed |

## 3. Totals

Entry marks: C-1 1, C-2 3, C-3 8, C-4 10, C-5 1, C-6 1, C-7 7, C-8 1, C-9 12, C-10 1, C-11 7, C-12 1, C-13 8, C-14 11, C-15 6, C-16 7 = **85 marks, 16 entries, 30 part rows**. The part marks in section 2 sum to each printed entry total, and the scheme totals agree for all 16. All scheme page and question page locators in the older inventory were confirmed on the images.

- Multiple choice, 1 mark each: C-1, C-5, C-6, C-8, C-10, C-12 = 6 entries, 6 marks.
- Examiner report printed for 10 entries (C-1 to C-9 and C-14); none for 6 (C-10, C-11, C-12, C-13, C-15, C-16).

Marks by primary clause (J, my assignment; several parts use more than one clause):

| Clause | Part rows | Rows | Marks |
|---|---|---|---|
| ME1 | C-8, C-12, C-15(a) | 3 | 4 |
| ME2 | C-1, C-6, C-9(a) | 3 | 4 |
| ME3 | C-3(a), C-11(a) | 2 | 9 |
| ME4 | C-4(a)(i), C-4(a)(ii), C-4(b), C-7(a), C-14(a), C-14(b), C-16(a) | 7 | 22 |
| ME5 | C-3(b), C-4(c), C-7(b), C-9(b)(iii), C-11(b), C-14(c)(i), C-14(c)(ii), C-16(b) | 8 | 25 |
| ME6 | C-2, C-5, C-9(b)(i), C-9(b)(ii), C-10, C-13, C-15(b) | 7 | 21 |
| **Total** | | **30** | **85** |

Observations that hold for the rows named (J):

- Density or π conditions on the last reasoning mark: C-3(a), C-4(a)(i), C-14(b) require density; C-7(a) requires density and π. These are all four of the "show" or "prove" centre-of-mass parts in C.
- A uniformity assumption earns its own mark in C-4(b), C-13 and C-14(a).
- Suspension angle parts: C-3(b) (to the vertical), C-7(b) (to the horizontal), C-11(b) (to the vertical).
- Tilted-plane parts: C-4(c), C-14(c)(i), C-14(c)(ii), C-16(b). The only horizontal-ground sliding-or-toppling part is C-9(b)(iii).

## 4. Errors the examiner reports name

One line per named error; positive remarks are in the rows above.

| No. | Entry | Error |
|---|---|---|
| R1 | C-1 | Choosing x̄ = ȳ (most common wrong response) |
| R2 | C-2 | F × r instead of r × F; final reasoning mark lost |
| R3 | C-2 | Scalar product of the two given vectors (most common wrong approach) |
| R4 | C-2 | Going through the angle between the vectors, then unable to give an exact answer |
| R5 | C-3(a) | Using the booklet's sector formula instead of integrating |
| R6 | C-3(a) | Integrating to find the semicircle's area (unnecessary work, not stated to lose marks) |
| R7 | C-3(b) | Angle 67° |
| R8 | C-4(a) | Incorrect integrals, for example those for a uniform lamina |
| R9 | C-4(a) | π or ρ missing from the working |
| R10 | C-4(a) | 15/4 found but no conclusion about independence of k |
| R11 | C-4(a)(ii) | Wrongly restating the value obtained in (a) |
| R12 | C-4(c) | Unable to deal with the toppling condition |
| R13 | C-4(c) | tan θ = k/4 instead of 4k |
| R14 | C-4(c) | Wrong distances identified |
| R15 | C-5 | 8 N m or 10 N m |
| R16 | C-7(a) | Density not mentioned (final mark lost), often |
| R17 | C-7(a) | Wrong integrals, often a lamina's instead of a solid's |
| R18 | C-7(a) | Full hand integration where calculator evaluation was anticipated (unnecessary work, no marks lost stated) |
| R19 | C-7(b) | Inappropriate distances |
| R20 | C-7(b) | 9° instead of 81° |
| R21 | C-8 | 28 cm (distance from an end, not from the midpoint) |
| R22 | C-9 | Later parts not attempted |
| R23 | C-9(b)(ii) | Wall force found but not stated equal to the horizontal force at B |
| R24 | C-9(b)(ii) | Methods with no moments |
| R25 | C-9(b)(iii) | Not attempted or very little progress |
| R26 | C-9(b)(iii) | Correct approach but wrong reaction force |
| R27 | C-9(b)(iii) | Toppling: incorrect distance or mass |
| R28 | C-9(b)(iii) | Toppling: a force on the body omitted |
| R29 | C-14(a) | Describing uniformity in other words (accepted; the word "uniform" is preferred) |
| R30 | C-14(b) | Density not included in a "prove that" (very few full marks) |
| R31 | C-14(b) | Errors setting up or evaluating the integrals (most common) |
| R32 | C-14(c)(i) | 27° |
| R33 | C-14(c)(i) | Nearest-degree instruction not followed |
| R34 | C-14(c)(ii) | Friction and normal reaction written but not used correctly |
| R35 | C-14(c)(ii) | tan 63° used instead of the value of tan carried from (c)(i) |
| R36 | C-14(c)(ii) | Concluding μ ≥ 2 |

## 5. Printed defects and points to watch

| Where | What is printed | What it should be | Effect |
|---|---|---|---|
| C-8 report (Cm p15) | 28 cm is the distance "from A" | From **B** (from A it is 12 cm) | Would mislead an explanation of the distractor; the answer 8 cm is unaffected |
| C-12 question (C p7) | Rod's uniformity not stated | "uniform rod" | Answer not determined without it; the scheme therefore also permits 2.5 m "without incorrect working". Do not reuse unchanged |
| C-9 question (C p4) | Blocks not stated uniform | Uniform blocks | 10.8 cm assumes each block's centre of mass is at its centre (J) |
| C-4 report (Cm p14) | "Part (d)" | Part (c) | Label only |
| C-4 report (Cm p14) | "4κ" (Greek kappa) | 4k | Typography |
| C-5 report (Cm p14) | Good responses "but not as many for the other multiple choice questions" | Evidently "not as many as for the other ..." (J) | The comparison is unclear; the two wrong answers are clear |
| C-9(b)(iii) scheme (Cm p7) | A stray "=" after "20 ×" | 20 × g(6 + 0.75m)/√3 | Typography |
| C-7 scheme (Cm p5) | A stray y in "256/15 πρy x̄" | 256/15 πρ x̄ | Typography; next line is correct |
| C-13 scheme (Cm p9) | "equations in a and one force" | α | Typography |
| C-16 scheme (Cm p13) | Italic p for density in several lines | ρ | Typography |
| C-1 question (C p1) | "centre of the mass" | centre of mass | None |
| C-2, C-5 questions (C pp1–2) | No unit for coordinates | metres (C-5 options are in N m) | None on the number (J) |

Not defects, but the drawings are not to scale (J, measured on the images): C-9 Figure 2 draws the rod at about 53° to the horizontal, not 60°; C-13 draws α at about 24°, which does not satisfy the printed equation; C-14 has unequal scales on the two axes.

## 6. What each exam figure shows

| Figure | Content |
|---|---|
| C-1 (C p1) | Axes with origin O; three equal squares outlined: two side by side on the x-axis from O, one stacked on the right-hand one. No dimensions |
| C-6 (C p3) | Rectangle ABCD (A top left, clockwise), arrows labelled 20 cm (length) and 8 cm (width); a shaded disc inside at the left, touching AB, AD and CD |
| C-7 (C p3) | First-quadrant shaded region under the parabola from the y-axis to the x-axis; unlabelled ticks, four above O on the y-axis and two along the x-axis |
| C-9 Figure 1 (C p4) | Large square with A top left, F bottom left, E bottom right; small square with top corners C and D on the large square's top edge at the right-hand end, D directly above E; B is the small square's bottom-left corner, on the top edge from A |
| C-9 Figure 2 (C p5) | Vertical wall at left, horizontal surface; the composite body stands a little way from the wall with F on the wall side; a rod runs from B up and left to the wall, with a dot (the particle) near its top. The 60° angle and 75 cm are not marked |
| C-10 (C p6) | Horizontal rod marked 20 cm with right-angle marks at both ends; 7 N upwards at the left end, 7 N downwards at the right end (a clockwise couple) |
| C-11 (C p6) | Shaded region under an increasing curve from x = 0 (small non-zero height) to a vertical edge at the right; axes only, no numbers |
| C-12 (C p7) | Horizontal line AB with a dot at each end, labelled 5 kg (A) and 3 kg (B) |
| C-13 (C p8) | Ground line, vertical wall with a height arrow 1.5 metres, ladder rising from the ground at angle α, passing over the wall top and continuing beyond it |
| C-14 (C p8) | Shaded right-angled triangle on the axes with the right angle at O, a short vertical side and a longer side along the x-axis |
| C-15 (C p9) | Horizontal line AB with a dot P near B and a double arrow 0.3 m from P to B. Supports are not drawn |

C-2, C-3, C-4, C-5, C-8 and C-16 have no figure. The schemes add two force diagrams: C-9(b)(ii) (Cm p6: forces on the rod, wall force P at the top, R upwards and S towards the wall at the foot, weights 12g and mg) and C-13 (Cm p9: R and F₁ at the foot, 20g, S normal to the ladder and F₂ along it at the wall top).

## 7. Limits

- Read: spec.pdf pp 1–2, C.pdf pp 1–9, Cm.pdf pp 1–15, all as images, with higher-resolution crops of the C-9 and C-10 figures and of the doubtful print in Cm. The OCR files were not used.
- The ME folder has no AS specification page (the AS absence of ME was confirmed at synthesis from AS pages in other topic folders, §1). The formulae booklet that the reports mention was not supplied, so its contents are reported only as the reports describe them.
- Paper sitting (year) is not printed on C or Cm, so no entry is dated here. Since AS has no ME section (§1), the entries are read as A-level questions (J).
- Not compared with L1, L2 or the textbooks for repeats.
