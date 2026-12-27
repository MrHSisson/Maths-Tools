# MD circular motion: catalogues

Status: built overview first by Claude (agent `md-synth`, Sonnet 5.6) on 22 Dec 2026 from the evidence records in this folder, self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); **not independently approved.** Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. Lookup layer only: start at [roadmap.md](roadmap.md). Evidence: [exam-record-current.md](exam-record-current.md) (C-1 to C-28), [exam-record-legacy.md](exam-record-legacy.md) (L1-1 to L1-32, L2-1 to L2-30), [books-notes.md](books-notes.md) and [cases.md](cases.md) (496 textbook rows).

**Locators.** C-n, L1-n, L2-n = exam entry, with part. `C4 p` / `C7 p` = page of the Cambridge chapter PDF; `H p` = Hodder printed page (chapters 7 and 12); `O p` = Oxford printed page (chapters 9 and 24). MD-S, MD-F, MD-C = IDs in this file. (J) = my judgement or grouping. `C#n` = numbered report error n in the current record §8.

**Scheme codes.** M method, A accuracy, B independent mark, E explanation or comment, R reasoned argument; m, dM, dm = method or accuracy mark that depends on an earlier one; F or ft = follow-through; SC special case; AG answer given. The current schemes also print assessment-objective codes (for example `B1 3.5b`).

## 1. Where to start in the books, and their order

| Series | Start and order (page) | What the learner is assumed to bring (J) |
|---|---|---|
| Cambridge ch. 4 (horizontal) then ch. 7 (vertical, all A level) | Ch. 4: aims and prerequisite questions p1 → angle per unit time p2 → v = rω, Ex 4A pp3–6 → acceleration and centripetal force, Ex 4B pp7–13 → (A level) conical pendulum, two rods, linked particles, Ex 4C pp14–21 → checklist pp21–22, mixed pp23–28. Ch. 7: prerequisites p1 → variable speed p2 → energy then radial F = ma, Ex 7A pp3–13 → leaving the circle and projectile after, Ex 7B pp14–22 → checklist p23, mixed pp24–29 | Arc length and radians, F = ma and resolving, differentiation, energy, projectiles |
| Hodder ch. 7 (horizontal) then ch. 12 (vertical) | Ch. 7: opener p155 → radians, θ̇, v = rω, Ex 7.1 pp156–159 → radial and tangential components p159 → constant speed: a = rω², friction, conical pendulum, two strings pp160–166 → banked tracks, printed as beyond the specification, pp167–170 → Ex 7.2 pp170–174. Ch. 12: tangential and radial, constant angular acceleration, Ex 12.1 pp290–293 → vertical circles pp293–298 → where circular motion breaks down, Ex 12.2 pp299–306 → key points p307 | Radians, dot notation, F = ma, F ≤ μR, constant-acceleration equations |
| Oxford ch. 9 (horizontal) then ch. 24 (vertical and more) | Ch. 9: orientation p261 → kinematics, Ex 9.1A, 9.1B pp262–265 → horizontal motion, friction, elastic strings, Ex 9.2A, 9.2B pp266–269 → summary and assessment pp270–274. Ch. 24: vectors, Ex 24.1A pp754–756 → banking, Ex 24.1B pp756–759 → conical pendulum, Ex 24.2A, 24.2B pp760–763 → vertical circles, Ex 24.3A, 24.3B pp764–771 → summary and assessment pp772–778 | Ch. 9: equations of motion, F = ma. Ch. 24: ch. 9, energy, projectiles, friction, elastic strings, impulse |

All three start from angle turned per unit time and v = rω; all treat horizontal circles at constant speed before vertical circles (books-notes).

## 2. Specification and scope

A-level 7367 §3.3.4 "MD: Circular motion" (spec p22); AS 7366 §3.3.4 (AS p18) prints MD1–MD3 only, with the same wording, and the next heading is 3.4 (statistics).

| Clause | Wording | Level |
|---|---|---|
| MD1 | "Motion of a particle moving in a circle with constant speed (knowledge of radians assumed)." | AS and A level |
| MD2 | "Understand the definition of angular speed. Use both radians and revolutions per unit time." | AS and A level |
| MD3 | "Relationships between speed, angular speed, radius and acceleration. Use of v = rω, a = rω² and a = v²/r" | AS and A level |
| MD4 | "Use position, velocity and acceleration as vectors in the context of circular motion." | A level only |
| MD5 | "Conical pendulum, with one or two strings." | A level only |
| MD6 | "Circular motion in a vertical plane. Includes conditions to complete vertical circles. Use of conservation of energy in this context." | A level only |

### Scope readings (J unless a source is quoted)

| ID | Matter | What the specification says | What the papers ask (all 90 entries) | What the books say | Reading (J) |
|---|---|---|---|---|---|
| MD-S1 | Friction | Not named in MD1–MD6 | Friction supplies or supports the circle in 11 entries (family F3); a further qualitative μ part in C-28(d). Current: given as a force in C-5, C-15, C-25 and found by equilibrium in C-21. Numerical μ appears only in legacy entries: L1-3, L1-5, L1-10, L2-2, L2-9, L2-11 | Cambridge marks its μ exercise and mixed questions A level (badge on the coefficient-of-friction box and Ex 4B Q6–9, C4 pp11–12; Mixed Q5, p23), though its reprinted past question Mixed Q18 (p26) is unbadged; Oxford states that μ is an A level topic (O p267); Hodder uses it with no level label (H p161) | Friction is examined as part of circular motion. Of the four current F3 entries, 3 give the limit as a force (C-5, C-15, C-25) and 1 finds friction by equilibrium (C-21); none gives a value of μ. The specification clauses read name neither friction nor μ, so calling F = μR A-level content rests on Cambridge and Oxford |
| MD-S2 | Elastic strings | Not named in MD; Hooke's law is MC4 and elastic energy MC6 (see the MC record) | C-13, C-17, C-24, L1-17, L2-13 (the C-13 report says it was the first time the two were tested in one question) | Used in Oxford chapters 9 and 24; one flagged Cambridge mixed question (C4 MP4-20) | Cross-topic content (MC inside MD), examined |
| MD-S3 | Banked tracks and vehicles | Not named | No entry among the 90 asks it | Hodder: "extension, stretching beyond the specification" (H p167). Oxford teaches and assesses it with no level label (O pp757–759, 775–776). Cambridge: one A-level mixed question (C4 MP4-13) | Not evidenced as examined; treat as extension |
| MD-S4 | Tangential and angular acceleration | MD1 is constant speed; MD6 gives vertical circles with energy | Only L2-17 (constant angular acceleration of a drum) asks angular acceleration; the vertical-circle entries need only the radial equation; in L1-16(b) the acceleration at instantaneous rest is tangential | Hodder teaches constant angular acceleration (H pp290–293); Cambridge refers to a proof of the angular equations in its "Focus on" pages (C4 p9; not supplied); Oxford says the tangential component is not needed (O p764) yet one question needs it (O p777 Q17) | L2-17(b) is outside the current named content. When the speed changes, the radial equation does not give the whole acceleration |
| MD-S5 | Smooth cones, bowls and hemispheres in horizontal circles | Not named (MD5 names conical pendulums) | Smooth cone: L2-22, L2-23, L2-25 only | Cambridge: a bowl (Ex 4C Q6, C4 p21) and a cone with a string (C4 MP4-14). Hodder: a hollow sphere (Ex 7.2 Q12, H p173). Oxford: cones and bowls (O pp759, 762–763, 773, 777) | A-level (resolving a force at an angle, as in MD5), legacy evidence only |
| MD-S6 | Orbits | Not named | C-18 and L2-18 use only v = rω (no gravitation law) | Gravitation-law questions: Hodder (H pp171–172), Oxford (O p269 Q11, O p271 Q14, O p273 Q7); none recorded in the Cambridge pages (its Moon question, C4 p6 Q7, uses v = rω) | Orbit speed from a period is in scope; a gravitation law is not MD content |
| MD-S7 | Conditions to complete a vertical circle | Named in MD6 | No current-pack entry asks it; legacy entries do: L1-13(a), L1-26(a), L2-14(b)(iii), L2-19, L2-26(b); L2-5(a) asks the least speed to reach the top | Cambridge (C7 pp9–11), Hodder (H pp297–299), Oxford (O p767) | In scope. The current pack's silence is a sampling fact, not a scope limit |
| MD-S8 | Modelling assumptions and comments | Not named in MD | Asked in 17 entries: C-5(c), C-9(b), C-12(b)(d), C-13(d), C-15(b), C-21(c), C-23(c), C-25(b), C-27(c), C-28(c)(d), L1-26(c), L2-6(b), L2-8(d), L2-9(c), L2-12(c), L2-14(c), L2-19(d) | Cambridge: C4 p6 Q7, p12 Q9, p24 Q10; C7 p15, p28 Q16. Hodder: H pp158, 171–172, 305–306. Oxford: O pp757–758, 762–763, 770, 776, 778 (rows in [cases.md](cases.md)) | Examined |

