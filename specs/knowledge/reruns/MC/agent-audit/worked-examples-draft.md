# MC worked-examples index (extraction only, not an audit)

Method: every page below was rendered with `pdftoppm` (80 dpi) and viewed as an image. Every printed final answer was recomputed. Nothing was inferred from other examples.

Step codes: K1 work by a force; K2 work-energy and conservation; K3a Hooke force and equilibrium; K3b elastic energy and motion; K4 power as rate of work; K5 drive/resistance/constant power; K6 modelling and justification. "calc" means calculus (variable force or v dv/dx), which has no K code.

Page mapping (verified from footers):
- H5: printed = PDF + 90 in H5a (H5a-01 = p91 ... 16 = p106) and printed = 106 + n in H5b (H5b-01 = p107 ... 10 = p116).
- H8: H8a-NN = p(174+NN), H8b-N = p(191+N). So p192 = H8b-1, p196 = H8b-5.
- O.pdf: PDF 1-7 = pp205-211. **PDF 7 and PDF 8 are identical (both p211, same md5), so the file holds a duplicated page.** From PDF 9 on, printed = PDF + 203 (PDF 9 = p212 ... PDF 20 = p223). For PDF 2-7 the offset is +204. The task's "printed = PDF + 203" is therefore only right from PDF 9. Section 7.1 Examples 1-3 are on PDF 2-4, Examples 4-5 on PDF 7/8, Examples 5 (cont.) and 6 on PDF 9-10. Section 7.2 Examples are on PDF 15, 16 and 18.

## 1. Hodder 5 (H5), chapter 5 "Work, energy and power"

### Section headings (printed page)
p91 chapter opener. p92 "1 Energy and momentum" (KE, momentum; "Work and energy"; "Mechanical energy and work"). p93 "The work-energy principle". p95 "Work" and "Conservation of mechanical energy" (conservative vs dissipative; says tension in an elastic string is conservative). p98 Exercise 5.1. p100 "2 Gravitational potential energy". p101 "Using conservation of mechanical energy". p104 "Work and kinetic energy for two-dimensional motion" and "Work done by a force at an angle to the direction of motion" (W = Fs cos θ). p105 Exercise 5.2. p108 "3 Power". p111 "Work and energy with variable forces". p112 "Work done by a variable force", "Work done = increase in kinetic energy" (a = v dv/dx). p115 "Force-distance graph" and "Gravitational potential energy" (variable g, -GMm/r). p116 Exercise 5.3.

### A-level panels and margin notes (red "!")
- p104, top left: "Problems on work which require force to be resolved, as in the explanation on this page and Example 5.11, are in the A level content."
- p105 / p107: Exercise 5.2, Q9 and Q10 require A level content.
- p111, beside Example 5.15: "Problems on power which require a force to be resolved are in the A level content."
- p116: Exercise 5.3, Q12 and Q13 require A level content.
- No panel flags the calculus section (pp111-115), Examples 5.16-5.18, or the -GMm/r material.

