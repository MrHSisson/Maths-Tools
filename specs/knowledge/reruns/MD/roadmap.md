# MD roadmap: circular motion

A readable route through the topic as the three textbook series and the exam papers present it. Every statement points to [catalogues.md](catalogues.md) (§, MD-S = scope reading, MD-F = formula, MD-C = vertical-circle condition, E = error, F = exam family), to an exam entry (C-n, L1-n, L2-n), to a textbook page (`C4 p`, `C7 p`, `H p`, `O p`), or is marked (J) as my judgement.

**Status.** Built by Claude on 22 Dec 2026, overview first; self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); **not independently approved.** It consolidates what the books and papers contain; it is not a design for any tool.

**Sources consolidated.** Cambridge chapters 4 and 7, Hodder chapters 7 and 12, Oxford chapters 9 and 24 (496 textbook rows in [cases.md](cases.md)); 90 exam entries, 243 part rows, 714 marks: 28 current (148 marks), 32 Legacy 1 (268 marks), 30 Legacy 2 (298 marks), with their schemes and examiner reports. Twelve of the Legacy 1 entries are also printed in Cambridge's mixed practice with AQA years 2006–2012 (catalogues §6.1).

---

## 1. Where the topic sits

- AQA Further Mechanics, section 3.3.4. **AS:** MD1–MD3 (constant speed in a circle, angular speed, v = rω, a = rω² = v²/r). **A level adds** MD4 (position, velocity and acceleration as vectors), MD5 (conical pendulum, one or two strings) and MD6 (vertical circles, the conditions to complete them, energy) (catalogues §2).
- It draws on radians, F = ma and resolving forces, friction, projectiles and differentiation, and on MC for energy, Hooke's law and elastic energy (catalogues §2, MD-S2; books' prerequisites in §1).
- Friction, elastic strings and modelling comments are not named by MD but are examined; banked tracks are not named and no entry asks them (MD-S1, S2, S3, S8).

## 2. The ideas in the order students meet them

The order below fits all three series (J); the books' own orders are in catalogues §1. In all three, horizontal circles at constant speed come before vertical circles.

### Stage 1. Turning
- A circle of radius r turned through θ radians gives arc s = rθ. Angular speed ω is the rate of turning (rad s⁻¹), and the linear speed is v = rω (MD-F1; C4 p3, H p157, O p262).
- Revolutions per unit time and periods convert to ω by 2π per revolution: ω = 2π/T = 2πN/60 (MD-F2; O p262).
- Exam: one-mark conversions and formula choices, a period turned into a speed, and one spin drier that speeds up (F1: 8 entries).
- Students go wrong with rev per minute, degrees and taking a revolution as π (E10: C-2, C-10(a), C-20, C-22).

### Stage 2. Acceleration and the force to the centre
- At constant speed the acceleration is towards the centre, size v²/r = rω² (MD-F3; C4 p9, H p160, O p263).
- So the **resultant** force towards the centre is mv²/r = mrω² (MD-F4). "Centripetal force" is the name of that resultant, not an extra force (C4 p9, O p264).
- Exam: F2 (C-8, C-10, C-11, C-26, L1-8).
- Students go wrong by adding a "centripetal" or "centrifugal" force, or by putting the weight into a horizontal equation (E2: C-5(a), C-8(b), L2-6(a)(ii), L2-22(a)).

### Stage 3. What can provide the force
- **A string on a table, a wall, a rim or a hanging weight:** name the single horizontal force (L1-8 takes the tension from a hanging particle).
- **Friction** on a flat bend or turntable: friction is only as large as needed, up to its maximum. At the limit F = F_max (given as a force) or, at A level, F = μR: on a flat surface R = mg, so v² ≤ μgr or ω² ≤ μg/r (reports: F = μR left in terms of R, L1-5, L1-10(a)). Cambridge and Oxford mark μ as A level and Hodder prints no level, so an AS question gives friction as a force (J) (MD-S1, MD-F9; C4 p11, H pp161–162, O p267).
- **A vertical wall:** the normal reaction turns the rider and friction holds the weight (C-21: friction = mg and N = mrω², no μ). With μ (A level, MD-S1) this gives μ ≥ g/(rω²) (L2-9).
- **An elastic string:** Hooke's law gives T = λx/l, and the radius is l + x, and the circle equation then depends on what is given: with the **speed** it is a quadratic in x (C-13, L1-17); with ω, rev per minute or the period it is linear in x (O p268) (MD-F8).
- Exam: F3 (11 entries) and F4 (2 entries). Reports: wrong radius (often x), the wrong end of a friction range, friction drawn the wrong way or a second horizontal force (C-5(a), C-13(b), C-25(a), L2-9(a)).

