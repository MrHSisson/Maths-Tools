# MD case tables: textbook examples, activities, exercise and assessment questions (circular motion)

Status: built by Claude (agent `md-books`, Sonnet 5.6) on 22 Dec 2026 from page images of the three textbook series. Self-checked only; **not an independent approval**. Book notes, statements, warnings, defects, coverage and counts: [books-notes.md](books-notes.md). Exam papers are not covered here.

Books in these tables: Cambridge ch. 4, Cambridge ch. 7, Hodder ch. 7, Hodder ch. 12, Oxford ch. 9, Oxford ch. 24.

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
| C7 BYS-1 to 4 | C7 p1 | cyclist at 4 m/s meeting a 5° slope; r = 3, ω = 0.4; ball hit at 30°, 5 m/s from 1 m; 2 kg on a 30° slope about to slide (diagram) | distance; v; greatest height; normal reaction | 9.37 m; 1.2 m/s; 1.32 m; 17.0 N | all of ch. 7 is A | readiness: energy, v = rω, projectiles, resolving |
| O9 opener | O p261 | medical centrifuges, theme parks, sport; orientation: needs equations of motion, leads to ch 24 | none | — | — | context |
| O24 opener | O p753 | velodrome banking to 45°, road and rail design; orientation: needs ch 9, leads to engineering careers | none | — | — | context |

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
| C4 4A-5 | C4 p6 | connected gear wheels, radii 5 cm and 10 cm, A at 0.5 rad/s | ω of B | 0.25 rad/s if A is the 5 cm wheel, 1 rad/s if not (meshed, equal rim speeds, J) | "connected" not defined | gears: equal v, not equal ω |
| C4 4A-6a, b | C4 p6 | running track: two 100 m straights, semicircles of diameter 64 m, 7 m/s (diagram) | lap time; ω on the bends | (200 + 64π)/7 = 57.3 s; 7/32 = 0.219 rad/s | inside lane | straight plus circular parts; diameter given |
| C4 4A-7a | C4 p6 | moon: orbit about 7 h, mean distance 128 000 km | modelling assumptions | circular orbit, constant speed, moon a particle, distance = radius | — | modelling words |
| C4 4A-7b(i, ii) | C4 p6 | same | ω in rev/min and rad/s; v in km/s | 0.00238 rev/min = 2.49×10⁻⁴ rad/s; 31.9 km/s | — | large-scale units |
| C4 MP4-1 | C4 p23 | r = 30 cm, v = 3 m/s (four options) | ω | 10 rad/s (C) | — | multiple choice |
| H7 Eg7.1 | H p157 | police car 40 mph on r = 16 m; second car same ω on r = 12 m (1 mile = 8/5 km) | is the second car over 30 mph | exactly 30 mph, on the limit | same ω | speeds proportional to radius; unit conversion |
| H7 7.1-1(i–iii) | H p158 | records at 78, 45, 33⅓ rpm | ω to 1 d.p. | 8.2, 4.7, 3.5 rad/s | — | rpm conversion |
| H7 7.1-2 | H p158 | flywheel 300 rad/s | rpm | 2865 | — | reverse conversion |
| H7 7.1-3(i a, b) | H p158 | London Eye, diameter 135 m, one turn in 30 min | ω in rpm and rad/s | 1/30 rpm; 3.49×10⁻³ rad/s | — | |
| H7 7.1-3(ii) | H p158 | same | speed of the boarding point | 0.236 m/s | — | diameter given |
| H7 7.1-4 | H p158 | rope pulled at 1.3 m/s off a cylinder of radius 4 cm | ω | 32.5 rad/s | — | rope speed is rim speed |
| H7 7.1-5(i, ii) | H p158 | car wheels radius 20 cm, car at 10 and 30 m/s | ω of wheel | 50.0; 150.0 rad/s | rolling | |
| H7 7.1-6(i, ii) | H p158 | CD read at constant 12 m/s at 30 mm and 55 mm | ω in rpm | 3820; 2083 rpm | — | ω varies to keep v fixed (data: 12 m/s is far above a real CD, J) |
| H7 7.1-7(i, ii) | H p158 | Earth round the Sun; about its axis | average ω | 1.99×10⁻⁷; 7.27×10⁻⁵ rad/s | periods recalled | real data |
| H7 7.1-7(iii, iv) | H p158 | Earth radius 6400 km | speed at the equator; your own speed | 465 m/s; 465 cos(latitude) | — | radius of the circle depends on latitude |
| H7 7.1-8 | H p158 | tractor wheels 70 cm and 1.6 m diameter | ratio of angular speeds | 16 : 7 (front : back) | same road speed | ratio |
| H7 7.1-9(i) | H p158 | 50 kg rider, r = 5 m, 3 rpm | kinetic energy | 61.7 J | particle | links to energy |
| H7 7.1-10(i) | H p158 | minute hand 1.2 m, hour hand 0.8 m | tip speeds | 2.09×10⁻³ and 1.16×10⁻⁴ m/s | — | periods 1 h and 12 h |
| H7 7.1-10(ii) | H p158 | same | ratio of speeds; why not the ratio of ω | 18 : 1; ω ratio 12 : 1, radii also differ | — | explanation |
| H7 7.1-11(i, ii) | H p158–159 | chairoplane: 3 m arm, 2 m chain at 72.5° to vertical (diagram), one turn in 2.5 s | radius; speed | 3 + 2 sin 72.5° = 4.91 m; 12.3 m/s | — | radius includes the arm; data consistent with the angle |
| H7 7.2-1(i, ii) | H p170 | cars at 18 m/s (r 24) and 15 m/s (r 20) round an island (plan diagram) | which has greater ω; is one overtaking | equal, 0.75 rad/s; neither | — | reasons asked |
| O9 Eg9.1-1(a–c) | O p263 | grit on a bike wheel, 200 rpm, tyre diameter 60 cm (diagram) | ω; v; acceleration | 20.9 rad/s; 6.3 m/s; 130 m/s² | radius in metres | rpm → ω → v → a |
| O9 9.1A-1(a–d) | O p263 | table: record 33 rpm, roundabout 9 rpm, turbine 10 rad/s, engine 260 rad/s | fill rpm, rad/min, rad/s | 207, 3.46; 56.5, 0.942; 95.5 rpm, 600; 2483 rpm, 15 600 | — | unit conversion both ways |
| O9 9.1A-2 | O p263 | London Eye d = 120 m, 27 min | ω; speed | 3.88×10⁻³ rad/s; 0.233 m/s | — | |
| O9 9.1A-3 | O p263 | Big Ben hands 2.7 m and 4.2 m | ω and tip speed of each | hour (2.7, assumed) 1.45×10⁻⁴, 3.93×10⁻⁴ m/s; minute 1.75×10⁻³, 7.33×10⁻³ m/s | which length is which hand not stated | periods known |
| O9 9.1A-4 | O p263 | Earth radius 6371 km | ω; equator speed km/h | 7.27×10⁻⁵ rad/s; 1668 km/h | 24 h day | |
| O9 Rev-1 | O p270 | washing machine 800 and 1200 rpm | rad/s | 83.8; 126 | — | |
| O9 Rev-2 | O p270 | satellite 20 orbits a day | ω | 1.45×10⁻³ rad/s | — | |
| O9 Rev-3 | O p270 | model train r 0.8, 0.6 m/s | ω; acceleration | 0.75 rad/s; 0.45 m/s² | — | |
| O9 Rev-4 | O p270 | car 36 km/h, bend r 300 turning 60° | ω; time | 0.0333 rad/s; 31.4 s | — | angle in degrees |
| O9 Rev-5 | O p270 | 10 pods of 600 kg on 5 m wheel, 12 rpm | total KE | 118 kJ | empty pods | |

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
| H7 Eg7.2(i–iii) | H p160 | fly 8 cm from the centre of a 45 rpm turntable | ω; v; acceleration | 3π/2 rad/s; 0.377 m/s; 1.78 m/s² to the centre | — | rpm → ω → v → a |
| H7 7.2-1(iii, iv) | H p170 | same | accelerations; direction of resultant force | 13.5, 11.25 m/s²; to the centre | — | |
| H7 7.2-4(i–iii) | H p171 | ride seats at 3 m and 4.5 m | true or false: same ω; same speed; same acceleration | true; false; false | — | |
| H7 7.2-7(i, ii) | H p171 | satellite, F = GMm/r², G and M given | v and period in r; show T² ∝ r³ | v = √(GM/r); T = 2π√(r³/GM) | gravitation law given | beyond mechanics paper content (J) |
| H7 7.2-7(iii) | H p172 | geostationary | orbit radius | 4.22×10⁷ m | T = 1 day | |
| H7 7.2-8(i) | H p172 | 30 g on 20 cm string at 2000 rpm | tension | 263 N | string horizontal | |
| H7 7.2-8(iii) | H p172 | T = 80 N | speed | 23.1 m/s | — | |
| H7 7.2-9(i, ii) | H p172 | Earth orbit r = 1.44×10¹¹ m (given), gravitation law | acceleration; mass of Sun | 5.71×10⁻³ m/s²; 1.78×10³⁰ kg | 1-year period recalled | |
| O9 9.1A-5 | O p263 | mass on 1.5 m string on smooth horizontal plane, 6 m/s | ω; acceleration to P | 4 rad/s; 24 m/s² | string taut | |
| O9 9.1A-6 | O p263 | carousel 10 rpm, child 3 m out | speed; acceleration | π = 3.14 m/s; 3.29 m/s² | — | |
| O9 9.1A-7 | O p264 | crankshaft radius 3 cm, 2000 rpm | speed; acceleration | 6.28 m/s; 1316 m/s² | — | |
| O9 9.1A-8 | O p264 | spin dryer 1200 rpm, drum d = 48 cm | speed and acceleration of a sock | 30.2 m/s; 3790 m/s² | — | |
| O9 Eg9.1-2 | O p264–265 | 3 kg on 2 m string on smooth table; breaks above 530 N | greatest ω in rpm | ω² = 530/6, 9.4 rad/s, 90 rpm | string limit | first F = mrω² use; vertical forces do not contribute |
| O9 9.1B-1 | O p265 | 2 kg, 1.5 m string, smooth table, 3 m/s | tension | 12 N | — | |
| O9 9.1B-2 | O p265 | 0.5 kg, 1.5 m, 90 rpm | tension | 66.6 N | — | |
| O9 9.1B-3(a) | O p265 | toy engine 0.8 kg on circular track r = 1.2 | what provides the force | sideways force of the rails on the wheel flanges | — | source of force |
| O9 9.1B-3(b) | O p265 | 10 rpm | force to centre | 1.05 N | — | |
| O9 9.1B-4 | O p265 | spring balance holding 5 kg circling at r = 20 cm, 50 rpm | reading | 27.4 N | smooth; radius given | balance reads tension |
| O9 9.1B-7 | O p265 | 50 t engine, 18 km/h, r = 0.3 km | sideways force on wheels | 4170 N | — | |
| O9 9.2A-1 | O p267 | 4 kg, 0.6 m string, 1 rev/s | tension | 94.7 N | smooth table | |
| O9 9.2A-2 | O p267 | 200 g, 80 cm, T = 0.5 N | speed | √2 = 1.41 m/s | — | |
| O9 9.2A-3 | O p267 | 0.6 m string holds 10 kg at most; 2 kg circling | greatest whole revs per minute | 86 | string limit = 98 N | breaking tension from hanging mass |
| O9 9.2A-4 | O p267 | smooth table r = 80 cm with rim, 40 g ball at 3 m/s | force from rim | 0.45 N | contact with rim | normal from a wall |
| O9 9.2B-4 | O p269 | 10 light spokes 40 cm with 800 g masses, 100 rpm horizontal | spoke tension; total KE; why rim tension irrelevant | 35.1 N; 70.2 J; needs rim carrying no tension (J, O9-4) | — | many particles |
| O9 9.2B-11(a) | O p269 | satellite, weight mg at surface, inverse square | constant of proportionality | mgR² | Full A Level | beyond mechanics spec (J) |
| O9 9.2B-11(b) | O p269 | 90-minute orbit, R = 6370 km | ω; height | 1.16×10⁻³ rad/s; 277 km | — | |
| O9 9.2B-11(c) | O p269 | geostationary | height | 35 800 km | 24 h | |
| O9 Rev-6 | O p271 | spin dryer 1000 rpm r 15 cm, 0.5 kg item | drum reaction | 822 N | "spinning horizontally" | |
| O9 Rev-7 | O p271 | Earth 1.5×10⁸ km from Sun, mass 6×10²⁴ | ω; centripetal force | 1.99×10⁻⁷ rad/s; 3.57×10²² N | year period | |
| O9 Rev-8 | O p271 | 5 kg, 2 m, 3 m/s, smooth table | tension | 22.5 N | — | |
| O9 Rev-9 | O p271 | 50 t engine r 400, lateral limit 10⁵ N | max speed | 28.3 m/s | — | |
| O9 Rev-14 | O p271 | gravity law with data, height 250 km | orbital period | 5360 s (89.3 min) | — | |
| O9 As-1 [2] | O p273 | 2 kg, 1.2 m, 2.5 m/s, smooth table | tension | 10.4 N | — | |
| O9 As-2 [4] | O p273 | 80 cm string supports 40 kg at most; 2 kg on smooth table | max rpm | 149 rpm | T = 392 N | |
| O9 As-7 [4] | O p273 | Moon orbit data, G | estimate Earth mass | 6.02×10²⁴ kg | Earth fixed | |
| O24 Exploration: planets | O p774 | research gravitational attraction | open | — | — | beyond mechanics spec (J) |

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
| H7 Eg7.3(i) | H p161–162 | coin 5 cm from centre, μ = 0.5, speed raised gradually | ω at which it slides | √98 = 9.9 rad/s, whatever the mass | g = 9.8; no tangential effect because gradual | F ≤ μR inequality |
| H7 Eg7.3(ii) | H p162 | same | what happens next | slips outwards, leaves the edge along a tangent | — | words |
| H7 7.2-2(i a–c) | H p170 | coins 15 g at 5 cm and 10 g at 7.5 cm, μ = 0.4; 6, 8, 10 rad/s | what happens | critical ω 8.85 and 7.23: both stay; outer slides; both slide | g = 9.8 | mass irrelevant |
| H7 7.2-2(ii) | H p170 | coins swapped | what changes | still the outer coin first: the limit depends on r only | — | |
| H7 7.2-3(ii, iii) | H p171 | r = 20 m, 800 kg | acceleration; sideways force per wheel | 11.25 m/s²; 2250 N | equal share assumed | |
| H7 7.2-10(i) | H p172 | level slip road r = 50 m, μ = 0.8 | greatest safe speed | 19.8 m/s | g = 9.8 | |
| O9 9.1B-5 | O p265 | 900 kg car, icy bend r = 20, friction at most 250 N | greatest ω; speedometer km/h | 0.118 rad/s; 8.49 km/h | friction limit as force | |
| O9 9.1B-6 | O p265 | 100 g on turntable 20 cm out; slips when friction 0.5 N | max rpm | 47.7 rpm | friction limit as force | |
| O9 Eg9.2-1(a) | O p266 | 900 kg, bend r = 60, max friction 1440 N | max speed km/h | √96 m/s = 35.3 km/h | level road | friction as given force |
| O9 Eg9.2-1(b) | O p266–267 | μ = 0.5 | max speed | √(30g) = 17.1 m/s = 61.7 km/h | F ≤ μR; Full A Level | mass cancels |
| O9 9.2A-7 | O p267 | on point of moving at r with ω; moved to 2r | new limiting ω | ω/√2 | rough turntable | μ eliminated |
| O9 9.2B-7 | O p269 | bend r 60, μ 0.4 | max speed; depends on mass? | 15.3 m/s; no | level; Full A Level | |
| O9 9.2B-8 | O p269 | 800 kg, 36 km/h, r 250 | least μ | 0.0408 | Full A Level | find μ |
| O9 9.2B-9 | O p269 | turntable r = 12 cm, 33 rpm | least μ for mass anywhere | 0.146 | worst case at the rim; Full A Level | "wherever placed" |
| O9 9.2B-10 | O p269 | rough disc, 2 rev/s | prove greatest distance 6.2μ cm | μg/(16π²) m = 6.2μ cm | g = 9.8; Full A Level | |
| O9 Rev-10 | O p271 | car 1500 kg, quarter circle r 15, friction ≤ 200 N | shortest time | 16.7 s | — | force limit then arc length |
| O9 Rev-15 | O p271 | turntable 45 rpm, particle 15 cm on point of slipping | μ | 0.340 | Full A Level | |
| O9 Rev-16 | O p271 | 900 kg, 54 km/h, r 40 | least μ | 0.574 | Full A Level | |
| O9 Exploration: coins | O p272 | identical coins at different radii, speed raised | which slips first; effect of mass | furthest first; mass irrelevant | — | open investigation |
| O9 As-10(a) [2] | O p274 | car m, bend r 50, μ 0.9, 45 km/h | friction force in m | 3.125m N | friction not limiting | F = ma not μR; Full A Level |
| O9 As-10(b) [4] | O p274 | same | max speed | 21.0 m/s (75.6 km/h) | limiting | Full A Level |
| O9 As-11(a) [2] | O p274 | 3 kg at 0.8 m, μ 0.4, tied by string 0.8; ω raised until T = 50 N | ω | (50 + 11.76)/(3×0.8): 5.07 rad/s | friction limiting inward | string plus friction; Full A Level |
| O9 As-13 [3] | O p274 | particle on turntable at r | ω in μ, r, g | √(μg/r) | Full A Level | |
| O9 As-14 [3] | O p274 | disc 2 rev/s | max distance in μ | μg/(16π²) = 0.0621μ m | Full A Level | same as 9.2B-10 |
| O24 24.1B-6(a) | O p758 | r = 120, μ = 0.4 level | max speed | 21.7 m/s | — | |

