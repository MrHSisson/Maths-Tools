# MB rerun — textbook case tables (momentum and collisions)

Status: built by Claude (agent `mb-books`, Sonnet 5.6) on 22 Dec 2026 from page images of the three textbook series. Self-checked only; **not an independent approval**. Book notes, statements, warnings, defects and counts: [books-notes.md](books-notes.md). Exam papers are not covered here.

## Reading it

- One row per worked example, activity, exercise question or question part, and assessment question. Exception: of Hodder's discussion points only those on H p120 (the opener row), p121 and p127 have rows; those on p131, p141 and p143 do not. Where one question has several independent parts, each part has its own row or its values are listed together in one row when the parts differ only in numbers (the part letters are then named).
- **Answer** is this agent's own working, done from the question; the books' printed answers were not supplied. Where a printed worked solution differs, the row says so.
- **Grouping** into T0–T13 is this agent's own judgement (J). A question whose parts span two ideas is placed with its main idea, or split with each part's ID.
- **Locator**: `C3 p` = page of Cambridge chapter 3 PDF (p32–37 are `C3b.pdf` p1–6); `C6 p` = page of Cambridge chapter 6 PDF; `H6 p` = Hodder printed page (PDF page = printed − 119); `O p` = Oxford printed page. Hodder exercise rows give the exercise's page range, not the single page.
- **IDs**: `C3 3A-1a` = Cambridge Exercise 3A Q1a; `WE` = Cambridge worked example; `H6 6.3-5a` = Hodder Exercise 6.3 Q5 case (a); `H6 Eg6.4` = Hodder Example 6.4; `O 8.1A-1a` = Oxford Exercise 8.1A Q1a; `O 8.1-Eg1` = Oxford section 8.1 Example 1; `O R-1` = chapter review; `O A-1` = chapter assessment (marks in brackets).
- **Default conditions** (not repeated in rows): particles or equal-radius spheres; one straight line; smooth horizontal surface; direct impact. `g` is noted only where it matters. Levels: **A** = Cambridge A-Level badge; **FAL** = Oxford "Full A Level"; **ext** = Hodder extension (beyond specification).
- Notation in answers: velocities are signed in the direction named; `→` separates steps; `v_A` is a velocity after impact.

## T0. Prerequisite checks and activities (not MB cases)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 BYS-1 | C3 p1 | 4x+5y=8, 6x+4y=5 | solve | x = −0.5, y = 2 | — | algebra readiness |
| C3 BYS-2 | C3 p1 | 2 kg dropped 6 m | speed | √(12g) ≈ 10.8 m/s | from rest | suvat/energy |
| C3 BYS-3 to 5 | C3 p1 | units; 15 N on 2 kg; 0.1 kg at 4 m/s | unit, acceleration, KE | 7.5 m/s²; 0.8 J (unit item: N = kg m s⁻²) | — | units, F = ma, KE |
| C6 BYS-1, 2 | C6 p1 | 3 N on m for 3 s; speeds u, v at a surface | Δ momentum; e | 9 N s; e = v/u | direct | recall of ch. 3 |
| C6 BYS-3 to 6 | C6 p1 | vector sum; force at 60°; 3i−6j; ∫0..3 (3t²−4t) dt | sketch, components, magnitude, integral | F/2 and F√3/2; 3√5; 9 | — | vector and calculus readiness |
| C6 Focus | C6 p12 | impulse–momentum triangle with energy | investigation | open activity | **A** | links triangle to KE |
| H6 opener | H6 p120 | breaking a board by hand | discuss | qualitative: short contact time, large force | — | motivation |
| H6 experiment | H6 p132 | drop balls from several heights | ratio of speeds | ratio about constant; e = √(h_rebound/h_release) | vertical, direct | printed step uses v_impact/v_rebound (= 1/e); the text then uses v_rebound/v_impact |
| O exploration | O p256 | Newton's cradle, history, angular momentum | research | open | — | beyond the exams |

## T1. Momentum, and impulse of a constant force (one body, one line)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.1 | C3 p3 | 40 kg toboggan at 3 m/s; 80 N slope component; 5 s and 10 s | speed at each time | 13 m/s; 23 m/s | smooth slope | F = ma then suvat; leads into Ft |
| C3 WE3.2 | C3 p3 | constant F, m, u, v, t | show Ft = mv − mu | from F = ma and v = u + at | constant force | derivation |
| C3 WE3.3 | C3 p4 | 450 g ball at 20 m/s | momentum | 9 kg m/s | — | unit conversion |
| C3 WE3.4 | C3 p4–5 | particle m at rest, impulse I | speed after | I/m | — | symbolic |
| C3 WE3.5 | C3 p5 | 800 g boat, 0.2 N wind, from rest, 10 s | velocity | 2.5 m/s downwind | no resistance | I = Ft then mv |
| C3 WE3.6a | C3 p5–6 | 450 g ball 20 m/s, sent back at 25 m/s | impulse | 20.25 N s opposite the original motion | — | reversal: speeds add |
| C3 WE3.6b | C3 p5–6 | same ball, sent on at 25 m/s | impulse | 2.25 N s along motion | — | same direction: speeds subtract |
| C3 3A-1a,b,c | C3 p10 | (15 kg,150), (4.5 kg,5), (10 g,20) | momentum | 2250; 22.5; 0.2 kg m/s | — | unit conversion in c |
| C3 3A-1d,e | C3 p10 | 1200 kg at 60 km/h; 1.4 t at 20 m/s | momentum | 20 000; 28 000 kg m/s | — | km/h and tonnes |
| C3 3A-2 | C3 p10 | 5 g bullet, momentum 4.5 | speed | 900 m/s | — | reverse for v |
| C3 3A-3 | C3 p10 | car 15 m/s, momentum 18 000 | mass | 1.2 t | — | reverse for m |
| C3 3A-4 | C3 p10 | 6 N for 20 s | impulse | 120 N s | constant F | I = Ft |
| C3 3A-5 | C3 p10 | 6 N for 2 min | impulse | 720 N s | constant F | time unit |
| C3 3A-6 (rows) | C3 p10 | table of before/after velocities of mass m with direction arrows (4→6 same way; 4→2; 4→6 reversed; 8 → 3 both leftward; 3 leftward → 8 rightward) | impulse in terms of m | +2m; −2m; −10m; +5m; +11m (positive = to the right, as the table states) | — | sign from direction |
| C3 3A-7 | C3 p10 | 600 kg boat at rest, 10 N, 5 min | speed | 5 m/s | — | Ft = mv |
| C3 3A-8 | C3 p10 | 600 kg at 8 m/s, drag 10 N | time to halve speed | 240 s | constant drag | solve for t |
| C3 3A-9 | C3 p10 | 1.2 kg bird at 15 m/s, 0.6 N tail wind 10 s | speed | 20 m/s | force along motion | add to u |
| C3 3A-10 | C3 p10 | same bird, 0.6 N head wind | speed | 10 m/s | force against motion | subtract |
| C3 3A-11 | C3 p10 | 500 g ball 20 m/s into wall, back at 15 | impulse | 17.5 N s away from wall | — | reversal |
| C3 3A-12 | C3 p10 | 2 kg ball 15 m/s, back at 10 | impulse | 50 N s | — | reversal |
| C3 MP3-1 | C3 p34 | 2 kg particle at rest given impulse J | speed (multiple choice) | J/2 | — | symbolic MCQ |
| H6 Eg6.1 | H6 p121 | 0.06 kg ball, 10 m/s in, 20 m/s back | force? | not determined without contact time; with 0.1 s, 18 N, with 0.015 s, 120 N (average) | — | motivates impulse and average force |
| H6 p121 discussion | H6 p121 | cricket ball 0.15 kg 40 m/s; 20 t truck 1 cm/s | compare momentum and KE | 6 vs 200 N s; 120 J vs 1 J | — | momentum ≠ energy |
| H6 Eg6.3(i)(a),(b) | H6 p122–123 | 800 kg car, 200 N, 10 s from rest | speed by impulse and by Newton 2 | 2.5 m/s both ways | constant force | two methods |
| H6 Eg6.3(ii) | H6 p123 | same | why second method is special | needs constant force | — | explain |
| H6 6.1-1(i–iv) | H6 p123–125 | 50 kg at 10; 5 t at 4; 7000 t at 40; 2×10⁻¹⁶ g at 1 mm/s | momentum | 500; 20 000; 2.8×10⁸; 2×10⁻²² N s | — | scale and units |
| H6 6.1-2(i–iv) | H6 p123–125 | 1.3 t at 14; 1.5 g golf ball at 1.5; 0.15 kg at 20; 25 g at 400 | impulse to produce the motion (or stop it) | 18 200; 0.00225; 3; 10 N s | — | "1.5 g" golf ball is unrealistic (J) |
| H6 6.1-3(i–v) | H6 p123–125 | 1.5 kg stone dropped, g = 10; t = 2 | force; s; v; Fs and why it equals KE; Ft and why it equals momentum | 15 N; 20 m; 20 m/s; 300 J = KE gain; 30 N s = momentum gain | free fall, no air resistance | contrasts work–energy with impulse–momentum |
| H6 6.1-4(i–iii) | H6 p123–125 | 200 g at 5 m/s, 20 N for 0.1 s along motion | final speed by impulse, by Newton 2; compare | 15 m/s both ways; Newton 2 route needs constant force | constant F | two methods |
| H6 6.1-5(i–iv) | H6 p123–125 | 0.06 kg thrown straight up at 20 m/s, g = 10 | initial momentum; time to top; momentum at top; impulse from throw to top | 1.2 N s up; 2 s; 0; 1.2 N s downwards | gravity only | gravity impulse mg t |
| O 8.3A-1a,b | O p249–250 | mass m hits floor at u, rebounds at v: (2,12,−8), (6,25,−10) | impulse | 40 N s; 210 N s upward | vertical | reversal |
| O 8.3A-3a | O p249–250 | 50 g ball at rest, impulse 48 N s | speed | 960 m/s | — | value unrealistic for a ball |
| O 8.3A-3b | O p249–250 | 0.15 kg ball at 8 m/s, impulse 36 N s back | speed | 232 m/s | — | value unrealistic |
| O 8.3-Eg1 | O p248 | 0.2 kg ball, −8 to +12 m/s | impulse on ball and on bat | 4 N s; 4 N s opposite | — | Newton 3 pair |
| O A-1a,b [2+2] | O p257 | 7 kg, 4 → 10 m/s; 0.35 s | impulse; force | 42 N s; 120 N | constant F along motion | force from impulse |
| O A-19 [2] | O p260 | 90 g, 35 in, 45 m/s back | impulse | 7.2 N s | exactly reversed | reversal |