### Stage 4. Vectors (A level)
- With r = r cos ωt i + r sin ωt j, differentiating gives v, then a = −ω²r: the acceleration points back to the centre (MD-F5; C4 p7, O pp754–755). The centre may not be the origin (C-19 builds r from a description with centre 2j).
- Exam: F8 (C-6, C-14, C-19, L1-7, L1-25). Proofs of a circle need \|r − c\| constant **for all t**, and a velocity or force result needs the general t (reports L1-7(a)).
- Reports: differentiating sin(t/4) wrongly, losing i and j, dividing one vector by another, reading i and j as compass points (E9).

### Stage 5. The conical pendulum and strings at an angle (A level)
- Resolve **vertically** (forces balance, no vertical acceleration) and **horizontally** (towards the centre = mrω² or mv²/r). The radius is l sin θ, not l (MD-F6; C4 pp14–15, H p163).
- With one inextensible string this gives T = mlω² and cos θ = g/(lω²); it needs ω² > g/l (J), and the mass cancels from θ (MD-F6). Dividing the two equations gives tan θ = rω²/g, the form to use when r rather than l is known (L1-28, L2-8). Derive these in a "show that" (catalogues §10).
- **Two strings** (MD5): the vertical equation includes every vertical component, with a lower string's downward part on the weight side; every string must be taut (T ≥ 0), which limits ω. A smooth ring or bead on one string has the same tension on both sides (MD-F7; L1-30, O p761).
- **Cones and bowls:** the reaction is perpendicular to the surface. Cone with semi-vertical angle α: v² = rg/tan α (MD-F11; L2-22, L2-23, L2-25); read which angle is given. Spherical bowl: the normal passes through the centre of the sphere, so its angle φ to the vertical changes with the circle (r = R sin φ, v² = rg tan φ); bowls appear in the books, not in the exam entries (cases C4 4C-6, H7 7.2-12, O24 24.2B-4).
- Exam: F5 (14 entries), F6 (6), F7 (3).
- Reports: wrong component (E1 in many parts, for example C-3(b), C-7, L2-29(a)(i)); only one string's component used (L1-12(a), L1-20(b)); radius not substituted (L2-29(b)).

### Stage 6. Vertical circles: the speed (A level)
- The speed changes, so **use energy**, not constant-acceleration formulae: v² = u² − 2gr(1 − cos θ) with θ from the downward vertical and only the weight doing work (MD-F12; C7 p3, H p294).
- The height change is r(1 − cos θ) from the lowest point, but r cos θ₁ − r cos θ₂ between two general positions, and it changes sign with where θ is measured from (C-23(a), L1-2(a), L2-7(a) report the errors).
- Exam: constant-acceleration working earns nothing (reports L2-10(b)(i), L2-14(b)(i), L2-16(b)(i); schemes C-23(a), L1-6(a)) and is called wrong or invalid elsewhere (C-12(a), L1-32(a)), although one scheme (L2-14(a)) accepted it for a ball released level with the pivot (catalogues §10).

### Stage 7. Vertical circles: the radial equation
- At the point asked, F = ma towards the centre: T − mg cos θ = mv²/r (θ from the downward vertical), T + mg cos θ = mv²/r (from the upward vertical), and so on for reactions (MD-F13). There is also a tangential acceleration, which the radial equation does not contain (C7 p6, O p764).
- The speed can also be given, or follow a constant angular speed (L2-20).
- Exam: F9 (20 entries), the largest family: speed then tension or reaction, or a ratio of speeds or tensions between top and bottom.
- Reports: leaving out the acceleration or a force, wrong sign of the weight component, vertical resolution at instantaneous rest where the acceleration is tangential (L1-16(b)).

