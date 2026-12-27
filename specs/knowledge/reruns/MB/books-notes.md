# MB rerun — textbook notes (momentum and collisions)

Status: built by Claude (agent `mb-books`, Sonnet 5.6) on 22 Dec 2026 from page images of the three textbook series. Self-checked only; **not an independent approval**. Case tables: [cases.md](cases.md). Exam papers, mark schemes and reports are not covered here. "(J)" marks this agent's own judgement. Wording is this agent's own.

**Locators**: `C3 p` = Cambridge chapter 3 PDF page (p32–37 = `C3b.pdf` p1–6); `C6 p` = Cambridge chapter 6 PDF page; `H6 p` = Hodder printed page (PDF page = printed − 119); `O p` = Oxford printed page.

## Coverage

| Series | Files | Pages viewed | Unread |
|---|---|---|---|
| Cambridge ch. 3 "Momentum and collisions 1" | C3a.pdf (31), C3b.pdf (6) | 37 of 37 | none |
| Cambridge ch. 6 "Momentum and collisions 2" | C6.pdf (18) | 18 of 18 | none |
| Hodder ch. 6 "Impulse and momentum" | H6a.pdf (17), H6b.pdf (17), H6c.pdf (1) | 35 of 35 (printed p120–154) | none |
| Oxford ch. 8 "Momentum" | O.pdf (25) | 25 of 25 (printed p235–250 and 252–260) | **printed p251 is not in the file** |

**Oxford p251 (confirmed missing).** PDF page 16 is printed p250 and ends with Example 4; PDF page 17 is printed p252 and opens Exercise 8.3B. What p251 holds is unknown (Example 4 is complete on p250 and Exercise 8.3B opens on p252); nothing here rests on it.

The whole set is 115 pages. Some pages were first viewed at low resolution; tables, figures and suspected misprints used below were re-rendered larger where the reading depended on them.

## Counts (recounted from the rows of cases.md and the books)

| | Cambridge 3 | Cambridge 6 | Hodder 6 | Oxford 8 | Total |
|---|---|---|---|---|---|
| Worked examples | 22 | 7 | 15 | 12 visible | 56 |
| Exercise, mixed, review and assessment questions | 61 (3A 18, 3B 12, 3C 17, mixed 14) | 30 (6A 10, 6B 11, mixed 9) | 57 (6.1 10, 6.2 10, 6.3 13, 6.4 13, 6.5 11) | 117 (8.1A 11, 8.1B 19, 8.2A 7, 8.2B 13, 8.3A 6, 8.3B 20, review 15, assessment 26) | 265 |
| Rows in cases.md (parts, prerequisite checks and activities included) | 99 | 52 | 91 | 148 | 390 |

Also: Cambridge "Work it out" 3.1 (one activity); prerequisite checks C3 5 and C6 6 (in T0, not MB cases). Every question number in every exercise above has at least one row (checked by script on the row IDs; the script does not check that every *part* has its own mention).

**Answers.** The rows' answers are this agent's own working; the books' answer pages were not supplied. A script checked a subset: most two-body collision pairs, the force integrals, the wall-impact resolutions, Hodder 6.4-9 and 6.5 sphere cases, Cambridge mixed 3 Q14 and Hodder 6.5 Q11. The remaining rows are hand working only.

## Cambridge (chapters 3 and 6)