## T2. Vector impulse and constant vector force (one body)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.7 | C3 p6–7 | 800 g boat, force 0.25i+0.5j N, from rest, 10 s | velocity | 3.125i + 6.25j m/s | constant F | component or column form |
| C3 3A-15 | C3 p11 | 250 kg at 40i+30j, force 50i+60j N, 10 s | velocity | 42i + 32.4j m/s | constant F | u ≠ 0 |
| C3 3A-16 | C3 p11 | 200 kg, 40i+50j → 20i+15j in 10 s | braking force | −400i − 700j N (magnitude ≈ 806 N) | constant F | find F |
| C6 6A-3 row 1 | C6 p4 | m=2, u=0, v=8i+10j, t=5 | F | 3.2i + 4j N | constant F | unknown F |
| C6 6A-3 row 2 | C6 p4 | m=1, u=2i−j, v=14i+15j, F=3i+4j | t | 4 s | — | unknown t |
| C6 6A-3 row 3 | C6 p4 | u=−3i+5j, v=−7i+11j, F=−2i+3j, t=4 | m | 2 kg | — | unknown m |
| C6 6A-3 row 4 | C6 p4 | m=0.5, u=2i+7j, F=−i+j, t=6 | v | −10i + 19j | — | unknown v |
| C6 6A-3 row 5 | C6 p4 | m=4, v=1.5i+8j, F=−2i−4j, t=5 | u | 4i + 13j | — | unknown u |
| C6 MP6-2 | C6 p15 | 2 kg at 3i−2j, force 2i+j for 3 s | velocity (multiple choice) | 6i − 0.5j | — | MCQ |
| O A-3 [3] | O p257 | 5 kg at 4i+j, impulse 2i−7j | velocity | 4.4i − 0.4j | — | v = u + I/m |
| O A-4 [4] | O p257 | 3 kg, 2i−3j → 0.5i under −i+2j N | time | 4.5 s | constant F | solve for t; both components agree |
| O A-25 [4] | O p260 | 5 kg, 2i+3j → 4i+7j | I; show its magnitude is 10√5 | I = 10i + 20j | — | magnitude show |

## T3. Variable force: graphs and integration (one dimension)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.8a | C3 p8 | graph 6 N to t=4, linear to 0 at 10; 2 kg at 5 m/s | v after 4 s | I = 24, v = 17 m/s | along motion | rectangle area |
| C3 WE3.8b | C3 p8 | same | v after 10 s | I = 42, v = 26 m/s | — | trapezium (or restart) |
| C3 WE3.9a | C3 p9 | F = 3t²−6t+8 on 2 kg | impulse 0–4 s | 48 N s | along motion | definite integral |
| C3 WE3.9b | C3 p9 | u = 2 | v | 26 m/s | — | impulse–momentum |
| C3 3A-17 | C3 p11 | 500 g, F = 2+t² for 3 s, u=3 | v | 33 m/s | direction of F not stated (assumed along motion) | integral |
| C3 3A-18 | C3 p11 | F = 2+kt, 500 g, v(0)=3, v(5)=85.5 | k | 2.5 | as above | unknown constant |
| C3 MP3-2 | C3 p34 | graph 8 N to t=6 then linear to 0 at 12; 5 kg at rest | speed (multiple choice) | 14.4 m/s | — | graph MCQ |
| C6 WE6.1 | C6 p3 | 500 g, u=2; F = 0.3t²+0.5t (0–3), t+1.2 (3–5) | v at 4 s | I = 9.65; v = 21.3 m/s | along motion | piecewise integral |
| C6 6A-1a | C6 p3 | graph: 6 to t=5, linear to 0 at 10 | impulse 0–10 | 45 N s | — | area |
| C6 6A-1b | C6 p4 | graph with a peak of 6 at the marked t=10 | impulse 0–10 | 30 N s | straight rise from 0 assumed | interval ends at the peak |
| C6 6A-1c | C6 p4 | 0→4 by t=3, flat to 6, 0 at 10 | impulse | 26 N s | — | three areas |
| C6 6A-1d | C6 p4 | vertices (0,0), (3,4), (6,−3), (10,0); axis crossing labelled 5 | impulse | 1.5 N s from the vertices; 2.5 if the line is bent at t=5 | — | signed area; printed crossing inconsistent (defect C6-2) |
| C6 6A-2a–d | C6 p4 | 4 kg at 6 m/s under each graph | speed at 10 s | 17.25; 13.5; 12.5; 6.375 (or 6.625) | along motion | v = 6 + I/4 |
| C6 6A-6a,b | C6 p5 | 2.5 kg, F = 2t, 6 s, u=4 | impulse; v | 36 N s; 18.4 m/s | along motion | polynomial |
| C6 6A-8a(i),(ii) | C6 p5 | 10 kg at 5; F = 3t²+1 (0–2), 6t+1 (t>2) | impulse 0–2, 0–6 | 10; 110 N s | continuous at t=2 | piecewise |
| C6 6A-8b | C6 p5 | same | v at 6 s | 16 m/s | — | impulse–momentum |
| C6 6A-9a(i),(ii) | C6 p5 | F = t³−6t²+8t on 5 kg at 4 | impulse 0–2, 0–4 | 4; 0 N s | along motion | force changes sign |
| C6 6A-9b | C6 p5 | same | speed at 4 s | 4 m/s | — | net zero impulse |
| C6 6A-10 | C6 p5 | 4 kg at 4, F = 4t−6, v=6 at T | T | 4 s (reject −1) | along motion | quadratic; force negative early |
| C6 MP6-1 | C6 p15 | graph 0→4 by t=1, flat to 5, 0 at 6; 2 kg at rest | speed (multiple choice) | 10 m/s | — | graph MCQ |
| C6 MP6-4a | C6 p16 | 0.2 kg, 18 m/s in, 32 m/s back | impulse | 10 N s | — | AQA 2011 tag; reversal |
| C6 MP6-4b | C6 p16 | F = k(0.9t−10t²), 0 ≤ t ≤ 0.09 | k | ≈ 8230 | — | constant from impulse |
| C6 MP6-5 | C6 p16 | 2 kg, F = 3t+1, u=1, v=5 at T | T | 2 s | along motion | AQA 2013 tag; quadratic |
| C6 MP6-8a | C6 p17 | 60 kg player, contact 0.5 s, F = 4×10⁴t²(1−2t) | impulse | 1250/3 ≈ 417 N s | — | AQA 2012 tag; integral |
| C6 MP6-8b | C6 p17 | into wall at 5 m/s | speed after | 1.94 m/s back | — | reversal |
| H6 6.1-9(i–iii) | H6 p123–125 | 10 t truck 3 m/s, rebounds 1.5 m/s | momentum before, after, impulse | 30 000; −15 000; 45 000 N s | — | buffer |
| H6 6.1-9(iv),(v) | H6 p123–125 | triangular force over 0.2 s | meaning of area; max force | impulse; 450 000 N | — | graph with unknown peak |
| H6 6.1-10(i),(ii) | H6 p123–125 | 2500 kg van, F = 2400t−300t², 4 s | impulse; speed | 12 800 N s; 5.12 m/s | from rest | integral |
| H6 6.3-6(i–iv) | H6 p135–138 | 10 kg, force–distance graph (5 N to 10 m, down to 0 at 20 m) | work; speed; momentum; impulse | 75 J; 3.87 m/s; 38.7; 38.7 N s | from rest | work–energy first, then impulse from momentum (∫F ds is not impulse) |
| H6 6.3-12(i),(ii) | H6 p135–138 | 10 kg, F = 5 − s²/80 from rest to s=20 | speed; impulse | 3.65 m/s; 36.5 N s | — | force in s, not t |
| O 8.3-Eg3 | O p249 | 2 kg at 3, F = 8t−3t² for 3 s | impulse, v | 9 N s; 7.5 m/s | along motion | integral |
| O 8.3A-6a | O p249–250 | 5 kg at 2 m/s, F = 20t−6t² for 4 s | impulse, v | 32 N s; 8.4 m/s | along motion | force printed with unit "N s" (defect O-5) |
| O 8.3A-6b | O p249–250 | F = 3t²−8t+1 | impulse, v | 4 N s; 2.8 m/s | — | force changes sign |
| O 8.3B-6a,b(i),(ii) | O p252–253 | 3 kg, F = 3t²+2 for 5 s; u = 0 or 4 m/s | impulse; final velocity for each u | 135 N s; 45 m/s; 49 m/s | along motion | same impulse, two starts |
| O 8.3B-7a–c | O p252–253 | F = 2t+3, 10 s, 5 kg at 2 | impulse; v; time to reach half of v | 130 N s; 28 m/s; 6.39 s | along motion | inverse time (quadratic) |
| O 8.3B-8 | O p252–253 | 0.2 kg at 10 into wall, 0.25 s, F = 2t²(1−4t) kN | rebound speed | 2.604 N s; 3.02 m/s | — | kN; reversal |
| O 8.3B-9a–c | O p252–253 | 0.75 kg at rest, F = t+t³ | impulse 4 s; v; t when v=33 | 72 N s; 96 m/s; 3 s | — | quadratic in t² |
| O 8.3B-10 | O p252–253 | 4 kg at 10, F = t²/2 (0–4), 12−t (4–12) | impulse, v | 128/3 N s; 20.7 m/s | along motion | piecewise |
| O 8.3B-11 | O p252–253 | 400 kg at 5 m/s; graph 0→80 (2 s), flat to 3, 0 at 5 | impulse, v | 240 N s; 5.6 m/s | direction of force not stated | graph |
| O 8.3B-12a–c | O p252–253 | 20 kg box from rest; triangle to 12 N at 4 s, 0 at 8 s | impulse; v; t for v=0.6 | 48 N s; 2.4 m/s; √8 ≈ 2.83 s | — | inverse on a graph |
| O R-10 | O p255 | 2 kg at 9, F = 3t²−6t+2, 3 s | impulse, v | 6 N s; 12 m/s | along velocity | — |
| O R-15 | O p255 | 0.5 kg at rest, F = 2t+4, 4 s | impulse; v; t at half v | 32 N s; 64 m/s; 2.47 s | **FAL** | inverse |
| O A-9c [3] | O p258 | resistive R = k(1+2t) stops hammer+post in 0.02 s | k | ≈ 5880 | weight ignored (J) | variable resistance |
| O A-14b [4] | O p259 | 0.16 kg ball, cushion force kt²(3−8t), 0.1 s | k | 2380 | needs A-14a impulse 1.904 N s | impulse from T11 |
| O A-26a,b [2+2] | O p260 | 8 kg at 2, F = 3t²+1, 4 s | impulse; v | 68 N s; 10.5 m/s | along motion | — |