### Stage 8. Staying on, completing, slack and leaving
State which object and which surface (catalogues §5):

| What holds the particle | Goes right round if | Stops doing so when |
|---|---|---|
| string, or inside a smooth track or cylinder | u² ≥ 5gr (v² ≥ gr at the top) (MD-C1) | T or R = 0 above the centre's level |
| rod, bead on a wire or ring, tube | u² > 4gr (v > 0 at the top) (MD-C2) | cannot leave; it stops or swings back |
| outside a sphere or hump | n/a | R = 0: cos θ = v²/(gr) from the upward vertical (MD-C4) |

(u = speed at the lowest point; only weight and the constraint force act.) A string from the bottom oscillates if u² ≤ 2gr, goes slack if 2gr < u² < 5gr and completes if u² ≥ 5gr (J, MD-C3). After it goes slack or leaves, the particle is a projectile (C7 p16), although no exam entry follows it (MD-C6).

- Exam: F10 (6 entries, conditions to go round) and F11 (10 entries, slack or leaving).
- Books differ on whether equality is allowed at the threshold (MD-C1, MD-C2). The schemes differ too: strict for the string on a peg (L2-14(b)(iii)) and the wire (L1-13(a)); equality for L1-26(a) (a string) and L2-26(b) (a track). Follow the sign the question prints. For the wire, L1-13(a) accepts v > 0 stated, or a comparison of bottom KE with top PE that deduces the inequality. "Just reaches the top" means v = 0, u² = 4gr (H p297; L2-5(a) is the exam version), while going round completely needs v > 0. Derive these results in a "show that" (catalogues §10).
- Reports: kinetic energy taken as zero at the top, the need to stay taut ignored (L1-26(a)); forces at the slack point not considered (C-9(a): the report says a single issue dominated attempts).

### Stage 9. Beyond the named content (books)
Banked tracks (extension, H p167), gravitation-law orbits, constant angular acceleration (H pp290–293; L2-17 is the one exam entry that uses it), rods linking two bodies, and vertical circles started by an impulse, or joined to a projectile, a peg or a second particle, appear in the books (catalogues §6, MD-S3, S4, S6).

## 3. How to choose a method from what is given (J)

| Given | Do |
|---|---|
| a period, rev per minute or ω | convert to rad s⁻¹; v = rω |
| horizontal circle, one horizontal force | that force = mv²/r or mrω² |
| "about to slip" or "greatest speed without skidding" | friction at its maximum: given force, or μR at A level |
| string at an angle, angle or tension given | vertical balance, then horizontal to the centre; radius from the triangle |
| string at an angle, ω or v given, angle wanted | write both equations; if l is known sin θ cancels, so find T first; if r is known divide them: tan θ = rω²/g = v²/(rg) |
| string at an angle, particle also on a smooth table | N + T cos θ = mg; about to lift when N = 0 (H p163) |
| string breaks at a given tension | T = T_max in the radial equation for the limit; keep the inequality T ≤ T_max (L2-15(c)(i); O p264); once broken, the particle leaves along the tangent (H p299) |
| two strings | vertical with both, horizontal with both; check each is taut |
| elastic string | T = λx/l and radius l + x, solve for x (quadratic if v is given, linear if ω is) |
| position vector | differentiate once for velocity, twice for acceleration |
| vertical circle, speed wanted elsewhere | energy between the two points (not when the circle is driven at constant ω: L2-20, cases H12 12.1-5) |
| vertical circle, tension or reaction wanted | speed (given or from energy), then the radial equation |
| "completes the circle", "reaches the top" | condition at the top for that object (MD-C1 or MD-C2), then energy back |
| "string goes slack", "leaves" | T or R = 0 in the radial equation, with energy |
| what happens after | projectile from that point |

## 4. How it is examined

Counts are over all 90 entries, each in one family (catalogues §7, recounted by script).