## T4. Connected particles in a horizontal plane: hole in a table, two particles on one rod or string

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 4B-8 | C4 p11–12 | A 40 g on rough spinning table (μ = 0.4), string 30 cm through smooth hole, B 30 g hanging 15 cm down | speed of A about to move off | T = 0.294 N, friction 0.157 N inward; v² = 1.69; v = 1.30 m/s | A; r = 0.15 m; friction inward | hole plus friction; radius from string length |
| C4 MP4-8 | C4 p24 | light rod AB length l, masses m (A) and 3m (B), pivot C, equal tensions | show AC = 3l/4 | m·AC = 3m(l − AC) | horizontal circle | two particles one rod, proof |
| C4 MP4-9 | C4 p24 | P (m) on smooth table r = 0.25, Q (4m) hanging below hole (diagram) | ω of P | √(16g) = 12.5 rad/s | smooth table and hole | standard hole problem |
| C4 MP4-19a, b, c (AQA 2012) | C4 p26 | A 1.4 kg on smooth table r = 0.3, B 2.1 kg hanging (diagram) | ω; speed; period | 7.00 rad/s; 2.10 m/s; 0.897 s | g = 9.81; smooth hole | standard hole chain |
| H7 7.2-11(i, ii) | H p172 | string 0.8 m through a smooth ring; A (m) at rest 0.3 m below; B (M) circles about A (diagram) | M in m; ω | M = 0.6m; √(g/0.3) = 5.72 rad/s | smooth ring | two particles, one string, not on a table |
| O9 9.1B-8 | O p265 | mass m on smooth table, string through hole to equal hanging mass (diagram) | show speed √(rg) | mv²/r = mg | hanging mass at rest | two particles |
| O9 9.2A-5 | O p267 | rod OMA length 2a, masses m at M and A, on smooth table | tensions in the two halves | MA: 2maω²; OM: 3maω² | rod | two particles on one rod |
| O9 9.2A-6 | O p267 | three equal masses at thirds of a rod | prove stresses in ratio 3:5:6 | QR:PQ:OP = 3:5:6 | — | order reversed from listing (O9-3) |
| O9 9.2B-3 | O p269 | m1 at x and m2 at 2x on a rough disc, joined by string length x | show both slip at given ω | adding the two limiting equations | friction on both inward | connected particles with friction; Full A Level |
| O9 9.2B-6 | O p269 | light rod sliding through a smooth pivot ring, 10 kg and 25 kg at ends, 80 cm, 15 rev/s | distance of rod centre from O | 17.1 cm | net radial force on rod zero | balance, independent of ω |
| O9 As-4 [5] | O p273 | A 0.5 kg on table, B 0.2 kg hanging 20 cm below, ω 2.8 | string length | 0.7 m | smooth hole | |
| O9 As-9 [8] | O p274 | two masses m, string 4a through hole | energy difference between r = a and r = 3a | 3mga (greater at 3a) | B at rest | PE and KE of a connected system |
| O9 As-15 [5] | O p274 | two equal particles joined through hole in rough turntable; one hangs | show ω max/min = √((1+μ)/(1−μ)) | friction either way | hanging particle at rest; Full A Level | friction reverses between limits |
| O24 24.1B-12 | O p759 | four 3 kg masses joined in a square of side 10 cm, on turntable at 1.5 rad/s | tension in each string | T√2 = m r ω², T = 0.338 N | smooth turntable | four connected particles |
| O24 As-28 [5] | O p778 | bob 1.2 kg below hole conical, Q 5.2 kg on rough table μ 0.25, OP 0.7 | max ω without Q slipping | 3.89 rad/s | T ≤ μR | friction links to pendulum |