### Examples
| Id | Printed p / PDF | Question (given numbers) | Book's method, in its order | Printed answer | Book flags A level? | Recompute | Steps |
|---|---|---|---|---|---|---|---|
| 5.1 | p92 / H5a-02 | Brick, starts and ends at rest, raised 5 m by an averaging force of 40 N. Work by the force? | work = force x distance = 40 x 5 | 200 J | No | agrees | K1 |
| 5.2 | p93 / H5a-03 | Train, resistive force 250 kN over 5 km. KE lost? | work by resistance = -250 000 x 5000; work = change in KE | -1 250 000 000 J, i.e. 1.25 x 10^9 J of KE lost | No | agrees | K1, K2 |
| 5.3 | p93 / H5a-03 | Car mass m, constant driving force F, u to v in time t over distance s. Show the work by F equals the change in KE. | F = ma; v^2 = u^2 + 2as; multiply by m/2 to get Fs = 1/2 mv^2 - 1/2 mu^2 | work by force = final KE - initial KE (derivation) | No | algebra agrees | K1, K2 |
| 5.4 | p94 / H5a-04 | 30 kg sledge at 2 m/s pulled 14 m on smooth ice, tension 45 N. Final speed? | work = final KE - initial KE: 45 x 14 = 1/2 (30) v^2 - 1/2 (30)(2^2) | v^2 = 46, v = 6.8 m/s (2 s.f.) | No | agrees (630 = 15v^2 - 60) | K2 |
| 5.5 | p94 / H5a-04 | 65 kg cyclist and bike, rest to 8 m/s in 80 m. (i) work by net force, (ii) net forward force. | work = 1/2 mv^2 - 1/2 mu^2; then F x s = work | (i) 2080 J (ii) 26 N | No | agrees | K2 |
| 5.6 | p96 / H5a-06 | 25 g bullet at 200 m/s hits a 3 cm barrier, constant resistive force 5000 N. (i) Does it pass through? Exit speed. (ii) Is energy conserved? | work by resistance = -5000 x 0.03 = -150 J; initial KE 500 J; -150 = 1/2 mv^2 - 500 | (i) passes through, v = 167 m/s (ii) total energy conserved; 150 J of mechanical energy lost as heat and sound | No | agrees (v = 167.3) | K1, K2, K6 |
| 5.7 | pp96-97 / H5a-06, 07 | Aircraft, constant velocity, forces F, L, R, mg. (i) diagram, which forces do no work. (ii) m = 100 000 kg, v = 270 m/s, F = 350 000 N: work in 10 s, show work-energy holds. (iii) thrust 400 000 N, 30 km, speed 270 to 300 m/s: average resistance. | equilibrium F = R, L = mg; L and mg do no work (no vertical motion); distance 2700 m, W_F = 945 MJ, W_R = -945 MJ, change in KE = 0; (iii) change in KE = 1/2 (10^5)(300^2 - 270^2) = 855 x 10^6 J; W_driving = 4 x 10^5 x 3 x 10^4; W_R = -11 145 x 10^6 J | (iii) average resistance 372 000 N | No | agrees (371 500 N exactly, printed rounded to 3 s.f.) | K1, K2, K6 |
| 5.8 | p100 / H5a-10 | GPE of a 0.15 kg ball at 2 m above ground. | GPE = mgh; side note: max speed from loss of PE = gain of KE | 2.94 J; side note speed 6.26 m/s | No | agrees (6.261) | K2 |
| 5.9 | pp101-102 / H5a-11, 12 | Skier from rest down a smooth 400 m slope at 30 degrees; then a horizontal rough patch, mu = 1/4. (i) speed at bottom. (ii) distance to rest. (iii) is the model realistic? | (i) mgh = 1/2 mv^2, h = 400 sin 30 = 200 m; (ii) F = mu R = 1/4 mg, work -1/4 mg s = -1/2 mv^2; (iii) comment | (i) 62.6 m/s (ii) 800 m (iii) friction and air resistance on the slope neglected, the slope would end in a curve, air resistance doubtful at 62.6 m/s | No | agrees (v^2 = 3920) | K1, K2, K6 |
| 5.10 | pp102-103 / H5a-13, 14 | 40 kg Ama swings on a 5 m rope over an 8 m ravine. Speed at lowest point (a) from rest, (b) launched at 1 m/s. (ii) is she 1 m/s faster throughout? | geometry TH = sqrt(5^2 - 4^2) = 3, so drop 2 m; PE lost = 40 x 9.8 x 2 = 784 J; KE gain = 20v^2; (b) 1/2 (40) v^2 - 1/2 (40)(1^2) = 784 | (a) 6.26 m/s (b) 6.34 m/s (ii) only 0.08 m/s faster, so no | No | agrees (6.341, diff 0.080) | K2 |
| 5.11 | pp104-105 / H5a-15, 16 | Car mass m up a slope at angle alpha, constant resistance F, driving D, distance d. (i) diagram (ii) work by each force (iii) work by D when constant speed, slowing, accelerating (iv) v^2 in other variables | table of work: resistance -Fd, normal 0, gravity -mgd sin alpha, driving Dd; total work = change in KE | (iii) Dd = Fd + mgd sin alpha (constant speed), < slowing, > accelerating; (iv) v^2 = u^2 + (2d/m)(D - F) - 2gd sin alpha | **Yes, named on p104** as the example for resolving a force | algebra agrees | K1, K2, K6 |
| 5.12 | p109 / H5b-03 | 1000 kg car, max power 45 kW, ignore air resistance. Maximum acceleration at (i) 12 m/s, (ii) 28 m/s. | power = force x velocity, F = P/v; then Newton 2 (a = F/m) | (i) F = 3750 N, a = 3.75 m/s^2 (ii) F = 1607 N, a = 1.61 m/s^2 | No | agrees (45 000/28 = 1607.1) | K4, K5 |
| 5.13 | pp109-110 / H5b-03, 04 | 900 kg car, 45 kW, constant speed, resistance 1700 N. (i) speed. (ii) max speed on a 2 degree downhill, same power and resistance. | (i) no resultant force so F = 1700, v = P/F; (ii) D + 900g sin 2 - 1700 = 0, then 45 000 = Dv | (i) 26.5 m/s (ii) D = 1392 N, v = 32.3 m/s | No | agrees (26.47; 1392.2; 32.33) | K4, K5, K6 |
| 5.14 | pp110-111 / H5b-04, 05 | 1000 kg car, constant power 20 kW, constant resistance 800 N, passes A at 15 m/s and B at 25 m/s taking 40 s. Distance AB? | work by engine = P x t = 800 000 J; work-energy: 800 000 - 800 AB = 1/2 (1000)(25^2 - 15^2) = 200 000 | AB = 750 m | No | agrees | K2, K4, K5 |
| 5.15 | p111 / H5b-05 | 1200 kg car at constant 15 m/s up a slope of elevation arcsin 0.05 for 30 s against 900 N resistance. Power of the driving force? | s = 15 x 30 = 450 m; work against resistance 405 000 J; height gained 450 x 0.05 = 22.5 m; GPE gain 1200 x 9.8 x 22.5 = 264 600 J; total 669 600 J; divide by 30 | 22 320 W, quoted as 22 300 W (3 s.f.) | **Yes, margin note beside it (p111)**: power problems with a force resolved are A level | agrees (check: F = 900 + 588 = 1488, x 15 = 22 320) | K4, K5, K1/K2 |
| 5.16 | pp112-113 / H5b-06, 07 | Particle on the x-axis, at the origin with 6 m/s, a = -4x. (i) differential equation (ii) v(x) (iii) equation in x and t (iv) solve | v dv/dx = -4x; v^2/2 = -2x^2 + c, c = 18; v = +/- sqrt(36 - 4x^2); dx/dt = +/- 2 sqrt(9 - x^2); arcsin(x/3) = 2t | x = 3 sin 2t | No panel | agrees | calc (no K code; no spring involved) |
| 5.17 | pp113-114 / H5b-07, 08 | 1 kg particle, resistive force kv^2, 10 m/s down to 5 m/s. (i) work by resistive force (ii) displacement x in v, show s = (1/k) ln 2 (iii) F in terms of x, confirm (i) by integration | (i) work = final KE - initial KE = 1/2 (25) - 1/2 (100); (ii) -kv^2 = v dv/dx so x = (1/k) ln(10/v); (iii) v = 10e^(-kx), F = -100k e^(-2kx), integrate 0 to s | (i) -37.5 J (also by integration) (ii) s = ln 2 / k | No panel | agrees (50(1/4 - 1) = -37.5) | K2 + calc |
| 5.18 | pp115-116 / H5b-09, 10 | Missile fired vertically from Earth's surface at speed u just reaches height h. Derive u^2 in R, g, h using GM = gR^2. | PE at r is -GMm/r; loss in KE = gain in PE; 1/2 mu^2 = GMm(1/R - 1/(R+h)) | u^2 = 2gRh/(R + h) | No panel | agrees | K2 (variable g, not mgh) |

