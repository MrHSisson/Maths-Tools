# MD case tables: textbook examples, activities, exercise and assessment questions (circular motion)

Status: built by Claude (agent `md-books`, Sonnet 5.6) on 22 Dec 2026 from page images of the three textbook series. Self-checked only; **not an independent approval**. Book notes, statements, warnings, defects, coverage and counts: [books-notes.md](books-notes.md). Exam papers are not covered here.

Books in these tables so far: Cambridge ch. 4.

## Reading it

- One row per worked example, activity, exercise question or question part, and assessment question. Where parts differ only in numbers they share a row and the part letters are named.
- **Answer** is this agent's own working from the question and figure; no publisher answer pages were supplied. Where a printed worked solution differs, the row says so.
- **Grouping** into T0–T16 is this agent's own judgement (J). A question spanning two ideas is placed with its main idea, or split by part.
- **Locator**: `C4 p` / `C7 p` = page of the Cambridge chapter PDF; `H p` = Hodder printed page; `O p` = Oxford printed page. **IDs**: `C4 4A-1a` = Cambridge Exercise 4A Q1a; `WE` = worked example; `WIO` = Work it out; `MP` = Mixed practice; `BYS` = Before you start.
- **Conditions**: "A" = marked A Level only by the book; `g` is stated where it matters.

## T0. Prerequisite checks, openers and activities that are not MD cases

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 BYS-1 | C4 p1 | 3 m/s; 3 s covers 1/12 of a circular track | track length | 108 m | constant speed | arc proportion |
| C4 BYS-2 to 5 | C4 p1 | translation (2,3) to (−3,10); point (3,4) on circle radius 5; constant a = 3, u = 2, s0 = 3; 150° | vector; angle; v(t), s(t); radians | (−5, 7); 53.1°; v = 3t + 2, s = 1.5t² + 2t + 3; 5π/6 | — | readiness: vectors, trigonometry, calculus, radians |

## T1. Turning: angle, angular speed, linear speed, period and frequency

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 WE4.1a, b | C4 p2 | radius 5 cm, one revolution in 20 s | angle per second; arc per second | π/10 = 0.314 rad; π/2 = 1.57 cm | constant rate | arc length l = rθ; diagram first |
| C4 WE4.2a, b | C4 p3–4 | two marbles, radii 2 cm and 5 cm, both 3.5 rad/s | linear speeds; time for one turn | 7 and 17.5 cm/s; 2π/3.5 = 1.80 s (both) | concentric circles | same ω gives same period, different v |
| C4 WE4.3a, b, c | C4 p4 | radius 2 m, 0.6 rev/min | rev/s; ω; v | 0.01; π/50 = 0.0628 rad/s; 0.126 m/s | — | unit chain from rev/min |
| C4 WIO4.1 | C4 p4–5 | circles 5 cm and 7 cm; A has v = 2.5 m/s, B has ω = 6 rad/s | which has greater ω; find the wrong solutions | A: 2.5/0.05 = 50 rad/s > 6; solution 3 correct, 1 omits the cm to m conversion, 2 uses ω = rv | — | error spotting; B's radius is not needed |
| C4 4A-1a(i, ii) | C4 p5 | ω = 3.4, r = 3 m; ω = 2.11, r = 0.2 m | v | 10.2; 0.422 m/s | — | v = rω |
| C4 4A-1b(i, ii) | C4 p5 | v = 7, ω = 4; v = 3.2, ω = 0.2 | r | 1.75 m; 16 m | — | reverse for r |
| C4 4A-1c(i, ii) | C4 p5–6 | r = 30 cm, v = 3 m/min; r = 124 mm, v = 10 km/h | ω | 0.167; 22.4 rad/s | — | mixed units |
| C4 4A-1d(i, ii) | C4 p6 | 2 rev/s on r = 2 cm; 10 rev/min on r = 3 m | v | 8π = 25.1 cm/s; π = 3.14 m/s | — | ω from revolutions |
| C4 4A-2a, b, c | C4 p6 | period 15 s with v = 30; 20 rev in 30 s with v = 10; period 1 min with v = 5 | ω (rad/s); r | 2π/15 = 0.419, 71.6 m; 4π/3 = 4.19, 2.39 m; π/30 = 0.105, 47.7 m | constant speed | period or frequency given instead of ω |
| C4 4A-3a, b | C4 p6 | cyclist, r = 75 m, v = 8 m/s | ω; time for a lap | 0.107 rad/s; 58.9 s | — | context |
| C4 4A-4a, b, c | C4 p6 | disc r = 10 cm, 1 rev per 45 s | ω; rim speed; radius of a disc whose rim moves at 1 m/s (same ω, J) | 0.140 rad/s; 1.40 cm/s; 7.16 m | — | part c changes the disc without saying ω is kept |
| C4 4A-5 | C4 p6 | connected gear wheels, radii 5 cm and 10 cm, A at 0.5 rad/s | ω of B | 0.25 rad/s (meshed, equal rim speeds, J) | "connected" not defined | gears: equal v, not equal ω |
| C4 4A-6a, b | C4 p6 | running track: two 100 m straights, semicircles of diameter 64 m, 7 m/s (diagram) | lap time; ω on the bends | (200 + 64π)/7 = 57.3 s; 7/32 = 0.219 rad/s | inside lane | straight plus circular parts; diameter given |
| C4 4A-7a | C4 p6 | moon: orbit about 7 h, mean distance 128 000 km | modelling assumptions | circular orbit, constant speed, moon a particle, distance = radius | — | modelling words |
| C4 4A-7b(i, ii) | C4 p6 | same | ω in rev/min and rad/s; v in km/s | 0.00238 rev/min = 2.49×10⁻⁴ rad/s; 31.9 km/s | — | large-scale units |
| C4 MP4-1 | C4 p23 | r = 30 cm, v = 3 m/s (four options) | ω | 10 rad/s (C) | — | multiple choice |