## T5. Elastic strings and springs in circular motion

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 MP4-20 (AQA 2010) | C4 p26–27 | 8 kg, elastic string l = 1.2 m, λ = 192 N, v = 3, smooth horizontal (diagram) | radius | 160(r − 1.2) = 72/r: r = 1.5 m | needs elastic strings (flagged "Chapter 5") | Hooke's law as centripetal force |
| O9 Eg9.2-2 | O p268 | elastic string l = 0.3, λ = mg, 20 rpm on smooth table (diagram) | extension | 4.7 cm | g = 9.8 | radius = l + x; Hooke plus F = ma |
| O9 9.2B-1 | O p268 | elastic string l 0.6, λ 120, 2 kg, 40 rpm | extension | 12.8 cm | smooth table | |
| O9 9.2B-2 | O p268 | spring balance natural 50 cm, 5 kg, 8 rpm, reads 4 N | modulus | r = 1.14 m: λ = 3.13 N | — | find λ from reading |
| O9 9.2B-5 | O p269 | elastic l 1, λ 80, 3 kg, r = 1.2 | speed; kinetic plus elastic energy | 2.53 m/s; 11.2 J | smooth | energy of elastic motion |
| O9 Rev-11 | O p271 | spring l 40 cm, λ 80, 0.5 kg, extension 5 cm | speed | 3 m/s | smooth | |
| O9 Rev-12 | O p271 | elastic l 0.8, λ 100, 2 kg, 4 rad/s | extension; total KE + elastic | 27.5 cm; 23.2 J | — | |
| O9 As-3 [5] | O p273 | 2 kg, elastic l 50 cm, λ 200, speed 2√3 | radius | r² − 0.5r − 0.06 = 0: r = 0.6 m | — | quadratic in radius |
| O9 As-8(a, b) [8] | O p273 | 2 kg, elastic l 1, λ 300, total energy 42 J | radius; speed | 1.2 m; 6 m/s | smooth | energy gives a quadratic |
| O9 As-11(b) [3] | O p274 | elastic string l 0.8, λ 200, ω raised to 4 | string length | 0.932 m | friction limiting inward | elastic plus friction |
| O24 24.2B-7(a)(i, ii) | O p763 | elastic string l, λ = 2mg, extension 3l/5 | show ω² = 3g/(4l); angle | cos θ = 5/6 | — | elastic conical pendulum |
| O24 24.2B-12 | O p763 | elastic string: hangs with extension e, then conical pendulum | cos θ in l, e, ω, g | (g − ω²e)/(ω²l) | g > ω²e | parameter carried from equilibrium |
| O24 Rev-9 | O p773 | elastic l 0.8, λ 100, 2 kg as conical pendulum, 4 rad/s | extension | 0.275 m | — | same as horizontal-table case |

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
| H7 Eg7.4(i) | H p163–164 | 3 kg, 50 cm string from a point 30 cm above a smooth table, 10 cm/s | normal reaction | T = m v²/(r cos α) = 0.094 N, N = 29.3 N | g = 9.8 | book mixes cm and m and gets 23.8 N (H7-1) |
| H7 Eg7.4(ii) | H p163–164 | same | speed when about to lift | v² = g r/tan α: v = 2.29 m/s | N = 0 | book gets 22.9 cm/s (H7-1) |
| H7 Eg7.5 | H p164–165 | fairground chair: 3 m arm, 2 m chain, 1.1 rad/s (diagram) | angle of the chain | 9.8 tan α = 3.63 + 2.42 sin α, α = 25.5° | numerical solution | radius depends on the angle; mass cancels |
| O9 Exploration: chair ride | O p272 | chairs on chains; model as particle and string | does mass or chain length matter; how far out | mass cancels; angle depends on ω, chain length and arm radius: tan θ = ω²(d + l sin θ)/g | — | open investigation |
| O24 Eg24.2-1 | O p760 | 2 kg, string 2 m, radius 1.2 (diagram) | T, ω, period | 24.5 N; 2.47 rad/s; 2.5 s | g = 9.8 | θ measured from the radius |
| O24 24.2A-1 | O p760 | 2 kg, 0.5 m, 60° to vertical | tension, period | 39.2 N; 1.00 s | — | |
| O24 24.2A-2 | O p760 | 80 rpm, l = 0.25 | show angle ≈ 56° | cos θ = g/(lω²), 56.0° | — | |
| O24 24.2A-3 | O p760 | l = 0.8, 60° | show about 8 revs in 10 s | 7.9 | — | |
| O24 24.2A-4 | O p761 | 0.5 kg, 1.5 m, 60 rpm | radius, tension | 1.48 m; 29.6 N | — | |
| O24 24.2A-5 | O p761 | 1.2 kg, 1 rev/s, l = 0.5 | tension, angle | 23.7 N; 60.2° | — | |
| O24 24.2A-6 | O p761 | string l, ω | prove depth independent of l | depth = g/ω² | — | proof |
| O24 24.2B-2 | O p762 | 2 kg hangs; 1 kg conical pendulum through ceiling ring, 7 m/s | radius | 60°, r = 2.89 m | smooth ring | pendulum held by a counterweight |
| O24 24.2B-5 | O p762–763 | mass on smooth table, 0.4 m string from a point above, radius 0.2 | reaction; show max ω = 5.3 | R = m(g − 0.2√3 ω²); 5.32 rad/s | R ≥ 0 | table contact with conical string |
| O24 Rev-8 | O p773 | 2 kg, period 2 s, l 1.5 | tension, angle | 29.6 N; 48.6° | — | |
| O24 Rev-10 | O p773 | 2 kg on table, 3 m string from 1 m above | show max speed √(8g) | R = 0 case | — | |
| O24 As-2 [6] | O p775 | string 40 cm at 30° to horizontal | ω | 7 rad/s | — | angle from horizontal |
| O24 As-9(a) [4] | O p776 | 3 kg, 0.5 m, 5 rad/s | depth below A | 0.392 m | — | mass irrelevant |
| O24 As-10 [6] | O p776 | 0.5 kg, 1.5 m, 30 rpm | radius, tension | 1.12 m; 7.40 N | — | |
| O24 As-11(a) [5] | O p776 | conical pendulum ω | show AO = g/ω² | proof | — | |
| O24 As-14(a, b) [4, 4] | O p776 | 1 kg on table, 1 m string, radius 0.5 | reaction at 1.5 m/s; max speed | 2.01 N; 1.68 m/s | — | |
| O24 As-20 [4] | O p777 | B 2 kg conical, A 4 kg hangs via ring, 7 m/s (diagram) | BO | 3.33 m | — | |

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
| H7 Eg7.6 | H p166 | 0.925 kg on two strings to A and B on the axis; r = 0.24, OB 0.18, AB 0.27, ω = 5 | both tensions | 9.3 N (AC), 1.5 N (BC) | g = 9.8 (2 s.f.) | Pythagoras then two resolutions |
| H7 7.2-5 | H p171 | 3.2 kg, ω = 8, AC 50 cm, AB 30, BO 10 (diagram) | both tensions | r = 0.3 m: T_AC = 18.1 N, T_BC = 53.3 N | g = 9.8 | both strings from above |
| H7 7.2-13(i, ii) | H p173 | 0.25 kg, strings 0.2 and 0.15 m, r = 0.12, ω = 10 (diagram) | show 8T1 + 6T2 = 2.5g; tensions | T1 = 0.571 N, T2 = 3.32 N | g = 9.8 | guided two-string |
| H7 7.2-14(i) | H p173 | strings at α, β to the horizontal | show T1 formula; find T2 | T2 = m(ω²r sin α − g cos α)/sin(α − β) | — | general algebra |
| H7 7.2-14(ii) | H p173 | same | meaning of T2 = 0 | lower string slack: conical pendulum, ω² = g/(r tan α) | — | interpretation; stem says "C moves" for P (H7-2) |
| H7 7.2-15 | H p174 | 2 kg, ω = 4, AO 0.9, OB 0.4, angle ACB 90° (diagram) | both tensions | r = 0.6: 27.3 N (upper), 4.88 N (lower) | g = 10 | radius from the right angle |
| O24 Eg24.2-2 | O p761 | 0.5 kg at midpoint of 2 m string, X √3 above Y | least ω (both parts taut) | lower tension ≥ 0: ω = 3.37 rad/s | g = 9.81 | two strings; minimum |
| O24 Eg24.2-3 | O p762 | rods XY, YZ, ring Z on vertical rod, masses m at Y and Z (diagram) | show cos θ = 3g/(lω²) | proof | smooth vertical rod | governor-type linkage |
| O24 24.2B-1(a) | O p762 | 2 kg fixed at midpoint of 10 m string, X 6 m above Y | minimum ω for both taut | √(g/3) = 1.81 rad/s | — | |
| O24 24.2B-1(b) | O p762 | mass replaced by smooth 2 kg ring; RY = 3.2 horizontal | ω | 2.26 rad/s | equal tensions | ring on one string |
| O24 24.2B-3 | O p762 | rod BC held horizontal by string from A, h above C; mass at B | force from the rod on the mass | ml(ω² − g/h) towards C (tension if positive) | rod can push or pull | rod plus string |
| O24 24.2B-6 | O p763 | 3 kg smooth ring on string A above B, radius 0.7, angles 28° and 144° | ω | 2.96 rad/s | equal tensions | geometry from angles |
| O24 24.2B-9(a, b) | O p763 | beads A (m), B (M) on rotating vertical hoop r, joined by rod r, B below A | show R on A = mrω²; ω for m 2, M 4, r 1.5 | proof; ω² = 2g(M+m)/(r(M − m)), ω = 6.26 | M > m | two beads and a rod |
| O24 24.2B-11(a) | O p763 | governor: rhombus of four rods, balls M, collar m | WY in M, m, ω | 2g(M + m)/(Mω²) | light rods, smooth collar | mechanical linkage |
| O24 Rev-12(a) | O p773 | 3 kg at midpoint of 2.6 m string, ends 2.4 m apart; vertical circles | min speed for taut complete circles | radius 0.5: √(5g×0.5) = 4.95 m/s | tension ≥ 0 at top | two strings, vertical circle |
| O24 Rev-12(b) | O p773 | same | max tension | 229 N | at bottom | resolve both strings |
| O24 Rev-15(a) | O p773 | bead on smooth 3 m string QR (Q 2 m above R), PQ = 2 | ω | √(2.4g) = 4.85 rad/s | equal tensions | bead; P is 0.25 m above R |
| O24 Rev-15(b) | O p773 | bead tied at P | least ω with both taut | √(4g/7) = 2.37 rad/s | lower tension ≥ 0 | tied vs threaded |
| O24 As-21(a) [6] | O p777 | ring on 27 m rope, A, B 9 m apart on a pole, tan θ = 8/15 (diagram) | speed, tension | AS 17, BS 10; 8.20 m/s; 0.675mg | equal tensions | geometry solve first |
| O24 As-21(b) [5] | O p777 | tan θ = 4/3 | speed, tension | AS 15, BS 12 level with B; 18.8 m/s; 5mg/3 | — | |
| O24 As-26 [10] | O p778 | 5 kg ring on 10 m rope, ends 6 m apart level, just completes | max tension; assumptions | radius 4: T = 18.75g = 184 N; smooth ring, light inextensible | tension ≥ 0 at top | two-sided rope, vertical circle |