### Printed oddities in H5 (none changes a final answer)
- p113: the ln in "s = (1/k) ln 2" is typeset so it reads "in 2".
- p114: the integral's upper limit is printed as 5 where s is meant; the final -37.5 is still right. The solution refers to an equation "(1)" that is not numbered on the page.
- p97 (5.7 iii) and p111 (5.15): answers rounded to 3 s.f. (372 000 N, 22 300 W); the exact values are 371 500 and 22 320.

## 2. Hodder 8 (H8), chapter 8 "Hooke's law"

### Section headings (printed page)
p175 chapter opener (bungee). p176 "1 Strings and springs". p177 EXPERIMENT box. p178 "Hooke's law" (T = (lambda/l) x and T = kx; small extensions; modulus unit N; stiffness unit N/m). p180 Exercise 8.1. p182 "2 Using Hooke's law with more than one spring or string". p184 Exercise 8.2. p188 "3 Work and energy" (W = integral of kx dx = 1/2 kx^2 = 1/2 (lambda/l) x^2; same for compression; "Elastic potential energy": tensions and thrusts in perfectly elastic springs and strings are conservative). p191 Exercise 8.3. p193 "4 Vertical motion involving elastic forces" ("Using energy"; "Using calculus" p195). p196 Activity 8.1. p197 Exercise 8.4.