## T2. Radial acceleration and the force to the centre (one horizontal force or a force not analysed)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 WE4.4a | C4 p8 | r(t) = (2 cos πt − 2, 2 sin πt + 1), 0 < t < 2, m = 5 kg | show the path is a circle | (x + 2)² + (y − 1)² = 4 | A (vector section) | see T10; centre not at the origin |
| C4 WE4.5a, b | C4 p9–10 | 200 g ball, string 150 cm, smooth table, v = 4 | acceleration; tension | 16/1.5 = 10.7 m/s² to the centre; 2.13 N | light inextensible string | unit conversion; tension is the resultant |
| C4 WE4.6 | C4 p10 | 1 kg toy car, ω = π/30, r = 20 m | centripetal force | 0.219 N | — | a = rω² |
| C4 4B-1a, b | C4 p10 | (ω = 4, a = 5), (2.33, 7); (v = 5, a = 7), (3.56, 9) | r | 0.313, 1.29 m; 3.57, 1.41 m | — | rearranging rω² and v²/r |
| C4 4B-1c, d | C4 p10–11 | (m 20, r 0.3, F 340), (35, 0.5, 150); (5, 2, 90), (0.5, 0.4, 30) | v (c); ω (d) | 2.26, 1.46 m/s; 3, 12.2 rad/s | — | F = mv²/r or mrω² reversed; question header prints ω in rad⁻¹ (C4-2) |
| C4 4B-2a(i–iii) | C4 p11 | 2 kg ball, smooth table, r = 1 m, v = 2 | acceleration; force; diagram | 4 m/s²; 8 N; diagram | — | diagram asked |
| C4 4B-2b(i–iii) | C4 p11 | 2900 kg car, diameter 50 m, 35 km/h | same | 3.78 m/s²; 11 000 N; diagram | — | diameter and km/h |
| C4 4B-2c(i–iii) | C4 p11 | 200 g on 15 cm string, smooth table, 1 rev per 20 s | same | 0.0148 m/s²; 2.96×10⁻³ N; diagram | — | g, cm and period conversion |
| C4 4B-4a, b | C4 p11 | 2 kg on 30 cm string, horizontal circle | tension at v = 3; at ω = 6 | 60 N; 21.6 N | plane not stated; no weight considered | same data, v or ω |
| C4 4B-5 | C4 p11 | child on roundabout, constant ω, moves from half way out to "1/3 away from the edge" | effect on the inward force, with calculation | force ∝ r: r from R/2 to 2R/3, factor 4/3 (J reading of the position) | constant ω | proportional reasoning; position wording ambiguous |
| C4 MP4-2 | C4 p23 | 300 g, r = 340 mm, 20 rev/min (four options) | force | 0.447 N (A) | — | multiple choice, units |
| C4 MP4-4a, b, c | C4 p23 | 200 g, r = 5 m, v = 8 | ω; period; force | 1.6 rad/s; 3.93 s; 2.56 N | — | chain v → ω → T → F |
| C4 MP4-6a, b | C4 p23–24 | 0.5 kg, string 350 cm, smooth table, ω = 1.96 | acceleration; tension | 13.4 m/s²; 6.72 N | — | cm to m |