## T4. Average force, braking, jets and continuous mass flow

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 3A-13 | C3 p10 | 250 kg bike 25 → 15 m/s in 20 s | braking force | 125 N | constant | F = Δp/t |
| C3 3A-14 | C3 p11 | 200 kg, 18 → 72 km/h in 20 s | force | 150 N | constant | unit conversion |
| H6 Eg6.2(i) | H6 p122 | 50 g ball in at 4, out at 3 m/s, contact 0.01 s | impulse, average force | 0.35 N s; 35 N up | average force | weight neglected |
| H6 Eg6.2(ii),(iii) | H6 p122 | same | KE loss; effect of contact time | 0.175 J; changes force only | — | impulse independent of time |
| H6 6.1-6(i–iii) | H6 p123–125 | 425 g netball at 5 m/s caught | impulse; average force in 0.1 s and 0.05 s; why drawing the ball in helps | 2.125 N s; 21.25 N and 42.5 N; longer time, smaller force | — | explain |
| H6 6.1-7(i–iv) | H6 p123–125 | 0.9 t at 13.2 m/s stopped in 0.12 s | impulse; force; deceleration; design | 11 880 N s; 99 000 N; 110 m/s² (≈11g); crumple zones | g = 10 | safety context |
| H6 6.1-8(i–iii) | H6 p123–125 | 20 kg child falls 1.5 m | speed; impulses | 5.42 m/s; 108 N s up; 108 N s down | g not stated (9.8 used) | — |
| H6 6.1-8(iv) | H6 p123–125 | stop in 0.2 s | force | 542 N net (floor force 738 N) | — | net vs contact force is ambiguous (J) |
| O 8.3-Eg2 | O p249 | pipe 0.02 m², water at 15 m/s into wall, 1000 kg/m³ | force | 4500 N | no rebound | mass per second |
| O 8.3A-4a,b | O p249–250 | pipe radius (2 cm, 12 m/s), (15 mm, 20 m/s) | force | 181 N; 283 N | no rebound | area from radius |
| O 8.3A-5 | O p249–250 | rain 1.2 cm in 2 h, strikes at 72 m/s | force per m² | 0.12 N | stops on impact | rate from depth |
| O R-9 | O p255 | pipe 0.03 m², 25 m/s | force | 18 750 N | no rebound | — |
| O A-2 [3] | O p257 | 2 kg at 8, braking force 2t N | time to rest | 4 s | along line | ∫ braking |
| O A-9b [2] | O p258 | hammer+post stopped in 0.02 s | constant resistance | 6000 N | weight ignored (J) | uses A-9a |