### A-level panels
None seen on any of pp175-197 (the only margin marks are the green/yellow/red difficulty bars).

### Examples and Activity
| Id | Printed p / PDF | Question (given numbers) | Book's method | Printed answer | A level? | Recompute | Steps |
|---|---|---|---|---|---|---|---|
| 8.1 | p178 / H8a-04 | Light elastic string, natural length 0.70 m, lambda = 50 N, 1.4 kg particle hanging in equilibrium. Extension? | T = 1.4g (equilibrium); T = (lambda/l) x | x = 0.7 x 1.4g/50 = 0.192, quoted 0.19 m (2 s.f.) | No | agrees (0.19208) | K3a |
| 8.2 | p179 / H8a-05 | Kitchen scale pan on a spring, compressed 7 mm by 1.5 kg of flour. (i) stiffness (ii) heaviest mass if compression is at most 15 mm | thrust = 1.5g; T = kx so k = 1.5g/0.007; Mg = 2100 x 0.015 | k = 2100 N/m; M = 3.21 kg | No | agrees (3.214) | K3a (compression, thrust) |
| 8.3 | pp182-183 / H8a-08, 09 | 0.4 kg particle at the midpoint of a light elastic string (natural 1 m, modulus lambda) between A and B, 2 m apart vertically. (i) extensions x1, x2 in lambda (ii) values for lambda = 9.8 (iii) min lambda so the lower half is not slack | T1 = T2 + 0.4g; T = (lambda/0.5) x; x1 + x2 = 1 | x1 = 0.5 + 0.1g/lambda, x2 = 0.5 - 0.1g/lambda; (ii) 0.6 m and 0.4 m; (iii) lambda > 0.2g = 1.96, "around 2 N", zero tension in BP | No | agrees | K3a |
| 8.4 | p189 / H8a-15 | Elastic rope, natural 0.6 m, extended to 0.8 m, lambda = 25 N. (i) EPE (ii) extra energy to reach 1.65 m | EPE = 1/2 (lambda/l) x^2 = 25/(2 x 0.6) x 0.2^2; then x = 1.05 | (i) 0.83 J (ii) 22.97 J stored, extra 22.1 J | No | agrees (0.8333; 22.969; 22.136). The subtraction is never printed. | K3b |
| 8.5 | pp189-190 / H8a-15, 16 | Catapult prongs 16 cm apart, string 20 cm long; 70 g marble at the centre pulled back 9 cm beyond just-taut; 60 N needed to hold it. (i) stretched length (ii) tension and stiffness (iii) EPE and marble speed on regaining natural length | Pythagoras (6, 8, 10 triangles) gives stretched length 34 cm; 2T cos(alpha) = 60, cos(alpha) = 15/17, T = 34 N; extension 0.14 m; k = T/x; EPE = 1/2 kx^2; 1/2 (0.07) v^2 = EPE | 34 cm; T = 34 N, k about 243 (240 to 2 s.f.); EPE 2.38 J; v = 8.25 m/s | No | agrees (k = 242.86, v = sqrt 68 = 8.246). Page lists modelling assumptions (no frame elasticity, horizontal motion, negligible air resistance). | K3a, K3b, K6 |
| 8.6 | pp193-194 / H8b-2, 3 | Particle mass m on a light elastic string (natural l, stiffness k) released from O, falls freely to P, string then taut with speed u. Diagram; u at P; energy equation at extension x with speed v; equation for x at the lowest point | O to P: 1/2 mu^2 = mgl; energy: 1/2 mv^2 - 1/2 mu^2 + 1/2 kx^2 = mgx; lowest point v = 0 | 1/2 kx^2 - mgx - mgl = 0; quadratic has two roots, only one is the bottom | No | algebra agrees | K3b, K2, K6 |
| 8.7 | pp195-196 / H8b-4, 5 | Same situation. (i) equation of motion using v dv/dx (ii) solve for v in x (iii) equation of motion using dv/dt, comment | mg - kx = ma, v dv/dx = g - (k/m)x; integrate, c = 1/2 u^2; (iii) dv/dt = g - (k/m)x | (ii) 1/2 v^2 = gx - (k/2m) x^2 + 1/2 u^2, so v = +/- sqrt(u^2 + 2gx - (k/m) x^2) = +/- sqrt(2g(l + x) - (k/m) x^2), and it rearranges to the energy equation. (iii) "not a useful form... 3 variables v, t, x" | No | agrees | K3b + calc, K6 |
| Activity 8.1 | p196 / H8b-5 | "The bungee jump", Figure 8.33. Station height 55 m, bottom safety space 5 m, static line 5 m, unstretched rope 12 m, stiffness 80 N/m. (i) right length of rope for a jumper; does it depend on mass? (ii) maximum deceleration of a jumper | Task only, **no worked solution printed** | none | No | no answer to compare (task only) | K3b, K6 (by content) |