## T3. Friction supplies the central force: flat bends, turntables, rotating surfaces

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 4B-3 | C4 p11 | 3500 kg car, bend radius 35 m, greatest speed 25 km/h before it leaves the circle | acceleration; greatest force to the centre | 1.38 m/s²; 4820 N | force source not named | wording says it moves outwards "tangentially from the centre" (C4-3) |
| C4 4B-6a, b | C4 p11 | car, r = 55 m, μ = 0.1 | greatest speed (km/h); is μ sensible | √(μgr) = 7.34 m/s = 26.4 km/h; very low (icy or wet), model questionable | A; g not stated, 9.8 taken | interpretation of μ |
| C4 4B-7 | C4 p11 | particle 13 cm from centre of rough disc, 12 rev/min, limiting | μ | rω²/g = 0.0209 | A; horizontal | text switches to "marble" (C4-4) |
| C4 4B-9a | C4 p12 | bend radius 25 m; asphalt μ 0.72, concrete μ 0.85 | list assumptions | particle, horizontal road, friction the only sideways force, constant speed, no air resistance | A | modelling |
| C4 4B-9b(i, ii), c | C4 p12 | dry 0.72, 0.85; wet 0.25, 0.45 | greatest safe speed, km/h | dry 47.8, 52.0; wet 28.2, 37.8 | A | comparison across surfaces |
| C4 4B-9d | C4 p12 | concrete dearer | recommend a surface | concrete gives the higher limit, especially wet (open judgement) | A | evaluation |
| C4 MP4-5a | C4 p23 | particle on rough table, μ = 0.6, about to leave | diagram of forces and acceleration | weight, R, friction towards centre; a towards centre | A; g = 9.81 | diagram only |
| C4 MP4-5b | C4 p23 | r = 30 cm | speed | 1.33 m/s | A | μg r |
| C4 MP4-7 | C4 p24 | 1.2 t car, v = 5.2, r = 25 m | friction needed | 1300 N | flat road implied | tonnes |
| C4 MP4-18 (AQA 2012) | C4 p26 | parcel on rough van floor, μ = 0.85, bend radius 34 m (plan diagram) | greatest speed without sliding | √(0.85 × 9.8 × 34) = 16.8 m/s | friction only | context: object inside vehicle |

## T4. Connected particles in a horizontal plane: hole in a table, two particles on one rod or string

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 4B-8 | C4 p11–12 | A 40 g on rough spinning table (μ = 0.4), string 30 cm through smooth hole, B 30 g hanging 15 cm down | speed of A about to move off | T = 0.294 N, friction 0.157 N inward; v² = 1.69; v = 1.30 m/s | A; r = 0.15 m; friction inward | hole plus friction; radius from string length |
| C4 MP4-8 | C4 p24 | light rod AB length l, masses m (A) and 3m (B), pivot C, equal tensions | show AC = 3l/4 | m·AC = 3m(l − AC) | horizontal circle | two particles one rod, proof |
| C4 MP4-9 | C4 p24 | P (m) on smooth table r = 0.25, Q (4m) hanging below hole (diagram) | ω of P | √(16g) = 12.5 rad/s | smooth table and hole | standard hole problem |
| C4 MP4-19a, b, c (AQA 2012) | C4 p26 | A 1.4 kg on smooth table r = 0.3, B 2.1 kg hanging (diagram) | ω; speed; period | 7.00 rad/s; 2.10 m/s; 0.897 s | g = 9.81; smooth hole | standard hole chain |

## T5. Elastic strings and springs in circular motion

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 MP4-20 (AQA 2010) | C4 p26–27 | 8 kg, elastic string l = 1.2 m, λ = 192 N, v = 3, smooth horizontal (diagram) | radius | 160(r − 1.2) = 72/r: r = 1.5 m | needs elastic strings (flagged "Chapter 5") | Hooke's law as centripetal force |