The packs name no year or level, so no AS/A-level setting is claimed for any entry. Cambridge attributes some of the same questions to AQA years (§6.1).

## 3. Vocabulary and notation

| Term | Meaning as used here | Printed by (examples) |
|---|---|---|
| angular speed ω | rate of turning, rad s⁻¹ (also rev per minute) | specification MD2; C-4, C-20; C4 p2; H p157 (signed, "angular velocity"); O p262 |
| angular acceleration θ̈ = ω̇ (α) | rate of change of ω | L2-17; H pp290–291 |
| radial and tangential components | towards the centre, and along the circle | H p159, p290; C7 p6; O p764 |
| centripetal force | the resultant force towards the centre, not an extra force | C4 p9; O p264; H p161 also uses "centripetal" for any force towards the centre; reports name it, or "centrifugal force", as a wrongly added force (C-5(a); L2-21(b) names "centrifugal force") |
| conical pendulum | particle on a string moving in a horizontal circle below a fixed point | MD5; C-3, C-7, C-17, C-27, L2-29; C4 p14; H p163; O p760 |
| horizontal circle, vertical circle | planes of the path | exam stems throughout |
| light, inextensible, elastic, natural length, modulus of elasticity | string properties | C-3, C-13, C-17, C-24; O pp268–269 |
| smooth, rough; coefficient of friction μ | surface or contact properties | C-8, L1-13; C-5, L1-5 |
| taut, slack | string in tension or not | C-9, C-16, C-23, L2-30; C7 p9 |
| leaves, loses contact | normal reaction has reached zero | C-28, L1-15, L1-21, L1-32, L2-7, L2-10; C7 p16; H p299 |
| complete revolutions / complete vertical circle | goes on round without leaving the circle | L1-13(a), L1-26(a), L2-26(b); C7 p9; O p767 |
| just in contact | reaction is zero at that point | L2-19(a) |
| semi-vertical angle | angle between a cone's surface and its axis | L2-25; O ch. 24 |
| θ | has no fixed meaning: from the downward vertical, the upward vertical or the horizontal, as each stem or book states | see §5 |

## 4. Formulas and relations with their conditions

| ID | Relation | Conditions and variants | Printed in | Exam entries that use it (examples) |
|---|---|---|---|---|
| MD-F1 | v = rω; s = rθ | θ in radians, ω in radians per unit time, r constant | C4 p3; H p157; O p262 | C-4, L1-8(b), L1-25(d) |
| MD-F2 | ω = 2π/T = 2πN/60 (N rev per minute); T = 2π/ω = 2πr/v | constant speed | O p262 (T = 2π/ω); C4 works it from first principles p4 | C-2, C-20, C-22, L1-1(c), L1-10(b)(i), L1-18(a), L2-18 |
| MD-F3 | a = v²/r = rω² = vω, towards the centre | constant speed; at variable speed this is the radial part only (rθ̇², plus a tangential rθ̈ that the radial equation does not contain) | C4 p9 (KP4.2); H p160, p290; O p263 | C-1, C-8(a), L1-22(a), L2-6(a) |
| MD-F4 | resultant force towards the centre = mv²/r = mrω² | the resultant of the real forces resolved towards the centre; never an added force. A breaking tension gives T ≤ T_max, which bounds ω or v (L2-15(c)(i); O p264); once broken, the particle leaves along the tangent (H p299) | C4 p9; H p161; O p264 | all force parts |
| MD-F5 | r = r cos ωt i + r sin ωt j; v = dr/dt; a = dv/dt = −ω²r | constant ω, centre at the origin; if the centre is at c, the acceleration is −ω²(r − c). The starting point and sense of turning fix which of sin and cos goes with i | C4 p7; O pp754–755; H p159 (components) | C-6, C-14, C-19, L1-7, L1-25 |
| MD-F6 | conical pendulum: T cos θ = mg; T sin θ = mrω² = mv²/r; r = l sin θ; hence T = mlω², cos θ = g/(lω²). Dividing the two equations gives tan θ = rω²/g = v²/(rg): use this when r is known, and cos θ = g/(lω²) when l is known | one light inextensible string, particle, θ from the downward vertical, no other forces (with a smooth table under the particle: N + T cos θ = mg, about to lift when N = 0, H p163). A circle with θ > 0 needs ω² > g/l (J); θ < 90° | H p163; C4 pp14–15 | C-3, C-27, L1-18, L2-15, L2-29 |
| MD-F7 | two strings: sum of vertical components = weight (a string pulling downwards adds to the weight side); sum of horizontal components = mrω² | each string must be in tension (T ≥ 0), which bounds ω; a smooth bead or ring threaded on one string has equal tensions on both sides | C4 pp14–19; H pp164–166; O pp761–763 (margin p761 for the ring) | L1-12, L1-20, L1-22, L2-27, C-24, L2-13, L1-30 |
| MD-F8 | T = λx/l; circle radius = l + x for an elastic string on a table. Speed given: λx/l = mv²/(l + x), a quadratic in x. ω given: λx/l = m(l + x)ω², linear in x | x the extension, x ≥ 0 (MC4). With ω given, a circle exists only if mlω² < λ (J) | O pp268–269 | C-13, L1-17 |
| MD-F9 | friction: F ≤ μR; on the point of slipping F = μR. Flat surface, R = mg: v² ≤ μgr, ω² ≤ μg/r. Vertical wall: friction = mg upwards, N = mrω², so μ ≥ g/(rω²) | friction is only as large as needed; the limit applies when about to slip. The μR forms are A-level content (MD-S1); at AS the limiting friction is given as a force | C4 p11; H pp161–162; O p267 | L1-3, L1-5, L1-10, L2-2, L2-9, L2-11; C-21 (friction = mg and N = mrω² only) |
| MD-F10 | smooth banked track: tan θ = v²/(rg) | extension (MD-S3); θ = angle of bank to the horizontal | H pp168–170; O p757 | none |
| MD-F11 | smooth cone, horizontal circle: N sin α = mg, N cos α = mv²/r, so v² = rg/tan α | α = semi-vertical angle (surface to axis); reaction normal to the surface. A book that gives the angle of the surface to the horizontal swaps the ratio. Hemispherical or spherical bowl: the normal passes through the sphere's centre, so with φ to the vertical and r = R sin φ, N cos φ = mg, N sin φ = mv²/r, v² = rg tan φ, and φ depends on the circle | plain cone: O p759 Q11, O p777 Q16. Cone with a string: inside, C4 p25 (MP4-14); outside, O p763 Q8, O p773 Q14 (the string adds a force, so v² = rg/tan α does not apply). Bowl or sphere: C4 p21 (4C-6), H p173 Q12, O p759 Q13, O p762 Q4, O p777 Q19 | L2-22, L2-23, L2-25 |
| MD-F12 | energy: v² = u² − 2gr(1 − cos θ) | θ from the downward vertical, u the speed at the lowest point; only the weight does work: smooth surface, no air resistance, inextensible string or rigid rod of constant radius. An elastic string needs its energy too | C7 p3; H p294; O p764 | L1-2, L1-6, L2-1, C-12 |
| MD-F13 | radial equation, θ from the downward vertical: T − mg cos θ = mv²/r. θ from the upward vertical: T + mg cos θ = mv²/r. Inside surface, θ above the horizontal: R + mg sin θ = mv²/r. Outside a surface, θ from the upward vertical: mg cos θ − R = mv²/r. Inside surface, θ below the horizontal: R − mg sin θ = mv²/r (L2-16(b)(iii); C7 7A-9b) | forces counted positive towards the centre; for a rod or wire R or T may come out negative (it acts the other way) | C7 pp8–11; H pp299–300; O p764 | L1-9, L1-21, L1-15, L2-26 |
| MD-F14 | constant angular acceleration: ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ | constant α only; outside the named content (MD-S4) | H pp290–291 | L2-17 |