### Printed oddities in H8
- p183: "lambda > 0.2g and so lambda > 1.96", then "minimum value... around 2 N, and in this case BP has zero tension" (strict vs non-strict; harmless).
- p189 (8.4): the extra-energy subtraction is not shown. The Note says extra energy is not 1/2 k (x2 - x1)^2.
- Example 8.7 (iii): the page only says why the form is unhelpful and gives no solution.
- Exercise 8.4 Q6 and the exercises use g = 10 in places (Exercise 8.1 Q7 says so; Exercise 8.4 Q6 too). The worked examples use 9.8.

## 3. Oxford 7 (O), chapter 7 "Forces and energy"

### Section headings (printed page)
p205 chapter opener with "Orientation". 7.1 "Work, energy and power" starts p206 ("Fluency and skills"). p208 Exercise 7.1A. p210 "Reasoning and problem-solving" (Strategy box; KE, GPE, conservation of mechanical energy). p213 Exercise 7.1B. 7.2 "Hooke's law" starts p217 ("Fluency and skills"). p219 Exercise 7.2A. p220 "Reasoning and problem-solving" (Strategy box). p222 Exercise 7.2B.

### "Full A Level" panels (boundaries)
- p206: text panel "A third scenario is when a constant force F acts at an angle theta..." with its diagram, and the Key point "Work done by a constant force F is F x cos(theta)..." with a side tab. Both are marked. **Example 1 part c** (60 degree force) is marked inside the example; its diagram column on p207 is marked too. Example 1 parts a and b are not.
- p209: Exercise 7.1A Q13-15 (angled force; Q15 also variable force) in a panel.
- p215: Exercise 7.1B Q20 (car up a 30 degree slope, 2 parts) and Q21 (skateboarder on a circular arc) in one panel.
- p216: Exercise 7.1B Q22-28 in one panel (slopes, circular hoop, variable T from a table).
- p223: Exercise 7.2B Q12 (object on a 30 degree plane with spring) and Q13-14 (angled string, rod and string) are in separate panels. Q10-11 are not.
- 7.2 text and Examples 1-3 (pp217-221) carry **no** Full A Level flag.
- **Not flagged although they resolve weight on a slope:** section 7.1 Example 6 (and Example 5, which only uses height gained). Exercise 7.1B Q20-21 and Q22-28 (slope and variable-force questions) are flagged.