## T8. Horizontal circles on smooth or rough curved and conical surfaces

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 4C-6a, b | C4 p21 | bead in smooth hemispherical bowl radius r, circle 3r/5 below the centre | reaction; speed | 5mg/3; 4√(gr/15) | A | surface reaction, algebraic |
| C4 MP4-14a | C4 p25 | particle inside smooth cone (angle θ to horizontal), string to apex, length l, speed v (diagram) | show R = mg cos θ + (mv²/l) tan θ | resolve normal to the string | A; taut string | surface and string together |
| C4 MP4-14b | C4 p25 | same | tension | mv²/l − mg sin θ | A | |
| C4 MP4-14c | C4 p25 | same | show motion needs v² > gl sin θ | T > 0 | A | condition for a taut string; "sting" typo (C4-8) |
| C4 MP4-15a | C4 p25 | string from A, 4L above smooth table; circle radius 3L on table, v² = 2gL | table reaction | T = 10mg/9, R = mg/9 | A; 3-4-5 | contact plus string |
| C4 MP4-15b, c | C4 p25 | table now rough μ = 0.4, about to slip towards the centre (same speed taken, J) | is R changed; new tension | friction outward: T = 80mg/69, R = 5mg/69 (changed) | A | friction direction from the wording; speed not restated |
| H7 7.2-12(i–iii) | H p173 | 0.2 kg inside smooth hollow sphere r = 0.75, circle 0.45 m below centre (diagram) | show force g/3; speed; period | N = g/3; 2.8 m/s; 1.35 s | — | normal through the sphere centre |
| O9 Rev-13 | O p271 | bead on fixed horizontal hoop, radius r, ω | total reaction | m√(g² + r²ω⁴) at arctan(g/rω²) above horizontal, towards centre | smooth | two components of one contact |
| O9 As-6 [7] | O p273 | 5 g bead, horizontal hoop r 0.2, 1 m/s | reaction size and direction | 0.0550 N at 63.0° above horizontal, towards centre | smooth | |
| O9 As-12 [4] | O p274 | rotor cylinder r 3, μ 1/3, floor lowered | least ω | √9.8 = 3.13 rad/s | friction vertical, normal horizontal | wall of death style; Full A Level |
| O24 24.1B-11 | O p759 | smooth inner surface of inverted cone, circle height h above vertex | prove v = √(hg) | cot of semi-angle cancels r | smooth | cone |
| O24 24.1B-13 | O p759 | smooth bowl, sphere radius 2x, depth x, rotating | ω for particle at rest just inside rim | √(g/x) | — | rotating surface |
| O24 24.2B-4 | O p762 | circle radius r inside smooth hemispherical bowl radius R | period | 2π√(√(R² − r²)/g) | smooth | bowl |
| O24 24.2B-8 | O p763 | two masses joined through vertex of smooth cone (semi-angle 30°); one hangs inside, other circles outside 0.5 m from V | show ω = 3.24 | normal mg(1 − cos 30°)/sin 30°, ω = 3.24 | smooth | string plus surface plus counterweight |
| O24 24.2B-10 | O p763 | bowl radius 13 cm, circle radius 12 cm, string through a hole at the bottom to an equal hanging mass | ω of P | 19.3 rad/s | smooth | surface plus string plus counterweight |
| O24 Rev-14 | O p773 | cone 45°, two 2 kg masses, string 2 m, same level | show ω = √(g/2) | s = 1.17 m, proof | smooth | cone plus counterweight |
| O24 As-16 [5] | O p777 | cone vertex down, semi-angle θ (diagram) | show h = g/(ω² tan²θ) | proof | smooth | |
| O24 As-19 [8] | O p777 | bowl r 13 cm, speed 1.68 | height of circle above bottom | 8 cm | smooth | quadratic in depth |
| O24 As-22 [6] | O p777 | 5 g bead, horizontal hoop 0.2, 1 m/s | reaction | 0.0550 N at 63.0° above horizontal | smooth | repeats O9 As-6 |

## T9. Banked tracks, banked vehicles and banking aircraft

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C4 MP4-13a | C4 p25 | car, track banked at 22°, r = 10 m, no sideways friction | speed in km/h | √(rg tan 22°) = 6.36 m/s = 22.9 km/h | A; g = 10 | banked, design speed |
| C4 MP4-13b(i, ii) | C4 p25 | μ = 0.25 | speed about to slip down; up | 3.74 m/s = 13.5 km/h; 8.53 m/s = 30.7 km/h | A; g = 10 | friction direction reverses |
| H7 Eg7.7 | H p168 | bend r = 100 m banked 10° | speed with no tendency to slip | v² = rg tan 10°, 13.1 m/s | extension | R only horizontal force; mass cancels |
| H7 Eg7.8 | H p169–170 | rail bend r = 500 m, 60 mph, rails 1.43 m apart | height of outer rail | tan α = v²/(rg) = 0.147, α ≈ 8.4°, 21 cm | extension | no lateral thrust; angle to length |
| H7 7.2-10(ii) | H p172 | banked 5° | how much faster | 21.6 m/s, about 1.8 m/s more | friction down the slope | banking with friction (extension content) |
| O24 Eg24.1-2(a) | O p757 | smooth bend r = 60 banked 10° | only safe speed km/h | 10.2 m/s = 36.7 km/h | smooth | book 10.1, 36.6 (O24-1) |
| O24 Eg24.1-3 | O p757–758 | same bend, friction μ, 26 m/s | least μ not to slip up | 0.81 | friction down slope | resolve along and perpendicular to slope |
| O24 24.1B-1 | O p758 | r = 80 banked 15°, no sideways movement | speed | 14.5 m/s | smooth | |
| O24 24.1B-2 | O p758 | r = 100, 12° | speed with no tyre side force | 14.4 m/s | smooth | |
| O24 24.1B-3 | O p758 | 20 m/s, r = 120 | banking angle | 18.8° | smooth | inverse |
| O24 24.1B-4(a) | O p758 | r = 180, 45°, μ = 0.5 | no-friction speed | 42.0 m/s | — | |
| O24 24.1B-4(b) | O p758 | same | max and min speeds | 72.7 and 24.2 m/s | limiting both ways | friction direction flips |
| O24 24.1B-5(a) | O p758 | level: skid limit 54 km/h, r = 30 | banking for 108 km/h | 34.5° | same μ (0.765) | μ found on the flat, then banked |
| O24 24.1B-6(b) | O p758 | banked 10° | max speed | 27.0 m/s | friction down slope | |
| O24 24.1B-7(a, b) | O p758 | r = 80, 14°, about to slide up at 25 m/s; then μ = 0.1 | μ; max speed | 0.457; 16.8 m/s | — | |
| O24 24.1B-8 | O p759 | rail r = 250, no flange thrust at 50 km/h | banking angle | 4.50° | — | rail |
| O24 24.1B-9(a, b) | O p759 | rail r = 60, designed for 15 m/s; 50 t engine at rest; at 30 m/s | sideways force | 175 kN; 525 kN (opposite directions) | — | force from rails when not at design speed |
| O24 24.1B-10(a) | O p759 | motorcyclist r = 12, 5 m/s on level road (diagram) | lean angle and least μ, using moments about G | 12.0°; 0.213 | level | leaning body, not a particle |
| O24 24.1B-10(b) | O p759 | r = 30, μ = 0.4 | greatest speed | 39.0 km/h | level | |
| O24 24.1B-14 | O p759 | banked θ, μ = tan λ | prove speed range θ − λ < arctan(v²/rg) < θ + λ | both limiting cases | — | general proof |
| O24 Rev-5 | O p773 | 900 kg, r 40, 54 km/h, bank 10° | least μ not to slip up | 0.361 | — | |
| O24 Rev-6 | O p773 | motorcycle r 20, 27 km/h level | lean angle, least μ | 16.0°; 0.287 | — | |
| O24 As-4(a–c) [5, 6, 5] | O p775 | r 150, 25°, μ 0.4 | frictionless speed; max; min | 26.2; 39.6; 9.06 m/s | — | |
| O24 As-8(a) [4] | O p776 | 60 t engine, rails 1.5 m, r 1500, 50 km/h | height h | 0.0197 m | — | small angle |
| O24 As-8(b) [5] | O p776 | max sideways force 100 kN | max speed | 51.9 m/s (187 km/h) | — | friction-like limit |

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
| O24 §24.1 vector derivation | O p754–755 | r = r cos ωt i + r sin ωt j | v, a, F | v tangential; a = −ω²r; F = −mω²r | constant ω | theory |
| O24 Eg24.1-1(a) | O p755 | 5 kg, r = 8 sin(t/2) i + 8 cos(t/2) j | force size at π/3 | 10 N | — | differentiate twice |
| O24 Eg24.1-1(b) | O p755 | same | show F parallel to r | F = −1.25r | — | opposite directions |
| O24 24.1A-1(a, b) | O p756 | 10 kg, r = 2 sin 4t i + 2 cos 4t j | a and F as vectors | a = −32(sin 4t i + cos 4t j); F = 10a | — | |
| O24 24.1A-2(a) | O p756 | 2 kg, v = 6 cos 2t i − 6 sin 2t j, r(0) = 2i + 4j | r(t) | (2 + 3 sin 2t)i + (1 + 3 cos 2t)j | — | integrate with initial position |
| O24 24.1A-2(b) | O p756 | same | show circular, equation | (x − 2)² + (y − 1)² = 9 | — | centre not at origin |
| O24 24.1A-3(a–c) | O p756 | 3 kg on x² + y² = 16, ω = 0.5 from x-axis | r, a, period, force | r = 4(cos 0.5t i + sin 0.5t j); a = −(cos 0.5t i + sin 0.5t j); 4π = 12.6 s; 3 N | — | from equation to vector |
| O24 24.1A-4(a, b) | O p756 | r = 2 sin 3t i + 2 cos 3t j | v, a; a ∥ r and ⊥ v | a = −9r; a·v = 0 | — | proof |
| O24 24.1A-5(a, b) | O p756 | 4 kg, v = 4 cos 2t i + 4 sin 2t j; r(0) = 3i − 10j | F, size at π; r(t); describe | F = −32 sin 2t i + 32 cos 2t j, 32 N; circle centre (3, −8) radius 2 | — | |
| O24 24.1A-6 | O p756 | force through origin, v = a sin ωt i + b cos ωt j | prove F = kr, find k | k = −mω² | path through origin-centred | general path is an ellipse unless a = b (J) |
| O24 Rev-1(a, b) | O p772 | 2 kg, r = 3 sin 2t i + 3 cos 2t j | force size; circle equation | 24 N; x² + y² = 9 | — | |
| O24 Rev-2(a, b) | O p772 | r = (2 cos 3t + 5)i + (2 sin 3t − 1)j | speed; radius and centre | 6 m/s; 2, (5, −1) | — | |
| O24 Rev-3 | O p772 | 2 kg on x² + y² = 9, ω 2 | r and F at π/4 | r = 3(cos 2t i + sin 2t j); F = −24j N | — | |
| O24 Rev-4 | O p772 | 4 kg, v = 5 sin(t/2)i + 5 cos(t/2)j, start (−2, 1) | r and F at π/2 | (8 − 10 cos(t/2))i + (1 + 10 sin(t/2))j; 5√2 i − 5√2 j (10 N) | — | |
| O24 As-1(a–c) [3, 4, 4] | O p775 | 2 kg, r = 0.3 cos 10t i + 0.3 sin 10t j | show circle; constant speed; force | radius 0.3; 3 m/s; 60 N towards centre | — | |
| O24 As-3(a, b) [3, 3] | O p775 | roundabout r 10, 6 m/s anticlockwise from 10i | r(t), a(t), why towards origin | r = 10(cos 0.6t i + sin 0.6t j); a = −0.36r | — | build vector from context |