## 5. Leaving, staying and completing a vertical circle: state the exact case

u = speed at the lowest point, r = radius, smooth, no air resistance, only weight and the force from the string, rod or surface (MD-F12).

| ID | Situation | Condition | Source and limits |
|---|---|---|---|
| MD-C1 | **String, or the inside of a smooth surface or track** (the force can only point towards the centre): complete circles | need v² ≥ gr at the top, so u² ≥ 5gr from the lowest point; at exactly u² = 5gr the tension or reaction is zero at the single top point (J) | Cambridge writes the strict T > 0 at the top (C7 p9); Oxford allows equality (O p767); exam L1-26(a) "least u" √(5ag), L2-26(b) u ≥ √(5ag), L2-19(a) "just in contact" means N = 0 at C. But L2-14(b)(iii), a string on a peg, prints T > 0 (d < 2a): T = 0 also earns the method mark, and the last mark then needs full justification; Cambridge prints the strict rules as Key points 7.3 and 7.4 (C7) |
| MD-C2 | **Light rod, or bead on a smooth wire or ring, or particle in a tube** (force can act either way): complete circles | need v > 0 at the top, so u² > 4gr; at u² = 4gr it only approaches the top and never goes over (J) | Cambridge strict (C7 p11), though Ex 7A Q7 (C7 p13) asks for a minimum u whose answer √(6g) is the limiting value u² = 4gr; Oxford writes u² ≥ 4gr (O p767, defect O24-4); exam L1-13(a) requires u > 2√(ag), argued either by stating v > 0 at the top or by comparing KE at the bottom with PE at the top and deducing the inequality; the report rejects writing u = 2√(ag) and then changing to ">". "Just reaches the top" is a different question: v = 0 and u² = 4gr (H p297 Example 12.3); L2-5(a) (start level with the centre): least U = √(2ga) is a limiting value |
| MD-C3 | String from the lowest point, the three outcomes | u² ≤ 2gr: oscillates, taut, never above the level of the centre. 2gr < u² < 5gr: goes slack above that level while still moving, then moves as a projectile. u² ≥ 5gr: complete circles (J, from MD-F12 and MD-F13) | cases C7 7A-6, O24 24.3B-3; rod or wire case: u² ≤ 4gr does not complete the circle |
| MD-C4 | **Outside** of a sphere or hump: stays on while mg cos θ ≥ mv²/r; leaves when R = 0, cos θ = v²/(gr) | from rest at the top cos θ = 2/3; from the top with speed u, cos α = (u² + 2ga)/(3ga), valid for u² ≤ ga; if u² > ga it leaves at once at the top (J) | C7 p16; L2-24, L1-15(b), C7 MP7-9 |
| MD-C5 | **Inside** of a surface: loses contact where R = 0 above the level of the centre | found with the radial equation and energy | sin θ = (u² − 2ga)/(3ga), θ above the horizontal, for 2ga < u² < 5ga, from MD-F12 and MD-F13 (J); L1-21(b), u² = 3ag, gives 1/3 |
| MD-C6 | After leaving or going slack | only the weight acts: a projectile from that point with the velocity there (tangent) | C7 p16; H p299. No exam entry follows the particle after a slack or leaving point; L2-12(b) follows a deliberate release |

Two cautions on printed wording: Hodder's "ω² ≥ g/r throughout" (H p299) is the condition for **complete circles**, not for staying on the circle at all, since an oscillating particle stays on with smaller ω (H12-2); and the "v² ≥ rg at the top" condition is for MD-C1 only, never for a rod or wire.

## 6. Textbook question styles (worked examples, activities, exercise and assessment questions)

Counts are case rows of [cases.md](cases.md) (a row can be a part, a question or an activity), recounted by script.

| Group | What the style is | C4 | C7 | H7 | H12 | O9 | O24 | All | Example cases |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| T0 | Prerequisite checks and openers (not MD work) | 2 | 1 | 0 | 0 | 1 | 1 | 5 | C4 BYS-1, C7 BYS |
| T1 | Angle, angular speed, linear speed, period, frequency | 16 | 0 | 16 | 0 | 10 | 0 | 42 | C4 WE4.1–4.3, H7 Eg7.1 |
| T2 | Radial acceleration and the force to the centre | 13 | 0 | 8 | 0 | 27 | 1 | 49 | C4 WE4.5, O9 Eg9.1-2 |
| T3 | Friction: bends, turntables, rotating surfaces | 10 | 0 | 6 | 0 | 18 | 1 | 35 | H7 Eg7.3, O9 Eg9.2-1 |
| T4 | Connected particles: hole in a table, two on a rod or string | 4 | 0 | 1 | 0 | 8 | 2 | 15 | C4 4B-8, H7 7.2-11 |
| T5 | Elastic strings and springs | 1 | 0 | 0 | 0 | 9 | 3 | 13 | C4 MP4-20, O9 Eg9.2-2 |
| T6 | Conical pendulum, one string or rod | 12 | 0 | 3 | 0 | 1 | 17 | 33 | C4 WE4.7, H7 Eg7.4–7.5, O24 Eg24.2-1 |
| T7 | Two strings or rods, beads and rings | 13 | 0 | 6 | 0 | 0 | 15 | 34 | C4 WE4.8–4.9, H7 Eg7.6, O24 Eg24.2-2/3 |
| T8 | Smooth or rough curved and conical surfaces (horizontal) | 6 | 0 | 1 | 0 | 3 | 9 | 19 | C4 4C-6, O24 24.1B-11 |
| T9 | Banked tracks, vehicles and aircraft (extension) | 2 | 0 | 3 | 0 | 0 | 20 | 25 | H7 Eg7.7–7.8, O24 Eg24.1-2/3 |
| T10 | Position, velocity and acceleration vectors | 7 | 0 | 0 | 0 | 0 | 16 | 23 | C4 WE4.4, O24 Eg24.1-1 |
| T11 | Vertical circle: speed from energy | 0 | 26 | 0 | 9 | 0 | 10 | 45 | C7 WE7.1–7.2, H12 Eg12.2 |
| T12 | Vertical circle: tension or reaction; completing the circle | 0 | 28 | 0 | 21 | 0 | 20 | 69 | C7 WE7.3–7.5, O24 Eg24.3-1 to 3 |
| T13 | Leaving the circle and what follows | 0 | 16 | 0 | 8 | 1 | 10 | 35 | C7 WE7.6–7.7, H12 Eg12.4–12.5 |
| T14 | Vertical circle joined to other content | 0 | 6 | 0 | 0 | 0 | 9 | 15 | C7 7B-3, O24 Eg24.3-5 |
| T15 | Tangential and angular acceleration (outside named content) | 0 | 0 | 0 | 10 | 0 | 2 | 12 | H12 Eg12.1 |
| T16 | Proofs, modelling, investigation, discussion | 0 | 3 | 10 | 4 | 1 | 9 | 27 | C7 WIO7, H7 conical-pendulum experiment |
| **Total** | | **86** | **80** | **54** | **52** | **79** | **145** | **496** | |