### Examples
| Id | Printed p / PDF | Question (given numbers) | Book's method | Printed answer | A level? | Recompute | Steps |
|---|---|---|---|---|---|---|---|
| 7.1 Ex 1a | p206-207 / O-02, 03 | Force F pulls a trolley horizontally 4 m, constant 10 N | work = F x x = 10 x 4 | 40 J | No | agrees | K1 |
| 7.1 Ex 1b | p207 / O-03 | F = (10 - 2x) N for 0 to 4 m | integral from 0 to 4 of (10 - 2x) dx = [10x - x^2] | 24 J | No (it follows the variable-force Key point, which is not flagged) | agrees (40 - 16) | K1, calc |
| 7.1 Ex 1c | p207 / O-03 | F = 10 N at 60 degrees to the horizontal, 4 m | work = 10 x 4 x cos 60 | 20 J | **Yes** (Full A Level on p206 and p207) | agrees | K1 |
| 7.1 Ex 2 | p208 / O-04 | Constant tension 15 N, crate passes A and B 4 m apart in 1.6 s at 2 and 3 m/s. (a) average power over 4 m (b) power at B | (a) work/time = 15 x 4/1.6; (b) F x v = 15 x 3 | (a) 37.5 W (b) 45 W | No | agrees | K4 |
| 7.1 Ex 3 | p208 / O-04 | 80 N ingot pulled at constant 0.2 m/s for 3 m, friction 30 N. (a) work by each force (b) power by T | no resultant force so R = 80 N, T = F = 30 N; R and W do zero work; work by T = 30 x 3; work against F = 30 x 3; P = Tv = 30 x 0.2 | (a) 0, 0, 90, 90 (b) 6 W | No | agrees. **Printed unit slip:** both work values are written "= 90 N", should be J. | K1, K4, K5 |
| 7.1 Ex 4 | p211 / O-07 (and duplicate O-08) | 4 kg object falls 12 m from rest, g = 9.81. (a)(i) speed with no air resistance (ii) with constant air resistance 5 N (b) limitation of the model | (i) GPE lost = KE gained: 4 x g x 12 = 1/2 (4) v^2; (ii) GPE lost = KE gained + work against resistance: 4g(12) = 1/2 (4) v^2 + 5 x 12; (b) real resistance depends on speed | (i) v = sqrt(24g) = 15.3 m/s (ii) 2v^2 = 48g - 60 = 410.9, v = sqrt(205.4) = 14.3 m/s (b) model limited by constant F; better to make F depend on speed | No | agrees (15.34; v^2 = 205.44, v = 14.33) | K2, K6 |
| 7.1 Ex 5 | pp211-212 / O-07/08, 09 | 800 kg car from rest at the foot of a slope, constant tractive force T, 500 m in 50 s to reach 20 m/s, rising 4 m vertically, g = 10. State assumptions. (a) gain in GPE and KE (b) T (c) average power (d) power at the end | assume negligible friction and air resistance; GPE = mgh = 800 x 10 x 4; KE = 1/2 (800)(20^2); work by engine = T x 500 = GPE + KE; average power = work/time; P = Tv | (a) 32 000 J and 160 000 J (b) T = 384 N (c) 3840 W (d) 7680 W | No (slope and height, but no resolving) | agrees (192 000/500 = 384; /50 = 3840; 384 x 20 = 7680). Consistency check: average speed 10 m/s x 50 s = 500 m. | K2, K4, K5, K6 |
| 7.1 Ex 6 | pp212-213 / O-09, 10 | 1 tonne car from rest up a 30 degree slope, constant acceleration, resistance R = 400 N, at the top speed 10 m/s with engine at 58 kW. Slope length? g = 9.8 | T from P = Tv: 58 000 = T x 10, T = 5800 N. Method 1: KE gained 50 000 J; work by engine = 5800x; work against R = 400x; PE gained = 4900x; 5800x = 50 000 + 4900x + 400x. Method 2: T - R - mg sin 30 = ma gives a = 0.5; v^2 = u^2 + 2as | x = 100 m both ways | **No flag**, although it resolves weight (mg sin 30) | agrees (a = (5800 - 400 - 4900)/1000 = 0.5; 10^2 = 2 x 0.5 x x) | K1, K2, K4, K5 |

| Id | Printed p / PDF | Question (given numbers) | Book's method | Printed answer | A level? | Recompute | Steps |
|---|---|---|---|---|---|---|---|
| 7.2 Ex 1 | p218 / O-15 | String natural length 5 m, modulus 10 N, extended 0.4 m. (a) stiffness (b) tension and EPE (c) extra EPE for a further 0.3 m | k = lambda/l; T = (lambda/l) x; EPE = (lambda/2l) x^2; extra = (lambda/2l)(x2^2 - x1^2) with x2 = 0.7 | (a) 2 N/m (b) 0.8 N, 0.16 J (c) 0.33 J | No | agrees (0.33) | K3a, K3b |
| 7.2 Ex 2 | pp218-219 / O-15, 16 | Strings OA (0.4 m, 12 N) and OB (0.3 m, 18 N) tied to O on a smooth table between A and B 1.0 m apart. Extensions and total EPE | R = W; T1 = T2; T1 = 30 x1, T2 = 60 x2; 30 x1 = 60 x2 so x1 = 2 x2; AB = 0.4 + 0.3 + x1 + x2 gives 0.3 = 2 x2 + x2 | x2 = 0.1 m, x1 = 0.2 m; total EPE 0.6 + 0.3 = 0.9 J | No | agrees | K3a, K3b |
| 7.2 Ex 3 | p221 / O-18 | Vertical string AB, natural 1 m, lambda = 49 N, 2 kg at B, g = 9.8. (a) extension at equilibrium O (b) pulled down a further 20 cm to P and released: speed passing O, greatest height, describe the motion | (a) tension = weight: (49/1) x = 2 x 9.8; (b) KE gain + GPE gain = EPE loss: 1/2 (2) v^2 + 2g(0.20) = (49/2)(0.60^2 - 0.40^2), v^2 = 4.9 - 3.92 = 0.98; to Q: (49/2)(0.6^2 - x^2) = 2g(0.6 - x), factorise to x = 0.6 (at P) or x = 0.2 (at Q) | (a) 0.4 m (b) v = 0.99 m/s; highest point 1.2 m below A; oscillates about O between P and Q | No | agrees (v = 0.9899) | K3a, K3b, K6 |

