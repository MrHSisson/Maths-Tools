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

Not stated in this chapter: T = 2π/ω as a formula (worked from first principles, C4 p4), friction law (assumed from A-level mathematics, rewind p11), Hooke's law (MP4-20 is flagged to chapter 5, p27).

### Printed warnings and tips
Draw a diagram first (C4 p2). Keep units consistent: angular speed, linear speed, distance and time (C4 p4); mass in kg (C4 p14). The force in F = ma is the resultant horizontal force towards the centre (C4 p12). A rod whose calculated tension is negative is in compression (C4 p17).

### Level labels
"A" badge and side bar mark A-level-only material: the position-vector work (p7–9), Ex 4B Q6–10, all of §3 and Ex 4C, and Mixed practice Q3, Q5, Q10–17, Q21, Q22. The opener says AS covers horizontal circles at constant speed, linear and angular speed, acceleration and forces; A level adds vector velocity and 3D problems (p1). Past AQA questions in Mixed practice carry year tags: Q18 2012, Q19 2012, Q20 2010, Q21 2009, Q22 2006 (p26–28; the book's claim, not matched to papers here).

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