## T11. Vertical circle: speed from energy

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C7 WE7.1 | C7 p3 | 50 g bead on smooth vertical wire r = 2 m, 12 m/s at the lowest point (diagram) | speed at the top | √65.6 = 8.10 m/s | g = 9.8 | energy only; zero level stated |
| C7 WE7.2a(i, ii) | C7 p4–5 | bead on a bent smooth wire (not circular): O 70 cm, X 60 cm, Y 2 m above the lowest point L; 3 m/s at O (diagram) | speed at L and at X | 4.77; 3.31 m/s | g = 9.8 | energy on a general path |
| C7 WE7.2b | C7 p4–5 | same | does it reach Y | no (needs u² ≥ 25.5, has 9) | — | negative v² read as unreachable |
| C7 WE7.2c | C7 p5–6 | same | height above O where it first stops | 0.46 m above O | — | book then restates it as 1.2 m above L, not what was asked |
| C7 7A-1a(i, ii) | C7 p11 | string: (r, u) = (1, 3) at 20°; (3, 9) at 110° | speed | 2.80 m/s; (ii) formula gives 1.45 but the string is slack beyond 104.6° (C7-4) | g = 9.8 | one case impossible |
| C7 7A-1d(i, ii) | C7 p12 | (1.5, 4), v = 2; (0.75, 3.2), v = 0.8 | angle with the downward (i) or upward (ii) vertical | 53.7°; 110.3° | — | reverse: angle from speed; reference line switches |
| C7 7A-2a | C7 p12 | smooth bead on wire, u² = 7gr (diagram) | speed at θ | √(gr(5 + 2 cos θ)) | — | algebraic |
| C7 7A-2b, c, d | C7 p12 | u² = 2gr; 5gr; 9gr | greatest height; speed level with O; speed at top | r; √(3gr); √(5gr) | — | special cases |
| C7 7A-4a | C7 p12–13 | 0.5 kg on light rod 0.4 m, released from horizontal | speed at lowest point | 2.8 m/s | — | released from rest |
| C7 7A-5 | C7 p13 | 0.5 kg, 0.4 m string, speed u at bottom, stays taut | speed at θ | √(u² − 0.8g(1 − cos θ)) | — | expression |
| C7 7A-9a | C7 p13 | 0.5 kg, 2 m string, released from horizontal | greatest speed and where | √(4g) = 6.26 m/s at the lowest point | "inelastic" string | — |
| C7 7A-10a | C7 p13 | marble 25 g in smooth hemispherical bowl r = 15 cm, released at 60° | speed at bottom | √1.5 = 1.22 m/s | g = 10 | surface instead of string |
| C7 7B-1a(i, ii) | C7 p19–20 | projected horizontally at u from the top of a smooth hemisphere: (u 2, r 1) at 10°; (5, 1.3) at 22° | speed | 2.07 m/s; (ii) u² > gr so it leaves at once: no motion on the surface at 22° (C7-9) | g = 9.8 | one case impossible |
| C7 7B-2a | C7 p20 | 500 g released at top of smooth quarter circle r = 50 cm, then 2 m drop (diagram) | speed leaving the track | √10 = 3.16 m/s | g = 10 | |
| C7 7B-9a | C7 p22 | acrobat 65 kg on 4 m rope, seat 4 m and pivot 6 m above ground, swings through 90° from the start | angle after the swing | 30° past the vertical | start angle 60° from geometry | angle deduced from heights |
| C7 7B-10a | C7 p22 | marble 30 g, 60 cm string, 3 m/s at bottom, stays taut | speed at θ | v² = 11.76 cos θ − 2.76 | g = 9.8 | |
| C7 7B-11a | C7 p22–23 | chute of two arcs (r 3, 60°; r 7, 45°), released at A (diagram) | speed entering the second arc | √29.4 = 5.42 m/s | g = 9.8 | two circles |
| C7 MP7-1 | C7 p24 | 750 kg on 0.8 m rope, 4 m/s from bottom (four options) | greatest height above A | 82 cm (C) (slack just past horizontal; then negligible extra) | g = 9.8 | multiple choice; unrealistic mass (C7-10) |
| C7 MP7-3 | C7 p24 | projected at 3 m/s from top of hemisphere r = 115 cm (four options) | speed where OP is 83° to horizontal | 3.0 m/s (D) | — | multiple choice, angle to horizontal |
| C7 MP7-4 | C7 p24 | 0.4 kg on 2 m rod, 7 m/s at bottom | speed at 60° | √29 = 5.39 m/s | g = 10; energy named | |
| C7 MP7-6a | C7 p25 | inside smooth horizontal cylinder r = 1.05, 0.6 kg, 5 m/s at bottom (diagram) | v² in θ and g | 25 − 2.1g(1 − cos θ) | — | |
| C7 MP7-12a (AQA 2012) | C7 p26–27 | bead on string, speed u at B, stays taut (diagram) | show v² = u² − 4ag at the top | energy | — | |
| C7 MP7-13a (AQA 2012) | C7 p27 | child 22 kg on 2.4 m swing, 18° each side (diagram) | greatest speed | 1.52 m/s | g = 9.8 | |
| C7 MP7-14a (AQA 2006) | C7 p27 | hemisphere r = 3, speed 2 at the top (diagram) | show v² = 4 + 6g(1 − cos θ) | energy | — | |
| C7 MP7-15a (AQA 2010) | C7 p27–28 | 3 m string, rest at 15° (diagram) | speed at bottom | 1.42 m/s | — | pendulum swing |
| C7 MP7-17a (AQA 2011) | C7 p28–29 | speed 5v at bottom, 3v at top (diagram) | v in a, g | √(ag)/2 | — | |
| H12 Eg12.2(i–iii) | H p295 | 0.03 kg on light rod 0.5 m, 2 m/s at bottom | KE; PE at θ; θ where first at rest | 0.06 J; 0.015g(1 − cos θ); 53.7° | g = 9.8 | rod, below horizontal |
| H12 Eg12.2(v) | H p295–296 | 4 m/s instead | repeat | 0.24 J; θ = 129°; 0.19 N thrust | rod | at rest above centre: thrust |
| H12 Eg12.3(i) | H p297 | 0.01 kg bead on smooth wire r = 0.6, just reaches the top | u | √(2.4g) = 4.85 m/s | speed zero at top allowed | bead, not string |
| H12 12.2-2(i) | H p304 | (A) r 1, 8 m/s at bottom; (B) r 2, 6 m/s moving down at level of centre; (C) r 0.5, 1 m/s at π/6 past top | total energy, zero at centre | 22.2m; 18m; 4.74m J | — | three starting positions |
| H12 12.2-2(ii) | H p304 | same | complete circles? speed at top or rest height | A: yes, 4.98 m/s; B: no, 1.84 m above centre; C: no, 0.48 m | "constrained to move in a circle" | |
| H12 12.2-3(i) | H p304–305 | smooth bowl r, projected down at √(gr) from height r/2 (diagram) | show it just reaches the rim | rise ends at height r | — | show that |
| H12 12.2-4(i) | H p305 | bead on wire radius a, max height a/2 above O | show u² = 3ga | from energy | at rest at highest point | |
| H12 12.2-6(i) | H p305 | 0.5 kg on string r = 0.8, 3 m/s at top | PE lost; speed at bottom | 7.84 J; 6.35 m/s | g = 9.8 | |
| H12 12.2-6(ii) | H p305 | θ from upward vertical | speed expression | v² = 24.7 − 15.7 cos θ | — | |
| O24 §24.3 theory | O p764 | variable speed in a vertical circle | radial and tangential components; energy + radial F = ma | course does not need tangential component | smooth, own weight | theory (O24-3) |
| O24 Eg24.3-1(a) | O p765 | 2 kg on string 1.2 m, 4 m/s at bottom, angle 60° (diagram) | speed | 2.06 m/s | h = r(1 − cos θ) | |
| O24 24.3A-3(b) | O p766 | 7 m/s | greatest angle AOB | 104.5° | — | oscillation |
| O24 24.3A-4(b) | O p766 | same | reaches level of O? | yes: u² > 2gr and R still positive | — | |
| O24 24.3B theory | O p766 | rod, string, surface: what happens when energy is short | describe three behaviours | rod oscillates; string slack; surface R = 0 | — | classification |
| O24 Eg24.3-2 | O p767 | particle on rod r = 1.5 from bottom | least u for complete circle | u² ≥ 4gr, 7.67 m/s | rod | book allows equality (O24-4) |
| O24 24.3B-2(b) | O p770 | same | radial acceleration at horizontal | 29.4 m/s² | — | |
| O24 24.3B-8(b) | O p770 | 8 m/s at the top; 60° from top | radial acceleration | 41.8 m/s² | — | measured from top |
| O24 Rev-13(a, b) | O p773 | 2 kg on rod 1 m, u = 3, 5 | angle at highest point reached | 57.3°; 106.0° | — | |
| O24 As-6(a) [4] | O p775 | pendulum length a, speed U | condition with rod | U² > 4ga | — | |

