# MB roadmap: momentum and collisions

The readable route through the topic (AQA Further Mechanics, section 3.3.2). Lookup detail is in [catalogues.md](catalogues.md); row evidence in [cases.md](cases.md), [exam-record-current.md](exam-record-current.md), [exam-record-legacy.md](exam-record-legacy.md) and [books-notes.md](books-notes.md).

**Citations.** P-, S-, E-, M-, D- and F-numbers are rows in the catalogues. C-n, L1-n and L2-n are exam entries (current pack and two legacy packs). C3 and C6 are Cambridge chapter page numbers (PDF of the chapter), H and O are Hodder and Oxford printed pages. "(J)" is my judgement.

**Status.** Built by Claude on 22 Dec 2026 from the completed evidence records. Self-checked, audited by Sonnet and Opus agents, and checked again before merge (correction-register.md §F); not independently approved. Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. No generator or tool design is included.

**Sources consolidated.** Cambridge chapters 3 and 6, Hodder chapter 6, Oxford chapter 8 (printed p251 missing): 390 case rows. Exam evidence: 111 entries, 269 parts, 827 marks (current 34 / 84 / 216; legacy 77 / 185 / 611). The specification pages.

---

## 1. Where the topic sits

- It assumes: velocity and force as signed quantities and vectors, constant acceleration (for speeds from a drop or motion between collisions), F = ma, resolving at A level, kinetic energy, definite integration (C3 p1; C6 p1; O p235).
- It borders MC (work, energy, power): momentum is conserved in a collision, kinetic energy generally is not (H p122, p126). Energy loss is asked alongside MB but belongs to MC (S12; C-21, L2-29(b)).
- Content the specification names (S-table in the catalogues): momentum conservation in a line and with 1D or 2D vectors; restitution in direct collisions and impacts with a fixed smooth surface; impulse, Ft = mv − mu; variable force in one dimension, I = ∫F dt. AS and A level differ in one thing: **resolving is A level only** (MB1–MB3 wording).

## 2. Choosing the method from what is given (J)

| Given | Use |
|---|---|
| a constant force and a time, or a change of velocity | impulse: **I** = **F**t = m**v** − m**u** |
| a force as a function of time, or a force–time graph | I = ∫F dt, or signed area; then I = mv − mu |
| two bodies meet, stick or separate, nothing outside acts | conservation of momentum |
| e is given or asked, bodies collide directly (same line, either direction) | momentum **and** Newton's experimental law together; if all the velocities are already known, the law alone gives e (C-12(a)(ii), L2-28(b)(ii)) |
| a body meets a wall or floor head on | rebound speed = e × impact speed; momentum of that body is not conserved |
| a speed and an angle at a smooth wall | components: along unchanged, normal × e (A level) |
| velocity in **i**, **j** and a wall along **i** or **j** | change the sign and scale of the normal component |
| an impulse not normal to a surface, a rough surface, a kick or deflection | m**u** + **I** = m**v** as vectors or a triangle |
| "show that they collide again", "find the range of e" | find velocities in terms of the unknown (e, or a mass in L1-16(c) and L2-27(c)), then write an inequality; with numbers, compare the speeds (L1-33(b), L2-1(d)) |
| kinetic energy lost | compare ½mv² before and after |

## 3. The ideas, in the order students meet them

The order below is a teaching route (J) that puts the specification's simpler content first. The books differ (catalogues §1).

### Stage 1. Momentum and impulse in a line

- Momentum m**v** is a vector; in a line, choose a positive direction and sign every velocity (P1; C3 p3–4).
- Impulse of a constant force is Ft and equals the change in momentum, mv − mu (P2). N s and kg m s⁻¹ are the same unit (C3 p4).
- A rebound reverses the sign of v, so the change in momentum is a **sum** of the two speeds times m.
- Average force: the constant force with the same impulse in the same time (H p122). Over a very short impact the weight's impulse is neglected (H p122).
- Impulse belongs to the force named: the impulse of one force is not the momentum change if other forces act (J).

Textbooks: T1 and T4 (50 rows: 23 Cambridge, 15 Hodder, 12 Oxford); vector forms are T2 (12 rows). Jet and mass-flow questions are Oxford only (S11); Cambridge only mentions a rocket's falling mass, with a variable-mass integral, in a "Did you know?" box with no exercise (C3 p9).
Exams: impulse and momentum change on one body is the whole question in C-11 (impulse given, speed after asked), C-33 and L2-24; it is a part of many others.
Students go wrong: signs (E1), impulse formula reversed or times for divides (E9, C-5(b)(c)), grams and units (E17).

### Stage 2. Conservation of momentum in a line

