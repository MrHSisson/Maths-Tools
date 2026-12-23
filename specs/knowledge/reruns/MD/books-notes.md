# MD rerun — textbook notes (circular motion)

Status: built by Claude (agent `md-books`, Sonnet 5.6) on 22 Dec 2026 from page images of the three textbook series. Self-checked only; **not an independent approval**. Case tables: [cases.md](cases.md). Exam papers, mark schemes and reports are not covered here. "(J)" marks this agent's own judgement. Wording is this agent's own.

**Locators**: `C4 p` / `C7 p` = page of the Cambridge chapter PDF; `H p` = Hodder printed page (ch. 7: PDF page = printed − 154, with H7b PDF page = printed − 171; ch. 12: PDF page = printed − 288); `O p` = Oxford printed page (ch. 9: PDF page = printed − 260; ch. 24: PDF page = printed − 752).

## Cambridge chapter 4 "Circular motion 1"

### Start and sequence
Aims and five prerequisite questions (p1) → angle turned per unit time, one example (p2) → §1 linear against angular speed: ω = dθ/dt, v = rω, "Work it out" 4.1, Ex 4A (p3–6) → §2 acceleration: resultant force needed, position vector and a = −ω²r (A level), a = vω = rω² = v²/r, centripetal force, Ex 4B (p7–13) → §3 (all A level) horizontal circles in 3D: conical pendulum, two rods, linked particles, Ex 4C (p14–21) → checklist (p21–22) → Mixed practice 4 (p23–28). The chapter covers horizontal circles only, at constant speed (p1); vertical circles are in chapter 7.

### Vocabulary and notation
angular speed ω (also θ̇), rad s⁻¹; linear speed = tangential speed v; "velocity vector", "acceleration vector"; centripetal force; conical pendulum; "light inextensible string", "light rod", "in tension or compression"; "on the point of moving (outwards) at a tangent"; revolutions per minute (rev min⁻¹).

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Text | dθ/dt = ω; s = rθ | θ in radians, anticlockwise from a fixed radius | C4 p3 |
| KP4.1 | v = rω | circle of radius r, constant ω | C4 p3 |
| Tip | ω = θ̇, so v = rθ̇ | — | C4 p3 |
| Text | r = (r cos ωt, r sin ωt); a = −ω²r, towards the centre (stated; derivation left to 4B Q10) | constant ω; A level | C4 p7, p12–13 |
| Tip | vectors are examined only at A level | — | C4 p7 |
| Text | acceleration formula printed `a = vω` | — | C4 p7 |
| KP4.2 | acceleration vω, rω² or v²/r, towards the centre | constant ω | C4 p9 |
| Tip | acceleration also written rθ̈ (defect C4-9) | — | C4 p9 |
| Text | the resultant force towards the centre is "often referred to as" centripetal force; F = ma applies | — | C4 p9 |
| Note | AS needs KP4.2; A level also needs the vector notation | — | C4 p9 |
| KP4.3 | resolve parallel and perpendicular to the plane of the circle; perpendicular forces sum to zero; resultant to the centre = mrω² | horizontal circle; A level | C4 p14 |
| Checklist | v = rω; a = vω, rω², v²/r to the centre; (A) the KP4.3 method | — | C4 p21–22 |

Not stated in this chapter: T = 2π/ω as a formula (worked from first principles, C4 p4), friction law (assumed from A-level mathematics; the p11 Rewind box carries the "A" badge), Hooke's law (MP4-20 is flagged to chapter 5, p27).

### Printed warnings and tips
Draw a diagram first (C4 p2). Keep units consistent: angular speed, linear speed, distance and time (C4 p4); mass in kg (C4 p14). The force in F = ma is the resultant horizontal force towards the centre (C4 p12). A rod whose calculated tension is negative is in compression (C4 p17).