### Printed oddities in O
- p208 (Ex 3): "90 N" for work, should be J.
- p212 (Ex 6): the question gives "g = 9.8 m s^-1" (should be m s^-2).
- p218: Example 1 (a) writes the natural length as L (capital) while the rest of the page uses l.
- p219: Example 2's EPE line prints "18/(2 x 0.3) 0.1^2" with the multiplication sign missing; the numbers are right.
- The O.pdf copy has page 211 twice (PDF 7 and 8), see the mapping above.

## 4. Not done
Everything in the task was viewed. Nothing is outstanding. Only the Hodder 8 exercise pages (e.g. pp180, 184, 191, 197) and the Oxford exercise pages were glanced at for panels and A-level flags; their questions were not indexed, since they are not worked examples.

## 5. Surprising or rule-breaking items
1. **H5 flags A level on Examples 5.11 and 5.15 but they never resolve a force at an angle** (all forces are along or at right angles to the slope). The A-level flag is about the explanation text on p104 (W = Fs cos theta) and the idea of power = Fv cos theta, not about the example arithmetic. Meanwhile the **calculus examples 5.16-5.18 and -GMm/r (variable g) carry no flag**.
2. **O flags the angled-force content (7.1 Ex 1c, Q13-15) as Full A Level but not Examples 5 and 6**, which use mg sin 30 on a slope (Example 6 resolves weight along the slope). Hodder's "resolving" panel and Oxford's differ here.
3. **Work by one force vs net work (H5 5.1).** The brick example gives 200 J for the applied force only; the page after it says gravity does -200 J, so the net work is 0. K1 must say whose work is asked for.
4. **Power by P x t rather than Fv (H5 5.14).** The engine work is P x t because the speed changes. O Ex 5(c) does the same with work/time.
5. **Elastic string tension is called conservative in H5 (p95)**, before elastic energy is taught; H8 repeats this on p188.
6. **H8 Hooke's law is stated for small extensions** (p178) with the elastic limit discussed on p177; O (p217) says Hooke's law does not apply beyond the elastic limit. Compression applies to springs only; a string goes slack (O p217 and H8 p176).
7. **Two forms of Hooke's law.** Hodder uses both T = (lambda/l) x and T = kx; Oxford derives k = lambda/l, and notes stiffness depends on natural length.
8. **H8 Ex 8.5 uses the whole-string extension (0.14 m) with T = 34 N to get k = T/x**, while each half string carries T = 34 N; this "whole string" stiffness is only valid because the string is uniform and k is defined for the whole 20 cm length.
9. **O Ex 3 (7.2) says "There are no external forces, so energy is conserved"** while gravity and the string tension are present; they are both conservative, so the conclusion is right but the wording is loose.
10. **Energy conservation cases.** H5 5.6 shows total energy conserved while mechanical energy is not; O Ex 4(ii) uses "GPE lost = KE gained + work done against resistance" (not conservation of mechanical energy).
11. **GPE is defined relative to a stated level** (H5 5.8 and Exercise 8.4 Q6 "relative to the initial position"), while O fixes GPE as mgh at height h.
12. **g values differ between books:** H5 uses 9.8, H8 worked examples use 9.8 but some exercises 10, O Ex 5 uses g = 10, O Ex 4 uses 9.81.
13. **H8 Ex 8.6 and 8.7:** the speed at the taut point is u = sqrt(2gl), which is written as "replacing u^2 by 2gl"; the quadratic in 8.6 has two roots and the second is rejected because the string would be slack.
14. **Activity 8.1 (bungee)** has no worked solution in the book; the numbers (12 m rope, 80 N/m) have nothing to check against.