## T12. Vertical circle: tension or reaction, and conditions for going right round

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C7 WE7.3 | C7 p6–8 | same bead and wire, 12 m/s at the bottom | reaction level with the centre | v² = 104.8, R = 2.62 N | g = 9.81 | energy then F = ma with R as the only radial force |
| C7 WE7.4a | C7 p8–9 | 0.2 kg on 0.6 m string, speed u at the bottom (diagram) | tension at angle θ to the downward vertical | u²/3 − 0.4g + 0.6g cos θ | g = 9.8 | radial F = ma with weight component; a working line rounds 0.12g to 1.2 (C7-1) |
| C7 WE7.4b | C7 p9 | same | u for complete circles | u > √(3g) = 5.4 m/s (book uses T > 0 at the top) | string | condition on tension, u² ≥ 5gr |
| C7 WE7.5a, b | C7 p9–11 | 0.1 kg on a light rod 0.4 m, speed u at bottom; θ to the upward vertical (diagram) | speed at θ; u for complete circles | v² = u² − 0.8g(1 + cos θ); u > √(1.6g) = 4.0 m/s | g = 9.81 | rod: speed condition at the top (C7-2 margin) |
| C7 7A-1b(i, ii) | C7 p12 | (2.3, 3.2, 35°), (0.75, 5.3, 70°) | radial acceleration | 0.908; 24.6 m/s² | — | v²/r after energy |
| C7 7A-1c(i, ii) | C7 p12 | (r 2, u 4, m 2, 30°), (0.9, 6, 1.2, 130°) | tension | 27.7 N; 1.80 N | — | beyond the horizontal at 130° |
| C7 7A-3a, b, c | C7 p12 | bead, radius a, u² = ga; 2ga/3; 4ga | full circle? else greatest height | no, a/2; no, a/3; reaches only zero speed at the top (2a), so no complete circle | — | borderline case in c |
| C7 7A-4b | C7 p13 | same | tension at lowest point | 14.7 N | — | T − mg = mv²/r |
| C7 7A-6a, b, c | C7 p13 | 400 g, 30 cm string, impulse gives u² = 2g, g, 0.5g | describe the motion from the tension | a: complete circles (T at top 6.53 N); b: slack at cos θ = −4/9 (116° from down), then projectile; c: swings ±80.4° | — | classify three regimes (needs numbers: 2gr, 5gr) |
| C7 7A-7 | C7 p13 | 1.2 kg on light rod 1.5 m | least u (in g) for a full circle | √(6g) | rod | u² = 4gr, a limiting value: strictly u > √(6g) |
| C7 7A-8 | C7 p13 | string circles; bottom speed twice the top speed | top tension in m, g | mg/3 | string | ratio condition |
| C7 7A-9b | C7 p13 | projected down from horizontal at √(2g) | T at angle θ to the horizontal | g(1 + 3 sin θ)/2 | — | angle measured from the horizontal |
| C7 7A-9c | C7 p13 | string breaks at T = g N | angle at breaking | sin θ = 1/3, 19.5° below horizontal | — | breaking-tension condition |
| C7 7A-10b | C7 p13 | same | reaction at bottom | 0.5 N | g = 10 | R − mg = mv²/r |
| C7 7B-1b(i, ii) | C7 p20 | (2, 2.3, m 3) at 17°; (5, 4.7, m 2.4) at 30° | reaction | 20.3 N; 1.30 N | — | mg cos θ − mv²/r |
| C7 7B-9b | C7 p22 | same | tension at lowest point | 1270 N | — | |
| C7 7B-10b, c | C7 p22 | same | tension in θ; show no full circle | 0.882 cos θ − 0.138; v = 0 at θ = 76.4° | — | comes to rest below the centre |
| C7 MP7-2 | C7 p24 | 200 g, 130 cm string, 6 m/s (four options) | tension level with O | 1.6 N (D) | — | multiple choice |
| C7 MP7-5 | C7 p24–25 | 700 g, 1 m rope, 5 m/s at bottom | tension at 30° | 21.6 N | g = 9.8 | |
| C7 MP7-7 | C7 p25 | 400 g, 3 m string, speed 7 at the top | tension at the lowest point | 26.2 N | g = 9.81 | works from top to bottom |
| C7 MP7-8 | C7 p25 | light rod a, projected from bottom | u for complete circles | u > 2√(ga) | rod "freely hinged" | |
| C7 MP7-10a, b, c | C7 p25 | light rod r, greatest force along rod 10mg | where; speed there; force when v = √(6rg) | lowest point; 3√(gr); 11mg/2 (tension) | rod | max-force condition |
| C7 MP7-11a (AQA 2009) | C7 p26 | golf ball inside smooth cylinder, θ to the horizontal, speed u at bottom (diagram) | show R = mu²/a − 3mg sin θ − 2mg | energy then radial equation | — | angle measured from horizontal |
| C7 MP7-12b(i, ii) (AQA 2012) | C7 p26–27 | tensions at top and bottom 2 : 5 | u; u : v | 3√(ag); 3 : √5 | — | tension ratio |
| C7 MP7-13b (AQA 2012) | C7 p27 | same | tension at greatest speed | 237 N | — | |
| C7 MP7-15b (AQA 2010) | C7 p27–28 | tension 22 N at the rest point | mass | 2.32 kg | — | at rest: T = mg cos θ |
| C7 MP7-16a, b (AQA 2008) | C7 p28 | bead on string, speed u at bottom (diagram) | show least u = √(5ag); tension level with O at that u | top: v² ≥ ag; T = 3mg | — | standard complete-circle proof |
| C7 MP7-17b (AQA 2011) | C7 p28–29 | same | ratio greatest : least tension | 29 : 5 | — | |
| H12 opener discussion | H p289 | London Eye, diameter 120 m, about 30 min a turn, standing in a pod | % difference in contact force top vs boarding; size half way up | about 0.015% (2rω²/g); half way about equal to the weight | boarding at the bottom; g = 9.8 | estimate (p158 gives 135 m, H12-4) |
| H12 12.1-5(iii) | H p293 | 20 kg rider at top, full speed | acceleration; force diagram | 1.18 m/s² down; weight 196 N, seat force 172 N up | top of wheel | driven vertical circle |
| H12 Note/model | H p293–294 | particle on free vertical circle | radial and tangential equations; θ̈ = −(g/r) sin θ | stated; solving for θ(t) beyond the book | no other tangential force | theory |
| H12 Eg12.2(iv) | H p295–296 | at that point | force in rod, tension or thrust | 0.174 N tension | ω = 0 so radial sum zero | sign test |
| H12 Eg12.2(vi) | H p295, p297 | — | why a string works for 2 m/s but not 4 m/s | string cannot push; it leaves the circle | — | string vs rod |
| H12 Eg12.3(ii) | H p297–298 | same | direction of the reaction at top | outwards (upwards), 0.098 N | — | |
| H12 Discussion (string) | H p298 | same | possible with a string? | no: tension cannot support it | — | |
| H12 §2 theory (string, inside) | H p299–300 | particle on string or inside smooth circle, angle α from upward vertical | when does it leave | cos α = rω²/g with T or R = 0; energy equation | T > 0 while circular | theory (see H12-2) |
| H12 Eg12.4(ii–iv) | H p301–302 | same: inside surface; on string; on smooth ring | possible? | yes (R = 3.1m); yes; yes, any speed (rod too) | — | constraint type |
| H12 Discussion (speed 3) | H p302 | the same four with ω = 3 (printed as "Example 12.5", m/s: H12-1) | which are possible | outside yes (R = 0.4m) and ring; inside and string no | — | reversal of the answers |
| H12 12.2-1(i) | H p303–304 | two particles: A at top, r = 1, ω = 2; B at π/3, r = 10, ω = 2 (diagrams) | acceleration along PO | 4; 40 m/s² | — | |
| H12 12.2-1(ii a–d) | H p304 | each on: outside surface, inside, string, ring | possible? | A: yes, no, no, yes. B: no, yes, yes, yes | — | 4 constraints × 2 positions |
| H12 12.2-2(iii a, b) | H p304 | same | radial force initially and at top/rest | A 73.8m in, 15.0m in; B 18m in, 9.0m out; C 6.49m out, 9.49m out | — | direction matters; B and C need rod or wire |
| H12 12.2-3(ii) | H p305 | same | reaction at height r/3 | 2mg | v² = 4gr/3, cos θ = 2/3 | inside sphere |
| H12 12.2-4(ii) | H p305 | same | prove R = mg(1 + 3 cos θ) | proof | θ from downward vertical | general angle |
| H12 12.2-5(ii) | H p305 | same | T at 60° to downward vertical | 3mg | — | |
| H12 12.2-6(iii a, b) | H p305 | same | tension at top and bottom | 0.725 N; 30.1 N | — | |
| H12 12.2-6(iv) | H p305 | same | force diagram; T and tangential acceleration at θ | T = 15.4 − 14.7 cos θ; g sin θ | — | both components |
| H12 12.2-7(i) | H p305 | swung bucket: arm 55 cm, bucket 35 cm, water depth 5, 10 or 15 cm, water as a solid block | which depth needs greatest ω | 15 cm (smallest radius) | — | radius to the water's centre |
| H12 12.2-7(ii) | H p305 | 15 cm | least ω at top | 3.45 rad/s (centre of mass, r = 0.825); 3.61 if inner surface (r = 0.75) | — | which radius is a modelling choice |
| H12 12.2-8(ii) | H p306 | same | least start height | 20 m | v² ≥ gr at top | |
| O24 Eg24.3-1(b) | O p765 | same | tension | 16.9 N | — | |
| O24 24.3A-1(a, b) | O p765 | 5 kg, string 1.5 m, 10 m/s; 60° and horizontal | speed and tension | 9.24 m/s, 309 N; 8.40 m/s, 235 N | — | |
| O24 24.3A-2(a, b) | O p765 | 10 kg on rod 2 m, 8 m/s; 60° and 120° | speed; force, tension or thrust | 6.66 m/s, 271 N tension; 2.28 m/s, 23 N thrust | — | rod sign |
| O24 24.3A-3(a) | O p766 | 0.25 kg bead on hoop r 2, 10 m/s | complete circles? why | yes: u² = 100 > 4gr = 78.4 | cannot leave | |
| O24 24.3A-4(a)(i, ii) | O p766 | 0.5 kg inside smooth surface r 1.4, 6 m/s; 45° | speed, reaction | 5.29 m/s; 13.5 N | — | |
| O24 24.3A-5(a i) | O p766 | 5 kg, string 1.5, 8 m/s; 30° | v, T | 7.75 m/s; 243 N | — | |
| O24 24.3A-5(b i, ii) | O p766 | rod instead | still valid? speed and force at 150° | yes; 3.02 m/s, 12.0 N thrust | — | |
| O24 Eg24.3-3 | O p767 | string instead | least u | u² ≥ 5gr, 8.57 m/s | T ≥ 0 at top | string |
| O24 24.3B-2(a) | O p770 | 3 kg, string 2 m | least speed for circle | 9.90 m/s | — | |
| O24 24.3B-3(a, b) | O p770 | 2 kg inside cylinder r 1.5 | u to reach level of O; to complete | 5.42; 8.57 m/s | — | two thresholds |
| O24 24.3B-6 | O p770 | inside cylinder, swinging 180° total | show reaction 3mv²/(2r) | proof | amplitude 90° | general position |
| O24 24.3B-8(a)(i, ii) | O p770 | 0.25 kg bead on hoop r 2, 8 m/s at bottom; 45° | reaction; radial acceleration | 8.30 N; 26.3 m/s² | — | |
| O24 24.3B-9(a, b) | O p771 | 0.5 kg in tube r 2 from rest at top | R at 30°, 120°; angle where R = 0 | 2.93 N outwards; 17.2 N inwards; 48.2° | — | force changes side |
| O24 As-5(a, b) [5, 5] | O p775 | 2 kg on light rod 1 m, 6.5 m/s; 30° and 150° | speed; force in rod | 6.29, 2.38 m/s; 96.2 N tension, 5.62 N thrust | — | |
| O24 As-6(b) [4] | O p775 | string | condition | U² ≥ 5ga | — | |
| O24 As-12(a) [6] | O p776 | 0.1 kg, string 1.5 | least speed at bottom | 8.57 m/s | — | |
| O24 As-12(b) [5] | O p776 | same, 75 cm above bottom | tension | 4.41 N | — | height given instead of angle |
| O24 As-15 [6] | O p777 | 0.5 kg, 1 m, complete circles | show max tension at least 29.4 N | 6mg | u² ≥ 5gl | strength bound |
| O24 As-23 [6] | O p777 | string a, max tension = 3 × min | speed at bottom | √(8ga) | complete circles | tension relation |
| O24 As-29 [6] | O p778 | loop entry 80 km/h max (diagram) | greatest radius without leaving | 10.1 m | u² ≥ 5gr | design |