### 6.1 Exam questions reproduced in the books

Twelve Legacy 1 entries are printed again in the Cambridge mixed practice, each tagged "© AQA" with a year (pages viewed; matched on wording and data; the years are the book's attribution and were not checked against original papers).

| Legacy 1 | Cambridge | Printed tag |
|---|---|---|
| L1-5, L1-8, L1-17 | C4 mixed Q18, Q19, Q20 (p26) | AQA 2012, 2012, 2010 |
| L1-20, L1-31 | C4 mixed Q21, Q22 (p27) | AQA 2009, 2006 |
| L1-21, L1-6 | C7 mixed Q11, Q12 (p26) | AQA 2009, 2012 |
| L1-9, L1-32 | C7 mixed Q13, Q14 (p27) | AQA 2012, 2006 |
| L1-16, L1-26 | C7 mixed Q15, Q16 (pp27–28) | AQA 2010, 2008 |
| L1-11 | C7 mixed Q17 (p28) | AQA 2011 |

So the textbook rows and the exam entries are not independent for these twelve, and the C4 copy of L1-8 changes g to 9.81. No check was made for copies in the Hodder or Oxford books, or of the other 78 entries elsewhere in them.

Styles in the books and in none of the 90 entries: banked tracks (T9), rods linked to two bodies and beads in bowls (T7, T8), gravitation-law orbits, and a vertical circle with a second connected particle. A string wrapping on a peg or bar is in both (C-16, L2-14 in the papers). Constant angular acceleration (T15) is in one entry (L2-17(b)). The exam styles missing or rare in the books were not separately checked (J).

## 7. Exam chains, counted over every entry

### 7.1 Families

Every one of the 90 entries (28 current, 32 Legacy 1, 30 Legacy 2; 243 part rows; 714 marks) is in exactly one family, by its main mechanism (J). Recounted by script from the two exam records.

| Family | What the chain is | Current: entries / part rows / marks | Legacy 1 | Legacy 2 | All: entries / rows / marks |
|---|---|---:|---:|---:|---:|
| F1 | Rates and kinematics only (angular speed, period, rev per minute; no force) | 6 / 6 / 10 | 0 / 0 / 0 | 2 / 4 / 9 | 8 / 10 / 19 |
| F2 | Horizontal circle held by one horizontal force or a given resultant | 4 / 8 / 12 | 1 / 3 / 8 | 0 / 0 / 0 | 5 / 11 / 20 |
| F3 | Friction supplies or supports the circle (flat bend, turntable, vertical wall) | 4 / 10 / 24 | 3 / 5 / 20 | 4 / 14 / 31 | 11 / 29 / 75 |
| F4 | Elastic string in a horizontal circle on a table | 1 / 4 / 8 | 1 / 1 / 8 | 0 / 0 / 0 | 2 / 5 / 16 |
| F5 | Conical pendulum, one string at an angle | 4 / 9 / 23 | 6 / 18 / 51 | 4 / 16 / 46 | 14 / 43 / 120 |
| F6 | Two strings (inextensible, or one elastic) | 1 / 1 / 9 | 3 / 7 / 25 | 2 / 8 / 23 | 6 / 16 / 57 |
| F7 | Horizontal circle on the inside of a smooth cone | 0 / 0 / 0 | 0 / 0 / 0 | 3 / 11 / 26 | 3 / 11 / 26 |
| F8 | Position, velocity and acceleration as vectors | 3 / 8 / 17 | 2 / 11 / 21 | 0 / 0 / 0 | 5 / 19 / 38 |
| F9 | Vertical circle: speed (from energy, or given) then the radial equation | 2 / 7 / 20 | 11 / 23 / 87 | 7 / 24 / 81 | 20 / 54 / 188 |
| F10 | Vertical circle: the condition to go on round, or to stay taut | 0 / 0 / 0 | 2 / 6 / 19 | 4 / 13 / 43 | 6 / 19 / 62 |
| F11 | Vertical circle: the string goes slack or contact is lost | 3 / 9 / 25 | 3 / 6 / 29 | 4 / 11 / 39 | 10 / 26 / 93 |
| **Total** | every entry once | **28 / 62 / 148** | **32 / 80 / 268** | **30 / 101 / 298** | **90 / 243 / 714** |

### 7.2 Chain shapes, every entry listed once (marks in brackets)

| Shape | Chain | Members | Entries / marks |
|---|---|---|---:|
| F1a | one formula or one unit conversion (multiple choice) | C-1 [1], C-4 [1], C-20 [1], C-22 [1] | 4 / 4 |
| F1b | period or revolution time → ω → speed | C-2 [3], C-18 [3], L2-18 [5] | 3 / 11 |
| F1c | rev per minute → ω → constant angular acceleration | L2-17 [4] | 1 / 4 |
| F2a | v or ω given → acceleration and/or resultant or tension (with direction or rpm conversion) | C-8 [5], C-10 [4], C-11 [2], C-26 [1] | 4 / 12 |
| F2b | hanging particle gives the tension → ω → speed → period | L1-8 [8] | 1 / 8 |
| F3a | maximum friction given as a force → limiting speed or ω (with an assumption, comment or change of radius) | C-5 [6], C-15 [5], C-25 [6], L2-6 [9] | 4 / 26 |
| F3b | friction from μR on a horizontal surface (limiting speed, ω, radius or least μ) | L1-3 [4], L1-5 [6], L1-10 [10], L2-2 [7], L2-11 [7] | 5 / 34 |
| F3c | vertical wall: friction balances the weight, the normal reaction turns the rider → μ or ω | C-21 [7], L2-9 [8] | 2 / 15 |
| F4a | Hooke’s law and the radius l + x → speed given, so a quadratic in x → radius | C-13 [8], L1-17 [8] | 2 / 16 |
| F5a | angle or tension given (or fixed by the lengths): resolve vertically, then radially (speed, ω, period, radius, tension) | C-3 [6], C-27 [6], L1-1 [8], L1-18 [9], L1-31 [7], L2-4 [9] | 6 / 45 |
| F5e | ω given with l or r, angle wanted: write both equations. l known: radial first, sin θ cancels and gives T, then vertical for θ (L1-14). r known: divide, tan θ = rω²/g (L1-28; L2-8 measures the angle from the horizontal, so tan α = g/(rω²); square and add is also accepted) | L1-14 [7], L1-28 [11], L2-8 [13] | 3 / 31 |
| F5b | general relation between T, m, l, ω and θ, or a limit or change of ω | C-7 [1], L2-15 [11], L2-29 [13] | 3 / 25 |
| F5c | ring with a hanging particle fixes T → angle → radius | L1-30 [9] | 1 / 9 |
| F5d | elastic string: Hooke and vertical balance → equation in α solved by calculator → speed | C-17 [10] | 1 / 10 |
| F6a | two inextensible strings: vertical balance for one tension, radial for the other (or for speed or radius) | L1-12 [8], L1-20 [8], L1-22 [9], L2-27 [11] | 4 / 36 |
| F6b | one inextensible and one elastic string: tension, stiffness or modulus (elastic energy in L2-13(e) only) | C-24 [9], L2-13 [12] | 2 / 21 |
| F7a | vertical balance gives the normal reaction (2mg at 30°) → radial equation → radius or speed; change of speed or radius | L2-22 [7], L2-23 [9], L2-25 [10] | 3 / 26 |
| F8a | r(t) given → differentiate → speed, direction, proof of circle or constant force | C-6 [1], C-14 [7], L1-7 [9], L1-25 [12] | 4 / 29 |
| F8b | circle described in words → build r(t) → differentiate → direction question | C-19 [9] | 1 / 9 |
| F9a | energy to a speed → radial equation for tension or reaction at that point (some then continue to another phase) | C-12 [12], C-23 [8], L1-2 [7], L1-9 [7], L1-16 [7], L1-19 [7], L1-23 [8], L1-24 [7], L1-27 [6], L2-1 [9], L2-3 [11], L2-12 [14], L2-16 [16] | 13 / 119 |
| F9b | a ratio or relation between top and bottom (speeds or tensions) → find u or v → reactions elsewhere | L1-4 [9], L1-6 [11], L1-11 [9], L1-29 [9], L2-21 [12], L2-28 [12] | 6 / 62 |
| F9c | constant angular speed in a vertical circle: radial equation at two positions, no energy | L2-20 [7] | 1 / 7 |
| F10a | condition at the top (T ≥ 0, R ≥ 0, N = 0 or v > 0) → least speed or release height | L1-13 [10], L1-26 [9], L2-19 [11], L2-26 [8] | 4 / 38 |
| F10b | reach the top from the side: least U by energy, then the height where the reaction is zero | L2-5 [11] | 1 / 11 |
| F10c | string wraps on a peg: new radius, taut at the top of the small circle → bound on d | L2-14 [13] | 1 / 13 |
| F11a | slack condition T = 0 → speed → energy back to the start (impulse, peg, projection) | C-9 [8], C-16 [9], L2-30 [7] | 3 / 24 |
| F11b | inside a cylinder: R = 0 gives the angle of leaving | L1-21 [10] | 1 / 10 |
| F11c | outside a sphere, hump or slide: R = 0 gives the angle of leaving (or shows contact is lost) | C-28 [8], L1-15 [10], L1-32 [9], L2-7 [11], L2-10 [14], L2-24 [7] | 6 / 59 |

**Overlaps to keep in mind.** C-17 is also elastic (MD-S2); C-13 and C-17 need Hooke's law; L1-13(b) asks the reaction and the angle where it is zero; L2-12 continues into free flight after release; L2-16 continues onto a rough horizontal section; C-28 starts on a concave arc and leaves a convex one; L2-20 has constant angular speed, so no energy is used. L2-22 and L2-23 are near-repeats (L2-23 adds (d)); L2-1 repeats in L2-3(a)(b).

**Totals by level of content (J).** F1–F4 use only MD1–MD3 with basic mechanics, except L2-17(b): 26 entries, 130 marks. Six of the F1–F4 entries use numerical μ in at least one part (L1-3, L1-5, L1-10, L2-2, L2-9, L2-11; 42 marks), which Cambridge and Oxford mark as A level (MD-S1); without them the AS-content group is 20 entries, 88 marks (J). F5–F11 need MD4, MD5 or MD6 content or smooth-cone resolving (A level): 64 entries, 584 marks. F9–F11, the vertical circle, hold 36 entries and 343 marks (48% of the 714). In the current pack the vertical circle is 5 entries and 45 of 148 marks.

**Shared with MC.** 17 of these entries also appear in the MC record (same questions, matched by their results and mark splits (J)): C-9, C-12, C-13, C-17, C-23, C-24, C-28, L1-6, L1-9, L1-11, L1-13, L1-17, L2-10, L2-13, L2-16, L2-19, L2-24 (MC numbers them C-12, C-17, C-22, C-32, C-44, C-45, C-53, L1-11, L1-14, L1-19, L1-23, L1-29, L2-17, L2-19, L2-20, L2-22, L2-29). Each topic counts them in its own record; do not add the two totals.

## 8. Representations and diagrams

Seen on the question pages (all viewed as reduced page images); the list shows what a solver must read or draw, not every figure.

| Figure | Entries | Books |
|---|---|---|
| Side view of a conical pendulum with elliptical path | C-3, C-7 (forces already drawn), C-27, L1-1, L1-14, L1-18, L1-28, L1-31, L2-4, L2-8, L2-15, L2-29 | C4 p14, H p163, O p760 |
| Ring or hole with a hanging particle | L1-30, L1-8 (table drawing) | C4, H7, O9 (p265), O24 (p777 Q20) |
| Two-string triangles with lengths or angles | L1-12, L1-20, L1-22, L2-13, L2-27 | C4, H7 (p166, pp171, 173, 174), O24 |
| Cone cross-section | L2-22, L2-23, L2-25 | O24 |
| Turntable, side or plan view | C-5, L2-11 | H p161 |
| Plan of a circle or bend | C-10 (draw the force), L1-5 | O9 |
| Hollow cylinder ride | C-21, L2-9 | O only, in words with no figure (O p274 Assessment Q12; O p774 has a photograph) |
| Vertical circle with dashed path, marked angle or speed | L1-2, L1-6, L1-9, L1-11, L1-23, L1-24, L1-26, L1-27, L2-1, L2-3, L2-30, C-9, C-12, C-23, L1-16 | C7, H12, O24 |
| Peg or bar changing the radius | L2-14, C-16 (student's diagram to criticise and improve) | O24 |
| Bead on a ring, or cylinder cross-section | L1-4, L1-13, L1-29, L2-5, L2-21, L2-28, L1-19, L1-21, L2-19, L2-26 | C7, H12 |
| Outside of a surface | L1-15, L1-32, L2-7, L2-24 (hemisphere), L2-10 (hump bridge), C-28 (two-arc slide) | C7 p16, H12, O24 (pp768, 770, 778) |
| Other | L2-12 (swing and release), L2-16 (slide with quarter circle), L2-20 (rotating tube), C-13 and L1-17 (elastic on a table) | — |

Student-drawn figures asked for: force diagrams (C-5(a), C-21(a), L1-28(c)(i), L2-8(c)(i), L2-9(a), L2-11(a), L2-13(a), L2-16(b)(ii), L2-22(a), L2-23(a)), direction of a resultant or acceleration (C-10(b)(ii), L2-8(b)(ii)), and an improved sketch (C-16(b)). Books also use position vectors in column form (C4) and energy-change diagrams round a circle (O24).

## 9. Errors and pitfalls

### 9.1 From the examiner reports

Current-pack numbered errors are `C#1`–`C#55` (current record §8, with the report's own frequency words). Legacy entries are cited by part; the report text is in the legacy record. Reports name errors without proportions unless stated; the number of parts naming each error is counted in [counts.md](counts.md) ("Errors named in examiner reports"), under shorter labels than E1–E14. No report exists for C-15 to C-19, C-26 to C-28, L2-4, or for L2-23(d).

| ID | Error | Sources |
|---|---|---|
| E1 | Wrong component or resolving: the wrong one of sin and cos; tension not resolved; weight resolved instead of the tension; only one string's component used; unresolved normal reaction | C#3, C#4, C#5, C#13; L1-1(a), L1-1(b), L1-2(b), L1-4(b), L1-12(a), L1-13(b)(i), L1-14(b), L1-15(b), L1-19(b), L1-20(a), L1-20(b), L1-21(a), L1-32(b), L2-1(b), L2-3(b), L2-7(b), L2-12(a)(ii), L2-25(a)(ii), L2-27(b), L2-27(c), L2-29(a)(i) |
| E2 | Forces wrong: an extra force (centripetal or centrifugal, weight in a horizontal equation); a force left out (tension term, weight, the second string); weight given as the tension; friction missing or drawn the wrong way; T = mg at a point of a circle; the resultant as a sum instead of a difference or the reverse; a force drawn tangentially or outwards; tension taken as mass × acceleration, or R = mv²/r, so the weight is left out; friction thought to change with the radius; extra mg cos θ terms on a flat surface | C#7, C#8, C#9, C#15, C#22, C#48; L1-5, L1-6(b)(i), L1-8(a), L1-19(b), L1-30(b), L1-30(c), L1-22(c), L1-27(b), L1-29(b), L1-23(b), L1-24(b), L2-1(b), L2-3(b), L2-6(a)(ii), L2-6(c), L2-7(b), L2-9(a), L2-10(b)(ii), L2-11(a), L2-13(a), L2-13(d), L2-20(b), L2-20(c), L2-21(b)(i), L2-22(a), L2-23(a), L2-28(a), L2-28(b)(i), L2-28(b)(ii) |
| E3 | Radius or geometry: radius taken as the extension or as l; an elastic string not seen to be horizontal; radius substitution giving tan θ; angle measured at the wrong end | C#31, C#50; L1-17, L2-8(c)(ii), L2-27(b), L2-29(b) |
| E4 | Formula or quantity wrong: a = ω²/r or other misquotation; v and ω confused; T cos θ for the horizontal equation; m left out or put into an acceleration; v not squared; weight used as mass; finding one quantity and stopping when another was asked, or stopping before solving; friction left in terms of R, with R = mg not seen | C#1, C#6, C#14, C#21, C#23, C#32, C#33; L1-1(c), L1-5, L1-8(b), L1-10(a), L1-13(b)(ii), L1-18(c), L1-25(d), L1-28(b), L2-8(b)(i), L2-20(a), L2-27(a) |
| E5 | Energy: wrong change of height (for example r cos θ for r(1 − cos θ)); KE terms missing or given the wrong speeds; energies taken at different points; zero kinetic energy assumed at the top; energy not used at all, or used where it is not needed | C#24, C#26, C#27, C#47, C#51; L1-2(a), L1-4(a), L1-4(b), L1-9(a), L1-13(b)(i), L1-15(a), L1-17, L1-19(a), L1-21(a), L1-23(a), L1-26(a), L1-29(a), L2-1(a), L2-3(a), L2-7(a), L2-10(b)(i), L2-12(a)(i), L2-19(b), L2-19(c), L2-21(a) |
| E6 | Constant-acceleration equations on a curved path (invalid) | C#25; L1-6(a), L1-32(a), L2-10(b)(i), L2-14(b)(i), L2-16(b)(i) |
| E7 | Critical condition: forces not considered at the slack or contact point; speed taken as zero there; the tension or reaction not set to zero; vertical resolution at instantaneous rest; the need to stay taut at the top ignored | C#18; L1-16(b), L1-26(a), L2-19(a) |
| E8 | Inequalities and limits: inequality dropped, turned round, or added only at the end; "=" changed to ">" with no argument; wrong end of a friction range | C#19, C#54; L1-13(a), L2-2(b) |
| E9 | Vectors: integrating instead of differentiating; components' i and j lost; trigonometric squares mishandled; showing \|r\| only at some times; dividing one vector by another; reading i, j as compass directions; differentiating sin(t/4) wrongly; answering only 8j | C#12, C#37, C#38, C#39; L1-7(a), L1-7(b), L1-7(c), L1-7(d), L1-7(e), L1-25(a), L1-25(b), L1-25(c), L1-25(d) |
| E10 | Units and conversions: rev per minute, degrees, "revolution = π", grams and cm, m s⁻¹ to mph, stopping at rad s⁻¹ when rpm was asked | C#2, C#10, C#16, C#17, C#20, C#40, C#46, C#55; L2-8(a), L1-18(c) (π = 3.14) |
| E11 | Accuracy and argument: premature rounding or truncation; too few figures in a "show that"; answer forced to the printed one; a result quoted from memory; too little working; unevaluated cos 30°; a final value not stated | C#28, C#30, C#34; L2-19(c), L1-4(a), L1-9(a), L1-16(a), L1-19(a), L1-21(a), L1-26(a), L1-29(a), L1-31(a), L1-32(a), L2-13(b), L2-15(b), L2-18(a), L2-22(b), L2-22(c), L2-23(b), L2-23(c), L2-24(a), L2-25(a)(i), L2-26(a), L2-29(a)(ii) |
| E12 | Modelling and explanation: not about the context; repeats the stem; assumption without its effect; blank; equilibrium not stated; comment missing the effect | C#11, C#29, C#35, C#36, C#41, C#42, C#45, C#49; L1-30(a), L2-6(b), L2-9(c), L2-12(c), L2-19(d) |
| E13 | Algebra and arithmetic: slips, not simplifying, wrong rearrangement, numerical g where the answer is in g | C#44, C#52, C#53; L1-6(b)(ii), L1-11(a), L1-21(b), L1-23(a), L2-1(a), L2-3(a), L2-30(b) |
| E14 | Wrong value substituted or a condition not applied: the speed from an earlier part instead of the one asked, or a speed needed for the next step not found; one speed used at all positions; a result not substituted into the next; ratios of tensions mis-set | C#43; L1-6(b)(i), L1-11(b), L1-26(b), L2-3(c), L2-15(c)(ii), L2-21(b)(i) |

Difficulties that are not one of these kinds: L1-3 and L1-5 (worry that the mass was not given, although it cancels); L2-15(a) (the underlying theory not studied in enough depth); L2-5(b) (linking the energy and radial equations, and angles to heights); L2-7(c) (wrong results in (b) left an impossible equation); L2-24(b) (no force diagram). Rows whose report only praises the work or names no error are not listed.

### 9.2 From the textbooks

| Warning | Where |
|---|---|
| Draw a diagram first; keep angular speed, speed, distance and time units consistent; mass in kg | C4 p2, p4, p14 |
| The force in F = ma is the resultant towards the centre; a rod with a negative tension is in compression | C4 p12, p17 |
| State the zero level of potential energy; only the positive speed is wanted; a rod cannot go slack | C7 pp3–5, p10 |
| θ must be in radians; match accuracy to the data, including g | H p157, p163, p166 |
| Radius in metres; one revolution is 2π radians; vertical forces do not contribute to the centripetal force | O p263, p264, p266, p268 |
| Energy is conserved only with no friction or other external work; state the correct condition for completing a circle or leaving it | O p765, p769 |

## 10. Marking evidence, counted

The full tables, with every part, page and condition, are in [counts.md](counts.md) (53 points, from [points.csv](points.csv)). Lines below pick out what a teacher is likely to ask. "Don't say" means neither scheme nor report settles it for that part; it is not a refusal.

**Stated and read verdicts.** A verdict is **stated** when the scheme or report names the behaviour or a plainly equivalent one: a guidance note ("condone", "allow", "do not accept", "must show"), a printed alternative carrying the mark, or a report saying it earned or lost marks. It is **read** (J) when it is only inferred: from what a mark is described as being for ("three-term energy equation", "resolves towards the centre", with a separate mark for a correct equation), from bare codes, or because the scheme's own solution does it. Below, "stated" and "outright" mean the first kind; "by the mark's wording" and "by the scheme's own working" mean the second. No examiner has confirmed a reading. Where neither kind is possible the verdict is "don't say".

**Methods**
- Speed on a curve from a constant-acceleration formula: 5 of 44 refuse it outright [P01] (C-23(a), L1-6(a), L2-10(b)(i), L2-14(b)(i), L2-16(b)(i)); another 27 of 44 refuse the method mark only by its wording, which is for an energy equation [P01]; 1 of 44 states that it earns the marks [P01] (L2-14(a), whose own (b)(i) refuses it); 11 of 44 don't say [P01]. The C-12(a) report calls the attempt incorrect and the L1-32(a) report calls the method not valid, without saying what was lost.
- The same formula on a straight section or in free flight: 2 of 3 state it [P02] (L2-12(b), L2-16(a)); 1 of 3 gives it by the scheme's own working [P02] (L2-16(d)).
- A potential energy term at each point instead of one height change: 7 of 44 state an allowance [P03]; 37 of 44 don't say [P03].
- A wrong height change in an energy equation: 3 of 44 state that a mark survives [P04] (L1-2(a), L2-5(a), L2-5(b)); in another 29 of 44 the method mark or a first mark survives only by the mark's wording [P04]; 12 of 44 don't say [P04]. By the same wording the mark for a correct equation is lost; C-28(a) states that the last mark needs the height shown correctly.
- One of two kinetic energy terms left out: 1 of 29 states that both are needed [P05] (C-9(a)); another 13 of 29 refuse the method mark by its wording [P05]. 1 of 29 prints an alternative that earns the marks [P05] (L1-13(a)); another 3 of 29 give one or two marks by their wording [P05] (L2-10(b)(i), L2-16(b)(i), L2-19(b)); 11 of 29 don't say [P05].
- Sine for cosine, or the reverse: 12 of 65 state that the method mark is still given [P13] (C-24 and 11 legacy parts); another 18 of 65 give it by the mark's wording [P13] (C-12(c) and 17 legacy parts); 35 of 65 don't say [P13].
- Wrong sign with every term present: 5 of 38 state that a method mark is still given [P06] (L1-2(b), L1-6(b)(i), L1-13(b)(i), L1-19(b), L2-14(b)(ii)); another 17 of 38 give one by the mark's wording [P06]; 16 of 38 don't say [P06].
- The weight or the acceleration left out of the radial equation: 1 of 29 states that all terms are needed for the method mark [P07] (L1-27(b)); another 16 of 29 refuse a method mark by its wording [P07]; 1 of 29 states that anything will do for the force [P07] (L2-14(b)(ii), so the weight may be missing but not mv²/r); 11 of 29 don't say [P07].
- The forces at the slack, leaving or top point not considered, for example speed taken as zero there: 2 of 15 reports say marks were lost [P08] (L2-5(b), L2-19(a)); in another 13 of 15 the marks for the condition are refused by their wording [P08]. For a ring or wire, speed zero at the top is the limiting case: 2 of 2 state that it is credited [P10]; going right round then needs v > 0 stated or deduced.
- Only one string's tension in a two-string equation: 2 of 8 refuse it outright [P14] (L1-12(a), L1-12(b)); another 3 of 8 by the mark's wording [P14]; 3 of 8 don't say [P14].
- Setting T or R to zero at the critical point: 4 of 15 state that it earns a mark [P09] (L2-7(c), L2-10(b)(iii), L2-14(b)(iii), L2-19(a)); another 11 of 15 give it by the scheme's own working [P09]. Showing instead that the reaction is negative at the end of the arc: 1 of 1 states it as an alternative [P53] (L2-10(b)(iii)).
- Work for one part shown inside another: 6 of 6 state that it is credited [P52] (L1-8(b), L2-8(b)(ii), L2-8(c)(i), L2-11(b), L2-11(c), L2-13(a)); the other parts were not counted, as their schemes do not raise it.

**Quoting**
- Starting from a = v²/r, rω², mv²/r or mrω² without proof: 12 of 25 state a mark for recalling or using the formula [P16]; the other 13 of 25 start from it in the scheme's own working [P16].
- Quoting a derived result for the situation: 1 of 14 states that it earns marks [P17] (L1-28(c)(iii): tan θ = ω²r/g, first three of five marks), 1 of 14 states that it does not [P17] (L2-19(c): k = 2.5 from memory), 12 of 14 don't say [P17] (the L2-29(a)(ii) report criticises quoting T = mlω²).

**Show that and inequalities**
- A missing or invalid step on the way to the printed result: 17 of 63 state that at least the last mark is refused [P18]; another 7 of 63 refuse it by the mark's wording, mostly "from correct working" [P18]; 39 of 63 don't say [P18]. L1-20(a) states no marks if g is left out. The C-13(a) report says T = kx with k = 200 just stated was not enough; λ/l had to be seen.
- Only the printed figures: 3 of 22 state that this is refused [P19] (C-3(a) needs 2.26… or the full expression, L2-12(b) needs 1.…, L2-18(a) needs four figures); 19 of 22 don't say [P19].
- No concluding statement: 1 of 7 states that it is not needed [P20] (C-14(b)); no scheme states that its absence loses a mark, but 2 of 7 refuse the last mark by its wording [P20] (C-14(a), L2-10(b)(iii)); 4 of 7 don't say [P20].
- Working with "=" at a greatest or least value: 3 of 12 state that it is accepted [P21] (C-15(a), L1-10(a), L2-9(b)(ii)); the other 9 of 12 do it in the scheme's own working [P21].
- Bringing a printed inequality in only at the end, unjustified: 3 of 5 state that the last mark is refused [P22]; 2 of 5 don't say [P22] (the L2-2(b) report advises keeping the inequality throughout).
- ≥ for >: 1 of 6 states that it is condoned [P23] (C-9(b)); 5 of 6 don't say [P23].

**Diagrams**
- An added force: 1 of 10 refuses it outright [P26] (C-5(a)); another 3 of 10 by the mark's wording, which asks for an accurate or correct diagram [P26] (C-21(a), L2-22(a), L2-23(a)); 6 of 10 don't say [P26], though three of those reports name it as an error.
- A real force left off: none states a refusal; 4 of 10 refuse it by the mark's wording [P27] (C-5(a), L2-13(a), L2-22(a), L2-23(a)); 1 of 10 states that a missing normal reaction is condoned [P27] (C-21(a)); 5 of 10 don't say [P27].
- A force or acceleration in the wrong direction: 1 of 12 refuses it outright [P28] (L2-9(a), friction towards the centre); another 5 of 12 by the mark's wording [P28] (C-10(b)(ii), a force towards the centre; C-5(a), C-21(a), L2-22(a), L2-23(a), a correct or accurate diagram); 6 of 12 don't say [P28]. Missing arrows or labels: 2 of 10 state that they are required [P29]; 8 of 10 don't say [P29].

**Modelling and explanation**
- The object is a particle: 8 of 10 state the credit [P30]; 2 of 10 don't say [P30]. Air resistance ignored or added: 11 of 13 state the credit [P31]; another 1 of 13 is read from the report's praise [P31] (L2-19(d)); 1 of 13 is ruled out by the question, not by the scheme [P31] (L2-6(b), "without referring to air resistance").
- An assumption or decision with no effect or reason: 4 of 22 state that full marks need more [P34] (C-21(c), C-25(b), L2-6(c), L2-12(c)); another 6 of 22 by the marks' wording [P34] (C-9(b), C-23(c), C-28(c), L2-6(b), L2-10(b)(iii), L2-25(b)(ii)). 12 of 22 give full marks, all by the mark's wording [P34]: it asks only for the statement. Read the question and its marks (J): "state one" for 1 mark needs no reason; a 2-mark part that asks to explain, give a reason or comment needs one. Exceptions: L2-12(c) is 1 mark for a comment and needs the effect; L2-23(d) says explain, but its two marks are for "decrease" and "¼".
- Light or inextensible as an assumption about the string: 2 of 6 state that one is enough [P32]; 1 of 6 needs two assumptions for its one mark, by the mark's wording [P32] (C-27(c), which asks for two); 3 of 6 don't say [P32].
- Repeating the question: 1 of 12 states that it is not a valid limitation [P33] (C-13(d) report); 11 of 12 don't say [P33], with the L2-6(b) and L2-9(c) reports naming it as a weakness.
- Not stating equilibrium when explaining a force: 1 of 3 states that it is needed [P35] (L1-30(a) report); another 1 of 3 by the mark's wording [P35] (C-21(a)); 1 of 3 doesn't say [P35].

**Follow-through, accuracy, units and g**
- A wrong earlier value carried on correctly: 41 of 94 state that at least one mark follows through ("their", "follow through", "ft from (a)") [P41]; another 3 of 94 print only a bare follow-through code [P41] (L1-1(c), L1-12(b), L2-14(b)(ii)); 4 of 94 state an accuracy mark as correct answer only [P41]; 46 of 94 don't say [P41].
- Units left off: 19 of 95 state that it is condoned or that units are not required [P43] (17 current, 2 legacy); 76 of 95 don't say [P43]; none refuses.
- Last figure out through rounding: 12 of 62 state another value they accept [P44]; 4 of 62 state that full marks are refused [P44] (L1-8(c), L1-16(a), L1-30(b), L1-30(c)); another 2 of 62 by "correct answer only" [P44] (L2-15(c)(ii), L2-29(b)); 44 of 62 don't say [P44].
- g = 9.81 for 9.8: 2 of 46 state an answer they accept for it [P46] (L1-12(a), L1-12(b)); 44 of 46 don't say [P46]. C-17 itself tells students to use 9.81.
- With g = 10 given, C-12(a) asks for 1 significant figure with no allowance; C-23(a)(b) ask for 1 but condone AWRT 1.2 and 5.6. The questions do not ask for 1 significant figure (current record §9).
- An algebraic answer left unsimplified: 8 of 36 state that it is accepted [P49]; 1 of 36 states that it loses the last mark [P49] (L1-29(b)); another 3 of 36 refuse the last mark by its wording, "simplified" [P49] (L1-13(b)(i), L2-1(a), L2-3(a)); 24 of 36 don't say [P49].
- A number put in for g where the answer is asked in terms of g: the C-24 and L1-23(a) reports name it as a weakness and L1-13(b)(i) needs g in its answer, but no scheme or report states the mark lost.
- A final angle left as an inverse sine, cosine or tangent: 1 of 14 states that the last mark is refused [P51] (L1-21(b)); 13 of 14 don't say [P51].
- A decimal without π where the question asks for the answer in terms of π: 1 of 2 refuses it outright [P50] (L2-8(a)); 1 of 2 doesn't say [P50].

## 11. Printed defects and source conflicts

Full lists: current record §9, legacy record "Printed defects", books-notes defect tables (C4-1 to 13, C7-1 to 12, H7-1 to 3, H12-1 to 4, O9-1 to 5, O24-1 to 5). Those that change an answer or a mark:

| Item | Defect |
|---|---|
| L2-28(b)(i) | Scheme prints reaction 11/5 mg. Its own line R = −(4/15)mg + mg gives +11/15 mg, after a sign change from mv²/r = mg + R. Rederived with R towards the centre (v² = 4gr/15, mg + R = mv²/r): R = −(11/15)mg, so **11mg/15 upward** |
| L2-16 | (b)(i) misses a ½ in the main energy line; its subtotal 3 is printed before the last (A1), so the printed subtotals read 15 against [16]: counting that A1 (the alternative shows four codes) the part is 4 and the total 16 |
| L2-2(b) | Scheme ends with a stray μ ≤ 0.4; its own line gives μ ≥ 4704/11760, so μ ≥ 0.4 as the question prints |
| L2-9(b)(ii) | Fraction printed upside down (784/392); it should be 392/784 = 0.5 |
| L2-27(b) | cos θ written √30/20 (should be √300/20) |
| L2-13(b), L2-29(a)(ii), L2-26(b), L1-10(b)(ii) | Printed code counts do not match the part marks |
| C-16 | Scheme total printed 6; parts are 9 |
| C-18 | Scheme circumference 7.84 × 10⁸π should be 7.68 × 10⁸π; answer right |
| C4-1 | WE4.4c: acceleration should be (−2π² cos πt, −2π² sin πt), force 10π² = 98.7 N, not 31 N |
| C4-6 | Ex 4C Q2d gives data no single mass satisfies |
| C7-7, C7-8 | WE7.7b vertical-speed formula and final height (50l/27, not 49l/27) |
| C7-4, C7-9 | Two exercise parts describe impossible cases |
| H7-1 | Example 7.4 mixes cm and m: N = 29.3 N and lift speed 2.29 m/s, not 23.8 N and 22.9 cm s⁻¹ |
| O24-3 | Oxford says the tangential component is not needed, then asks a question needing it |

**Conflicts between books** (books-notes table): banked tracks (beyond the specification in Hodder; unflagged in Oxford); tangential acceleration; the complete-circle threshold written strictly (Cambridge key points and examples, though its exercises ask for the boundary value) or with equality (Oxford), Hodder giving a condition that is only right for complete circles; μ friction marked A level in two books (Cambridge, Oxford) and given no level label in Hodder; the London Eye diameter (120 m or 135 m, H p158 and p289).

**Wording to read carefully (exam):** L1-2 calls a swing a vertical circle; L2-24 states no initial speed (the result needs zero); L2-5(a) at U² = 2ga the bead only approaches the top; C-23(c) does not say whether to ignore air resistance.

## 12. Limits

- Self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved. Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. Families and shapes are my grouping (J).
- Counted evidence: every scheme and report page was read again for the tables. Which parts a point "could arise in", and the labels in parts.csv, are my grouping (J), so the totals M can shift by a few; the stated verdicts are the firmest, then the readings (J), which no script or examiner has confirmed. A method credited only because it is the scheme's own route is counted as a reading.
- The paper identities, years and levels of the 90 entries are unconfirmed; no frequency is claimed beyond these 90 entries, and they are a collection, not a balanced sample of papers.
- Textbook answers have no publisher check (books-notes); the formula table states conditions from the books and from my own derivation, marked (J) where not printed.
- The specification pages supplied cover §3.3.4 only; other clauses were read through the MC record, not independently.
