# Surds — difficulty calibration

Generated from **22500** questions — each sub-tool × level sampled across random combinations of ALL its Question Options. Regenerate: `CALIBRATE=1 npx vitest run src/tests/surdsDifficulty.test.ts`.

## How a question is scored

The raw score is the work the question asks for, added up — **not** a weight on the option that produced it. Higher = harder.

| Piece | Cost |
|---|---|
| Start | 0.5 |
| Each step of the working | 0.35 |
| Size of the numbers | 0.9 × log₁₀(biggest number in the question + 1) |
| Surds in the question | 0.4 each (up to 5) |
| Brackets | 0.6 each (up to 2) |
| A fraction | +1 |
| Letters | 0.5 per different letter (up to 2) |

## The eight bands

A worksheet is ordered by **band** (1 easiest … 8 hardest); questions in a band mingle in random order. Bands are relative to the sub-tool + level: the cut points are the 12.5% … 87.5% quantiles of what that level can generate.

| Sub-tool · level | n | Cut points | Share per band (1 … 8) | Min | Median | Max |
|---|---|---|---|---|---|---|
| simplify:level1 | 1500 | 2.5 · 2.9 · 3.1 · 3.2 · 3.3 · 3.4 · 3.5 | 12% 13% 12% 12% 10% 10% 11% 21% | 1.9 | 3.2 | 3.6 |
| simplify:level2 | 1500 | 2.9 · 3.2 · 3.4 · 3.5 · 3.7 · 3.8 · 3.9 | 12% 12% 11% 7% 21% 12% 13% 14% | 2.2 | 3.5 | 3.9 |
| simplify:level3 | 1500 | 3.8 · 3.9 · 4 · 4.1 · 4.2 · 4.3 · 4.4 | 10% 8% 11% 18% 12% 11% 8% 21% | 3.6 | 4.1 | 4.6 |
| addSub:level1 | 1500 | 2.6 · 2.7 · 2.8 · 2.9 · 3 · 3.1 · 3.2 | 9% 23% 27% 14% 9% 14% 4% 0% | 2.2 | 2.7 | 3.1 |
| addSub:level2 | 1500 | 2.9 · 3 · 3.5 · 4 · 4.2 · 4.3 · 4.5 | 9% 10% 18% 12% 12% 8% 13% 19% | 2.4 | 4 | 4.7 |
| addSub:level3 | 1500 | 4 · 4.2 · 4.7 · 4.8 · 5 · 6.5 · 6.7 | 11% 10% 15% 7% 13% 18% 8% 18% | 3.6 | 4.8 | 6.9 |
| multiplyDivide:level1 | 1500 | 3.1 · 3.4 · 3.5 · 3.6 · 3.8 · 4 · 4.5 | 9% 16% 2% 11% 20% 16% 11% 15% | 2.4 | 3.6 | 4.8 |
| multiplyDivide:level2 | 1500 | 3.7 · 3.9 · 4.1 · 4.2 · 4.5 · 4.7 · 5 | 11% 13% 10% 8% 20% 12% 12% 14% | 3.1 | 4.2 | 5.4 |
| multiplyDivide:level3 | 1500 | 4.3 · 4.4 · 4.6 · 4.8 · 5.5 · 5.7 · 5.9 | 9% 9% 18% 7% 20% 8% 10% 19% | 4.1 | 4.8 | 6.1 |
| expand:level1 | 1500 | 3.2 · 3.3 · 3.4 · 3.5 · 3.6 · 3.9 · 4 | 10% 19% 34% 0% 0% 5% 10% 22% | 2.9 | 3.3 | 4 |
| expand:level2 | 1500 | 3.2 · 3.3 · 3.8 · 3.9 · 4 · 4.1 · 4.6 | 5% 9% 21% 9% 27% 10% 4% 15% | 2.8 | 3.9 | 5.3 |
| expand:level3 | 1500 | 4.6 · 5.1 · 5.2 · 5.3 · 5.4 · 5.8 · 5.9 | 11% 9% 6% 14% 18% 16% 6% 20% | 4.1 | 5.3 | 6.4 |
| rationalise:level1 | 1500 | 4.3 · 4.5 · 5.3 · 5.5 · 6.2 · 6.4 · 7.3 | 12% 11% 10% 15% 10% 7% 19% 17% | 3.7 | 5.5 | 7.5 |
| rationalise:level2 | 1500 | 5.6 · 5.7 · 5.8 · 7.5 · 7.7 · 7.8 · 7.9 | 7% 7% 12% 23% 13% 11% 12% 14% | 5.2 | 7.5 | 7.9 |
| rationalise:level3 | 1500 | 4.9 · 5.1 · 5.2 · 5.4 · 5.5 · 5.7 · 6.2 | 9% 15% 9% 16% 17% 7% 12% 14% | 4.2 | 5.4 | 7.2 |