## T6. Conical pendulum: one string or rod at an angle

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 WE4.7a, b | C4 p14–15 | 200 g, string at 60° to downward vertical, centre 2 m below the fixed point | tension; ω | 3.9 N; √4.9 = 2.21 rad/s | A; g = 9.8 | r = h tan θ |
| C4 4C-1a(i, ii) | C4 p18 | conical pendulum, m and θ given (2, 20°; 3.5, 35°) | tension | 20.9 N; 41.9 N | A; g = 9.8 | from vertical equation |
| C4 4C-1b(i, ii) | C4 p18 | m, ω, l given (2, 3, 2; 3.5, 3, 1.5) | tension | 36 N; 47.3 N | A | T = mlω² independent of θ |
| C4 4C-1c(i, ii) | C4 p19 | θ, l given (30°, 2.2; 60°, 3.75) | ω | 2.27; 2.29 rad/s | A | cos θ = g/(lω²) |
| C4 4C-1d(i, ii) | C4 p19 | ω, l given (3.25, 1.2; 5.2, 3.2) | θ | 39.4°; 83.5° | A | solve for angle |
| C4 4C-2a | C4 p19 | diagram: l = 25 m, 5 kg, ω = 4 | θ | 88.6° | A; incomplete force diagram given | read data from diagram; unrealistic length |
| C4 4C-2b | C4 p19 | diagram: 30°, 1 m, 0.2 kg | ω | 3.36 rad/s | A | |
| C4 4C-2c | C4 p19 | diagram: string 13 m, depth 12 m, 10 kg | tension | 106 N | A | cos θ from lengths |
| C4 4C-2d | C4 p19–20 | diagram: 25°, 1.2 m, T = 56 N, ω = 16 | mass | vertical: 5.18 kg; horizontal (T = mlω²): 0.182 kg — data inconsistent (C4-6) | A | printed data cannot all hold |
| C4 4C-8 | C4 p21 | conical pendulum, l = 2 m, 3 kg, v = 3 m/s | tension; radius | cos θ = 0.796: T = 36.9 N, r = 1.21 m | A | v given instead of ω: quadratic in cos θ |
| C4 MP4-3 | C4 p23 | ω = 3.4, l = 2 m (four options) | angle | 64.9° (D) | A | multiple choice |
| C4 MP4-22a, b (AQA 2006) | C4 p27–28 | 2 kg, 30° to vertical, r = 0.6 m | show T = 22.6 N; speed | 2g/cos 30° = 22.6; v = 1.84 m/s | A | r given, not l |

## T7. Two strings or rods, beads and rings threaded on strings

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 WE4.8a, b | C4 p15–17 | 0.8 kg on light rods AP, BP to two points on the vertical axis; AB 0.25, BC 0.07, CP 0.24; v = 3 | force in BP; force in AP and whether tension or compression | T_BP = 32.2 N; T_AP = −1.44 N, 1.44 N compression | A; g = 9.81 | two rods; negative result means thrust; prints cos₂θ (C4-5) |
| C4 WE4.9a, b, c | C4 p17–18 | linked rods: A–Q 2 m at 30°, Q–P 1 m at 45°, B–Q horizontal; Q 3 kg, P 2 kg, same ω | ω; force in AQ; force in BQ and its sense | 2.40 rad/s; 56.6 N; 8.54 N tension | A; g = 9.81 | two particles, two circles, resolve at each |
| C4 4C-3a, b | C4 p20 | smooth bead 0.5 kg on one string fixed at X (below) and Y; BYX 30°, BXY 60°, r = 0.8 m | tension; ω | 13.4 N; 6.76 rad/s | A; same tension both sides (smooth) | bead threaded, both parts pull inward |
| C4 4C-4a, b | C4 p20 | P on two strings to A and B, AB 1.80 (vertical), AP 1.44, BP 1.08 | T_AP, T_BP in terms of m, g, ω | T_AP = m(0.8g + 0.518ω²); T_BP = m(0.691ω² − 0.6g) | A; right angle at P | algebraic tensions |
| C4 4C-4c | C4 p20 | same | lower bound for ω with BP taut | ω > 2.92 rad/s | A | inequality from T ≥ 0 |
| C4 4C-5a, b, c | C4 p20–21 | rods as WE4.9 but QP also at 30°; Q 3 kg, P 2 kg | ω; force in AQ; force in BQ and sense | 1.94 rad/s; 56.6 N; 5.66 N compression | A | compression case of the linked rods |
| C4 4C-7a | C4 p21 | 3 kg on rod AP (1.3 m) and horizontal rod BP, centre B; AP at 45° | tension in AP | 41.6 N | A | rods, one horizontal |
| C4 4C-7b | C4 p21 | same, θ not restated (45° taken) | lower bound on ω for BP in tension | ω > 3.27 rad/s | A | inequality on a rod force |
| C4 4C-7c | C4 p21 | ω = 2 | magnitude and direction of force in BP | 18.4 N compression: pushes P away from B | A | sign gives direction |
| C4 MP4-10a, b | C4 p24 | smooth ring on string 49L fixed at A and B (B below A by 7L), circle centre B radius 24L | tension; speed in g, L | 25mg/7; √(168gL) | A | ring level with lower point; 7-24-25 |
| C4 MP4-10c | C4 p24 | same | use of "smooth" | tension the same in both parts | A | assumption question |
| C4 MP4-21a (AQA 2009) | C4 p27 | 6 kg on strings to B and C, C above B, centre 0.6 m below B, angles 40° and 60°, tensions equal | show T = 46.4 N | T(cos 40° + cos 60°) = 6g | A | equal tensions given |
| C4 MP4-21b (AQA 2009) | C4 p27 | same | speed | 3.48 m/s | A | r = 0.6 tan 60° |