### Start and sequence
- Ch. 3: aims and five prerequisite questions (p1) → intro (p1–2) → §1 momentum and impulse (p3–11: momentum, constant-force impulse, vectors, variable force, Ex 3A p10–11) → §2 collisions and conservation (p12–20: law, coalescing, several collisions, KE change, modelling note, Ex 3B) → §3 restitution and kinetic energy (p21–33: Newton's experimental law, fixed objects, range of e and further collisions, Ex 3C p31–33) → checklist (p33) → Mixed practice 3 (p34–37).
- Ch. 6: aims and six prerequisite questions (p1) → §1 variable force and vector notation (p3–5, Ex 6A) → §2 oblique impacts and the impulse–momentum triangle (p6–14, Ex 6B p12–14) → checklist (p14) → Mixed practice 6 (p15–18).
- The first collision idea comes after impulse: conservation is derived from Newton's third law (C3 p12).

### Vocabulary and notation
momentum; impulse `I`; `u`, `v`, `m1`, `m2`; "principle of conservation of linear momentum"; "coalesce"; "coefficient of restitution" `e`; "Newton's experimental law"; "perfectly elastic", "perfectly inelastic"; "oblique" impact; "impulse–momentum triangle"; units N s and kg m s⁻¹; vectors in i, j and column form.

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| KP3.1 | momentum = mv, units kg m s⁻¹ | — | C3 p3 |
| KP3.2 | I = Ft = mv − mu, units N s; N s and kg m s⁻¹ equivalent | constant force | C3 p4 |
| KP3.3 | I = ∫ from t1 to t2 of F dt | variable force, t1 ≤ t ≤ t2 | C3 p8 |
| KP3.4 | m1u1 + m2u2 = m1v1 + m2v2 | no external forces (free to move) | C3 p12 |
| KP3.5 | (v2 − v1)/(u1 − u2) = e, 0 ≤ e ≤ 1 | direct impact | C3 p21–22 |
| Text | e = 1 keeps total KE; coalescing gives e = 0; otherwise KE falls | direct impact | C3 p21–22 |
| KP3.6 | v = −eu for a fixed object struck at right angles | momentum not conserved | C3 p25–26 |
| Text | impulse on the particle from the wall has size mu(1 + e) | direct wall impact | C3 p26 |
| KP6.1 | wall parallel to i: ai + bj becomes ai − eb j | smooth flat surface | C6 p6 |
| Text | impulse–momentum triangle: mu + I = mv | any impulse | C6 p7–8 |
| Text | component method for a smooth wall; triangle when the impulse is not normal to a surface | — | C6 p8 |
| Checklist | impulse normal to surface; parallel velocity unchanged; normal component × (−e) | smooth flat surface | C6 p14 |

### Printed warnings and tips
Draw a diagram and state the positive direction; convert to kg, m, s (C3 p4). Velocity and impulse are vectors: show direction by sign (C3 p5–6). When reading a second time interval from a graph it is safer to restart from the beginning (C3 p8–9). Modelling: spheres smooth, not spinning, impulse along the line of centres unless told otherwise (C3 p18). Learn Newton's law and watch order and signs (C3 p23). Momentum is not conserved against a fixed wall (C3 p25, because the fixed object is not free to move; repeated in the margin on p27). A second collision needs the bodies approaching or the rear one faster (C3 p29–30). Usually best to take "away from the wall" as positive (C6 p9).

### Level labels
An **A** badge marks A-Level-only material. In ch. 6 it starts at speed-and-angle wall impacts (WE6.3, p6) and covers WE6.3–6.7, Ex 6B Q3–11 and mixed Q3 and Q7. Wall-parallel-to-i impacts in vector form (WE6.2, 6B Q1–2) carry **no** badge. Mixed Q9 (a perpendicular impulse then a wall) has no badge. No badge was seen in ch. 3. Mixed-practice questions carry AQA year tags: ch. 3 Q3 2013, Q4 2011, Q5 2012, Q6 2010, Q7 2014, Q8 2013, Q9 2015, Q10 2013, Q11 2010, Q12 2014; ch. 6 Q3 2010, Q4 2011, Q5 2013, Q6 2011, Q7 2012, Q8 2012, Q9 2015. These tags are the book's claim; they were not matched to papers here.

### Representations
Before/after diagrams with arrows and a positive direction; force–time graphs (area, rectangle, trapezium, curve); vector diagrams and impulse–momentum triangles; wall diagrams with angles measured to the wall; snooker-table and cushion figures; multiple-choice and "work it out" comparison tables.

### Where the chapter starts for a learner (J)
Ch. 3 assumes F = ma, suvat, KE and simultaneous equations; ch. 6 assumes ch. 3, vector components and definite integration.

## Hodder (chapter 6)

### Start and sequence
Opener and discussion (p120) → §1 impulse (p121–125, Ex 6.1) → §2 conservation of momentum, collisions and explosions (p125–131, Ex 6.2) → §3 Newton's law of impact, with a drop experiment, fixed surfaces and direct collisions (p131–138, Ex 6.3) → impulse of a variable force (p139) → §4 impulse and momentum in more than one dimension, including oblique impact on a plane (p139–147, Ex 6.4) → §5 oblique impact of smooth spheres (p147–153, Ex 6.5) → key points (p153–154) and learning outcomes (p154).
Note that variable force is introduced with impulse in Hodder (p123, Ex 6.1 Q9–10) and returned to after restitution (p139); Oxford places it after restitution.

### Vocabulary and notation
impulse `J`; momentum; "impulse–momentum equation"; "average force"; "explosions"; "Newton's law of impact"; speed of approach / separation; `v_a`, `v_s`; "perfectly elastic", "perfectly inelastic", "coalesce"; line of centres; components of velocity; `α`, `β` angles to the plane.

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Text | impulse of a constant force = Ft, a vector along the force; unit N s | constant force | H6 p121 |
| Text | average force = the constant force giving the same impulse over the time | — | H6 p122 |
| Text | ∫0..T F dt = mV − mU ("impulse–momentum equation") | variable force | H6 p123, p139 |
| Law | total momentum constant when there are no external influences | — | H6 p126 |
| Law | speed of separation = e × speed of approach, 0 ≤ e ≤ 1, no units | direct impact | H6 p132 |
| Text | e = 1 perfectly elastic (no energy loss); e = 0 perfectly inelastic (coalesce, greatest loss) | direct impact | H6 p132 |
| Text | fixed surface: v_s = e v_a | surface normal to motion | H6 p132 |
| Text | two bodies: v_B − v_A = e(u_A − u_B), with momentum | u_A > u_B | H6 p133 |
| Text | final momentum = initial momentum + impulse; J = mv − mu | any number of dimensions | H6 p139–140 |
| Text | smooth plane: parallel component unchanged; tan β = e tan α; impulse (1 + e)mU sin α normal to plane; KE loss ½m(1 − e²)U² sin² α | smooth plane; A level only | H6 p142–143 |
| Text | spheres: perpendicular components unchanged; momentum and restitution along the line of centres | smooth spheres; extension | H6 p147–150 |
| Key points 1–9 | Ft; J vector; mv; N s; impulse = change; conservation; e; fixed-plane components and KE loss; sphere equations | — | H6 p153–154 |

### Printed warnings
"Contact time" is needed before a force can be found (p121). Impact does not conserve mechanical energy; gravity's impulse is neglected over a very short contact (p122, p126). Always draw before and after (p126). J the impulse symbol is not J the joule (p127). Ex 6.3 opens by saying diagrams are helpful in collision questions (p135).

### Level labels
"A level only" at oblique impact of a sphere on a plane (p142). §5 oblique spheres is labelled **extension, beyond the specification** (p147); Ex 6.5 belongs to it. Exercise bars are colour-graded for difficulty.

### Representations
Force–time graphs; vehicle and ball before/after pictures; vector triangles (mu, J, mv); component diagrams before and after; force–distance graph (6.3 Q6); photographs for context; snooker geometry figures (6.5 Q11).

## Oxford (chapter 8)

### Start and sequence
Opener and prerequisites (p235) → 8.1 conservation of momentum (p236–241: momentum, impulse, derivation, vectors; Ex 8.1A fluency, strategy, Ex 8.1B reasoning) → 8.2 collisions (p242–247: Newton's experimental law, fixed planes, Ex 8.2A/B) → 8.3 impulses, constant and variable (p248–253, p251 missing) → summary and check table (p254) → review (p254–255) → exploration (p256) → assessment with marks (p257–260).

### Vocabulary and notation
momentum; impulse `I`; "direct collision" (along the common line), "linear" motion; "coalesce"; `e`; "inelastic" (e = 0) and "perfectly elastic" (e = 1); "line of impact", "line of centres"; "smooth fixed plane"; column and i, j vectors; "*" in a diagram marks a collision.

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Key point | momentum = mv; impulse = Ft; Ft = mv − mu; unit N s | constant force | O p236 |
| Key point | total momentum unchanged by collisions | no external forces | O p236 |
| Key point | e = speed of separation / speed of approach = (v2 − v1)/(u1 − u2), 0 ≤ e ≤ 1 | along the line of impact | O p242 |
| Text | smooth fixed plane: u_x = v_x, e = −v_y/u_y for signed components (printed without the minus, defect O-11); momentum not conserved normal to the plane | smooth plane | O p243 |
| Key point | I = ∫0..t F dt = mv − mu, vector | variable force | O p248 |
| Method | water jet: mass per second × speed gives the force | no rebound | O p249 |
| Summary | momentum, conservation, restitution, impulse; "in general 0 < e < 1" | — | O p254 |
| Strategies | diagram before/after; check for external forces; signed momentum equation; add Newton's equation | — | O p239, p245, p250 |

### Printed warnings
Speed of approach is the component along the line of impact (p242). Momentum is not conserved normal to a fixed plane (p243). Strategy boxes ask for a check that no external force acts (p239). Signs in momentum equations (p239).

### Level labels
"Full A Level" shading: 8.1B Q18–19, 8.2B Q12–13, 8.3B Q19–20, review Q13–15. Plane impacts in i, j form (8.2 Example 2, 8.2A Q6–7, 8.3 Example 4, 8.3B Q2–3) and several two-sphere oblique collisions (8.3B Q4–5, Q16–18, assessment Q8) are **not** flagged. Assessment questions carry mark totals.

### Representations
Before / during / after ball diagrams with impulse arrow; collision strips with * marks; force–time graphs on grids (8.3B Q11–12); snooker-table figure (A-14); three-particle string pictures.

## Conflicts and differences between the books

| Point | Cambridge | Hodder | Oxford |
|---|---|---|---|
| Restitution statement | signed velocities (v2 − v1)/(u1 − u2) (C3 p21) | separation = e × approach, in speeds (p132); signed velocities also (p133) | both (p242) |
| e = 0 name | "perfectly inelastic" (C3 p21) | "perfectly inelastic" (p132) | "inelastic" (p242, p254) |
| e range wording | 0 ≤ e ≤ 1, then "other" collisions have 0 < e < 1 | constant between 0 and 1 | 0 ≤ e ≤ 1 (p242), but "in general" 0 < e < 1 in the summary (p254) |
| Impulse symbol | I | J | I |
| Momentum unit | kg m s⁻¹ (N s equivalent) | N s | N s |
| Variable force integral | limits t1 to t2 (C3 p8) | first written with δt, then 0 to T (p139) | 0 to t (p248) |
| Order of teaching | impulse, variable force, conservation, restitution; oblique later | impulse (variable force first, p123), conservation, restitution, variable force again, 2D, spheres | momentum with constant-force impulse and conservation (8.1), restitution (8.2), impulse including variable force (8.3) |
| Oblique wall impacts | A badge for speed-and-angle form only | all "A level only" (p142) | i, j form unflagged; speed-and-angle (review Q13) and inclined-plane (8.2B Q12–13) items flagged |
| Oblique sphere–sphere | not taught | extension beyond specification (p147) | set, not taught on the supplied pages (p251 missing); mostly unflagged |

**Scope note (J).** The AQA extract for MB (spec p21) names vectors in one or two dimensions (MB1), direct collisions and impacts with a fixed smooth surface (MB2), Ft = mv − mu with resolving (MB3) and one-dimensional variable force (MB4). Restitution between two spheres meeting obliquely is not named, which agrees with Hodder's extension label and cuts against Oxford's unflagged sphere items (T13). The main session should settle this from the specification record, not from these books.

## Checks requested by the rerun brief
- **C3 3A Q17–18**: both are variable-force questions (integrate F, one with an unknown constant), so MB4 content sits inside the AS chapter. Neither states the force's direction; it must be taken as along the motion.
- **C6 6A and 6B**: 6A is variable force (graphs and polynomials) plus constant vector force and vector coalescence (Q3–5, Q7); 6B is wall impacts (Q1–6, Q10–11) and non-normal impulses (Q7–9). Only 6B Q3–11 carry the A badge.
- **Oxford 8.3 and its plane exceptions**: 8.3 is not only impulse of a force on one body. It includes fixed-plane impacts (Example 4; 8.3B Q2–3), impulses between colliding or coalescing bodies (8.3B Q1, Q4–5, Q13, Q16–18), strings and a rod (Q14, Q19–20) and a gun (Q15).
- **Exercise 8.3A** has six questions (confirmed).
- **Hodder 6.5** extension label confirmed (p147).

## Printed defects

"Effect" is what a learner or a user of the item would meet. All were seen on the page image.

### Cambridge
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| C3-1 | WIO 3.1, C3 p14–15 | asks which of three after-velocity pairs is possible | none is possible: momentum needs the two speeds to change in opposite senses and the rear body cannot end faster; solution columns are also labelled out of order (2, 1, 3) | a learner is led to pick an impossible set |
| C3-2 | WE3.14b, C3 p17 | KE of P before 3.175m J; loss 1.175m J | 3.125m; 1.125m | wrong final answer |
| C3-2b | WE3.15 text, C3 p18 | right side of the vector momentum equation has m1 twice | second mass m2 | wrong general formula |
| C3-3 | WE3.16, C3 p23 | speeds after of 2.5 and 3.5 for 3m and 2m | data do not conserve momentum (+2m before, −0.5m after) | impossible scenario; its e and KE loss are meaningless |
| C3-4 | WE3.20, C3 p27–28 | margin calls a surd answer "1 s.f." accuracy; says the impulse found is opposite to "the impulse of the ball on the ground" | accuracy note does not fit; should refer to the impulse of the ground on the ball | confusion over Newton's third law |
| C3-5 | WE3.21, C3 p30 | "final velocity of Q is 0.4 m s⁻¹" | 0.42u m s⁻¹ | wrong value and lost u |
| C6-1 | WE6.2, C6 p6 | −5 × 0.75 = −0.375 (stated twice) | −3.75 | wrong answer in the first 2D example |
| C6-2 | Ex 6A Q1d graph, C6 p4 | axis crossing labelled t = 5 | the segment from (3, 4) to (6, −3) crosses at 33/7 | impulse 1.5 or 2.5 N s depending on reading |
| C6-3 | WE6.7, C6 p11 | small axes inset shows i and j swapped against the triangle | consistent axes | direction confusion |
| C6-4 | KP6.1, C6 p6 | calls the vector ai + bj a "speed" | velocity | wording |
| C6-5 | WE6.4, C6 p9 | the initial component diagram draws 10 sin 60° away from the wall; v sin θ is written as −3.5√3, then +3.5√3 is used | component towards the wall; +3.5√3 for the angle as drawn | sign confusion; final answers stand |
| C3-6 | "Did you know?", C3 p9 | rocket equation with no exhaust speed | exhaust speed multiplying dm/m | dimensions do not match; do not reuse |

### Hodder
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| H6-1 | experiment, p132 | step 3 asks for v_a/v_s (impact over rebound) | v_s/v_a, as the text below it uses | experiment yields 1/e |
| H6-2 | p139 | total impulse "∫F δt" | ∫F dt | notation error |
| H6-3 | p143 | KE results cited to Figures 6.31 and 6.32 | 6.30 and 6.31 | wrong cross-reference (J) |
| H6-4 | 6.4 Q3(iii), p145–147 | speed unit printed "m s¹" | m s⁻¹ | typo |
| H6-5 | p148 and p150 | mass or speed subscript A omitted in the sphere equations (V for V_A) | V_A / m_A | symbol confusion |
| H6-6 | key point 8, p153 | v sin β = −eu sin α with β drawn above the surface | +eu sin α for the angle as drawn | sign error in the summary |
| H6-7 | body text p126 and key point 6, p153 | conservation applies to the "magnitude" of momentum in any direction | the component in any direction | misleading wording (J) |
| H6-8 | 6.4 Q12, p145–147 | asks the total time the ball is "moving" | only the bouncing ends; on smooth ground it slides on | ill-posed reading (J) |
| H6-9 | 6.1 Q2(ii), p123 | golf ball of mass 1.5 g | about 45 g (J) | unrealistic data |
| H6-10 | Example 6.15 note, p150 | kinetic energy after with the 3 outside each square and m missing from the result | 3 inside each square; 6.293m | the expression as printed is about 18.9m; the loss 1.71m is right (extension content) |

### Oxford
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| O-1 | 8.1B Q19, p241 | 4 kg at 60° hits 2 kg; A leaves at 90° to the line of centres | data force separation 6 against approach 3, so e = 2 | physically impossible question |
| O-2 | 8.2 Example 2, p243 | v = v_x i + v_x j | v_x i + v_y j | typo in the question |
| O-3 | 8.2 Example 4, p246 | no further collisions for 0 < e < 4/11 | 0 ≤ e ≤ 4/11 | e = 0 and 4/11 also give none (J); assessment Q13(c), the same situation with speeds halved, prints e ≤ 4/11 |
| O-4 | 8.3 Example 4 diagram, p250 | vertical component labelled 4i | 4j | diagram error |
| O-5 | 8.3A Q6, p250 | force given in N s | N | unit error |
| O-6 | 8.2B Q1, p246; Q13, p247 | g = 9.8 (Q13: g = 10) m s⁻¹ | m s⁻² | unit error |
| O-7 | 8.3B Q19, p253 | impulse written x(cos θ i + x sin θ j), velocity v(cos φ i + v sin φ j); show tan φ = ((m+M)/M) tan θ | x(cos θ i + sin θ j), v(…); tan φ = ((m+M)/m) tan θ | the "show that" is false as printed |
| O-8 | 8.3B Q17 and Q18, p253 | line of centres (Q17) and senses of motion (Q18) not fixed | state the line of centres and senses | two readings; Q18's impulse differs between them (J) |
| O-9 | assessment Q15(c), p259 | A must be hit or passed by B before the string can tighten again, with no e for A–B | give e for A–B or change the data | incomplete; final speeds still follow from momentum (J) |
| O-10 | 8.1B Q17, p241; 8.3B Q20, p253 | "coalese"; doubled "the" in 8.1B Q19; equal masses given no symbol but an impulse asked | coalesce; name the mass | typos; answer needs an undeclared m |
| O-11 | §8.2 text, p243 | e = v_y/u_y, with u and v signed column vectors and u pointing into the plane | e = −v_y/u_y (or a ratio of magnitudes) | the signed formula gives a negative e; Example 2 uses the magnitude of u_y |
| O-12 | p236; 8.3B Q17, p253; check table, p254 | t in bold in a = (v − u)/t; i, j vectors called "speed"; question 10 (variable-force impulse) missing from the impulse row and listed under conservation and restitution | t; velocity; question 10 in the impulse row | typos; the table sends a learner to the wrong section |

Unrealistic data (not logic errors, J): 8.3A Q3 gives a 50 g golf ball 960 m/s and a 0.15 kg cricket ball 232 m/s.

## Not verified
- The books' own answer sections (not supplied): no answer here has been compared with a publisher's answer.
- Oxford printed p251.
- AQA year tags in the Cambridge mixed practice against the papers.
- Hodder exercise rows are located by exercise page range, not single page.
- Figure-read values (graph vertices, angles drawn but not labelled) depend on reading the image.