## T13. Leaving the circle: slack string or lost contact, and the motion afterwards

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C7 WE7.6a | C7 p14–15 | 5 kg released from rest at top of smooth hemisphere r = 4 m (diagram) | reaction at angle θ to the upward vertical | 3mg cos θ − 2mg | — | outside of a surface; R points outward |
| C7 WE7.6b | C7 p15 | same | angle of leaving | cos θ = 2/3, 48.2° | — | R = 0 |
| C7 WE7.6c | C7 p15 | same | how to model the rest | projectile under gravity | — | modelling in words |
| C7 WE7.6d | C7 p15–16 | same | distance from centre where it hits the table | 4.50 m | g = 9.8 | circle then projectile; gloss and s = u cos θ + t misprinted (C7-5, C7-6) |
| C7 WE7.7a | C7 p16–17 | m on string l, speed 2√(gl) at bottom | height when string first goes slack | cos θ = −2/3; 5l/3 | — | T = 0 inside a string circle |
| C7 WE7.7b | C7 p16–18 | released from the string at that instant | greatest height | 5l/3 + 5l/27 = 50l/27 | — | book prints 49l/27 and a wrong vertical-speed expression (C7-7, C7-8) |
| C7 7B-1c(i, ii) | C7 p20 | (2, 1.75); (5, 3) | angle of leaving | 41.9° from vertical; 71.8° to the horizontal | — | non-zero start speed; answer asked against either line |
| C7 7B-1d(i, ii) | C7 p20 | same | speed on leaving | 3.57; 5.29 m/s | — | v² = gr cos θ |
| C7 7B-2b | C7 p20 | same | total horizontal distance to the ground | 0.5 + 2.00 = 2.50 m | g = 10 | includes the arc |
| C7 7B-7 | C7 p22 | released on smooth hemisphere r = 2 at 5° from vertical | angle where it leaves | cos θ = (2/3) cos 5°, 48.4° | — | release not at the top |
| C7 7B-8 | C7 p22 | smooth sphere r = 90 cm, released at 25° | speed on leaving | 2.31 m/s | 2 kg unused | |
| C7 7B-11c | C7 p22–23 | 3 kg bag | does it lose contact before C | yes: cos φ = 0.810, φ = 36° < 45° | convex second arc | R = 0 test on part of an arc |
| C7 MP7-6b | C7 p25 | same | θ at leaving | cos θ = (2.1g − 25)/(3.15g), 98.2° | — | inside surface: R = 0 above the centre |
| C7 MP7-9a, b | C7 p25 | smooth sphere, projected at u from the top | cos θ at leaving; least u to leave at once | (u² + 2gr)/(3gr); √(gr) | — | general u |
| C7 MP7-11b (AQA 2009) | C7 p26 | u = √(3ag) | angle of leaving | sin θ = 1/3, 19.5° above horizontal | — | |
| C7 MP7-14b (AQA 2006) | C7 p27 | same | θ at leaving | cos θ = (4 + 6g)/(9g), 44.6° | — | |
| H12 Activity 12.1 | H p298–299 | object on thread round a needle | show complete circles, swinging, leaving the circle; what if string breaks or is a rod | answered p299: inward fall vs tangent | — | practical; four motion types |
| H12 §2 theory (outside) | H p300 | particle outside a circle | when does it leave | cos β = rω²/g with R = 0 | R ≥ 0 | theory |
| H12 Eg12.4(i) | H p301 | mass m, r = 0.5, ω = 4, 60° from upward vertical (diagram): outside smooth surface | possible? | no: R = −3.1m | — | feasibility by sign |
| H12 Eg12.5 | H p302–303 | skier over hump r = 8, arc from 20° before the top to 40° after, 7 m/s at A (diagram) | leaves before B? | cos β = 0.835, β = 33.4° < 40°: yes | smooth | energy + R = 0 |
| H12 12.2-5(i) | H p305 | string length a, u² = 7ga/2 | show slack at 60° to upward vertical | cos φ = ½ | T = 0 | show that |
| H12 12.2-8(i) | H p306 | loop r = 8 after a slope, from rest (diagram) | why a start just above 16 m fails | speed near zero at top is below √(gr); car leaves track | smooth, no resistance | |
| H12 12.2-8(iii) | H p306 | start below C | what happens; greatest safe height | swings back and forth without leaving; 8 m | T/R ≥ 0 below centre | oscillation case |
| H12 12.2-9(i) | H p306 | humpback bridge, arc radius 15 m (diagram) | greatest speed without leaving road, m/s and mph | 12.1 m/s = 27.1 mph (at the top; arc angle not given) | particle | vehicle over a crest |
| O9 As-5 [4] | O p273 | car over hump bridge r 25 | greatest top speed | √245 = 15.7 m/s | stays on road at top | vertical circle condition inside horizontal chapter |
| O24 24.3A-5(a ii) | O p766 | same | why the method may fail past 90° | string slack at 141.7° (u² < 5gr) | — | condition on domain |
| O24 Eg24.3-4 | O p768 | inside smooth sphere r 1.2, 6 m/s | angle AOP at loss of contact | 111° | R = 0 | |
| O24 24.3B-1(a–f) | O p769–770 | six path diagrams; bead on hoop, string, rod, from top of solid sphere, from top of sphere, inside circle | match | a: U, W, X; b: U, V, X; c: U, W, X; d: Z (Y as contact part); e: unclear; f: U, V, X | — | qualitative classification (O24-5) |
| O24 24.3B-4 | O p770 | top of smooth sphere | leaving angle; effect of air resistance | 48.2°; leaves later (J) | — | refinement |
| O24 24.3B-5 | O p770 | 0.5 kg, string 2 m, 8 m/s | angle turned when slack | 114.9° | T = 0 | |
| O24 24.3B-7 | O p770 | hump bridge r 20 (diagram) | greatest speed at top km/h; assumption | 50.4 km/h; particle | — | |
| O24 Rev-11 | O p773 | slides from top of smooth hemisphere r 2 | distance along surface | 2 arccos(2/3) = 1.68 m | — | arc length |
| O24 As-7 [6] | O p776 | speed √(3ga) | angle to upward vertical at slack | arccos(1/3) = 70.5° | — | |
| O24 As-13 [5] | O p776 | 0.01 kg from top of sphere r 0.5 | angle AOB | 48.2° | — | |
| O24 As-18 [6] | O p777 | projected at top of sphere, leaves at 30° | v | √(ga(3√3/2 − 2)) = 0.773√(ga) | — | reverse |