## T5. Conservation of momentum on a line, no restitution (coalescing, separating, recoil, explosions)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.10a | C3 p12 | 3m at 10 and 2m at 6 head-on; 2m leaves reversed at 6 | speed of 3m | 2 m/s, same direction | free to move | head-on |
| C3 WE3.10b | C3 p12 | same | impulse on 3m | 24m N s against its motion | — | Δp of one body |
| C3 WE3.11a–c | C3 p13–14 | 160 g at 10 m/s hits 170 g at 6 m/s same way; struck ball leaves at 9 | impulse on struck ball; on cue ball; cue ball speed | 0.51 N s; 0.51 N s; 6.81 m/s | — | catch-up, equal and opposite impulses |
| C3 WIO 3.1 | C3 p14–15 | masses m1, m2 moving the same way at 4 and 3; three offered pairs of after-velocities (+5,+2), (+4.5,+5), (+5,+4) | which is possible | **none is possible**: two sets raise both speeds (momentum rises); the third has the rear body faster after | direct | judgement task; printed defect C3-1 |
| C3 WE3.12 | C3 p15 | 2 kg at 10 m/s joins 3 kg at rest | common speed | 4 m/s | coalesce | add masses |
| C3 WE3.13 | C3 p15–16 | 700 g kitten on 2.5 kg toy train at rest jumps off at 2 m/s | train velocity | 0.56 m/s backwards | separation from rest | one object becomes two |
| C3 WE3.14a | C3 p16–17 | P (m, 2.5), Q (2m, 2), R (3m, 1) same way; P hits Q, then Q joins R at 1.5 | Q's speed after first impact | 2.25 m/s | two events | work backwards |
| C3 WE3.14b | C3 p16–17 | same | KE lost by P | 1.125m J | — | printed working is wrong (defect C3-2) |
| C3 3B-1 (4 rows) | C3 p19 | table of m1, m2, u1, u2, v1, v2 with one unknown per row | the unknown | v1 = 14/3; v2 = +2; u1 = 8; m2 = 5 | signed velocities | unknown can be a velocity or a mass |
| C3 3B-2 | C3 p19 | 1.5 kg at 3 m/s hits 2 kg at rest, stops | speed of 2 kg | 2.25 m/s | — | one body stops |
| C3 3B-3 | C3 p19 | 2 kg at 8 and 2.5 kg at 10 head-on; first reverses at 6 | second's speed | 1.2 m/s (it reverses) | — | head-on |
| C3 3B-4 | C3 p19 | 3.5 kg cat at 2 m/s lands on 1.5 kg trolley at rest | common speed | 1.4 m/s | coalesce | joining |
| C3 3B-5a,b | C3 p19 | 450 g ball given 2.1 N s, then hits 400 g at rest which leaves at 3 | first speed; speed after | 14/3 m/s; 2 m/s | — | impulse then collision |
| C3 3B-6 | C3 p19 | 0.7 kg at 8 and 0.9 kg at 6 head-on, coalesce | velocity | 0.125 m/s with the first | coalesce | near cancel |
| C3 3B-7 | C3 p19 | 0.8 kg at 8 and mass M at 6 head-on; both reverse at 4 | M | 0.96 kg | — | unknown mass |
| C3 3B-8 | C3 p19 | 600 kg at 60 km/h hits 800 kg at rest, which leaves at 30 km/h | car speed | 20 km/h same way | — | units cancel |
| C3 3B-9 | C3 p19 | 2 kg skateboard at 14 hits 200 g ball; board leaves at 12 | ball speed | 20 m/s | — | light target |
| C3 3B-10 | C3 p19 | 380 g at v, 420 g head-on at 8; after, both at 0.75v in opposite directions | v; assumption | v = 9.6 (both reverse); no external forces, particles | — | unknown in both sides |
| C3 3B-11a | C3 p19–20 | m kg at 5 and 3 kg at 3 head-on, coalesce | speed v | (5m−9)/(m+3) or (9−5m)/(m+3) | — | direction unknown |
| C3 3B-11b | C3 p19–20 | v = 2 | m | 5 or 3/7 | — | two cases |
| C3 3B-12 | C3 p20 | 2 kg at 5 behind 3 kg at 3; afterwards A has speed 3.5 | show A cannot reverse | reversing gives more KE (124.9 J) than before (38.5 J) | KE cannot increase | energy argument |
| C3 MP3-3 | C3 p34 | 300 g at 2.8 m/s locks to 200 g at rest | speed | 1.68 m/s | — | AQA 2013 tag |
| C3 MP3-4 | C3 p34 | 5 kg at 6 hits m at rest; together at 2.4 | m | 7.5 kg | — | AQA 2011 tag |
| C3 MP3-8 | C3 p35 | 5 kg at 4 and 4 kg at 3 head-on; A leaves at 0.6 | B's speed, both cases | 1.25 or 2.75 m/s | — | AQA 2013 tag; direction of A unknown |
| H6 Eg6.4(i–iii) | H6 p125–126 | van 2500 kg at 10 hits car 1000 kg at 20 head-on; van stops | diagram; car velocity; impulses | +5 m/s; 25 000 N s on each, opposite | — | Newton 3 |
| H6 Eg6.4(iv),(v) | H6 p126 | contact 1/20 s | KE loss; force and accelerations | 312 500 J; 5×10⁵ N; 500 and −200 m/s² | average force | energy and safety |
| H6 Eg6.5 | H6 p127–128 | 1 t car and 3.5 t lorry head-on at 9 m/s each, lock | velocity | 5 m/s lorry's way | coalesce | — |
| H6 Eg6.6 | H6 p128–129 | 30 kg child at 4 leaps onto 15 kg trolley at rest | speed | 8/3 m/s | — | — |
| H6 Eg6.7 | H6 p129 | 8 kg rifle fires 80 g at 200 m/s | recoil | 2 m/s | free to recoil | explosion |
| H6 p127 discussion | H6 p127 | crash distances and design | discuss | qualitative | — | explain |
| H6 6.2-1 | H6 p130–131 | 50 000 kg at 200 docks with 500 000 kg at 195 | speed | 2150/11 ≈ 195.45 | coalesce | large values |
| H6 6.2-2(i),(ii) | H6 p130–131 | 20 t at 3 hits 10 t at rest | speed if coupled; first's speed if second leaves at 3 | 2 m/s; 1.5 m/s | — | two outcomes |
| H6 6.2-3(i–iii) | H6 p130–131 | 1000 kg at 30 into 800 kg at 20, lock | speed; impulse each way | 230/9 ≈ 25.6 m/s; 4444 N s forward on the smaller, backward on the larger | — | impulses from Δp |
| H6 6.2-5(i–iii) | H6 p130–131 | 50 g bullet at 200 into 16 kg block | speed; impulse on block; average force on bullet over 0.01 s | 0.623 m/s; 9.97 N s; 997 N | embed | force follow-up |
| H6 6.2-6 | H6 p130–131 | 50 000 kg ship at 5000 throws 5 kg back at 10 relative | speeds | ship ≈ 5000.001, box ≈ 4990.001 m/s | ship mass read as including the box (J) | relative velocity |
| H6 6.2-7(i),(ii) | H6 p130–131 | 500 kg gun, 5 kg shell at 300 | recoil; effect if shoulder-fired | 3 m/s (2.97 if 300 is relative); far larger recoil | muzzle speed read as absolute (J) | judgement |
| H6 6.2-8(i–iv) | H6 p130–131 | 70 kg and 50 kg skaters push off, 35 N for 1.5 s | momentum; velocities; momentum of each; total | 0; −0.75 and +1.05 m/s; ∓52.5 N s; 0 | from rest | internal force |
| H6 6.2-9(i) | H6 p130–131 | 2000 kg truck from rest down 50 m, sin α = 0.05 | PE lost | 49 000 J | g = 9.8 | prerequisite energy |
| H6 6.2-9(ii–iv) | H6 p130–131 | then couples with 1500 kg | speed; coupled speed; % KE loss | 7 m/s; 4 m/s; 42.9% | — | energy then collision |
| H6 6.2-10(i–iv) | H6 p130–131 | 40 kg, 30 kg riders on 10 kg sledge at 5; jumps backwards at 4 relative, one then other, or together | speeds | 3 m/s; 7 m/s; 10 m/s; both together 8.5 m/s (sledge) | relative velocity to sledge after | successive vs simultaneous |
| O 8.1-Eg1 | O p237 | 1 kg at 5, 2 kg at 4 head-on, one stops | velocity; total momentum | 3 m/s reversed; −3 N s | — | — |
| O 8.1-Eg3 | O p238 | 30 kg child on 5 kg board at 1.4 jumps off backwards at 0.2 | board speed | 11 m/s | — | separation while moving |
| O 8.1-Eg4 | O p239–240 | A 1, B 4, C 12 kg; A at 10; A rebounds u, B 2u; B–C then equal opposite v | u, v; show no more collisions | u = v = 10/7; A and B move together-speed, C away | — | three bodies |
| O 8.1A-1a–e | O p238–239 | P 2 kg, Q 4 kg; table with one unknown x | x | 2.5; 1; 4.5; −2; −1.5 | signed | row-by-row |
| O 8.1A-2a–c | O p238–239 | coalescing pairs from a table | speed | 3.6; 1.5; −1.4 | coalesce | signed |
| O 8.1A-3 | O p238–239 | 4 kg at 5 stops; other leaves at 2 | m | 10 kg | — | unknown mass |
| O 8.1A-4 | O p238–239 | 40 g at 80 into 2 kg | speed | 1.57 m/s | embed | — |
| O 8.1A-10 | O p239 | mine at rest splits; 2 kg piece at 10, other at 16 the opposite way | other mass | 1.25 kg | explosion | from rest: masses inverse to speeds |
| O 8.1A-11 | O p238–239 | 3 kg at 120 explodes: 200 forward, 80 back | fragment masses | 15/7 and 6/7 kg | explosion | unknown split |
| O 8.1B-1 | O p240 | 10 kg hammer at 24 onto 2 kg post | common speed | 20 m/s | stay together | — |
| O 8.1B-2 | O p240 | 250 g arrow at 25 into 9 kg target | speed | 0.676 m/s | embed | — |
| O 8.1B-3 | O p240 | 900 kg at 135 km/h, 1200 kg at 90 km/h head-on, lock | velocity | 6.43 km/h the lighter car's way | — | km/h |
| O 8.1B-4 | O p240 | 40 g at 600 into suspended 2 kg | speed | 11.8 m/s | embed | — |
| O 8.1B-5a,b | O p240 | 2 t at 5, 3 t at 2, couple | same way; opposite | 3.2; 0.8 m/s | — | two directions |
| O 8.1B-7 | O p240 | 2 kg gun fires 50 g at 250 | recoil; why momentum applies | 6.25 m/s; explosion forces are internal | — | explain |
| O 8.1B-8 | O p240 | 10 kg shell at 120 splits; 4 kg goes back at 40 | other speed | 226.7 m/s | — | — |
| O 8.1B-11 | O p241 | 5, 4, 3 kg; A at 18; AB coalesce then with C | v | 7.5 m/s | two coalescings | — |
| O 8.1B-12 | O p241 | X 4, Y 2, Z 6; Y at 10 hits Z, both leave at u opposite; Y then joins X | u, v; another collision? | u = 5; v = 5/3; none (Z moves away) | — | judgement |
| O 8.1B-14 | O p241 | 2, 3, 1 kg; A at u stops; B–C then C twice B | velocities | 2u/5 and 4u/5 | — | symbolic ratio |
| O 8.1B-15 | O p241 | 10 kg at 5, m opposite at 2; A continues at 3; no further collision | show m ≤ 4 | B's v = (20−2m)/m ≥ 3 → m ≤ 4 | B must be ahead | inequality |
| O 8.3A-2a,b | O p249–250 | identical masses head-on, A: u → v: (3,8,2), (5,6,−3) | impulse on B | 18 N s; 45 N s | — | Δp of the other body |
| O 8.3B-1 | O p252–253 | 2 kg at 12, 3 kg at 6 same way, coalesce | impulse A on B | 7.2 N s | — | impulse after coalescing |
| O 8.3B-13 | O p253 | bullet m at u embeds in disc M at v | impulse on disc | mM(u−v)/(m+M) | embed | symbolic |
| O 8.3B-15a,b | O p253 | 1.25 kg shell at 380 from 50 kg gun; gun stopped over 1 m | impulse, recoil speed; force | 475 N s, 9.5 m/s; 2256 N | constant retarding force | energy follow-up |
| O R-1 | O p254 | 2 kg at 10, 4 kg at 8 head-on; B stops | A's velocity | 6 m/s reversed | — | — |
| O R-6 | O p255 | 10 t at 3 couples 5 t at rest | speed; impulse | 2 m/s; 10 000 N s | — | — |
| O A-5a,b [2+2] | O p257 | 0.1 kg at 100 into 2 kg block: passes out at 40; embeds | block speed | 3 m/s; 4.76 m/s | free block | emerge vs embed |
| O A-6a,b [2+2] | O p257 | 3m at 2v and 4m at v couple | speed, same/opposite | 10v/7; 2v/7 | — | symbolic |
| O A-7a,b [3+4] | O p257 | 10 kg at 5, m opposite at 2; A leaves at 3 | v_B with m = 3; show m ≤ 4 | 14/3 m/s; as 8.1B-15 | — | same stem as 8.1B-15 |
| O A-18a,b [2+2] | O p260 | 4 kg at 6 and m at 1 coalesce at 3 | m; if opposite | 6 kg; 1.8 m/s the 4 kg's way | — | — |
| O A-20 [3] | O p260 | 500 kg gun, 5 kg shell at 200 | recoil | 2 m/s | free to move | — |
| O A-9a [2] | O p258 | 6 kg sledgehammer at 20 m/s strikes a 2 kg post and stays in contact | common speed just after impact | 15 m/s | weight neglected during impact (J) | coalesce; used in A-9b, A-9c |

