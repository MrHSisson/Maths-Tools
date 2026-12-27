# MB catalogues: where the sources start, what they define, what they ask, how it is examined, where students go wrong

Topic: Further Mechanics, momentum and collisions (AQA 7366 / 7367, section 3.3.2). This is the lookup layer. The readable layer is [roadmap.md](roadmap.md); the row-by-row evidence is [cases.md](cases.md) (textbooks), [exam-record-current.md](exam-record-current.md) and [exam-record-legacy.md](exam-record-legacy.md), with book statements and defects in [books-notes.md](books-notes.md).

**Status.** Built by Claude on 22 Dec 2026, overview first: the evidence tables were completed, then the statements here were written from them. Self-checked, audited by Sonnet and Opus agents, and checked again before merge (correction-register.md §F); not independently approved. Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left. It makes no claim that any generator or tool can be built from it without further work.

**How every statement is marked.**
- A page citation means the statement is printed there.
- An entry ID (C-n current pack, L1-n Legacy 1, L2-n Legacy 2) points to its row in the exam records; "rep." means the examiner comment on that entry.
- A T-group or item ID (for example T11, H6 Eg6.12, O 8.1B-19) points to [cases.md](cases.md).
- "(J)" means my own judgement, grouping or count of my own classification. It is not printed anywhere.
- C3, C6 = Cambridge chapters 3 and 6 (PDF page of the chapter; C3 p32–37 are the second file's p1–6); H = Hodder chapter 6 (printed page); O = Oxford chapter 8 (printed page).

Sections: 1 starting points · 2 specification and scope · 3 vocabulary · 4 formulas and statements · 5 textbook question styles · 6 exam chains · 7 representations · 8 errors and warnings · 9 marking · 10 conflicts and defects · 11 limits.

---

## 1. Where each source starts, and its sequence

| Source | Starts with | Sequence |
|---|---|---|
| Cambridge 3 (A-level book, chapter "Momentum and collisions 1") | prerequisite questions on equations, speed from a drop, F = ma and KE (C3 p1); momentum and constant-force impulse (C3 p3–4) | impulse, vectors, variable force, Ex 3A → conservation (from Newton's third law, p12), coalescing, several collisions, Ex 3B → Newton's experimental law, fixed surfaces, further collisions, Ex 3C → checklist (p33), Mixed practice 3 (p34–37) |
| Cambridge 6 ("Momentum and collisions 2") | six prerequisite questions (C6 p1) | variable force and vector form, Ex 6A → oblique impacts and the impulse–momentum triangle, Ex 6B → checklist (p14), Mixed practice 6 (p15–18) |
| Hodder 6 ("Impulse and momentum") | opener on breaking a board (H p120); impulse (p121) | impulse, Ex 6.1 → conservation, Ex 6.2 → Newton's law of impact, Ex 6.3 → return to variable force (p139; first derived at p123, practised in Ex 6.1 Q9–10, p125) → impulse and momentum in more than one dimension, oblique impact on a plane, Ex 6.4 → oblique impact of spheres (p147, labelled extension), Ex 6.5 → key points (p153–154) |
| Oxford 8 ("Momentum") | opener and prerequisites (O p235); momentum and constant-force impulse, then conservation (p236) | 8.1 momentum, impulse, conservation, vectors → 8.2 collisions: experimental law, fixed planes → 8.3 impulses, constant and variable → summary (p254), review, exploration, assessment with marks (p257–260) |

Order differs: Cambridge teaches variable force before conservation and oblique impacts in a later chapter; Oxford teaches variable force after restitution and Hodder introduces it with impulse (p123, p125) and returns to it after restitution (p139); Oxford introduces constant-force impulse first (8.1) and returns to impulse, including variable force, last (8.3) (books-notes, conflicts table).

## 2. Specification wording and scope

| Clause | A-level 7367 (printed p21) | AS 7366 (printed p16–17) |
|---|---|---|
| MB1 | "Conservation of momentum for linear motion and cases where velocities are given as one or two dimensional vectors (problems which require resolving)." | same sentence ending "(resolving will not be required)." |
| MB2 | "Coefficient of restitution and Newton's Experimental Law. Use in direct collisions and impacts with a fixed smooth surface. Problems which require resolving." | "… fixed smooth surface (resolving will not be required)." |
| MB3 | "Impulse and its relation to momentum. Use of Ft = mv − mu. Problems which require resolving." | "Impulse and its relation to momentum (in one- or two-dimensions) (resolving will not be required). Use of Ft = mv − mu" |
| MB4 | "Impulse for variable forces. One dimension only. Use of I = ∫F dt." | same |

Scope readings. Each is judged on the wording above and on what the 34 current entries ask. The current pack prints no year or AS/A-level label (exam-record-current §1), so no entry can be assigned to a level by print.

| ID | Item | Reading (J) | Wording | What the papers ask |
|---|---|---|---|---|
| S1 | Resolving a velocity given as speed and angle | A-level only | AS excludes resolving in MB1–MB3 | current: C-9, C-13, C-18, C-24, C-26; legacy: L1-9, L1-17, L1-29, L2-2, L2-21, L2-29, L2-34 |
| S2 | Velocities and impulses given as vectors | AS and A-level | MB1, MB3 name vectors | current: C-1, C-5, C-11, C-14, C-22, C-27 |
| S3 | Normal (head-on) impact with a fixed smooth surface | AS and A-level | MB2 | C-3(b), C-4, C-21, C-33 (also C-29 and C-32 as variable force) |
| S4 | Oblique impact with a fixed smooth surface from speed and angle | A-level only | needs resolving (MB2) | C-9, C-24, C-26 (the wall is tested and found not smooth) |
| S5 | Vector-form rebound from a wall parallel to i or j | compatible with the AS wording, since no resolving is needed; no exam evidence | MB2 names smooth surfaces | no current or legacy entry; textbooks only (C6 WE6.2, 6B Q1–2; O 8.2 Eg2, 8.2A Q6–7, 8.2B Q4–5, 8.3 Eg4, 8.3B Q2–3, R-8, A-14) |
| S6 | Two-body collision from speeds and angles, momentum only (the same collision with velocities given as vectors is S2, C-5) | A-level only (needs resolving) | MB1 | C-13 (coalescing), C-18 (two snooker balls) |
| S7 | Oblique collision of two spheres using restitution along the line of centres | **not named by the specification; treat as outside the current content** | MB2 names "direct collisions and impacts with a fixed smooth surface" only. The sentence "Problems which require resolving" follows it and does not add two-body oblique restitution | **no current entry applies e to two bodies meeting obliquely.** Legacy L1-18 does (old specification). Hodder labels it extension (H p147). Oxford sets it, mostly without a level flag (O 8.3B Q4–5, Q16–18, A-8; 8.1B Q19 flagged) |
| S8 | Impulse from a rough surface, or from a blow not normal to a surface, found as a change of momentum | within MB3 (J); restitution at a rough surface is not named | MB3 | current papers ask the effect of roughness in words (C-9(b)) and test for it with numbers (C-26(b)); none asks for a rough-wall impulse. C-26(a) applies e to the normal components at a wall that C-26(b) shows is not smooth (only the along-wall component then changes); Cambridge computes a rough-wall impulse (WE6.5) and other non-normal impulses (6B Q7–9) |
| S9 | Variable force in two or three dimensions | outside | MB4 "one dimension only" | no entry |
| S10 | Strings becoming taut | a use of conservation of momentum (MB1); not named | MB1 | legacy L2-18, L2-36 only; no current entry |
| S11 | Water jets and continuous mass flow | a use of Ft = mv − mu; not named | MB3 | questions Oxford only (O 8.3 Eg2, 8.3A Q4–5, review Q9); Cambridge only mentions a rocket's falling mass, with a variable-mass integral, in a "Did you know?" box (C3 p9); no exam entry |
| S12 | Kinetic-energy loss | belongs to MC3; asked alongside MB | MB clauses do not name it | C-21; legacy L2-29(b) |
| S13 | "Perfectly elastic", "perfectly inelastic" | asked, though the clauses do not use the words | — | C-10, C-16(c), C-20(c) |
| S14 | Model refinements and criticisms | asked | — | C-18(e), C-34(b), L2-13(c)(iii) |

## 3. Vocabulary and notation

| Term or symbol | Meaning as printed | Where |
|---|---|---|
| momentum, mv | mass × velocity; a vector | C3 p3; H p153; O p236 |
| impulse, I or J | Ft for a constant force; change in momentum. Hodder writes J (and warns it is not the joule) | C3 p4; H p121, p127; O p236 |
| N s, kg m s⁻¹ | equivalent units; Oxford gives N s only, for both momentum and impulse | C3 p4; O p236 |
| average force | the constant force giving the same impulse in the same time | H p122 |
| principle of conservation of (linear) momentum | total momentum unchanged when no external forces act | C3 p12; H p126; O p236 |
| coalesce | move as one body after colliding | C3 p15, p21; H p132 |
| coefficient of restitution, e | ratio of separation to approach | C3 p21; H p132; O p242 |
| Newton's experimental law / Newton's law of impact | the restitution law | C3 p21, O p242 / H p132 |
| speed of approach, speed of separation | differences of the velocities along the line (H); defined as components along the line of impact (O) | H p133; O p242 |
| direct collision | along the common line of travel | O p236 |
| perfectly elastic | e = 1; no loss of kinetic energy in a direct impact or a smooth one (P8) | C3 p21; H p132; O p242 |
| perfectly inelastic (Oxford: "inelastic") | e = 0 | C3 p21; H p132; O p242, p254 |
| oblique impact | velocity not normal to the surface | C6 p6; H p142 |
| impulse–momentum triangle | mu + I = mv drawn as vectors | C6 p7–8; H p140 |
| line of centres | line joining the centres at impact | C3 p18; H p147; O p241 |

## 4. Formulas and statements, with conditions and variants

| ID | Statement | Conditions | Variants and limits | Where |
|---|---|---|---|---|
| P1 | momentum = m**v** | — | signed in one dimension | C3 p3; O p236 |
| P2 | **I** = **F**t = m**v** − m**u** | **F** constant (or the average force) | impulse of the resultant force; one constant force among others gives only its own impulse (J) | C3 p4; H p121–122; O p236 |
| P3 | I = ∫F dt = mv − mu | one dimension; limits are the times the force acts | area under a force–time graph, signed where the force is negative (the sign is J; example graph C6 6A Q1(d)); equals the momentum change when no other impulse acts in that line (J) | C3 p8; H p139; O p248 |
| P4 | total momentum before = total momentum after | no external forces on the system | holds for vectors, component by component (C3 p17); over a very short impact gravity's impulse is neglected (H p122) | C3 p12; H p126; O p236 |
| P5 | the two bodies receive equal and opposite impulses | Newton's third law | C-13(b), C-20(c), C-25(c)(ii) ask it in words | C3 p12; H p127; O p236 |
| P6 | coalescing: (m₁u₁ + m₂u₂) = (m₁ + m₂)v | as P4 | separation from rest or from a shared velocity is the reverse (C3 WE3.13; H Eg6.7) | C3 p15; H p129 |
| P7 | v₂ − v₁ = e(u₁ − u₂) | direct impact, u₁ > u₂; signed velocities along one line | equivalently separation speed = e × approach speed; needs v₂ ≥ v₁ | C3 p21–22; H p132–133; O p242 |
| P8 | 0 ≤ e ≤ 1 | — | e = 1 no kinetic energy lost **in a direct impact, or an oblique one with smooth surfaces** (components along the surface, or across the line of centres, unchanged); at a rough surface e settles only the normal components, so a fall in the component along the surface loses energy even with e = 1 (J; C-26(b) and C6 p9–10 WE6.5 are walls where that component falls, with e < 1); e = 0 bodies move together along the line of impact | C3 p21–22; H p132; O p242. Oxford's summary says "in general 0 < e < 1" (O p254) |
| P9 | fixed surface, normal impact: rebound speed = e × impact speed (v = −eu) | the surface does not move | the particle's momentum is **not** conserved; impulse on it has size mu(1 + e), away from the surface | C3 p25–26; H p132 |
| P10 | oblique impact on a smooth fixed surface: component along the surface unchanged; normal component reversed and multiplied by e | surface smooth, fixed | with α, β the angles **to the surface**: v cos β = u cos α, v sin β = eu sin α, tan β = e tan α; impulse (1 + e)mu sin α along the normal; KE lost ½m(1 − e²)u² sin² α. C-26(a) applies e to the normal components at a wall that is not smooth; the along-wall component then changes | C6 p6–9, p14; H p142–143; O p243 |
| P11 | vector form: wall parallel to **i**: a**i** + b**j** → a**i** − eb**j** | as P10, wall along a base vector | wall parallel to **j** swaps the roles | C6 p6 |
| P12 | m**u** + **I** = m**v** as a triangle | any single impulse | use when the impulse is not normal to a surface (rough wall, a kick, a deflection) | C6 p7–8, p9–11; H p139–142 |
| P13 | two smooth spheres, oblique: components perpendicular to the line of centres unchanged; momentum and restitution along it | smooth spheres | extension (S7). Hodder teaches it; Oxford sets it | H p147–150 |
| P14 | a string that becomes taut: both ends then share the velocity component along the string; the impulse acts along the string | light inextensible string | momentum of the connected bodies is conserved when neither end is held and no external impulse acts along the string (J, deduced from the cases; O 8.3B Q14, Q20(b); in Q20(a) an end is held, so it is not; a light rod in Q19 behaves alike; H 6.2-4; L2-18, L2-36) | (J) |
| P15 | jet stopped by a wall: force = (mass per second) × speed | no rebound | = ρAv² for a pipe of area A | O p249 |
| P16 | bouncing from height h: rebound height e²h; times and heights form geometric series | no air resistance, vertical | total distance h(1 + e²)/(1 − e²) (H 6.3-13) | (J) from T9 cases |

Modelling assumptions printed for sphere collisions: smooth, not spinning, impulse along the line of centres, unless told otherwise (C3 p18).

## 5. Textbook worked examples and exercises

Case rows by group (my grouping, J; counted from [cases.md](cases.md); T0 is prerequisites and activities).

| Group | Content | C3 | C6 | H6 | O | Rows |
|---|---|---|---|---|---|---|
| T0 | prerequisites, activities | 3 | 3 | 2 | 1 | 9 |
| T1 | momentum; constant-force impulse on a line | 21 | — | 9 | 6 | 36 |
| T2 | vector impulse, constant vector force | 3 | 6 | — | 3 | 12 |
| T3 | variable force | 7 | 18 | 5 | 15 | 45 |
| T4 | average force, braking, jets | 2 | — | 6 | 6 | 14 |
| T5 | conservation on a line | 24 | — | 16 | 32 | 72 |
| T6 | strings and rods | — | — | 1 | 21 | 22 |
| T7 | conservation with vectors | 6 | 4 | — | 15 | 25 |
| T8 | direct impact with restitution | 12 | — | 11 | 12 | 35 |
| T9 | fixed surface, normal impact, bouncing | 9 | — | 7 | 3 | 19 |
| T10 | successive and further collisions | 12 | — | 2 | 14 | 28 |
| T11 | oblique impact with a plane | — | 14 | 13 | 13 | 40 |
| T12 | impulse not normal to a surface | — | 7 | 3 | — | 10 |
| T13 | oblique spheres | — | — | 16 | 7 | 23 |
| Total | | 99 | 52 | 91 | 148 | 390 |

Worked examples: Cambridge 22 (ch. 3) and 7 (ch. 6), Hodder 15, Oxford 12 visible (books-notes counts).

**Where the books put each exercise set.** C3: 3A p10–11 (heading at the foot of p9), 3B p19–20 (heading at the foot of p18), 3C p31–33, mixed p34–37. C6: 6A p3–5, 6B p12–14, mixed p15–18. H: 6.1 p123–125, 6.2 p130–131, 6.3 p135–138, 6.4 p145–147, 6.5 p151–153. O: 8.1A p238–239, 8.1B p240–241, 8.2A p244, 8.2B p246–247, 8.3A p249–250, 8.3B p252–253, review p254–255, assessment p257–260.

**Recurring question styles, with where they occur.**

| Style | Examples |
|---|---|
| Table with one unknown per row (mass, velocity, impulse, force or time) | C3 3A-6, 3B-1; C6 6A-3; O 8.1A-1, 8.2A-1, 8.2A-2 |
| Read velocities or a force from a diagram or graph | C3 WE3.8; C6 6A-1, 6A-2; H 6.3-1, 6.3-5; O 8.3B-11, 8.3B-12 |
| Multiple choice | C3 mixed Q1–2; C6 mixed Q1–2 |
| Judge which outcome is possible | C3 Work it out 3.1 (printed with no possible set, D-list C3-1) |
| "Show that" with a printed result | C3 mixed Q9–12; C6 6B-5f; H 6.5-9, 6.5-10; O 8.1 Eg4, 8.1B-15, 8.2 Eg3, 8.2B-8, 8.2B-10, 8.3B-19a, R-11, A-7b, A-13c, A-15c, A-21a, A-25 |
| Explain a modelling point | C3 mixed Q9(c); H 6.1-6(iii), 6.2-7(ii), 6.5-9(iii); O 8.1B-7, A-14a(i), R-14 (state assumptions) |
| Explain whether there is another collision | O 8.1B-12, 8.1B-13, 8.2B-9, 8.2B-11, R-11, A-12c |
| Two cases from an unknown direction | C3 3B-11; C3 mixed Q8; O A-16, A-17 |
| Inequality for a further, or no further, collision | C3 WE3.22, mixed Q9, Q11, Q13, Q14; O 8.1B-15, 8.2 Eg3, Eg4, A-7b, A-13 |
| Energy attached to a collision | C3 WE3.16, WE3.17, 3B-12; H Eg6.4, 6.3 and 6.4 parts |
| Geometry of centres or of a table | C3 mixed Q12; C6 mixed Q7, 6B-11; H 6.5-11; O A-14 |
| Explosions, recoil and separation from rest | C3 WE3.13; H Eg6.7, 6.2-7, 6.2-8; O 8.1A-10, A-20 |
| Relative velocity after separation | H 6.2-6, 6.2-10 |
| Follow-on mechanics (suvat, constant retardation, projectile) | H 6.4-8, 6.4-9, 6.4-12; O 8.3B-15 |

**Level labels in the books.** Cambridge "A" badge: C6 WE6.3–6.7, 6B Q3–11, mixed Q3 and Q7; none in ch. 3; vector-form wall impacts (WE6.2, 6B Q1–2) and mixed Q9 are not badged. Hodder "A level only": oblique impact on a plane (H p142); extension: §5 and Ex 6.5 (H p147). Oxford "Full A Level": 8.1B Q18–19, 8.2B Q12–13, 8.3B Q19–20, review Q13–15 (Q13 is a speed-and-angle plane impact); its vector plane impacts and most sphere items carry no flag (books-notes).

## 6. Exam chains, counted over all 111 entries

Each entry is in exactly one family, by its main method (my classification, J). Marks are printed marks; the totals recount from the two records.

| Family | Shape | Entries: current / L1 / L2 | Parts | Marks: current / L1 / L2 |
|---|---|---|---|---|
| F1 | momentum only, at least one part where bodies combine | 4 / 18 / 9 = 31 | 55 | 8 / 88 / 66 = 162 |
| F2 | momentum only, bodies stay separate, including vector (**i**, **j**) collisions | 1 / 5 / 7 = 13 | 29 | 8 / 34 / 47 = 89 |
| F3 | direct impact using restitution (with any wall, second impact or impulse parts) | 11 / 5 / 9 = 25 | 81 | 95 / 61 / 113 = 269 |
| F4 | one body against a fixed surface, normal impact | 2 / 1 / 0 = 3 | 8 | 7 / 12 / 0 = 19 |
| F5 | impulse and momentum change on one body (given impulse, change of velocity, or constant or average force) | 2 / 0 / 1 = 3 | 5 | 5 / 0 / 6 = 11 |
| F6 | variable force: integral or graph | 9 / 7 / 5 = 21 | 45 | 40 / 51 / 32 = 123 |
| F7 | oblique impact with a fixed surface | 3 / 3 / 4 = 10 | 31 | 29 / 32 / 48 = 109 |
| F8 | two-body collision from speeds and angles (resolving), momentum only | 2 / 0 / 0 = 2 | 9 | 24 / 0 / 0 = 24 |
| F9 | two spheres obliquely with restitution | 0 / 1 / 0 = 1 | 2 | 0 / 7 / 0 = 7 |
| F10 | strings becoming taut | 0 / 0 / 2 = 2 | 4 | 0 / 0 / 14 = 14 |
| Total | | 34 / 40 / 37 = 111 | 269 | 216 / 285 / 326 = 827 |

**Members.**
- F1: C-1, C-14, C-22, C-27; L1-2, 5, 6, 7, 10, 14, 19, 20, 21, 24, 25, 26, 30, 31, 35, 38, 39, 40; L2-9, 11, 14, 17, 19, 23, 31, 32, 37.
- F2: C-5; L1-1, 11, 15, 28, 34; L2-3, 5, 12, 15, 16, 25, 27.
- F3: C-3, 7, 10, 12, 16, 20, 23, 25, 28, 31, 34; L1-4, 16, 23, 33, 36; L2-1, 4, 8, 10, 13, 20, 28, 33, 35.
- F4: C-4, C-21; L1-13.
- F5: C-11, C-33; L2-24.
- F6: C-2, 6, 8, 15, 17, 19, 29, 30, 32; L1-3, 8, 12, 22, 27, 32, 37; L2-6, 7, 22, 26, 30.
- F7: C-9, 24, 26; L1-9, 17, 29; L2-2, 21, 29, 34.
- F8: C-13, C-18.
- F9: L1-18.
- F10: L2-18, L2-36.

**Chain shapes inside the families (part order as printed).**

| Shape | Entries |
|---|---|
| F1: one step, find the combined velocity, speed or a mass | C-1, C-14, C-27; L1-2, 5, 6, 7, 10, 14, 19, 20 |
| F1: components give two unknowns (mass or velocity part), sometimes then a speed (L1-25(b), a speed before the collision) | C-22; L1-24, 25, 35, 40 |
| F1: combine, then a second scenario with the combined velocity or a final velocity given | L1-30, L1-38, L1-39; L2-19, L2-23 |
| F1: separate in opposite directions, find a mass; then combine with unknown direction, two cases | L1-26 |
| F1: combine, then speed, later position, retardation or the constant force that stops the combined body | L1-21, L1-31; L2-11, L2-14, L2-32(c) |
| F1: repeated captures (one at a time, or all at once for an unknown number, L2-17(b)) | L2-17, 31, 32, 37 |
| F1: vertical motion, then combine | L2-9 |
| F2: one unknown velocity or mass, then impulse, momentum change, position or angle | C-5; L1-11, 15, 28; L2-3, 15, 25 |
| F2: relation between final speeds (ratio, one stops, unknown direction) | L1-1, 34; L2-5, 12, 16 |
| F2: chain of three bodies and a condition | L2-27 |
| F3: total momentum before impact first, then used in the momentum equation | C-7(a), C-16(a) |
| F3: a blow of given effect starts the motion; find its impulse | L2-28(a), L2-35(a) |
| F3: momentum + restitution → show a speed or find both | C-3(a), 7(b), 16(b), 20(a), 23(a), 25(a), 28(a)(b), 31(a)(b); L1-4(a), 16(a)(b), 23(a), 33(a), 36(a); L2-1(a), 4(a), 8(a), 10, 13(a), 20, 35(b) |
| F3: range of e from a direction condition | C-7(c), C-20(b), C-23(b); L1-23(b); L2-4(a)(ii) |
| F3: then the next impact in the chain: another body, or the speed after a wall | L1-16(b), L1-36(b); L2-1(c), L2-8(b), L2-35(c) |
| F3: then a wall and/or a further collision condition | C-3(b); L1-16(c), L1-23(c), L1-33(b); L2-1(d) |
| F3: then where or when the next collision happens | L2-8(d), L2-28(b)(iii), L2-35(d) |
| F3: bounds from the admissible range of e (speed, impulse, mass) | C-25(b)(c), C-28(d); L1-4(b); L2-4(b)(ii), L2-28(c) (kinetic energy not increasing is also accepted, L2 rep.) |
| F3: e found from later data | C-23(c); L1-36(b); L2-1(b), L2-8(c) |
| F3: a final speed, a speed ratio or "one stops" given: momentum alone for the other speed, then e | C-34(a); L2-28(b)(i)(ii), L2-33 |
| F3: collision result, then the impulse on a sphere | L1-4(c), L1-16(d), L2-4(b)(i) |
| F3: all four speeds given: show a direction is kept, find e, then an unknown mass | C-12 |
| F3: meaning or words (elastic, inelastic, third law, friction, refinement) | C-10, C-16(c), C-20(c), C-25(c)(ii), C-28(c), C-31(c), C-34(b) |
| F3: impulse then force–time model | L2-13(b)(c) |
| F4: e from impact and rebound speeds, then used for a second impact speed | C-4 |
| F4: prove the kinetic energy lost at a bounce | C-21 |
| F4: repeated bounces: speed, times and total distance in terms of e | L1-13 |
| F5: impulse given as a vector: magnitude, then speed after | C-11 |
| F5: change of velocity gives the impulse (L2-24 then the average force) | C-33; L2-24 |
| F6: find impulse by integration (polynomial or exponential), then velocity, mass or time (in C-2 the impulse is given and the upper limit is the unknown) | C-2, 6, 15; L1-3, 22, 32; L2-22, 30 |
| F6: single integral or area | C-8, C-17, C-30; L2-26 |
| F6: momentum change gives the impulse, which fixes a constant in a force model | C-19, C-29, C-32; L1-12 |
| F6: force model given with the contact time, impulse then rebound speed (L1-37(c) then asks why it differs) | L1-8, L1-37 |
| F6: invert for a time from a target speed | C-15(b); L1-3, L1-22(c), L1-27, L1-32(c) |
| F6: greatest force in the model | C-29(b)(ii); L2-6(b)(iii) |
| F6: graph or sketch of the force | L2-6, L2-7 |
| F7: show or find a relation between angles, speeds or e from the components | L1-17, L1-29(a)(b); L2-2(b)(c), L2-21(a)(i)(ii), L2-29(a) |
| F7: e from the speeds and angles, or from the geometry of the path (then a time) | C-26(a); L1-9(a)(c) |
| F7: angle turned through | L2-21(a)(iii), L2-34(a) |
| F7: why the along-surface component is unchanged | L1-9(d); L2-2(a) |
| F7: percentage of kinetic energy lost | L2-29(b) |
| F7: rebound velocity then impulse (and average force) | C-9(a); L1-9(b); L1-29(c); L2-2(d), L2-21(b), L2-29(c), L2-34(b) |
| F7: is the surface smooth, or what changes if it is not | C-9(b), C-26(b) |
| F7: variable force at an oblique wall: impulse, bounds on a constant, then the speed after | C-24 |
| F8: oblique coalescence from speeds and angles: impulse on each with a reason, its angle, which particle crosses the line | C-13 |
| F8: two snooker balls: explain equal times, show an angle, find a speed, compare distances, refine the model | C-18 |
| F9: why one component is unchanged, then velocities using e | L1-18 |
| F10: common speed when a string tightens, then the impulse in the string | L2-18 |
| F10: two strings: common velocity, then the impulse in each and their ratio | L2-36 |

**Features across families (all current-pack counts; J).** Restitution appears in 16 of the 34 current entries (C-3, 4, 7, 9, 10, 12, 16, 20, 21, 23, 24, 25, 26, 28, 31, 34); a variable force in 10 (C-2, 6, 8, 15, 17, 19, 24, 29, 30, 32); velocities given as speed and angle in 5 (S1); multiple choice in 7 (C-8, 10, 14, 17, 27, 30, 33). By the record's clause tags: MB1 17 entries, MB2 16, MB3 16, MB4 10 (tags overlap).

**Repeats and reprints (count source appearances separately from tasks).**
- Within the legacy packs: L1-6 = L1-7 word for word; L1-24 and L1-25(a) share a stem and numbers.
- Thirteen legacy entries are reprinted in Cambridge mixed practice with the same data: C3 mixed Q3 = L1-2, Q4 = L1-10, Q5 = L1-5, Q6 = L1-15, Q8 = L1-1, Q10 = L1-4, Q11 = L1-16; C6 mixed Q3 = L1-17, Q4 = L1-12, Q5 = L1-3, Q6 = L1-11, Q7 = L1-9, Q8 = L1-8 (pages C3 p34–36, C6 p15–17). The other AQA-tagged items (C3 mixed Q7, Q9, Q12; C6 mixed Q9) match no pack entry (J).
- Within Oxford: assessment Q7 reuses the stem of 8.1B Q15; assessment Q13 (p258) is 8.2 Example 4 (p246) with every speed halved; 8.3 Example 4 (p250) is 8.2A Q7 (p244) with a mass and an impulse added.

## 7. Representations and diagrams

| Representation | What it encodes and what to watch | Where |
|---|---|---|
| Sketch on a line, arrows with speeds | positive direction must be chosen; an arrow shows the sense, the label is a speed; the exam figures listed show the before state only, students are told to draw before and after | C3 p4; H p126 ("always draw"); O p239, p245; C-3, 7, 12, 16, 23, 25, 31 |
| Column vectors or **i**, **j** | components already resolved | C-1, 5, 11, 14, 22, 27; L1 and L2 vector entries |
| Force–time graph | impulse is signed area; a peak time may be shown and not needed | C3 WE3.8; C6 6A-1; O 8.3B-11, 8.3B-12; C-17, C-30; L2-6, 7, 13 |
| Force given as a formula on an interval | the interval gives the limits; the zeros fix b in C-32(a), while k comes from the momentum change (C-19, 29, 32; L1-12) or is bounded by the range of e (C-24) | C-19, 24, 29, 32; L1-8, 12, 37 |
| Wall or cushion with angles | angles measured to the surface in the exam figures that give an incident direction (C-9, 24; L1-9, 17, 29; L2-21, 29, 34); C-26 gives its angles to the wall in words, with no figure; L2-2 gives the slope of the plane instead | F7 |
| Two paths meeting a marked line | angles of 30° and 45° to the line before two bodies join | C-13 |
| Table or plane seen from above | two walls, pockets, distances to a side | C-18; L1-9; C6 6B-11; H 6.5-11; O A-14 |
| Line of centres drawn or named | direction of the impulse | L1-18 figure; L1-28(d) (inferred from the impulse); H p147 |
| Strip of positions with collision marks | order of bodies and of impacts | O p239 (8.1 Eg4), p246 (8.2 Eg4) |
| Impulse–momentum triangle | m**u** + **I** = m**v** | C6 p7–8; H p140 |
| Snooker or string pictures | geometry, connected bodies | C-18; O A-14, A-15 |

## 8. Errors and difficulties (examiner reports), and the books' warnings

Each row lists the entries whose report states the problem. Proportions are the reports' own; grouping is mine (J). Reports: current Cm p30–36 (no report for C-19 to C-24 or C-30 to C-34); legacy L1m p42–47, L2m p43–47.

| ID | Reported problem | Entries |
|---|---|---|
| E1 | Direction not signed: speeds used as velocities, or reversal ignored | C-1, C-5(b) ("most common incorrect approach"), C-11(b), C-16(a) (2 N s for 1.2), C-18(b)(c), C-28(b) ("most common"), C-29(a) ("most common issue"); L1-1, 12(a), 30, 33(a), 37(b); L2-4(a)(i), 6(a), 9(b), 12, 16(a), 19, 21(b), 24(a), 29(c), 32(b) |
| E2 | Other sign errors (restitution, impulse, components) | C-3(b), C-5(c) (impulse sign not reversed), C-9(a)(iii), C-15(b), C-28(a)(d); L1-8(b), 9(b), 11, 23(c), 26(a), 28(c), 34(b), 36(a), 38; L2-1(a), 4(b)(i) (a disappearing minus sign not explained), 11, 15(a)(i) (vectors subtracted in reverse), 20, 22(a), 25(a), 30(b), 33(b), 34(a), 35(b) |
| E3 | Mass wrong, omitted or mismatched; not divided by the combined mass | C-1, C-5(a), C-14, C-27, C-25(c)(i); L1-2, 5, 10, 21(a), 24, 25, 30, 31(a), 35, 38, 39 (masses and velocities mixed), 40(a); L2-17(b), 28(a), 31, 37(b) |
| E4 | Weight used for mass, or g included | L1-35, 38; L2-27, 31, 32 |
| E5 | Restitution written wrongly, or its signs or quantities confused (L1-18(b) rep.: "ratio of two speeds and not velocities"; the signed form P7 is still correct) | C-4(b), C-16(b)(i) (errors "often seen", which the report calls unusual), C-25(a) ("very few"); L1-18(b); L2-10 |
| E6 | Conditions and inequalities: not formed, wrong way round, replaced by a value, unjustified, or poorly attempted | C-3(b), C-7(c), C-12(a)(i), C-28(c) (many gave no justification); L1-16(c), 23(b)(c); L2-4(a)(ii), 27(c) |
| E7 | 0 ≤ e ≤ 1 not used, the wrong end used, or a bound found hard | C-16(c) (e = 0 for perfectly elastic), C-25(b)(c)(i); L1-4(b) (strict inequality); L2-4(b)(ii), 28(c) |
| E8 | Speed and velocity (or scalar and vector) confused; negative magnitude | C-3(a), C-11(b), C-13(b); L1-11 (component equations not extracted), 15 (scalars mixed with vectors), 25(b), 31(b); L2-15 (vectors and scalars) |
| E9 | Impulse–momentum relation: not recognised, reversed, wrong body or mass, or a different quantity | C-2(b), C-5(b) (mu − mv), C-13(a) (formula quoted, hard to apply with components), C-6(a), C-5(c) (× for ÷ the time), C-15(b) (change in KE equated to impulse), C-25(c)(ii) (forces discussed, or impulse thought zero or smaller); L1-4(c); L2-7(b) (F = ma), 28(a), 35(a) (3mu), 36(b) (impulse in a string against net impulse on a sphere), 6(b)(iv) (area under the graph not seen as impulse) |
| E10 | Variable force: treated as constant or F × t; constant acceleration; differentiated; limits, dt or t against T | C-2(a)(i), C-6(a), C-15(a); C-8 and C-17 (J: the commonest wrong values, 1.8 and 35, equal force × time); L1-3, 12(b), 22(a)(c), 27, 32(a)(c), 37(a); L2-6(b)(ii) (sketch: symmetry missed, axes unlabelled or 1.2 missing), 13(c)(i) (sketch thought to be curved), 22(a), 30(a) |
| E11 | Inadmissible root kept | C-2(a)(ii) ("very small number"), C-15(b) |
| E12 | Resolving: wrong trig function, velocity not resolved, perpendicular change not isolated | C-9(a), C-26(a) (0.84); L1-17, 29(a) (tan(90° − α)), 29(c); L2-2(c)(d), 21(b), 29(b)(c), 34(b) |
| E13 | Angle: the wrong angle, or stopped short | C-13(c) (7° for 83°; velocity vector used); L2-21(a)(iii), 29(a) (15° not found), 34(a) (52.4° for 112.4°) |
| E14 | Explanation missing or vague (components, smoothness, comparison) | C-9(b), C-13(b), C-13(d) (velocity or momentum of A and B compared instead of B's motion after), C-16(c) (general comments not about the question, "more common" than using e = 0), C-18(a)(d), C-26(b) (e ≠ 1 or energy offered; values not stated); L1-9(d), 18(a); L2-2(a), 13(b) (impulse of B on A used without "equal and opposite") |
| E15 | Criticism offered when a refinement was asked | C-18(e) |
| E16 | Algebra or arithmetic slips, or answers left unsimplified | C-1, C-11(a) (−5 squared incorrectly, its most common error), C-12(b), C-15(b), C-25(a)(ii), C-26(a); L1-4(a) (not simplified), 5, 11, 19, 20, 21(a), 22(c), 28(a), 30, 31(a), 36(b), 38; L2-1(c), 4(a)(i), 5, 11(a), 12, 13(a), 19, 23, 25 |
| E17 | Units or rounding | C-12(b); L1-2 (grams), 27 (fewer than 3 s.f.); L2-9(a) (decimal time), 13(b) (km h⁻¹), 15(a)(i), 30(b) (5 g) |
| E18 | Stopped early or missed a case | L1-16(b), 26(b); L2-4(a)(i) |
| E19 | No before-and-after diagram, leading to sign errors | C-28; L2-20, 33(b), 35(b) |
| E20 | Working too sparse, or the printed answer used instead of both equations | L2-10, 13(a), 14(a) |
| E21 | Part often not attempted, or too hard for many | C-28(d), C-29(b)(ii); L1-13(b) |
| E22 | Momentum equation not set up, or conservation not applied correctly to the components found | C-13(a); L1-6, 7, 11, 40 (mass not found from the vector equation) |
| E23 | Particles wrongly assumed to coalesce | L1-1, L1-26(a) |
| E24 | Wrong quantity or value used, or a needed one not found | L1-12(b) (0.9 for 0.09), 35 (initial total momentum taken as zero); L2-1(d) (no marks without first using e = 4/5), 3(b) (wrong velocities), 8(a) (speeds interchanged), 8(c) (restitution used again), 12 (a value given to m), 9(b) (Q's speed at impact taken as 0 or 9.8), 14(c) (starting position not used), 16(b) (A's speed given for B's) |

Reports read that name no error: C-10; L1-14; L2-18, L2-26. Means printed for C-28: 59%, 47%, 13% and 32% for (a) to (d); C-29: 51%, 69%, 36%.

**Books' printed warnings.** Draw a diagram and state the positive direction; convert to kg, m, s (C3 p4). Order and signs in the experimental law (C3 p23). Momentum is not conserved against a fixed wall (C3 p25; O p243). A second collision needs the bodies approaching (C3 p29). Take "away from the wall" as positive (C6 p9). Mechanical energy is not conserved in a collision (H p122, p126; Hodder's own exception is e = 1 in a direct impact, p132). Always draw before and after (H p126). J for impulse is not the joule (H p127). Speed of approach is the component along the line of impact (O p242). Check that no external force acts (O p239).

## 9. Marking expectations

| ID | What the schemes require | Entries |
|---|---|---|
| M1 | Coalescence: the combined mass has to be used for the method mark in C-1, L1-14 and L1-21(a) (3v + 7v is accepted for 10v in the two legacy entries); an attempt using speeds for velocities earns nothing on C-1 | C-1 (M1 and rep.); L1-14, 21(a) |
| M2 | A correct restitution equation is its own mark, B1, in seven current parts; elsewhere the attempt earns a method mark and correctness an accuracy mark | B1: C-3(a), 7(b), 16(b)(i), 20(a)(i), 23(a), 25(a)(i), 28(a). M1 then A1: C-31(a), C-34(a); L1-4(a), 16(a), 36(a); L2-10, 13(a) (M0 if e is on the wrong side), 20(a) |
| M3 | Printed result ("show"): the final reasoning mark needs a complete, correct route (both equations in the collision entries; in C-2(a)(i) the integral, the limits and one further step shown) | C-2(a)(i), 7(b), 16(b)(i), 20(a)(i), 23(a), 25(a)(i), 28(a), 31(a) (no slips allowed), 34(a) (correct signs). Any valid algebra from the two equations is credited (C-7(b) rep.). Using the printed value to get the other speed loses marks: L2-10 (3 or 5 of 7, by whether both equations were set up), L2-13(a). Checking a printed value is not always penalised: L1-35(b)(i) accepts full verification |
| M4 | Range of e asked: both ends for the last mark. The method mark is given for an equality as well as an inequality (C-7(c), C-20(b), L2-4(a)(ii)), and a strict end at e = 1 is condoned | C-3(b) (0 < e ≤ 1/14); C-7(c) (5/9 < e ≤ 1; e < 1 condoned); C-20(b) (0 ≤ e < 2/3); C-23(b) (strict upper end condoned). One-sided printed bounds: L1-23(b)(c), L2-4(a)(ii) ("must be convincing about <"). Printed bounds on a speed: L1-4(b) (e ≤ 1 stated; a strict inequality lost marks), C-25(b) (both ends identified; the final inequality need not be written) |
| M5 | "Fully justify" is printed on six parts: give the deciding step in full (J) | C-15(b) (negative root clearly rejected), 18(d) (complete comparison), 23(b) (full range), 24(a) (integral linked to the impulse), 24(b) (both bounds explained), 26(b) (component values) |
| M6 | A smoothness verdict needs the two parallel components compared, with their numerical values stated for the last mark | C-26(b) |
| M7 | Accuracy and form: 2 s.f. required (C-26(a)); at least 3 s.f. (L1-27); units required (C-12(b); L2-6(a), 7(b), 15(a)(i)), but missing units are condoned in most current parts that mention them (C-1, 2(b), 4(b), 5, 6, 9(a)(iii), 11, 16(a), 19(a), 24(c)); a positive value required (e in C-4(a); magnitudes in C-5(b), C-9(a)(iii), C-13(b)), though legacy schemes sometimes accept a negative one (L1-9(b), 16(d)) | as listed |
| M8 | A refinement is asked in C-18(e) and C-34(b), and C-18(e) refuses a criticism; L2-13(c)(iii) asks for a criticism | as listed |
| M9 | Follow-through from the candidate's own earlier value is common, for example | C-3(b), 4(b), 6(b), 19(b), 22, 23(b)(c), 24(c), 25(c)(ii), 29(b), 32(c), 34(a) |
| M10 | Legacy penalties: consistent weight or mg in place of mass loses one mark (two in L2-14(b)); grams or mass ratios are condoned in L1-2, but ratios lose a mark in L2-14(b) | L1-1, 2, 5, 6, 7, 10, 14, 15, 20, 21, 24, 25, 26, 30, 31, 40; L2-14(b), 27 |
| M11 | Legacy alternatives labelled "not in the specification" | scalar product L1-28(b); e² energy route L1-13(c). Both are still credited |
| M12 | Integrals: a definite integral with dt and limits (C-15(a), B1 lost without them, rep.); a missing dt condoned in C-2(a)(i), limits condoned in L1-12(b). Evaluation by calculator allowed (C-6(a) rep., C-32(b)); integration shown where the result is printed (C-2(a)(i), C-24(a)) | as listed |
| M13 | Inadmissible roots: the final mark needs one value only | C-2(a)(ii) (if the negative one is stated), 15(b); L1-32(c), 36(b) |
| M14 | Explanations are marked on the deciding fact: | C-9(b) (each component of the impulse, and that the magnitude increases); C-13(b), 20(c)(ii), 25(c)(ii) (equal and opposite); C-13(d) (sign of the component perpendicular to the line); C-18(d) (two comparable quantities, numbers not needed); C-28(c) (0 ≤ e ≤ 1 used); C-31(c) (instantaneous, no distance or no work); L1-9(d), 18(a), L2-2(a) (smooth, so no force or impulse along the surface); L2-13(b) ("equal and opposite" stated if the other body is used, rep.) |

Mark-type letters and objective numbers are copied as printed in the records; their definitions are not in the packs.

## 10. Conflicts, ambiguities and printed defects

**Conflicts between books.** Restitution is stated with signed velocities (C3 p21), in speeds (H p132; signed-velocity form also at H p133) and both ways (O p242). e = 0 is "perfectly inelastic" (C3, H) or "inelastic" (O). The range is "0 ≤ e ≤ 1" (C3 p21; O p242) but "in general 0 < e < 1" in Oxford's summary (O p254). Impulse is I (C, O) or J (H). Level labels for vector plane impacts and sphere items differ (§5).

**Data defects: do not reuse as printed.**

| ID | Item | Problem |
|---|---|---|
| D1 | L2-25 | The collision cannot happen: momentum gives A (6, −5); along the direction of B's momentum change the spheres are still closing afterwards (e = −1/11). Scheme and report do not notice |
| D2 | O 8.1B Q19 (O p241) | data force e = 2 |
| D3 | C3 Work it out 3.1 (C3 p14–15) | none of the three offered outcomes is possible; columns labelled 2, 1, 3 |
| D4 | C3 WE3.16 (C3 p23) | the data do not conserve momentum, so its e and energy loss are meaningless |
| D5 | O 8.3B Q19 (O p253) | printed result has M where m is needed; impulse and velocity written with stray x and v factors |
| D6 | O assessment Q15(c) (O p259) | no e given for the A–B impact that must happen |
| D7 | O 8.3B Q17, Q18 (O p253) | line of centres or senses of motion not fixed: two readings |
| D8 | C6 6A Q1d graph (C6 p4) | axis crossing labelled 5; the drawn line crosses at 33/7 |

**Textbook misprints.** C3: KE 3.175m for 3.125m in WE3.14b (p17); m₁ printed twice for m₂ (p18); accuracy note and "impulse of the ball on the ground" (p28); 0.4 for 0.42u (p30). C6: −0.375 for −3.75 (p6); vector called a speed (p6); inset axes swapped in WE6.7 (p11); WE6.4 draws the initial normal component away from the wall (p9; answers stand); the "Did you know?" rocket equation omits the exhaust speed (C3 p9). H: experiment asks for v_a/v_s, giving 1/e (p132); ∫F δt (p139); figure numbers (p143, J); "m s¹" (6.4 Q3); subscripts lost in the sphere equations (p148, p150); key point 8 sign (p153); "magnitude" for component in the conservation statement (p126 and key point 6, p153, J); 6.4 Q12 "time moving" (J); 1.5 g golf ball (6.1 Q2, J); squares misplaced in the Example 6.15 note (p150; result stands). O: v_x j for v_y j (p243); e = v_y/u_y written with signed components, which would be negative (p243); e = 0 and 4/11 omitted from the no-collision range (p246); 4i for 4j (p250); force in "N s" (p250); "m s⁻¹" for g (p246–247); typos (p236, p241, p253, p254). Full list: books-notes.

**Scheme defects** (record PD-rows and the legacy defect table). Those that would mislead marking: C-23(c) prints 4u + 10e + 6u = 19u (the second term is 10ue; e = 9/10 is right); L2-37(b) prints 20/11 = 0.82 (correct 1.82); L2-8(a) two wrong lines and 7 codes for 6 marks; L2-35(d) wrong lines and 2 marks unaccounted; L2-14(b), L2-32(b), L1-28(b) codes short; L2-28(b)(ii) codes long; L2-22(a) e^(−1) for e^(−t); L2-34(b) "time × impulse"; L2-3(a) lost sign; L1-5 6i + 5j for 6i − 5j; L1-13(d) accepts "no energy loss", which contradicts e < 1 (J); C-31(a) "conservation of energy" for momentum; C-31(a) restitution bracket; C-28(b) repeats v_B for v_A; C-24(a) drops k from one integral value; C-29(b)(ii) shows an unrelated expression; C-28(d) sign in the middle line. Report labels that need mapping: C-9 "(c), (d)" are (a)(iii), (b); C-29 "(b), (c)" are (b)(i), (b)(ii); L1-28 "(b)" is (c); L2-6 "(c)" is (b)(iii); L1-19/L1-20 comment does not fit its data; L2-25 comment refers to a line of centres no part asks for.

**Question-pack misprints.** C-1 "m s¹"; L2-4(a)(ii) and L2-9(a)(ii) lose the numerators of 1/2 and 5/7; L2-5 "4m s"; L2-6(b) "l.2"; L2-3 overlapping line; L2-8(b) "constantly"; L2-31 "ravelling".

## 11. Limits

- Sources are the supplied packs and chapters; the packs were not compared with published AQA papers, so counts are not examination frequencies, and paper level is unconfirmed. The packs print no year; Cambridge prints one beside each of the thirteen reprints in §6: 2010 for L1-15, 16, 17; 2011 for L1-10, 11, 12; 2012 for L1-5, 8, 9; 2013 for L1-1, 2, 3, 4.
- Textbook answers were not supplied: every answer in cases.md is the reader's own working.
- Oxford printed p251 is missing.
- Family assignments, feature lists, error grouping and scope readings are my own (J).
- No generator or tool design is made or implied.