## T14. Vertical circle joined to other content (projectiles, pegs, impulses, connected particles)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C7 7B-3a, b, c | C7 p20–21 | smooth arc r = 2, 30° from horizontal, then 5 m above ground (diagram) | speed at Y; flight time; horizontal distance | 4.43 m/s; 0.692 s; 1.53 m | g = 9.8 | leaves track with velocity 60° below horizontal |
| C7 7B-4a, b, c | C7 p21 | arc r = 3, 60°, 2 m drop | same | 7.14 m/s; 0.371 s; 2.29 m | — | 30° below horizontal |
| C7 7B-5a, b, c | C7 p21 | arc r = 0.5, 120°, 4 m | same | 2.91 m/s; 1.06 s; 2.69 m | — | leaves going upward at 30° |
| C7 7B-6a, b, c | C7 p21–22 | arc r = 0.3, 90°, 2 m | same | 2.42 m/s; 0.639 s; 1.55 m | — | horizontal departure |
| C7 7B-9c | C7 p22 | same | speed and direction on leaving | 5.36 m/s at 30° above horizontal | — | release into flight |
| C7 7B-11b | C7 p22–23 | container 2 m below C | speed reaching it | 10.4 m/s | energy holds whether or not contact is lost | |
| O24 Eg24.3-5 | O p768–769 | 4 kg slides from top of sphere r 1.5 on a plane | distance BD | 2.19 m | leaves at cos θ = 2/3 then projectile | book 2.20 (O24-2) |
| O24 24.3B-10 | O p771 | sphere r 2 on a plane, 3 kg from top | distance from B where it lands | 2.92 m | — | circle then projectile |
| O24 24.3B-11(a) | O p771 | string 2 m from horizontal, peg x below O | x for just completing about the peg | 1.2 m | u² = 4g ≥ 5g(2 − x) | peg changes radius |
| O24 24.3B-11(b) | O p771 | same | tension ratio before and after peg | 3mg : 6mg = 1 : 2 | — | jump in tension |
| O24 24.3B-12 | O p771 | string a, u² = 7ag/2 | show slack then projectile returns to A | slack at 60° to the upward vertical, before the top; returns | — | full chain |
| O24 24.3B-13 | O p771 | 10 kg, string 2 m, impulse 50 N s, breaks at 60°, O 3 m above A | distance AB | 2.75 m | — | impulse, circle, projectile |
| O24 As-24 [8] | O p778 | 2 kg, 1 m from horizontal, pin x below O (diagram) | x to just complete about pin | 0.6 m | u² = 2g ≥ 5g(1 − x) | |
| O24 As-25 [8] | O p778 | bob at √(7gr/2), peg P level with O | closest P to O | r/2 | v² = 3gr/2 at O level | peg at side |
| O24 As-27 [9] | O p778 | masses m, 2m joined (length πa) on smooth cylinder r 3a (diagram) | reactions when A at top | 0.601mg; 0.203mg | v² = (3√3 − 4)ga | connected particles on a surface |

## T15. Non-uniform motion in a circle: tangential acceleration, angular acceleration

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| H12 Eg12.1(i) | H p291 | child 2 m from roundabout centre; ω from 0.3 to 1.5 rad/s in 2 s, constant α | angular acceleration | 0.6 rad/s² | constant α | constant-α equations |
| H12 Eg12.1(ii) | H p291–292 | 40 kg child, just before pushing stops | resultant horizontal force, size and direction | 186 N at 75° to the tangent | radial rω² = 4.5, tangential rα = 1.2 | two components combined |
| H12 12.1-1(i, ii) | H p292 | flywheel 6 rad/s to rest in 5 min | deceleration; total angle | 0.02 rad/s²; 900 rad | constant | |
| H12 12.1-2(i, ii) | H p292 | skater 1 to 3 rev/s in 2 s | α; whole revolutions | 2π = 6.28 rad/s²; 4 | constant | rev/s units |
| H12 12.1-3(i–iv) | H p292 | stone on horizontal track r = 2, 8 m/s, tangential deceleration 0.001 m/s² | ω0; α; total angle; distance | 4 rad/s; 5×10⁻⁴ rad/s²; 16 000 rad; 32 km | — | tangential a to angular α |
| H12 12.1-4 | H p292 | discus, r = 0.75, from rest, 1.5 rev in 1.5 s | release speed | 3π = 9.42 m/s | constant α | |
| H12 12.1-5(i) | H p293 | big wheel r = 3 (diagram): accelerate 20 s, steady 120 s, stop in 10 s, 1 rev per 10 s | ω–t graph; meaning of area | trapezium to 0.2π rad/s; area = angle turned | — | graph |
| H12 12.1-5(ii) | H p293 | same | angle and distance | 27π = 84.8 rad; 254 m | — | |
| H12 12.1-5(iv) | H p293 | rider at X (level with centre, rising), half way through speeding up | describe acceleration | 0.296 m/s² to centre and 0.094 upwards: 0.311 at 18° above horizontal | — | both components |
| H12 12.2-7(iii) | H p306 | at rest at lowest point | average angular acceleration | ω²/2π = 1.89 rad/s² | half a turn, constant α | |
| O24 Rev-7 | O p773 | P (m1) set moving about Q (m2), both rough | greatest angle PQ turns | μ2m2/(2μ1m1) | Q must not move at the start | tangential friction slows P; non-uniform |
| O24 As-17 [9] | O p777 | bead on hoop from rest at top, dropped 3a/4 | resultant acceleration | g√(2.25 + 15/16) = 1.79g | smooth | needs tangential component (O24-3) |

## T16. Proofs, modelling, investigation and discussion

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C7 WIO7.1 | C7 p11 | string particle from rest position; three statements about completing circles | which is right | statement 3 (string taut at the top) | — | 1 is the rod condition; 2 gives √(2gr); stem calls the lowest position O (C7-3) |
| C7 WIO7.2 | C7 p18–19 | particle slides from rest at top of smooth hemisphere; three solutions for R | which is right | R = mg(3 cos θ − 2) (solution 2) | — | errors: sign of R; 1 + cos θ in energy |
| C7 MP7-16c (AQA 2008) | C7 p28 | same | one modelling assumption | no air resistance / light inextensible string / particle | — | words |
| H7 opener | H p155–156 | photographs: Moon, hammer thrower, looping planes | discuss what makes circular motion | answered on p156: a force towards the centre; released hammer flies off at a tangent; weight helps at the top of a loop | — | motivation |
| H7 7.1-9(ii) | H p158 | same | why the particle model is needed | a body has different speeds at different radii; one speed needs a point | — | modelling |
| H7 Experiment (conical pendulum), items 1–5 | H p162 | two conical pendulums with circles of equal size | diagram; predict and test effect of length, mass, speed; can the string be horizontal | ω depends on depth l cos α only, not on mass; faster gives a wider angle; never horizontal | — | practical; answered p163 |
| H7 Activity 7.1 | H p167 | coin on a card swung round, level then tilted | observe | tilting helps keep the coin on | extension (p167) | practical |
| H7 Discussion point (banking) | H p167 | friction direction on a banked bend | when is it up or down the slope | slow: up; fast: down | extension | |
| H7 7.2-3(i) | H p171 | car at steady 15 m/s on a roundabout | criticise "no acceleration" | velocity changes direction | — | misconception |
| H7 7.2-3(iv) | H p171 | same | is equal sharing realistic | no: load moves to the outer wheels | — | modelling |
| H7 7.2-6 | H p171 | spin driers: 600 rpm drum 60 cm; 800 rpm drum 40 cm | which is more effective, with reasons | B: rω² ≈ 1400 against 1180 m/s² | — | comparison by acceleration |
| H7 7.2-8(ii) | H p172 | same | why horizontal is reasonable | weight 0.29 N is negligible | — | modelling |
| H7 7.2-9(iii) | H p172 | same | why Earth's mass cannot be found | it cancels | — | |
| H12 Discussion (accuracy) | H p295 | — | appropriate accuracy | 2 s.f. given the data and g | — | |
| H12 Discussion (T > 0, R > 0) | H p300 | — | why string needs fast, outside needs slow | inequalities ω²r ≥ g cos α vs ω²r ≤ g cos β | — | |
| H12 12.2-7(iv) | H p306 | bucket hit her head too | how to model | arm as a string (can only pull), not a rod | — | modelling |
| H12 12.2-9(ii, iii) | H p306 | same | comment on age; improve design | built for slow traffic; flatten (larger radius) | — | modelling |
| O9 Exploration: gradians | O p272 | note on gradians | none | — | — | context, not MD |
| O24 Eg24.1-2(b) | O p757 | same | unrealistic assumption | no friction; exact speed impossible | — | modelling |
| O24 24.1B-5(b) | O p758 | same | assumption | same μ, car as particle | — | |
| O24 24.2B-1(c) | O p762 | same | two assumptions | light inextensible string; particle; no resistance | — | |
| O24 24.2B-7(b) | O p763 | same | two assumptions | light string, particle, no air resistance | — | |
| O24 24.2B-11(b) | O p763 | same | three refinements | rod mass, collar friction, ball size, air | — | |
| O24 Exploration: Foucault | O p774 | history note | none | — | — | not MD |
| O24 Exploration: Wall of Death | O p774 | research and model a motorcycle on a vertical wall | open | friction vertical; lean | — | investigation |
| O24 As-9(b) [2] | O p776 | same | assumptions | particle, light inextensible string, no resistance | — | |
| O24 As-11(b) [2] | O p776 | same | why string cannot be horizontal | no vertical component to balance weight | — | |