- Total momentum is unchanged when no external forces act (P4); the two bodies get equal and opposite impulses (P5; C3 p12).
- Bodies that stick: one combined mass (P6). Separation from rest, recoil and explosions are the same equation run the other way (C3 WE3.13; H Eg6.7).
- Unknown direction after impact gives two cases (C3 3B-11; L1-1, L1-26(b)).
- Several collisions: take them one at a time (L2-31, L2-32, L2-37), or, when all the bodies end up moving together and only that velocity is wanted, write one equation for the whole system from start to finish (the schemes' main method in L2-17(b) and L2-36(a); the step-by-step route is also credited in L2-36(a), and reached the right result in L2-17(b)).
- A light **inextensible** string becoming taut: the connected bodies then share the velocity along the string and their total momentum is conserved when neither end is held and no external impulse acts along the string (P14; O 8.1B Q10, Q13; 8.2B Q7, Q11; 8.3B Q14, Q20; A-11, A-15; L2-18, L2-36). Not in the current pack (S10).

Exams: momentum-only work is the main method of 48 of the 111 entries (families F1 31, F2 13, F8 2, F10 2), and of 7 of the 34 current ones: five coalescence or vector items (C-1, C-5, C-14, C-22, C-27) and two long oblique two-body items (C-13, C-18).
Students go wrong: speeds used as velocities (C-1 scored zero for it), mass left out or the combined mass not used (E3; C-14 and C-27's commonest wrong answers), weight for mass (E4).

### Stage 3. Restitution: direct impact and head-on walls

- Newton's experimental law: separation speed = e × approach speed, v₂ − v₁ = e(u₁ − u₂) for u₁ > u₂ with signed velocities (P7; C3 p21–22; H p132; O p242).
- 0 ≤ e ≤ 1. e = 1 is perfectly elastic (no kinetic energy lost in a direct impact; in an oblique one this also needs smooth surfaces, Stage 7); e = 0 perfectly inelastic, the bodies move together (P8).
- Fixed surface: v = eu in the opposite direction; impulse on the body mu(1 + e) (P9; C3 p26).
- Standard solution: a momentum equation and a restitution equation, solved together; a diagram with the assumed directions. No scheme gives a mark for the diagram, but reports tie sign errors to its absence (E19).
- Friction from the horizontal surface does not change the speeds just after the impact, because the collision is instantaneous (C-31(c)); it can change the speeds with which the bodies arrive (C-34(b)).
- Bouncing: heights scale by e², times by e; the totals are geometric series (P16; T9; L1-13).

Exams: this is the largest family by marks, and the largest in the current pack. 25 entries have direct impact with restitution as their main method (F3: 11 current with 95 of the 216 current marks; 14 legacy), plus C-4, C-21, L1-13 against a surface (F4).
Typical chain (J from F3; every shape is in catalogues §6): momentum + restitution → the speeds, found (C-3(a), C-28(b)) or printed to be shown (C-7(b), C-16(b)(i), C-20(a)(i), C-23(a), C-25(a)(i), C-28(a), C-31(a)) → then one of: a range of e; a bound on a speed or impulse; e from later data (including from a given impulse); a wall or second impact; the impulse on a sphere (L1-4(c), L1-16(d), L2-4(b)(i)); when or where the next collision happens (L2-8(d), L2-28(b)(iii), L2-35(d)); a force–time model (L2-13(c)); an explanation.
Other starts: the total momentum asked first (C-7(a), C-16(a)); a blow that sets one body moving (L2-28(a), L2-35(a)); all the speeds given, with a direction or e to be deduced (C-12); final speeds partly given, so that momentum alone comes first and e after it (C-34(a), L2-28(b), L2-33).
Students go wrong: restitution inverted, or its signs or terms wrong (E5; the signed-velocity form P7 is correct when every velocity carries its sign), no diagram and inconsistent signs (E19), answer left negative where a speed is asked (E8).

### Stage 4. Conditions on e and further collisions

- A direction condition ("A reverses", "both move the same way") is an inequality on a velocity written in terms of e. When the range of e is asked, combine it with 0 ≤ e ≤ 1 and give both ends (C-7(c), C-20(b), C-23(b); M4). When a one-sided result is printed to be shown, only that bound is needed (L1-23(b)(c), L2-4(a)(ii)).
- The lower end: if a body is said to rebound or travel back, e = 0 is excluded (C-3(b), C-24(b)); if the bodies may move off together, e = 0 is included (C-20(b)).
- Bounds: substitute the ends of the **admissible** range of e (0 to 1, narrowed by any direction or collision condition; in L2-4 it is 0 ≤ e < 1/2), say which end gives which bound, and keep a strict end strict (C-25(b), C-28(d); C-24(b); L2-4(b)(ii)). Do not make an attainable end strict: a strict inequality lost marks in L1-4(b). Other arguments are credited: C-24(b) can be argued from "rebounds at the same normal speed" and "more than enough to stop it" without naming e, and L2-28(c) from kinetic energy not increasing.
- Another collision happens only if the bodies are then approaching, or the one behind is faster (C3 p29). "B does not hit A again" is that inequality reversed (C-3(b)).

Exams: further-collision conditions in C-3(b), L1-16(c), L1-23(c), L1-33(b), L2-1(d), L2-27(c). L2-8(d) and L2-35(d) ask where the next collision happens, and L2-28(b)(iii) when.
Students go wrong: several reports call further-collision parts hard (C-3(b) "very few fully correct"; L1-16(c), L1-23(c), L2-27(c)), though L1-33(b), a numerical comparison, was well answered. For justifying a direction, the C-28(c) mean was 13%. Inequalities not formed or reversed (E6), the range of e not used (E7).

### Stage 5. Vectors

- Momentum and impulse hold component by component; speed is the magnitude, found last (C-11(b), L1-21(b), L1-31(b); L1-25(b) asks it for a velocity before the collision).
- Unknowns in the components: one equation from each (C-22, L1-24, L1-40).
- A collision in two dimensions with no restitution is Stage 2 in components; directions of impulses give the line of centres (L1-28(d)).
- AS level: velocities are given as vectors and no resolving is needed (S2). A level adds speeds with angles: resolve, then conserve (S6; C-13, C-18).

Students go wrong: speeds in place of vectors (C-11(b)), a velocity given when a speed was asked (E8), the angle of the velocity given for the angle of the impulse (C-13(c)).

### Stage 6. Variable force, one dimension

- I = ∫F dt between the given times, then I = mv − mu (P3; AS and A level, MB4). Integrating the acceleration F/m to get v is also credited (C-6(b) scheme) but was more demanding and less often finished (C-6 report).
- From a graph: the area under it (C3 WE3.8), counted negative where the force is negative (J; C6 6A Q1(d) has such a graph). A linear force may be done by area instead of integration (L1-32(a) alternative).
- A force model with an unknown constant: the momentum change fixes it (C-19, C-29, C-32, L1-12); in C-24(b) the range of e bounds it instead. The greatest force is a separate step: calculus or symmetry for a quadratic (C-29(b)(ii), L2-6(b)(iii)), the area for a triangle (L2-13(c)(ii)).
- Write the definite integral with its limits and dt: C-15(a) lost its first mark without them, though C-2(a)(i) condones a missing dt and L1-12(b) condones the limits (M5). A calculator may evaluate it where the value is what is wanted (C-6(a), C-29(b)(i), C-32(b)); a printed result needs the integration shown (C-2(a)(i), C-24(a)).

Exams: main method of 21 entries (F6: 9 current, 12 legacy) and also in C-24 and L2-13(c) (a triangular force–time model); 10 current entries in all use a variable force.
Students go wrong: force treated as constant, I = Ft or constant acceleration (E10); inadmissible root kept (E11).

### Stage 7. Oblique impact with a fixed surface (A level)

- Smooth surface: component along it unchanged; component normal to it reversed and multiplied by e (P10). With angles to the surface: v cos β = u cos α, v sin β = eu sin α, so tan β = e tan α; impulse (1 + e)mu sin α, normal to the surface; kinetic energy lost ½m(1 − e²)u² sin² α (C6 p6–9; H p142–143; O p243).
- Deflection is the sum of the angles before and after, both measured to the surface (L2-21(a)(iii), L2-29(a), L2-34(a)).
- tan β = e tan α may be recalled and used to find an angle (C-9(a)(ii) report); where a relation of this kind is what is to be shown, it has to come from the two component equations (L1-17(a), L1-29(a)).
- Wall along **i** or **j**: work in components (C6 p6).
- Impulse not normal to the surface (rough wall, kick): m**u** + **I** = m**v**, triangle (P12; C6 p7–8).
- Is the wall smooth? Compare the two components along the wall and quote both values (C-26(b); M6). If there is friction, say what happens to each component of the impulse and that its magnitude increases (C-9(b)).

Exams: main method of 10 entries (F7: 3 current, including C-24 with its variable force; 3 in Legacy 1 and 4 in Legacy 2).
Students go wrong: wrong trig function or unresolved velocity (E12), the unchanged along-plane component not used (L2-2(c)), the unchanged component altered for two spheres (L1-18(b)), angle not completed (E13), vague smoothness arguments (E14).

### Stage 8. Extension: two spheres meeting obliquely

- Components perpendicular to the line of centres are unchanged; along it apply momentum and restitution (P13; H p147–150).
- **Scope (S7, J): the specification names restitution only for direct collisions and fixed smooth surfaces. No current-pack entry applies e to two bodies meeting obliquely.** Hodder labels this extension. Oxford includes such questions, mostly without a level flag, and the older-specification L1-18 sets one. Treat it as enrichment unless the board shows otherwise.
- Two bodies meeting obliquely **without** restitution is examined (C-13, C-18): that is momentum in components.

Textbooks: T13 (23 rows: 16 Hodder, 7 Oxford).

## 4. How it is examined: the families

Counts are entries by main method, my classification (catalogues §6; each entry once).

| Family | Current | Legacy | Marks, current |
|---|---|---|---|
| F1 momentum only, bodies combine | 4 | 27 | 8 |
| F2 momentum only, stay separate | 1 | 12 | 8 |
| F3 direct impact with restitution | 11 | 14 | 95 |
| F4 head-on against a surface | 2 | 1 | 7 |
| F5 impulse and momentum change on one body | 2 | 1 | 5 |
| F6 variable force | 9 | 12 | 40 |
| F7 oblique wall | 3 | 7 | 29 |
| F8 two-body from speeds and angles (resolving), momentum only | 2 | 0 | 24 |
| F9 oblique spheres with e | 0 | 1 | 0 |
| F10 strings jerking taut | 0 | 2 | 0 |
| Total | 34 | 77 | 216 |

How the current pack differs from the legacy packs (J, from every question page):

- **Only in the current pack:** multiple-choice items (C-8, 10, 14, 17, 27, 30, 33); two bodies meeting at given speeds and angles (C-13, C-18); "fully justify" (six parts, catalogues M5); an open request for the range of e (C-3(b), 7(c), 20(b), 23(b)), where the legacy packs always print the bound to be shown; a request to refine the model (C-18(e), C-34(b)).
- **Only in the legacy packs:** strings (L2-18, L2-36); chains of three bodies (L1-16, L1-36, L2-1, L2-27, L2-28, L2-32) and repeated captures (L2-17, L2-31, L2-37); repeated bounces (L1-13); where or when the next collision happens (L2-8(d), L2-28(b)(iii), L2-35(d)); an unknown direction giving two answers (L1-1, L1-26(b)); restitution between two spheres meeting obliquely (L1-18).

Explanation and modelling parts occur in both: current C-9(b), C-12(a)(i), C-13(b)(d), C-16(c), C-18(a)(d)(e), C-20(c)(ii), C-24(b), C-25(c)(ii), C-26(b), C-28(c), C-31(c), C-34(b); legacy L1-9(d), L1-13(d), L1-18(a), L1-37(c), L2-1(d), L2-2(a), L2-6(b)(iv), L2-13(c)(iii). These describe the supplied packs, not all papers.

## 5. Where students go wrong, in one list

Signs and direction (E1, E2); mass handling (E3, E4); restitution written wrongly (E5); inequalities and the range of e (E6, E7); speed against velocity (E8); impulse and momentum confused (E9); variable force treated as constant (E10); resolving and angles (E12, E13); explanations without the deciding fact (E14); refinement answered as criticism (E15, C-18(e)); particles assumed to coalesce (E23); a momentum equation not set up (E22); a wrong quantity or value used (E24). Proportions and entry lists are in catalogues §8.

## 6. Boundaries and cautions

- **AS against A level:** the only printed difference is resolving. The packs print no level labels, so no entry is assigned to a level by print (S-table).
- **Momentum against a wall:** not conserved for the body, because the wall is not free to move (C3 p25; O p243).
- **Kinetic energy:** in a direct impact, or an oblique impact where the surfaces are smooth (the components along the surface, or across the line of centres, are unchanged), kinetic energy is lost unless e = 1. Restitution settles only the normal components: at a rough surface a fall in the along-surface component loses energy even if e = 1 (C-26(b) is a wall where that component falls; C6 p9–10 WE6.5 computes a rough-wall impulse). Never use conservation of energy across an impact with e < 1, or where the along-surface component changes. One current scheme line says "conservation of energy" where momentum is meant (C-31(a)).
- **Do not reuse defective data** (D1–D8), in particular L2-25, whose collision cannot happen, and O 8.1B Q19, which needs e = 2.
- **Unverified:** whether later AQA papers have set oblique sphere-to-sphere restitution; the packs supplied are not a complete set of papers, and they were not compared with published papers.