### Level labels
"A" badge and side bar mark A-level-only material: the coefficient-of-friction Rewind box (p11), the position-vector work (p7–9), Ex 4B Q6–10 (Q6–9 use μ), all of §3 and Ex 4C, and Mixed practice Q3, Q5, Q10–17, Q21, Q22. The opener says AS covers horizontal circles at constant speed, linear and angular speed, acceleration and forces; A level adds vector velocity and 3D problems (p1). Past AQA questions in Mixed practice carry year tags: Q18 2012, Q19 2012, Q20 2010, Q21 2009, Q22 2006 (p26–28; the book's claim; the questions match Legacy 1 entries (catalogues §6.1), original papers not checked).

### Representations
Plan view of a circle with radius, angle, v (tangent) and a (to centre); side view of a conical pendulum with an elliptical path; two-rod and string triangles with lengths or angles; table-with-hole perspective drawing; running track with dimensions; cone with apex down; bend drawn in plan; position vectors in column form.

### Where the chapter starts for a learner (J)
Arc length s = rθ and radians, F = ma and resolving, kinematics by differentiation; the book lists arc length, column vectors, trigonometry, calculus of motion and radians as prerequisites (p1).

### Printed defects
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| C4-1 | WE4.4c, p8–9 | acceleration (−2π cos πt, −2π sin πt), F = 5 × 2 × π = 31 N | (−2π² cos πt, −2π² sin πt), F = 10π² = 98.7 N | the model answer is wrong by a factor π |
| C4-2 | Ex 4B Q1 stem, p10 | ω in "rad⁻¹" | rad s⁻¹ | unit error |
| C4-3 | Ex 4B Q3, p11 | greatest speed without "moving outwards tangentially from the centre" | leaving the circular path (it would move along a tangent) | confused physics wording |
| C4-4 | Ex 4B Q7, p11 | "particle" in the set-up, "marble" in the question | one object | wording |
| C4-5 | WE4.8, p16 | T₂ cos₂ θ | T₂ cos θ | misprint in the horizontal equation |
| C4-6 | Ex 4C Q2d, p19–20 | T = 56 N, 25°, 1.2 m, ω = 16 | data consistent with one mass: vertical gives 5.18 kg, horizontal (T = mlω²) 0.182 kg | impossible question |
| C4-7 | Mixed Q11, p24 | t "in hours" with position in metres and force asked | seconds | force and speed units are nonsense as printed |
| C4-8 | Mixed Q14, p25 | "sting" | string | typo |
| C4-9 | Tip, p9 | acceleration "rθ̈", a = rθ̈ | rθ̇² is the radial acceleration; rθ̈ is the tangential one and is zero at constant ω (J) | a learner would take rθ̈ for v²/r |
| C4-10 | text, p8 | v = ω/r | ω = v/r | wrong formula in the derivation |
| C4-11 | text, p7–8 | `a = vw`, `w = v/r` | ω | letter w for ω |
| C4-12 | WE4.4a, p8 | general circle (x − a)² + (y + b)² = r² | (x − a)² + (y − b)² = r² (or name the centre (a, −b)) | sign confusion (J) |
| C4-13 | Ex 4B Q9d, p12 | "more expensive that asphalt" | than | typo |

## Cambridge chapter 7 "Circular motion 2"

### Start and sequence
Aims (the whole chapter is A level only) and four prerequisite questions (p1) → variable speed: the vertical circle (p2) → §1 conservation of mechanical energy, then F = ma radially; string, rod, bead and bowl (p3–13, Ex 7A p11–13) → §2 leaving a circular path: hemisphere, slack string, projectile after (p14–22, Ex 7B p19–22) → checklist (p23) → Mixed practice 7 (p24–29).

### Vocabulary and notation
variable speed; vertical circle; "radial acceleration", "radial direction", "tangential direction"; zero level for gravitational potential energy; "complete (full) circle"; "string goes slack / stays taut"; "loses contact"; "leaves the surface"; projectile; "smooth bead threaded on a wire"; θ from the downward vertical for strings, from the upward vertical for hemispheres and the rod example.

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| KP7.1 | conservation of mechanical energy gives the speed at any point of a vertical circular orbit | — | C7 p3 |
| Text | radial acceleration v²/r towards the centre; find speed by energy, then F = ma | — | C7 p6 |
| Text | there is also a tangential component of acceleration, "not included here" (also p8 diagram note) | — | C7 p6, p8–9 |
| KP7.2 | resultant radial force and Newton's second law at a known speed | — | C7 p8 |
| KP7.3 | string: complete circles need tension greater than zero at the highest point | light inextensible string | C7 p9 |
| KP7.4 | rod: complete circles need speed greater than zero at the highest point | light rod | C7 p11 |
| Tip | the rod condition also holds for a bead on a smooth wire | — | C7 p11 |
| KP7.5 | a particle leaves a surface when the normal reaction is zero | — | C7 p16 |
| Tip | afterwards model it as a projectile under gravity | — | C7 p16 |
| Checklist | energy applies when only weight and a central force act; string: T > 0 throughout; rod: speed > 0 throughout; contact lost when R = 0 | — | C7 p23 |

The boundary results u² ≥ 5gr (string) and u² > 4gr (rod) are **not** printed as formulae; each is derived in the worked examples (p9, p11). The book writes strict inequalities (T > 0 at the top, p9).

### Printed warnings and tips
State the zero level of potential energy (p3–5). Only the positive root is wanted for a speed (p4). Another zero level can be used (tip, p6). Choose accuracy to match the data (p8). Unlike a string, a rod cannot go slack (margin, p10).

### Level labels
Whole chapter A level (p1). AQA year tags in Mixed practice: Q11 2009, Q12 2012, Q13 2012, Q14 2006, Q15 2010, Q16 2008, Q17 2011 (p26–29; the book's claim).

### Representations
Vertical circle with initial and final positions and a height arrow (p2); radial arrows v²/r (p6); force diagrams with T, mg and θ; hemisphere and cylinder cross-sections; bent wire profile; track arcs ending above the ground (Ex 7B Q3–6); two-arc chute.

### Where the chapter starts for a learner (J)
Needs chapter 1 energy, chapter 4 v = rω and v²/r, projectiles and resolving on a slope (p1).

### Printed defects
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| C7-1 | WE7.4a, p9 | energy at P "1.2(1 − cos θ) + 0.1u²" | 0.12g(1 − cos θ) + 0.1u² (≈ 1.18) | 0.12g evaluated and rounded to 1.2 in one line; the next line is back in g |
| C7-2 | WE7.5b margin, p10–11 | highest point is where the angle with the **downward** vertical is 0° | upward vertical | contradicts the example's own θ |
| C7-3 | WIO7.1, p11 | string hangs taut "at position O" | position A (O is the fixed point) | confusing stem |
| C7-4 | Ex 7A Q1a(ii), p11 | speed asked at AOP = 110° with r = 3, u = 9 | string goes slack at 104.6° | impossible case |
| C7-5 | WE7.6a gloss, p15 | "8mg(1 − cos θ) is the speed squared" | 8g(1 − cos θ) | wrong gloss |
| C7-6 | WE7.6d, p16 | s = u cos θ + t | u cos θ × t | misprint |
| C7-7 | WE7.7b, p17 | vertical speed √(2gl(1 − cos θ)) sin θ | √(2gl(1 + cos θ)) sin θ | wrong formula (the numbers after it are right) |
| C7-8 | WE7.7b, p18 | 5l/3 + 5l/27 = 49l/27 | 50l/27 | wrong final answer |
| C7-9 | Ex 7B Q1a(ii), p19 | speed on the surface at 22° with u = 5, r = 1.3 | u² = 25 > gr = 12.7, the particle leaves at the top | impossible case |
| C7-10 | Mixed Q1, p24 | a "particle" of 750 kg on a rope | about 750 g (J) | unrealistic data |
| C7-11 | WIO7.2 stem, p18 | "normal reaction force on the sphere on the particle" | of the sphere on the particle | wording |
| C7-12 | Ex 7B Q11, p22–23 | O_AB, O_BC, A, B and C all lie on a vertical line | only O_AB, B and O_BC (see the figure) | stem contradicts the figure |

## Hodder chapter 7 "Circular motion 1"

### Start and sequence
Opener with discussion (H p155) → §1 introduction: radians, dot notation, ω = θ̇, v = rω, Example 7.1, Ex 7.1 (p156–159) → radial and tangential components of velocity and acceleration (p159) → §2 constant speed: a = rω² = v²/r, centripetal force, friction on a turntable, conical pendulum (experiment, model, Examples 7.4–7.6 including a table-supported particle and two strings) (p160–166) → banked tracks, labelled **extension, beyond the specification** (p167–170) → Ex 7.2 (p170–174) → key points and learning outcomes (p174). The chapter is uniform motion in horizontal circles only; vertical circles and variable speed are in chapter 12.

### Vocabulary and notation
θ̇ (dot notation, p156), angular velocity or angular speed (signed: anticlockwise positive, p157), ω, rpm; radial and tangential directions and components; angular acceleration θ̈; centripetal (centre-seeking) force (p161); conical pendulum, bob; banked track; lateral thrust (rail) (p169); α is the angle with the downward vertical (p163) or the horizontal (banking, two strings).

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Text | s = rθ, ṡ = rθ̇ | θ in radians, r constant | H p156–157 |
| Text | v = rω | radians per second | H p157 |
| Text | velocity: radial 0, tangential rω; acceleration: radial −rω², tangential rθ̈ | any circular motion; derivation deferred to a mathematical note p315 (not in the file) | H p159 |
| Text | a = rω² = v²/r towards the centre | uniform speed | H p160 |
| Text | a resultant force towards the centre is needed (centripetal) | — | H p161 |
| Text | coin on turntable: F = mrω² ≤ μR | gradual increase | H p161–162 |
| Model | conical pendulum T = mlω², l cos α = g/ω²; mass has no effect; α < 90° | light inextensible string | H p163 |
| Text | banked, no sideways friction: v² = rg tan α; friction up the slope when slow, down when fast | extension | H p168–170 |
| Key points 1–2 | position (r cos θ, r sin θ); components; F = ma radially ±mv²/r = ±mrω² and tangentially mrθ̈ | — | H p174 |

### Printed warnings and notes
Give ω in multiples of π (note, p157); θ must be in radians (p157); match final accuracy to the given data including g (p163, p166); notation and order of terms in F = ma (margin, p164); keep clear when doing the coin activity (p167).

### Level labels
No AS/A-level labels. Banked tracks section is "extension, stretching beyond the specification" (p167). Exercise bars colour-graded green, yellow, red for difficulty (7.1: Q1–6, then Q7–11; 7.2: Q1–4, Q5–13, Q14–15).

### Representations
Circle with arc and angle; rotating disc; radial and tangential component sketches; side view of turntable with forces and acceleration arrow; conical pendulum drawn as a cone; fairground ride and its schematic; two-string triangles with lengths; banked-road and rail cross-sections.

### Where the chapter starts for a learner (J)
From radians (appendix) and differentiation in dot notation; assumes F = ma, friction F ≤ μR and resolving.

### Printed defects
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| H7-1 | Example 7.4, p163–164 | a = 100/40 = 2.5 with r in cm and v in cm/s used as m/s²; N = 23.8 N; lift speed "22.9 cm s⁻¹" | a = 0.025 m/s², N = 29.3 N; lift speed 2.29 m/s | both worked answers wrong (unit mixing) |
| H7-2 | Ex 7.2 Q14, p173 | "C moves with constant angular speed" for particle P | P | wrong letter |
| H7-3 | Ex 7.1 Q6, p158 | CD read at 12 m/s | about 1.2 m/s (J) | unrealistic data |

## Hodder chapter 12 "Circular motion 2"

### Start and sequence
Opener with London Eye discussion (H p289) → §1 variable speed: tangential rθ̈ and radial −rθ̇² (p290) → constant angular acceleration with the straight-line analogy, Example 12.1, Ex 12.1 (p290–293) → vertical circles: radial and tangential equations, energy, rod and bead examples (p293–298) → breakdown of circular motion, Activity 12.1, four motion types (p298–299) → §2 string, inside and outside conditions, Examples 12.4–12.5 (p299–303) → Ex 12.2 (p303–306) → key points and learning outcomes (p307).

### Vocabulary and notation
Tangential and radial components; angular acceleration θ̈ = ω̇ = α (rad s⁻²); ω0; free (unforced) vertical circle; stress in a rod: tension or thrust; slack; "just reaches the top"; complete revolutions; θ from the downward vertical (p294) and α, β from the upward vertical (p299–300).

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Text | tangential rθ̈ (= rω̇), radial −rθ̇² (= −rω²) | circular motion, any speed | H p290 |
| Text | ω = ω0 + αt, θ = ω0t + ½αt², θ = ½(ω0 + ω)t, θ = ωt − ½αt², ω² = ω0² + 2αθ | constant α | H p290–291, KP2 p307 |
| Text | F − mg cos θ = mrθ̇²; −mg sin θ = mrθ̈ | free vertical circle | H p293 |
| Text | d²θ/dt² = −(g/r) sin θ (not solved here) | free vertical circle | H p294, KP3 |
| Text | rθ̇² = u²/r − 2g(1 − cos θ) | energy, from lowest point | H p294 |
| Text | T + mg cos α = mrω²; leaves when T = 0, cos α = rω²/g | string; α from upward vertical | H p299 |
| Text | R in place of T inside a smooth circle | R = 0 leaves | H p300 |
| Text | mg cos β − R = mrω²; leaves when cos β = rω²/g | outside | H p300 |
| Text | ½mr²ω² + mgr(1 + cos α) = ½mu² | u at lowest point | H p300 |
| Text | rod or bead on ring: reaction can act either way, motion possible at any speed in a position | — | H p302 |
| KP4 | string, inside, outside: each can break down | — | H p307 |

### Printed warnings and tips
A threaded bead cannot fall off (hint, p297); keep clear during the string activity (p298); accuracy should suit the data (discussion, p295).

### Level labels
No AS/A-level labels. Exercise bars graded green, yellow, red (12.1: Q1–2, Q3–4, Q5; 12.2: Q1–2, Q3–6, Q7–9). The chapter includes constant angular acceleration (α), which the AQA MD list (spec p22) does not name (J).

### Representations
Force and acceleration sketches with a "cloud" for acceleration; energy zero level through the centre; four-panel picture of motion types (complete, oscillating, leaving, string breaking); ω–t graph asked for; loop-the-loop track; humpback bridge and skier hump cross-sections.

### Where the chapter starts (J)
Uses chapter 7 components, constant-acceleration equations, conservation of energy and F = ma.

### Printed defects
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| H12-1 | Discussion, p302 | "Example 12.5 … angular speed is 3 m s⁻¹" | Example 12.4; 3 rad s⁻¹ | wrong reference and unit |
| H12-2 | p299 | condition to stay in circular motion "ω² ≥ g/r throughout" | condition for complete circles (needed at the top); an oscillating particle stays on the circle with smaller ω | overstated condition |
| H12-3 | p294 | energy applies as there is "no force in the tangential direction" | the weight has a tangential component; the radial force does no work | wrong justification (contradicts p293) |
| H12-4 | p289 vs p158 | London Eye diameter 120 m / 135 m | one value | inconsistency only |

## Oxford chapter 9 "Circular motion 1"

### Start and sequence
Opener with orientation box (O p261): needs equations of motion (Maths ch 7), teaches circular-motion equations and horizontal motion, leads to ch 24. §9.1 Kinematics: Fluency (arc, ω, v, T, derivation of a, Example 1, Ex 9.1A), Reasoning (centripetal force, strategy, Example 2, Ex 9.1B) p262–265 → §9.2 Horizontal circular motion: Fluency (friction on a bend, Example 1, Ex 9.2A), Reasoning (strategy, elastic string Example 2, Ex 9.2B) p266–269 → summary and review, exploration, assessment p270–274.

### Vocabulary and notation
Point mass P, linear velocity, angular velocity or angular speed ω, radians per second, rpm, time period T, angular displacement, centripetal force, "on the point of moving", "total reaction" (bead on hoop), stresses in a rod, modulus of elasticity λ.

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Text | s = rθ; ω = dθ/dt; v = rω; T = 2π/ω | θ in radians, constant speed | O p262 (Key point) |
| Text | derivation: change of velocity along PO ≈ vδθ, a = v dθ/dt = v²/r = rω² | small angle | O p262 |
| Key point | speed rω along tangent, acceleration rω² = v²/r towards centre | constant ω | O p263 |
| Key point | centripetal force = mrω² = mv²/r | towards centre | O p264 |
| Strategy | draw all forces; equation of motion towards centre | — | O p264 |
| Text | weight does not contribute to horizontal centripetal force | horizontal plane | O p266 |
| Example 1(b) | F ≤ μR gives v² ≤ μrg | μ flagged as A level topic | O p267 |
| Strategy | also write other equations and solve simultaneously | — | O p268 |
| Summary | s = rθ, v = rω, T = 2π/ω, units, no tangential or angular acceleration at constant v, a = rω² = v²/r, centripetal force | constant speed | O p270 |

### Printed warnings and tips
Radius in metres; each revolution is 2π radians (O p263 margin); vertical forces do not contribute to the centripetal force (O p264, p266, p268).

### Level labels
"Full A Level" on friction with μ (Example 1b and its margin notes, p266–267), Ex 9.2B Q3, Q7–11 (Q11 is gravitation), Review Q15–16 and Assessment Q10–15. Elastic-string work (Example 9.2-2, Ex 9.2B Q1, 2, 5; Review 11–12; Assessment 3, 8) carries no A-level label; in the AQA list Hooke's law is MC4 and elastic energy MC6, both under MC, not MD (J). Sections split "Fluency and skills" and "Reasoning and problem-solving". Exploration page headed "Going beyond the exams".

### Representations
Circle with P, v and θ; small-angle vector sketch; bike wheel; table-top side view with R, T, weight; car cross-section with R, F and a = v²/r; bead-hole diagram.

### Where the chapter starts (J)
Equations of motion and F = ma; friction as a given force appears from §9.1 (p264; Ex 9.1B Q5–6, p265); the coefficient of friction first appears in Example 9.2-1(b) (p267).

### Printed defects
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| O9-1 | Ex 9.2A Q3, p267 | g = 9.8 m s⁻¹ | m s⁻² | wrong unit |
| O9-2 | margin, p262 | sin δθ = δθ | ≈ | equality for an approximation |
| O9-3 | Ex 9.2A Q6, p267 | stresses in the three parts "3:5:6" | with OP, PQ, QR listed in that order the ratio is 6:5:3 | order ambiguous |
| O9-4 | Ex 9.2B Q4, p269 | asks why rim tension does not affect spoke tension | a tensioned rim would pull the masses inward; answer needs the rim to carry no tension (J) | premise not justified |
| O9-5 | Ex 9.1A Q3, p263 | hand lengths given without saying which hand | state hour 2.7 m, minute 4.2 m | needs an assumption |

## Oxford chapter 24 "Circular motion 2"

### Start and sequence
Opener (velodrome, road and rail) and orientation box: needs ch 9 (O p753) → §24.1 "Kinematics of circular motion 2": recap key point, position/velocity/acceleration vectors and a = −ω²r, Example 1, Ex 24.1A (p754–756) → horizontal-circle strategy, banked bends smooth and with friction, Examples 2–3, Ex 24.1B (p756–759) → §24.2 conical pendulum, Example 1, Ex 24.2A, two strings/rods, Examples 2–3, Ex 24.2B (p760–763) → §24.3 vertical circles: components, energy plus radial equation, Example 1, Ex 24.3A, breakdown cases, rod and string completion, leaving a sphere, projectile after, Ex 24.3B (p764–771) → summary, review, exploration, assessment (p772–778).

### Vocabulary and notation
Position vector r, i and j; centripetal force; time period; conical pendulum, bob, "hollow vertical cone"; banked at an angle, side-slip, side-thrust, flanges; lean angle of a motorcycle; semi-vertical angle; governor; radial and tangential components, θ̇ and θ̈ as shorthand; energy equation; "complete circle", "string goes slack", "leaves the sphere".

### Formulae, definitions and key points
| Ref | Content | Condition | Page |
|---|---|---|---|
| Key point | v = rω, a = rω² = v²/r, F = mrω² = mv²/r, T = 2π/ω | constant ω | O p754 |
| Text | r = r cos ωt i + r sin ωt j; a = −ω²r; F = −mω²r | constant ω | O p754–755 |
| Strategy | draw forces; equation of motion to the centre; other equations | horizontal circle | O p756, p761 |
| Eg 24.1-2 | smooth banked bend: tan θ = v²/(rg); faster skids up, slower down | no friction | O p757 |
| Eg 24.1-3 | with friction: resolve along and perpendicular to the slope; F ≤ μR | — | O p757–758 |
| Margin | smooth ring on a string: the two tensions are equal and the ring finds its own position | — | O p761 |
| Key point | vertical circle: radial component rω² = rθ̇² = v²/r; use F = ma radially and energy | — | O p764 |
| Text | tangential component dv/dt = rθ̈ exists but "on this course" is not needed | — | O p764 |
| Text | rod: oscillates or goes round; string: falls inside when T = 0; surface: leaves when R = 0 | — | O p766 |
| Eg 24.3-2/3 | rod: u² ≥ 4gr; string: u² ≥ 5gr (equality allowed) | from the lowest point | O p767 |
| Strategy | diagram; state the condition for completing or breaking; energy and N2L | vertical circle | O p766 |
| Summary | constant and variable speed relations; conical pendulum; energy either as total or gains and losses | — | O p772 |

### Printed warnings and tips
Finding a height as r(1 − cos θ) is common (O p765 margin); energy is conserved as there is no friction or other external force doing work (p765); state the correct condition for completing a circle or breaking away (p769).

### Level labels
No "Full A Level" or AS labels seen on p753–778. Exercises split "Fluency and skills" and "Reasoning and problem-solving"; assessment carries marks.

### Representations
Unit-vector axes; banked car with R, mg and acceleration arrow; leaning motorcycle with moments; conical pendulum with elliptical path; two-string and rod linkage diagrams; vertical circle with energy changes marked round it; six path diagrams for classification (p769); bridge, loop, pin-and-string and two-particles-on-cylinder figures.

### Where the chapter starts (J)
Needs ch 9, conservation of energy, projectiles (assessment and Ex 24.3B), friction, elastic strings and impulse (24.3B Q13).

### Printed defects
| ID | Where | Printed | Should be | Effect |
|---|---|---|---|---|
| O24-1 | Eg 24.1-2, p757 | safe speed 10.1 m/s = 36.6 km/h | 10.18 m/s → 10.2 m/s = 36.7 km/h | rounding |
| O24-2 | Eg 24.3-5, p769 | BD = 2.20 m | 2.19 m (intermediate rounding) | rounding |
| O24-3 | p764 against Assessment Q17, p777 | tangential component "not needed" on this course | Q17 asks for the resultant acceleration, which needs it | internal conflict |
| O24-4 | Eg 24.3-2/3, p767 | equality allowed at the threshold for a complete circle (rod: v ≥ 0, u² ≥ 4gr) | at u² = 4gr a rod particle stops at the top; strict inequality for going round (J) | differs from Cambridge |
| O24-5 | Ex 24.3B Q1 d and e, p769–770 | two descriptions "topmost point of a solid, smooth sphere" and "of a smooth sphere" | say inside or outside | matching not determined |

## Conflicts and differences between the books

| # | Matter | Cambridge | Hodder | Oxford |
|---|---|---|---|---|
| 1 | Banked tracks | one A-level mixed question (C4 MP4-13, p25) | taught, labelled "extension, beyond the specification" (H p167) | taught and examined with no level label (O p757–759, p775–776) |
| 2 | Tangential acceleration | mentioned, "not included" (C7 p6) | taught, with constant angular acceleration equations (H p290–293); Cambridge also refers to a proof of the angular equations in pages not supplied (C4 p9) | said not needed (O p764), yet one question needs it (O p777) |
| 3 | Condition to go right round | strict: T > 0 (string), speed > 0 (rod) (C7 p9, p11) in the key points and examples; exercise questions still ask for a least u at the boundary (C7 p13 Q7, p28 Q16) | ω² ≥ g/r stated for staying on the circle (H p299, H12-2) | ≥ at the threshold (O p767) |
| 4 | Level of μ friction | marked A level (badge on the p11 box; Ex 4B Q6–9; Mixed Q5, p23); the reprinted past question Mixed Q18 (p26) is unbadged | used with no level label (H p161) | stated to be an A level topic (O p267) |
| 5 | Vector treatment | A level only (C4 p7) | components only, derivation in an appendix not supplied (H p159) | ch 24 section and exercises (O p754–756) |
| 6 | Acceleration notation | vω, rω², v²/r | rω², v²/r, rθ̇² and rθ̈ | rω², v²/r |
| 7 | g | 9.8, 10 in places | 9.8, 10 in Ex 7.2 Q15 | 9.8, 9.81 in Eg 24.2-2 |
| 8 | Elastic strings in circular motion | one mixed question flagged to another chapter (C4 MP4-20) | none seen | used freely in ch 9 and ch 24 |

For the main author (J): the AQA MD list in the supplied spec extract (p22) names constant speed, angular speed, the three acceleration formulae, vectors, conical pendulum with one or two strings and vertical circles. It does not name banked tracks, friction, tangential or angular acceleration, or elastic strings. Whether each is in scope for MD (or arrives through other topics) needs the paper record.

## Coverage

| File | Printed pages | Pages viewed | Worked examples | Exercise and assessment questions | Case rows |
|---|---|---|---|---|---|
| C4.pdf | chapter pages 1–28 | 28 of 28 (p28 is only a tag) | 9, plus 1 Work it out | 47 (4A 7, 4B 10, 4C 8, Mixed 22) | 86 |
| C7.pdf | chapter pages 1–29 | 29 of 29 | 7, plus 2 Work it out | 38 (7A 10, 7B 11, Mixed 17) | 80 |
| H7a.pdf + H7b.pdf | 155–174 | 20 of 20 | 8 | 26 (7.1 11, 7.2 15) | 54 |
| H12.pdf | 289–307 | 19 of 19 | 5 | 14 (12.1 5, 12.2 9) | 52 |
| O9.pdf | 261–274 | 14 of 14 | 4 | 65 (9.1A 8, 9.1B 8, 9.2A 7, 9.2B 11, Review 16, Assessment 15) | 79 |
| O24.pdf | 753–778 | 26 of 26 | 11 | 100 (24.1A 6, 24.1B 14, 24.2A 6, 24.2B 12, 24.3A 5, 24.3B 13, Review 15, Assessment 29) | 145 |

Totals: 136 of 136 pages viewed; 44 worked examples and 3 Work it outs; 290 numbered questions; 496 case rows (rows include parts, activities, openers, discussion points, theory and investigation entries). Question numbers in the tables were checked by script for gaps in every exercise.

## Not verified

- No publisher answers were supplied; every answer in [cases.md](cases.md) is this agent's own and has had no second check. Numerical answers were checked with scripts; proofs and "explain" answers were checked by hand only.
- The AQA year tags printed in the Cambridge mixed practice were not checked against original papers; the matching Legacy 1 entries are listed in catalogues §6.1.
- The Hodder derivation note referred to on p159 (p315) is not in the files; the Cambridge "Focus on" pages are not in the files.
- Given data that is unrealistic or ambiguous is noted in the defect tables only where seen; no systematic realism check was made.
- Earlier records in `specs/knowledge/mechanics/` were not used or changed.