## T6. Strings and rods: impulsive tension or thrust

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| H6 6.2-4 | H6 p130–131 | 5 t lorry at 2 m/s tows 1 t car at rest; rope tightens | common speed; impulse | 5/3 m/s; 5000/3 N s | rope inextensible | string snatch |
| O 8.1B-6 | O p240 | 3 kg and 5 kg on stretched elastic string, released; lighter at 12 | heavier's speed | 7.2 m/s | momentum zero throughout | elastic, not a jerk |
| O 8.1B-10 | O p241 | P 3 kg at rest, Q 2 kg leaves at 8, slack string tightens | common speed | 3.2 m/s | inextensible | — |
| O 8.1B-13a | O p241 | R 6, S 3 (slack string), T 5; S leaves at 10 | speed of R when taut | 10/3 m/s | — | three bodies |
| O 8.1B-13b | O p241 | S then hits T and stops | T's speed; why R hits S | 2 m/s; R still moving toward S | — | judgement |
| O 8.3B-14 | O p253 | 3 kg at rest, 4 kg moves away at 21, slack string | velocities; tension impulse | 12 m/s; 36 N s | inextensible | asks impulse |
| O 8.3B-19a | O p253 | P (m), Q (M) joined by light rod along i; blow on P at θ | show tan φ relation | tan φ = ((m+M)/m) tan θ; printed result has denominator M | **FAL** | along rod shared, across rod only P (defect O-7) |
| O 8.3B-19b | O p253 | M ≫ m; M = 0 | describe | M ≫ m: P leaves nearly at right angles to the rod; M = 0: along the impulse | **FAL** | limits |
| O 8.3B-20a | O p253 | equal masses; A at rest held; B at u(√3/2 i + ½ j); string along j when taut | impulse; speed of B | mu/2; (√3/2)u | **FAL** | mass symbol not defined |
| O 8.3B-20b | O p253 | A free | impulse; speed of B | mu/4; (√13/4)u | **FAL** | shared component |
| O R-12 | O p255 | P (2 kg), Q (4 kg) on x-axis, taut string; Q struck 20i+24j | velocities; tension impulse | P: (10/3)i; Q: (10/3)i+6j; 20/3 N s | — | component along string shared |
| O R-14 | O p255 | four balls at square corners joined by taut strings; one corner struck outward along the diagonal with I | velocities; assumptions | struck ball (I/(2√2 m))(i+j); neighbours (I/(2√2 m)) i and j; opposite 0 | **FAL**; smooth, particles | planar string network |
| O A-11a(i) [4] | O p258 | A 3 kg, B 2 kg on string at rest; A sent at B at 10; e = 0.5 | velocities | 4 and 9 m/s | string not stated slack | collision then jerk |
| O A-11a(ii) [2] | O p258 | string becomes taut | common velocity | 6 m/s | — | — |
| O A-11b(i),(ii) [1+1] | O p258 | — | why independent of e > 0; case e = 0 | total momentum fixed at 30; move together at once, string never tightens | — | explain |
| O A-15a [2] | O p259 | A 1, B 2 on slack string; C 2; B sent at 6 toward C | common speed | 4 m/s | — | — |
| O A-15b [4] | O p259 | B then hits C, e = 0.5 | impulse on C | 6 N s | — | — |
| O A-15c [4] | O p259 | after string tight again | show no more collisions | common 2 m/s, C at 3 | e between A and B not given | A must reach B first: missing data (defect O-9) |
| O 8.2B-7a | O p247 | A 1 kg at rest, B 3 kg sent away (slack string) to wall e = ½, returns to hit A, e = ½ (all impacts) | velocities after A–B | A 9u/16, B 5u/16 (toward A's side) | — | wall then collision |
| O 8.2B-7b | O p247 | string tightens again | common speed | 3u/8 | — | — |
| O 8.2B-11a | O p247 | X 2, Y 4 on slack string, Z 4; Y sent toward Z at 6; taut first | common speed; after Y–Z, e = ½ | 4 m/s; Y 1, Z 3 | — | three stages |
| O 8.2B-11b | O p247 | string tight again | speeds; no more collisions | X and Y 2 m/s, Z 3 | X catches Y (e = ½) before tightening; final 2 either way | geometry is implicit (J) |

## T7. Conservation of momentum with vectors (two dimensions, no restitution)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.15a | C3 p17–18 | A 2 kg at 2i+3j, B 1.5 kg at i+2j coalesce | velocity | (11/7)i + (18/7)j | coalesce | vector form |
| C3 WE3.15b | C3 p17–18 | same | KE loss | ≈ 0.857 J | — | speeds from magnitudes |
| C3 3C-15a,b | C3 p33 | A 2 kg 3i+5j, B 3 kg 6i−3j coalesce | velocity; KE loss | 4.8i+0.2j; ≈ 43.8 J | coalesce | — |
| C3 MP3-5 | C3 p34–35 | 7 kg 3i+8j, 3 kg 6i−5j coalesce | velocity | 3.9i+4.1j | — | AQA 2012 tag |
| C3 MP3-6 | C3 p35 | column velocities before and after, masses 6 and m, unknown b | m, b | m = 1.5, b = 2 | — | AQA 2010 tag |
| C3 MP3-7 | C3 p35 | m and km; after velocity given | k | 1.5 | coalesce | AQA 2014 tag |
| C6 6A-4 | C6 p4 | A 2 kg 2i+3j, B 3 kg i+2j coalesce | velocity | 1.4i+2.4j | — | — |
| C6 6A-5 | C6 p4 | same before; B after 1.6i+2.6j | A after | 1.1i+2.1j | — | no restitution stated |
| C6 6A-7a,b | C6 p5 | 3 kg 2i−3j, 3 kg i+4j coalesce | velocity; KE loss | 1.5i+0.5j; 37.5 J | — | — |
| C6 MP6-6 | C6 p16 | 6 kg (5i+18j), m (2i−5j); after 8i and Vj | m, V | 9 kg, 7 | — | AQA 2011 tag |
| O 8.1-Eg2 | O p237 | 1 kg 2i−3j joins 4 kg i+2j | velocity; speed; angle | 1.2i+j; 1.56; 39.8° to i | coalesce | — |
| O 8.1A-5 | O p238 | 500 g each, 4i−6j and i+2j, coalesce | velocity | 2.5i−2j | — | — |
| O 8.1A-6 | O p238 | 2 kg 3i+3j, 3 kg 4i−j; first stops | second | 6i+j | — | — |
| O 8.1A-7 | O p238–239 | 3 kg, 4 kg column velocities; A after (0,−4) | B after | (6, 5.5) | — | column form |
| O 8.1A-8 | O p239 | 2 kg 5i−j, 4 kg −i−4j coalesce | velocity | i−3j | — | — |
| O 8.1A-9 | O p239 | 4 kg 5i+4j, 2 kg −2i+j; after, one is double the other | velocities | 2i+2.25j and 4i+4.5j | — | relation replaces restitution |
| O 8.1B-9 | O p240 | 0.5 kg rocket at 6i+20j splits 0.3 (−2i+18j), 0.2 (ai+bj) | a, b | 18, 23 | weight ignored at the instant | — |
| O 8.1B-16 | O p241 | 4 kg i−j, m 2i−3j; first stops, second 4i+aj | m, a | 2, −5 | — | two equations |
| O 8.1B-17a | O p241 | 2 kg 4i+3j, m pi+qj coalesce; after ∥ x, q = −1 | m | 6 | — | direction condition; "coalese" typo |
| O 8.1B-17b | O p241 | after at 45°, q = 3 | speed | 3√2 (p = 8/3) | — | — |
| O 8.1B-18 | O p241 | 3 kg 4 along x, m 6 along y, coalesce at 45° | speed | 3.39 m/s (m = 2) | **FAL** | perpendicular approach |
| O R-2 | O p254 | 2 kg 5i+3j, 4 kg 2i−3j coalesce | speed, angle | √10; −18.4° | — | — |
| O R-3 | O p255 | 5 kg 4 along x, m 2 along y, coalesce at 45° | m, speed | 10 kg; 1.89 | — | — |
| O A-10 [2] | O p258 | 3 kg 3i+2j, 2 kg i−j; first after 2i+j | second | 2.5i+0.5j | — | — |
| O A-22 [3] | O p260 | 4 kg 5i+2j, 6 kg v; together 2i−4j | v | −8j | coalesce | work back |

## T8. Restitution: one direct impact between two bodies

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.16a,b | C3 p23 | 3m at 4, 2m at 5 head-on; after 2.5 and 3.5 apart | e; KE loss of 3m | printed e = 2/3 and 14.625m J; **data break momentum (+2m before, −0.5m after)** | — | defect C3-3 |
| C3 WE3.17a,b | C3 p24 | A 0.4 kg at 6, B 0.5 kg at 3 head-on; 9 J lost | velocities; e | both 1 m/s (double root); e = 0 | — | KE condition gives a quadratic |
| C3 WE3.18 | C3 p24–25 | 300 g at 5, 500 g at 4 same way, e = 0.6 | velocities | 4 and 4.6 m/s | — | standard pair |
| C3 3C-2 | C3 p31 | 3 kg at 4, 2 kg at 5 head-on, e = 0.5 | velocities | −1.4 and +3.1 (both reverse) | — | head-on |
| C3 3C-3 | C3 p31 | 0.5 kg at 5, 1 kg at 3 head-on; first reverses at 0.6 | second velocity; e | 0.2 in its own direction; e = 0.05 | — | unknown e |
| C3 3C-6a–c | C3 p32 | 4 kg at v chasing 2.5 kg at 10; after 13.75 and v | v; e; KE loss | 20; 0.625; 46.875 J | — | unknown in both sides |
| C3 3C-8a,b | C3 p32 | 400 g at 8, 600 g at 6 head-on, e = 0.8 | velocities; impulse | −7.12 and +4.08; 6.048 N s | — | impulse follow-up |
| C3 3C-10a,b | C3 p32 | 4m at 2u, m at 3u head-on, e = 0.75 | velocities; KE loss | 0.25u and 4u (reversed); 35mu²/8 | — | symbolic |
| C3 3C-11 | C3 p32 | equal masses at 6 and 3 same way, e = 0.8 | velocities | 3.3, 5.7 | — | equal-mass case |
| C3 3C-13a,b | C3 p32 | 400 g each at 6 and 3; each gets 0.96 N s | velocities; e | 3.6, 5.4; 0.6 | — | impulse given instead of e |
| C3 3C-14a–c | C3 p32–33 | 40 g at 5 and 3 head-on; one leaves at 2.2 | other velocity; e; impulse | 4.2 (reversed); 0.8; 0.288 N s | — | — |
| C3 MP3-10a,b,c | C3 p36 | m at 4u catches 3m at 2u, e | velocities; show v_B ≤ 3u; impulse at e = 2/3 | u(5−3e)/2, u(5+e)/2; e ≤ 1; 5mu/2 | — | AQA 2013 tag; bound argument |
| H6 Eg6.8 | H6 p133–134 | equal snooker balls, one at 2, e = 0.6 | velocities | 0.4 and 1.6 | — | — |
| H6 Eg6.9(i),(ii) | H6 p134–135 | A m at 2u, B 2m at u head-on, e | velocities; KE loss | −2eu, eu (ratio unchanged); 3mu²(1−e²) | — | symbolic general case |
| H6 6.3-5a | H6 p135–138 | 5 and 5 kg, 4 and 2 same way, e = ½ | velocities; KE loss | 2.5, 3.5; 3.75 J | diagrams asked | figure-given |
| H6 6.3-5b | H6 p135–138 | 5, 5; 4 and 2 head-on; e = ½ | same | −0.5, 2.5; 33.75 J | — | head-on |
| H6 6.3-5c | H6 p135–138 | 6 at 2, 4 at rest; e = 0 | same | 1.2, 1.2; 4.8 J | — | coalesce |
| H6 6.3-5d | H6 p135–138 | 2 at 1, 1 at 2 head-on; e = 1 | same | −1, 2; 0 J | — | zero total momentum, elastic |
| H6 6.3-5e | H6 p135–138 | as d, e = ½ | same | −0.5, 1; 2.25 J | — | — |
| H6 6.3-5f | H6 p135–138 | 4 at 8, 4 at 2 head-on; e = 0.2 | same | 2, 4; 96 J | — | — |
| H6 6.3-7(i–iv) | H6 p135–138 | 150 kg dodgems, 3 and 2 head-on; one stops | other's velocity; e; impulse; KE loss | 1 reversed; 0.2; 450 N s; 900 J | — | — |
| H6 6.3-9(i–iv) | H6 p135–138 | equal masses, equal speeds head-on, e | diagram; speeds; KE loss; why e ≤ 1 | each ev; mv²(1−e²); e > 1 would create energy | — | proof |
| H6 6.4-11(i–iii) | H6 p145–147 | 6 kg and 14 kg discs; 12 N for 4 s; e = 0.25 | A speed; show B 3 m/s; impulse on A | 8; B 3, A 1; 42 N s | — | force then collision (part iv in T11) |
| O 8.2-Eg1 | O p242 | 4 kg at 20, 12 kg at 4 head-on, e = ½ | velocities | −7, 5 | — | — |
| O 8.2A-1a–e | O p244 | 2 kg, 4 kg; table of u1, u2, e | velocities | (3,4); (−10/3, 8/3); (−11,−5); (−3,0); (−1/3, 13/6) | — | signed table |
| O 8.2A-2a–d | O p244 | 3 kg, 6 kg; u1, u2, v1 | v2; e | 11, 0.75; 3.25, 0.25; 0, 0.2; 2, 0.8 | part c needs the positions read the other way round | find e |
| O 8.2A-3 | O p244 | 125 and 150 kg cars at 0.6, 0.5 head-on, e = 0.3 | velocities | −0.18, +0.15 | — | zero momentum |
| O 8.2A-4 | O p244 | 800 g at 15 into identical at rest, e = 0.6 | velocities | 3 and 12 | — | — |
| O 8.2A-5 | O p244 | 0.24 kg at 8 catches 0.15 kg at 5 (cm/s); rear after 6 | front velocity; e | 8.2; 0.733 | — | cm/s |
| O R-4 | O p255 | 2 kg at 20, 6 kg at 6 head-on, e = ½ | velocities | −9.25, 3.75 | — | — |
| O R-7 | O p255 | 3 kg at 12 catches m at 2; after 2 reversed and 6 | m; e; impulse | 10.5 kg; 0.8; 42 N s | — | unknown mass |
| O A-16 [3] | O p259 | m and 2m at u head-on; after one is twice the speed of the other | speeds | u/2 (m), u/4 (2m), both along 2m's first direction (e = 1/8) | — | case analysis |
| O A-17 [5] | O p260 | m at 7 catches km at 1; v_B = twice speed of A; e = 0.75 | two k | 5/16 and 17/4 | — | sign of v_A gives two cases |
| O A-23a,b [2+2] | O p260 | 3 kg at 10 catches 5 kg at 2; rear after 4 | front speed; e | 5.6; 0.2 | — | — |
| O A-24 [4] | O p260 | 6 kg at 8 stopped head-on by 4 kg; e = 0.3 | 4 kg velocities | 96/13 before, 60/13 after (reversed) | — | find the initial speed |

## T9. Restitution: direct impact with a fixed surface (walls, floors, bouncing)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.19a–c | C3 p26–27 | 450 g at 25 m/s into wall, e = 0.8 | rebound; impulse on wall; KE loss | 20 m/s; 20.25 N s; 50.625 J | wall fixed | v = eu |
| C3 WE3.20a,b | C3 p27–28 | 400 g dropped 2 m, rebounds 1.5 m | impulse of the ball on the ground, in terms of g; e in surd form | 0.4(√(3g) + √(4g)) N s, vertically down, on the ground (≈ 4.67 for g = 9.8); e = √3/2 | smooth floor stated | energy/suvat first; defect C3-4 |
| C3 3C-1a–c (rows i–v) | C3 p31 | table of m, u, e | rebound speed; impulse; KE loss | (1.2, 5.2m, 7.28m); (10, 20m, 0); (0, 60m, 1800m); (32, 72m, 288m); (6, 16m, 32m) | wall fixed | table practice |
| C3 3C-4a–c | C3 p31 | 1.5 kg at rest, blow 24 N s, wall, rebounds at 12 | e; impulse; KE loss | 0.75; 42 N s; 84 J | — | impulse first |
| C3 3C-5a–c | C3 p32 | m, impulse J, rebound v | e; impulse from wall; KE loss | mv/J; J+mv; J²/(2m) − ½mv² | — | symbolic |
| C3 3C-9 | C3 p32 | dropped 2 m, e = 0.6 | bounce height | 0.72 m | vertical | h ∝ e² |
| C3 3C-12 | C3 p32 | drop height h1, bounce h2 | ratio | h1 : h2 = 1 : e² | — | general |
| C3 3C-16 | C3 p33 | 500 g dropped 2.5 m rebounds 2 m, g = 10 | impulse | ≈ 6.7 N s up | — | two heights |
| C3 3C-17 | C3 p33 | 450 g thrown down at 4 from 2 m, returns to 2 m, g = 10 | e | ≈ 0.85 | — | nonzero launch speed; accuracy |
| H6 6.3-1(i–iv) | H6 p135–138 | figure: speed before and after a fixed surface, or e given | e or v | 2/3; 1.44; 0.75; 3.2 | figure | read from figure |
| H6 6.3-2(i–iv) | H6 p135–138 | goalpost 10→3; beanbag drops; 8→7.6; photon at mirror | e | 0.3; 0; 0.95; 1 | — | includes e = 0 and 1 |
| H6 6.3-3(i–iii) | H6 p136 | 60 g ball 15 → 12 off wall | e; impulse; KE loss | 0.8; 1.62 N s; 2.43 J | horizontal | — |
| H6 6.3-4(i–vi) | H6 p136 | 80 g dropped 1 m, rebounds 0.81 m | speeds; e; KE change; PE change; next height | 4.43; 3.98; 0.9; −0.149 J; −0.149 J; 0.656 m | g not stated (9.8) | energy chain |
| H6 6.3-8(i–v) | H6 p135–138 | 50 kg faller from 20 m into net, leaves at 15 | speed; e; impulse; KE loss; comment | 19.8; 0.758; ≈1740 N s; ≈4175 J; low e is safer | g not stated | context judgement |
| H6 6.3-13(i–vi) | H6 p135–138 | ball dropped from h, e, repeated bounces | time and speed; heights; times; total time; total distance | √(2h/g), √(2gh); e²h, e²ⁿh; √(2h/g)(1+2e(1−eⁿ⁻¹)/(1−e)); √(2h/g)(1+e)/(1−e); h(1+e²)/(1−e²) | vertical | infinite series |
| H6 6.4-12(i),(ii) | H6 p145–147 | ball leaves table height h at u; bounces, e | time moving; horizontal distance | bouncing ends after √(2h/g)(1+e)/(1−e); u times it | smooth floor | ball keeps sliding after bouncing stops (J) |
| O 8.2B-1a,b | O p246 | dropped 4 m, rebounds 3 m | speeds; e | 8.85, 7.67; 0.866 | g = 9.8 printed with wrong unit | defect O-6 |
| O 8.2B-10 | O p247 | dropped 5 m, e = 0.5, g = 10 | show the first impact speed; time between impacts 1 and 2; time to rest | 10 m/s; 1 s; 3 s | — | geometric series |
| O R-5 | O p255 | dropped 9 m, rebounds 1 m, g = 10 | e; distance to third impact | 1/3; 101/9 ≈ 11.2 m | — | distance series |

## T10. Successive collisions and conditions for further collisions

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C3 WE3.21a,b | C3 p29–30 | P 3m at u into Q 2m at rest (e = 0.4), Q to wall (e = 0.5) | velocities after wall; further collision? | v_P 0.44u, Q 0.84u then 0.42u back; yes (P toward wall, Q away) | grooved, smooth | printed "0.4" for 0.42u (defect C3-5) |
| C3 WE3.22 | C3 p30–31 | P 2m at 6 into Q 4m, e = 0.8; wall e | range of e for second collision | v_P −1.2, v_Q 3.6; e > 1/3 | e ≤ 1 | inequality |
| C3 3C-7 | C3 p32 | A 200 g at 10, wall e = 0.6, then B 400 g at rest; A stops | B speed; e of A–B | 3; 0.5 | — | wall first |
| C3 MP3-9a(i),(ii) | C3 p35–36 | A m, B 2m, C 6m; e_AB = 2/3; A at u | show B = 5u/9; A's speed | A u/9 reversed | — | AQA 2015 tag |
| C3 MP3-9b | C3 p36 | B then hits C with e | condition for B to hit A again | e > 3/5 | — | symbolic inequality |
| C3 MP3-9c | C3 p36 | equal radii | explain why size need not be modelled / line of centres | equal radii keep centres on the line, so impacts are direct | — | explain (wording of model is J) |
| C3 MP3-11a–d | C3 p36 | 1, 3, x kg; A at 3u; e = 1/3 | velocities; w; condition; impulse | A 0, B u; w = 4u/(3+x); B after hitting C: u(9 − x)/(3(3 + x)) (modulus is the speed); x > 9; 5u/2 at x = 5 | — | AQA 2010 tag |
| C3 MP3-12a,b | C3 p36–37 | spheres 2m, m; impulse J gives A speed 2u; e = 2/3 | J; velocities | 4mu; 8u/9, 20u/9 | — | AQA 2014 tag |
| C3 MP3-12c | C3 p37 | B s from wall, radius r | show A's centre distance from wall when B hits | (3s+12r)/5 | finite radius | geometry of centres |
| C3 MP3-12d | C3 p37 | wall e = 2/5 | where they meet again | B's centre at r + 3(s−r)/10 = (3s+7r)/10 from the wall | finite radius | relative motion |
| C3 MP3-13 | C3 p37 | 2m, 3m; blow 8m N s; e = 0.8; wall e | velocities; e for second hit | −0.32, 2.88; e > 1/9 | — | — |
| C3 MP3-14 | C3 p37 | P m, Q 2m, R 7m; P at 6; e_PQ = 0.7 | range of e_QR for further P–Q hit | e > 10/17 | — | three bodies (checked numerically) |
| H6 6.3-10 | H6 p138 | three identical, e = ½, first at 2 | final speeds | 13/32, 15/32, 9/8 after three impacts | line | find when collisions stop |
| H6 6.3-11 | H6 p135–138 | two balls and a cushion (figure); e_cushion 0.5, e_balls 0.75; A at 8 | velocities after second ball–ball impact | A 2.94 away from cushion, B 0.44 toward it | equal masses assumed (figure) | cushion then ball |
| O 8.2-Eg3 | O p245 | P 1 kg at 10 into Q 3 kg (e = 0.4), Q to wall e | e for second collision | −0.5, 3.5; e > 1/7 | — | inequality |
| O 8.2-Eg4 | O p246 | 3, 2, 1 kg; first e = 1, second e | range for no more collisions | printed 0 < e < 4/11; correct range 0 ≤ e ≤ 4/11 | — | defect O-3 |
| O 8.2B-2 | O p246 | P 2 kg at rest; Q 4 kg at 10 hits wall e = ½, couples with P | speed | 10/3 | — | wall then coalesce |
| O 8.2B-3 | O p247 | Y 4 kg 2 m/s and Z m 4 m/s to opposite walls, e = ⅓; then both stop | m | 2 kg | — | both to rest implies e = 0 between them |
| O 8.2B-6 | O p247 | R 2 kg at rest; S m at u to wall, returns, stops on hitting R; wall e = 0.75 | m | 1.5 kg | e_RS = 0.75 (all impacts) | — |
| O 8.2B-8 | O p247 | B 2 kg between 30 kg A and wall, e = 0.6 | show B stops after second hit on A | v_B = 0, v_A = 0.12u | — | two ball impacts and one wall |
| O 8.2B-9 | O p247 | 6, 4, 8 kg; P at 15; e = 3/5 | velocities and show no more | 1.33, 5.15, 7.68 after three impacts | — | three impacts |
| O R-11 | O p255 | 1, 2, 4 kg; B and C head-on at 10, 8, e = 0.5 | show B then hits A; final | A 8, B 4 one way, C 1 the other | — | — |
| O A-12a [4] | O p258 | A 2 kg at 10 catches B 1 kg at 5, e = 0.5 | velocities | 7.5, 10 | — | — |
| O A-12b [4] | O p258 | B bounces off wall e = 0.75, hits A | velocities | A 0, B 7.5 toward wall | — | — |
| O A-12c [4] | O p258 | — | what next | B returns from wall at 5.625 and hits A again | — | open-ended |
| O A-13a [4] | O p258 | 3, 2, 1 kg at 3, 2, 1; first impact elastic | A, B | 2.2, 3.2 | — | 8.2 Eg4 with speeds halved |
| O A-13b,c [3+3] | O p258 | B–C with e | v_B; show none more if e ≤ 4/11 | (7.4−2.2e)/3 | — | inequality |
| O A-21a,b [3+2] | O p260 | 4 kg at 1, 2 kg at 10 toward wall (e = 0.4); A–B e = 0.2 | show B stops; A speed | B 0; A 1 away from wall | — | — |

Energy questions are placed with the impact they belong to; kinetic-energy proofs appear in T5 (C3 3B-12), T8, T11 and T13.

## T11. Oblique impact with a fixed plane (smooth wall, floor, cushion)

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C6 WE6.2 | C6 p6 | 3 kg 3i+5j (wall ∥ i), e = 0.75 | components after | a = 3, b = −3.75 (printed −0.375) | wall ∥ i | defect C6-1; vector form, not A-badged |
| C6 WE6.3 | C6 p7–8 | 2 kg at 5, 40° to wall, e = 0.6 | velocity; impulse | 4.29 at 26.7°; 10.3 N s | **A** | two impulse methods |
| C6 WE6.4a,b | C6 p8–9 | 600 g at 10, 60° to vertical wall, e = 0.7 | speed, angle; impulse | 7.86 at 50.5°; 5.1√3 N s | **A** | — |
| C6 6B-1a,b | C6 p12 | 4i+7j, e = 0.6, wall ∥ i | a, b; speed | 4, −4.2; 5.80 | vector | — |
| C6 6B-2a,b | C6 p12 | 4 kg i+6j, e = 0.8 | a, b; KE loss | 1, −4.8; 25.92 J | vector | — |
| C6 6B-3a–d | C6 p12 | 4 kg at 5, 60° to wall, e = 0.5 | components before and after; velocity | 2.5, 4.33, 2.17; 3.31 at 40.9° | **A** | scaffolded |
| C6 6B-4 | C6 p12 | 3 kg at 5, 30°, e = 0.4 | velocity | 4.44 at 13.0° | **A** | unscaffolded |
| C6 6B-5a–f | C6 p12–13 | m, u, θ, e | components; speed; show KE loss | u cos θ (both); u sin θ, eu sin θ; u√(cos²θ+e² sin²θ); ½mu² sin²θ(1−e²) | **A** | general derivation |
| C6 6B-6a,b | C6 p13 | 800 g at 4, 45°, e = 0.6 | velocity; impulse | 3.30 at 31.0°; 3.62 N s | **A** | — |
| C6 6B-10a,b | C6 p13 | 160 g at 5, 35°, e = 0.8 | velocity; KE loss | 4.69 at 29.3°; 0.237 J | **A** | cushion context |
| C6 6B-11 | C6 p13–14 | cushion, then a perpendicular cushion, e = 0.8 both | speed and direction | 0.8u, reversed parallel to start (angle 90°−θ to second cushion) | **A** | two walls; wording of figure needed |
| C6 MP6-3a,b | C6 p15–16 | 4 m/s at α, leaves at 40°, e = 2/3 | show tan α = (3/2) tan 40°; speed | 51.5°; 3.25 | **A** | AQA 2010 tag; reverse |
| C6 MP6-7a,b | C6 p16–17 | table: ball from C into corner P, u at 60° | find e; show impulse ≈ 0.236u | e ≈ 0.813; as stated | **A** | AQA 2012 tag; geometry then e |
| C6 MP6-7c,d | C6 p17 | — | time; assumption | 2.4/u; smooth cushion keeps parallel component | **A** | — |
| H6 Eg6.12(i–iii) | H6 p143–144 | 0.2 kg at 12, 75°, e = 0.5 | impulse on ball, on plane; KE loss | 3.48 N s; 3.48 down; 10.1 J | smooth plane | — |
| H6 Eg6.13 | H6 p144 | 10 at 60°, e = ⅓ | velocity | 5.77 at 30° | — | — |
| H6 6.4-1(i–iv) | H6 p145 | figure: 0.08 kg ball 3.5 at 60°, 2 at 30° after | scale drawing; components; impulse; comment, e | 0.323 N s ≈ perpendicular; e ≈ 0.33 | measured data | non-smooth test (J) |
| H6 6.4-3(i–iii) | H6 p145–147 | (4, 20°, .5), (10, 40°, .1), (u, α, .8) | velocity after | 3.82 at 10.3°; 7.69 at 4.8°; u√(cos²α+0.64 sin²α), tan β = 0.8 tan α | — | print defect in (iii) (H6-4) |
| H6 6.4-4(i–iii) | H6 p145–147 | 0.1 kg at 10, 80°, e = 0.6 | impulse on ball, floor; KE loss | 1.58 up; 1.58 down; 3.10 J | — | — |
| H6 6.4-5(i–iii) | H6 p145–147 | 0.05 kg at 8, 45°, e = 0.6 | same | 0.453 N s; same opposite; 0.512 J | — | — |
| H6 6.4-6(i),(ii) | H6 p145–147 | e = 0 | impulse; show KE loss | mu sin α; ½mu² sin²α | — | limiting case |
| H6 6.4-7 | H6 p145–147 | general | show KE loss | ½mu²(1−e²) sin²α | — | proof |
| H6 6.4-8(i–iv) | H6 p145–147 | ball from ground u_x, u_y; e = 0.6 | ranges and total | R = 2u_x u_y/g; 0.6R; 0.6ⁿR; R(1−0.6⁶)/0.4 ≈ 2.38R | projectile | "to sixth bounce" = six flights (J) |
| H6 6.4-9(i–v) | H6 p145–147 | marble off 0.8 m table at 2.5, e = 0.7 | velocity; distances; nth bounce; count | 3.96 down, 2.5 across; 1.01 m; 1.41 m; 2.02×0.7ⁿ m; n = 7 | g = 9.8 | counting convention (J) |
| H6 6.4-10(i–iii) | H6 p145–147 | 2 m/s at 30°, two perpendicular cushions, e = 0.8 | angles; speed; general | 24.8°, then 60° to second; 1.6; eu reversed | — | — |
| H6 6.4-11(iv) | H6 p145–147 | B then hits a surface at 60°, leaves at 1.6 | e | ≈ 0.214 | — | find e from speed |
| H6 6.4-13(i),(ii) | H6 p147 | ball falls on plane at θ, e = 7/25, rebounds horizontally | show tan θ = √7/5; fraction KE lost | 18/25 | θ < 45° | inclined plane |
| O 8.2-Eg2 | O p243 | 20√3i − 20j, e = 0.8 | velocity; angle | 20√3i+16j; 24.8° | — | defect O-2 |
| O 8.2A-6a–d | O p244 | u_x, u_y, e (four sets) | velocity; angle | 4i+3j, 36.9°; 3i+j, 18.4°; 2i+2j, 45°; 1.2i+7.2j, 80.5° | — | — |
| O 8.2A-7 | O p244 | 3i−4j, e = 0.5 | velocity; change of direction | 3i+2j; 86.8° | — | deflection |
| O 8.2B-4 | O p247 | 6i−4j → ai+2j | a, e | 6; 0.5 | — | reverse |
| O 8.2B-5 | O p247 | 5i−3j, e = 0.8 | speed, angle | 5.55, 25.6° | — | — |
| O 8.2B-12 | O p247 | ball falls at 10 onto 30° slope, leaves horizontally | e | 1/3 | **FAL** | inclined plane |
| O 8.2B-13 | O p247 | falls 10 m onto 45° plane, e = 0.2, g = 10 | speed, direction | 10.2 at 33.7° below horizontal | **FAL** | — |
| O 8.3-Eg4 | O p250 | 3i−4j, plane ∥ x, e = 0.5 | velocity; impulse | 3i+2j; 12j N s | — | diagram label defect O-4 |
| O 8.3B-2 | O p252 | 5 kg 2i−3j, e = 0.2, plane along x | velocity; impulse | 2i+0.6j; 18j N s | — | — |
| O 8.3B-3 | O p252 | 6 kg −4i+3j, e = 0.6, plane along y | velocity; impulse | 2.4i+3j; 38.4i N s | — | plane along y |
| O R-8 | O p255 | 4 kg 5i−2j, wall along x, e = 0.5 | velocity; impulse | 5i+j; 12j N s | — | — |
| O R-13 | O p255 | 1 kg at 20, 30°, e = 0.4 | angle; impulse | 13.0°; 14 N s | **FAL** | — |
| O A-14a(i–iii) [1+2+4] | O p259 | 0.16 kg 5i−7j, e = 0.7, smooth cushion along i | why x unchanged; y; change of direction | no impulse along cushion; 4.9; 98.9° | — | — |

## T12. Impulse not perpendicular to a surface: deflection and the impulse–momentum triangle

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| C6 WE6.5 | C6 p9–10 | 2 kg hits rough wall at 40°, 5 m/s; leaves at 30°, 4 m/s | impulse | 10.45 N s at 86° to the wall | **A**; rough | triangle |
| C6 WE6.6 | C6 p10–11 | 160 g ball at 30 m/s sent back at 40 m/s, 40° to the line of approach (deflected 140°) | impulse | 10.5 N s | **A** | 140° triangle |
| C6 WE6.7 | C6 p11 | 5 kg at 4i, blow 15 N s along j | velocity | 5 m/s at 36.9° | **A** | inset axes drawn swapped (defect C6-3) |
| C6 6B-7 | C6 p13 | 2 kg 4i, impulse −6j | velocity | 4i−3j: 5 at 36.9° | **A** | — |
| C6 6B-8 | C6 p13 | 6 kg 8i, impulse 10 j | KE change | gain 8.33 J | **A** | energy from I²/2m |
| C6 6B-9 | C6 p13 | 400 g 20 → 25 at 30° to original path | impulse | 5.04 N s | **A** | — |
| C6 MP6-9a,b | C6 p17–18 | disc 3 m/s; perpendicular impulse; after 5 m/s; then wall, leaves at 3√2 | impulse; e | 2 N s; 3/4 | no A badge | AQA 2015 tag; two stages, uses perpendicular impulse then wall |
| H6 Eg6.10 | H6 p140–141 | 0.2 kg cue ball 0.8 → 0.6, turned 30° | impulse | 0.082 N s at 133° | — | vector diagram |
| H6 Eg6.11 | H6 p141–142 | 0.15 kg at 4, impulse 4 N s at 120° | velocity | 24.9 at 112° | — | — |
| H6 6.4-2(i–iii) | H6 p145 | 0.15 kg 12i−8j; impulses; a 3-D final velocity | velocities; impulses; who gives more | −20i; lossless redirect; J = 5.1i+0.6j+0.45k; second player (5.15 > 4.95) | i, j along/across pitch, k up | three dimensions |

## T13. Oblique impact of two smooth spheres

| Item | Where | Given | Asked | Answer | Conditions | What differs |
|---|---|---|---|---|---|---|
| H6 Eg6.14 | H6 p148–149 | cue ball 2 at 60° to line of centres, red at rest, equal, e = ½ | velocities | white 1.75 at 81.8°; red 0.75 along line | **ext** | — |
| H6 Eg6.15 | H6 p149–150 | 2m at 4 (45°), m at 2 (90°), e = 0.6 | velocities; KE loss | 3.12 at 65°; 3.62 at 33.5°; 1.71m | **ext** | both moving |
| H6 6.5-1 | H6 p151 | m 4, 2; u 2, 4; α = β = 45°; e = 0.5 | velocities | 1.58 at 116.6°; 3.16 at 63.4° | **ext** (all of 6.5) | approach from both sides |
| H6 6.5-2 | H6 p151 | equal, α = 60°, target at rest, e = 0.6 | velocities | 0.872u at 83.4°; 0.4u along line | **ext** | — |
| H6 6.5-3 | H6 p151 | equal speeds, α = 0, β = 90°, e = 0.5 | velocities | 0.25u at 0°; 1.25u at 53.1° | **ext** | — |
| H6 6.5-4 | H6 p151 | equal, α = β = 60°, e = 0.5 | velocities | each 0.901u; 106.1°, 73.9° | **ext** | symmetric |
| H6 6.5-5 | H6 p151 | m, 5m at rest, α = 60°, leaves at 90° | e | 0.2 | **ext** | from deflection |
| H6 6.5-6 | H6 p151 | equal, α = 45°, e = 2/3 | angle | 80.5° | **ext** | — |
| H6 6.5-7 | H6 p151 | identical, equal opposite speeds, line at 30° | KE loss vs direct | 75% of the direct value | **ext** | ratio |
| H6 6.5-8(i–iii) | H6 p151 | 2m at 2u (60°), m at u (90°), e = 0.5 | components; velocities; KE loss | 0.5u, u; 1.80u at 73.9°, √2u at 45°; mu²/4 | **ext** | — |
| H6 6.5-9(i),(ii) | H6 p151–152 | stationary target; directions after at right angles | prove e = 1 (equal), e = 1/k (km) | proofs | **ext** | general proof |
| H6 6.5-9(iii) | H6 p152 | — | a modelling assumption | smooth discs | **ext** | — |
| H6 6.5-10(i),(ii) | H6 p152 | equal, parallel opposite, α, e | KE loss; show right-angle deflection at α = 30°, e = ⅓ | mu² cos²α(1−e²); shown | **ext** | — |
| H6 6.5-11(i)(a),(b) | H6 p152 | snooker: WR 100 cm, RC 40, diameter 5.25, pocket within 2.5 | fate of red at α = 0.5°, 0.15° | misses (6.30 cm); pots (1.89 cm) | **ext** | aiming error magnified |
| H6 6.5-11(ii) | H6 p153 | two reds, 20 cm apart | show plant fails at 0.15° | 2.67 cm > 2.5 | **ext** | checked numerically |
| H6 6.5-11(iii),(iv) | H6 p153 | — | smallest failing α (2 s.f.); why plants are unpopular | 0.14°; errors multiply at each contact | **ext** | checked numerically |
| O 8.1B-19 | O p241 | A 4 kg 6 at 60°, B 2 kg at rest on x-axis; A leaves at right angles | why B moves along x; velocities | B 6 along x, A 3√3 across — **impossible: implies e = 2** | **FAL** | defect O-1 |
| O 8.3B-4a,b | O p252 | 4 kg 2i+3j, 2 kg rest, line ∥ x | why B moves along x; e = 0.5 velocities, impulse | i+3j, 2i; 4 N s | — | no FAL flag |
| O 8.3B-5 | O p252 | 2 kg 4i+6j, 4 kg rest, line ∥ y, e = 0.4 | velocities; impulse | 4i+0.4j, 2.8j; 11.2 N s | — | — |
| O 8.3B-16 | O p253 | 6 kg at 10, 12 kg rest, 30° to line, e = 0.75 | velocities; impulse | P 5.20 (components −1.44 along, 5 across), Q 5.05; 60.6 N s | — | — |
| O 8.3B-17 | O p253 | 4√3i+4j (2 kg), √3i+j (4 kg), motion 30° to line, e = ⅓ | velocities; impulse | (4√3/3)i+4j, (7√3/3)i+j; 16√3/3 N s | line of centres taken along i (wording also allows 60°) | ambiguity O-8 |
| O 8.3B-18 | O p253 | identical, speed u at 30° and 60°, elastic | speeds; impulse | u/√2 and (√6/2)u; impulse (√3−1)mu/2 or (√3+1)mu/2 by sense | directions' senses not given | ambiguity O-8 |
| O A-8a–c [5+2+2] | O p257–258 | 3 kg 4i+3j, 2 kg −i−5j, line ∥ j, e = 0.5 | velocities; impulse on B; deflection of A | 4i−1.8j, −i+2.2j; 14.4j N s; 61.1° | — | vector spheres |