## Categories, easiest to hardest (12 found)

A category is a coarse fingerprint of the question's structure; within it the score still varies with the actual numbers.

| # | Category | n | Mean | Range | Bands (level:band) | Example |
|---|---|---|---|---|---|---|
| 1 | addSub · addSub · 2 surds | 3000 | 3.2 | 2.2–4.7 | L1:1 L1:2 L1:3 L1:4 L1:5 L1:6 L1:7 L2:1 L2:2 L2:3 L2:4 L2:5 L2:6 L2:7 L2:8 | $10\sqrt{2} - 6\sqrt{2}$ |
| 2 | simplify · simplify · 1 surd | 4500 | 3.5 | 1.9–4.6 | L1:1 L1:2 L1:3 L1:4 L1:5 L1:6 L1:7 L1:8 L2:1 L2:2 L2:3 L2:4 L2:5 L2:6 L2:7 L2:8 L3:1 L3:2 L3:3 L3:4 L3:5 L3:6 L3:7 L3:8 | $\sqrt{378}$ |
| 3 | multiplyDivide · multiplyDivide · 2 surds | 1467 | 3.7 | 2.4–4.9 | L1:1 L1:2 L1:3 L1:4 L1:5 L1:6 L1:7 L2:1 L2:2 L2:3 L2:4 L2:5 L2:6 L2:7 | $\sqrt{48} \div \sqrt{6}$ |
| 4 | addSub · addSub · 2 surds · brackets · letters | 488 | 4.0 | 3.6–4.3 | L3:1 L3:2 L3:3 | $(5x + 6)\sqrt{5} + x\sqrt{5}$ |
| 5 | expand · expand · 2 surds · brackets | 4245 | 4.2 | 2.8–6.4 | L1:1 L1:2 L1:3 L1:6 L1:7 L1:8 L2:1 L2:2 L2:3 L2:4 L2:5 L2:6 L2:7 L2:8 L3:1 L3:2 L3:3 L3:4 L3:5 L3:6 L3:7 L3:8 | $5\sqrt{10}(5 + 3\sqrt{2})$ |
| 6 | multiplyDivide · multiplyDivide · 2 surds · letters | 1533 | 4.3 | 3–5.4 | L1:1 L1:2 L1:3 L1:4 L1:5 L1:6 L1:7 L1:8 L2:1 L2:2 L2:3 L2:4 L2:5 L2:6 L2:7 L2:8 | $x\sqrt{3} \times \sqrt{5}$ |
| 7 | addSub · addSub · 2 surds · brackets | 503 | 4.8 | 4.2–5.1 | L3:3 L3:4 L3:5 L3:6 | $(2 + 3\sqrt{6}) - (9 + 6\sqrt{6})$ |
| 8 | multiplyDivide · multiplyDivide · 2 surds · fraction | 1500 | 5.1 | 4.1–6.1 | L3:1 L3:2 L3:3 L3:4 L3:5 L3:6 L3:7 L3:8 | $\dfrac{4\sqrt{104}}{4} \times \dfrac{6}{2\sqrt{13}}$ |
| 9 | expand · expand · 4 surds · brackets | 255 | 5.3 | 4.9–5.4 | L3:2 L3:3 L3:4 L3:5 L3:6 | $(3\sqrt{11} + 4\sqrt{10})(3\sqrt{11} - 4\sqrt{10})$ |
| 10 | rationalise · rationalise · 1 surd · fraction | 2293 | 5.5 | 3.7–7.5 | L1:1 L1:2 L1:3 L1:4 L1:5 L1:6 L1:7 L1:8 L3:1 L3:2 L3:3 L3:4 L3:5 | $\dfrac{1}{\sqrt{19}}$ |
| 11 | rationalise · rationalise · 2 surds · fraction | 2207 | 6.4 | 4.9–7.9 | L2:1 L2:2 L2:3 L2:4 L2:5 L2:6 L2:7 L2:8 L3:2 L3:3 L3:4 L3:5 L3:6 L3:7 L3:8 | $\dfrac{2 - \sqrt{17}}{\sqrt{17}}$ |
| 12 | addSub · addSub · 4 surds | 509 | 6.6 | 6.1–6.9 | L3:6 L3:7 L3:8 | $3\sqrt{60} - 3\sqrt{135} - 2\sqrt{125} - 2\sqrt{80}$ |