| Family | Shape | Entries | Marks |
|---|---|---:|---:|
| F1 | rates and kinematics only | 8 | 19 |
| F2 | one horizontal force or a resultant | 5 | 20 |
| F3 | friction: bend, turntable, wall | 11 | 75 |
| F4 | elastic string on a table | 2 | 16 |
| F5 | conical pendulum, one string | 14 | 120 |
| F6 | two strings | 6 | 57 |
| F7 | smooth cone | 3 | 26 |
| F8 | vectors | 5 | 38 |
| F9 | vertical circle: speed, then radial equation | 20 | 188 |
| F10 | vertical circle: going right round or staying taut | 6 | 62 |
| F11 | vertical circle: slack or leaving | 10 | 93 |

- The vertical circle (F9–F11) holds 36 entries and 343 of the 714 marks; in the current pack it is 5 entries and 45 of 148 marks. Smooth cones appear only in Legacy 2; no current-pack entry is in F10.
- 17 entries carry a modelling assumption, limitation or comment part (MD-S8), and C-16 and C-25(b) ask for criticism of a given diagram or claim.
- 61 part rows, in 47 of the 90 entries, ask the student to show or prove a given result (counted by wording), and the schemes want the working (catalogues §10).

## 5. How students go wrong

The reports' points, grouped in catalogues §9 (E1–E14); no proportions except where a report gives one.

- **Forces:** adding forces that do not exist, or leaving out the tension component, the weight or the acceleration itself.
- **Resolving:** sin and cos swapped, or weight resolved instead of tension; only one of two strings used.
- **Energy:** wrong height change (often r cos θ for r(1 − cos θ)), mixing points, or using suvat on a curve.
- **Critical points:** not using T = 0 or R = 0, or taking the speed as zero where only the force vanishes.
- **Radius:** using l instead of l sin θ, or the extension instead of l + x.
- **Communication:** answers forced to the printed value, inequalities dropped, comments that repeat the question.

## 6. Boundaries with other topics

- **MC (work, energy, power).** Energy conservation is used in every energy-from-height step; Hooke's law (MC4) appears in C-13, C-17, C-24, L1-17 and L2-13; elastic energy (MC6) only in L2-13(e). 17 MD entries are also recorded in the MC folder (catalogues §7); count each only once within a topic.
- **MB (momentum and collisions).** C-9 starts from an impulse, and so do some textbook questions (C7 7A-6, O24 24.3B-13); no supplied book page joins a collision to a vertical circle.
- **Mechanics basics.** Friction and F ≤ μR, resolving, projectiles (L2-12 continues into free flight) and, for L2-16, motion on a rough horizontal section.
- **Not MD here:** banked tracks, gravitation laws and orbits beyond v = rω, and tangential or angular acceleration, constant or variable (L2-17(b) is the one entry that asks it) (MD-S3, S4, S6).

## 7. AS against A level

| | AS | A level only |
|---|---|---|
| Specification | MD1–MD3 | MD4, MD5, MD6 |
| Content | constant speed, horizontal circle, one force, friction given as a force or found by equilibrium, or an elastic string | numerical μ (MD-S1), vectors, conical pendulum, two strings, vertical circles, cones (J) |
| Exam families (J) | F1–F4: 26 entries, 130 marks (L2-17(b) angular acceleration excepted) | F5–F11: 64 entries, 584 marks |

Six of the F1–F4 entries use numerical μ in at least one part (L1-3, L1-5, L1-10, L2-2, L2-9, L2-11; 42 marks); without them the AS-content group is 20 entries, 88 marks (J). The papers print no level labels, so the AS/A-level reading above is about content, not about which paper set a question. The current record puts 15 of its 28 entries (54 marks) in the AS-content group.

## 8. Where to look next

- Which formula or condition: catalogues §4 and §5.
- Which books teach a style: catalogues §6 and [cases.md](cases.md).
- What an exam chain looks like: catalogues §7 and the exam records.
- What the schemes want: catalogues §10. Printed defects, including the wrong L2-28(b)(i) answer: §11.