## T8. Horizontal circles on smooth or rough curved and conical surfaces

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 4C-6a, b | C4 p21 | bead in smooth hemispherical bowl radius r, circle 3r/5 below the centre | reaction; speed | 5mg/3; 4√(gr/15) | A | surface reaction, algebraic |
| C4 MP4-14a | C4 p25 | particle inside smooth cone (angle θ to horizontal), string to apex, length l, speed v (diagram) | show R = mg cos θ + (mv²/l) tan θ | resolve normal to the string | A; taut string | surface and string together |
| C4 MP4-14b | C4 p25 | same | tension | mv²/l − mg sin θ | A | |
| C4 MP4-14c | C4 p25 | same | show motion needs v² > gl sin θ | T > 0 | A | condition for a taut string; "sting" typo (C4-8) |
| C4 MP4-15a | C4 p25 | string from A, 4L above smooth table; circle radius 3L on table, v² = 2gL | table reaction | T = 10mg/9, R = mg/9 | A; 3-4-5 | contact plus string |
| C4 MP4-15b, c | C4 p25 | table now rough μ = 0.4, about to slip towards the centre (same speed taken, J) | is R changed; new tension | friction outward: T = 80mg/69, R = 5mg/69 (changed) | A | friction direction from the wording; speed not restated |

## T9. Banked tracks, banked vehicles and banking aircraft

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 MP4-13a | C4 p25 | car, track banked at 22°, r = 10 m, no sideways friction | speed in km/h | √(rg tan 22°) = 6.36 m/s = 22.9 km/h | A; g = 10 | banked, design speed |
| C4 MP4-13b(i, ii) | C4 p25 | μ = 0.25 | speed about to slip down; up | 3.74 m/s = 13.5 km/h; 8.53 m/s = 30.7 km/h | A; g = 10 | friction direction reverses |

## T10. Circular motion with position, velocity and acceleration vectors

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 WE4.4b, c | C4 p8–9 | same | speed; force keeping it in the circle | 2π = 6.28 m/s; 5 × 2π² = 98.7 N | A | book prints acceleration with π not π² and gets 31 N (defect C4-1) |
| C4 4B-10a(i–iii) | C4 p12 | P at (r cos ωt, r sin ωt) | show r, v, a | differentiate twice | A; constant ω | derivation of a = −ω²r |
| C4 4B-10b | C4 p12–13 | same, a = rω² towards O | show v is perpendicular to the radius | v·r = 0 | A | scalar product |
| C4 MP4-11a, b, c, d | C4 p24 | 200 g, r(t) = (2 cos πt, 2 sin πt) m, 0 < t < 2 with t "in hours" | show circle; speed; acceleration; force | radius 2 at O; 2π = 6.28; 2π² = 19.7; 3.95 N (if t were seconds) | A | units: "hours" gives m/h, m/h² and a force in non-SI units (C4-7) |
| C4 MP4-12a, b, c | C4 p24 | r(t) = (1 + 3 cos 2t, 2 + 3 sin 2t) | centre and radius; speed; acceleration vector | (1, 2), 3; 6 m/s; (−12 cos 2t, −12 sin 2t) | A; 0 < t < π | offset centre |
| C4 MP4-16a, b, c | C4 p25–26 | 2.2 kg, r(t) = (6 cos πt − 1, 3 + 6 sin πt) | centre, radius; v, a; show perpendicular | (−1, 3), 6; (−6π sin πt, 6π cos πt), (−6π² cos πt, −6π² sin πt); v·a = 0 | A | mass given but unused |
| C4 MP4-17 | C4 p26 | centre (−2, 1), v = (−2π cos πt, 2π sin πt) | position vector; sense of motion | (−2 − 2 sin πt, 1 − 2 cos πt); clockwise | A | integrate with constants from the centre |
