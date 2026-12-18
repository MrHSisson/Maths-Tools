# MC practice and generation

Use the [109 canonical rows](../../../corpus/mechanics-mc-question-styles.md) for source locators and stable S IDs. The following groups guide retrieval. Mixed rows may use several rules.

| Start with | Main tasks | Rules | Implementation checks |
|---|---|---|---|
| S01–24 | signed work, slopes, height and speed | K1–2 | [Work Done](../../../../src/tests/workDone.test.ts) |
| S25–50 | kinetic energy, energy transfers and losses | K2 | [Energy](../../../../src/tests/energy.test.ts) |
| S51–63 | average and instantaneous power | K4 | [Power](../../../../src/tests/power.test.ts) |
| S64–69 | integrate and invert work | K1–2 | compare quadrature with antiderivative |
| S70–84 | elastic forces, energy and motion | K3 | [Elastic](../../../../src/tests/elastic.test.ts) |
| S85–109 | proofs, models and mixed chains | K1–4 | audit individually before claiming coverage |

## Distinct decisions for generators

- S73, C-1. Choose positive weight, modulus and natural length. Solve for extension, then verify tension balances weight. Supply weight directly or derive it from mass. Asking for the stretched length adds the natural length once.
- S58 and S56, C-2. Vary which of drive, resistance, power and acceleration is hidden. When solving for resistance require nonnegative inferred resistance. Check by rebuilding power. At exactly zero check the answer directly and use an absolute force tolerance for cancellation.
- S78, S102 and S107, C-3. Combine a smooth release with a separate rough model. A string stops pulling at natural length. A spring need not. Keep the stopping distance separate from the extension. See MC-A3.
- MC-Q1, C-5 and C-40. Given a force graph and interval, infer work geometrically. This adds graph reading to S64. Include partial segments and label whether a plotted value is a magnitude or signed component. Verify by trapezoids against piecewise integration. The [variable force builder](../../../../src/tools/FurtherMechanics/workDone/variable.ts) samples analytic laws. Check graph-only coverage separately.

## Original acceptance example for MC-Q1

Force rises linearly from 2 N to 8 N over 3 m. Work from 1 m to 3 m is 12 J by the trapezium with heights 4 and 8. Integrating 2 + 2x over the same limits agrees. Reject a graph whose domain ends before 3 m.

## Variations that change the model

These are candidate tasks from the [publisher comparison](textbooks.md). Verify the course and tool coverage before commissioning generators.

### MC-Q2 · Cutting a uniform spring (MC4, K3)

H8 PDF 11 Q3. Start with one uniform ideal spring. Cutting it into n equal parts preserves modulus under the ideal model. Each has stiffness nk, so all n parts working in parallel through the same compression have combined stiffness n²k. Distinguish one segment from the assembly. For k = 60 N/m and three pieces, a 0.02 m compression takes 10.8 N in total. Check by summing forces. Exclude coil contact and nonuniform springs.

### MC-Q3 · Two free masses (MC6 plus MB)

O 7.2B Q6. S104 involves a support and external forces. Here the smooth horizontal two-body system has zero initial momentum. At first slack both masses have equal and opposite momenta of magnitude p. Solve p²(1/m₁ + 1/m₂)/2 = initial store. Require positive initial stretch and no collision before slack. With masses 2 kg and 6 kg and 12 J stored, p = 6 kg m/s. Speeds 3 and 1 m/s give 9 + 3 J. Energy alone leaves two unknowns.

### MC-Q4 · Series versus parallel (MC4, MC6)

O 7.2B Q2–3 and H8 PDF 12–13. In series with a light connector the common force gives total extension T(1/k₁ + 1/k₂). Parallel elements between common plates share final separation, not necessarily extension. Determine the active elements before adding forces. Check equilibrium and sum individual stores. For two identical springs, series stiffness is k/2 and parallel stiffness is 2k. Reject a slack string assigned positive tension.

### MC-Q5 · Restraining strap (MC4 plus friction)

H8 PDF 11 Q4. Use the full routed length for extension. With equal tension on both sides and symmetric downward legs at angle θ above horizontal, the increase in normal reaction is 2T sin θ. The extra available limiting friction is μ times that increase. Check the zero-angle limit. Static friction need not already be limiting. Without equal tension the symmetric shortcut fails.

## Other distinct variations

| ID | Evidence | Decision, constraints and independent check |
|---|---|---|
| MC-Q6 | H5 5.1 Q9 | Given speed against time, split at changes of gradient. Area gives distance, slope gives acceleration. Compare the sum of net works with the endpoint change of KE. A constant-speed segment can still require input work. |
| MC-Q7 | H5 5.2 Q8, Q11 | Identify a force perpendicular to instantaneous velocity. Test the dot product before integrating. Fixed-radius tension does zero work even though the velocity turns. Check that the point of attachment really is fixed. |
| MC-Q8 | H5 5.3 Q9 | Distinguish force against time from force against displacement. Integrate resultant force over time for impulse, then obtain final momentum before squaring for KE. Require MB. Doubling the impulse from rest quadruples KE for fixed mass. |
| MC-Q9 | H5 5.3 Q14, example 5.14 | Constant drive power, constant positive resistance, known time and endpoint speeds. Find distance from input energy less KE gain divided by resistance. Reject impossible endpoints crossing the limiting speed. Derive time from the motion for a consistent generated instance. |
| MC-Q10 | H8 8.3 Q4, Q8 and O 7.2B Q13–14 | Derive changing length geometrically before evaluating the store. For two symmetric identical legs with half-span b and central drop y, each length is √(b²+y²). Sum both stores. Check slack transitions. A continuous band needs consistent natural lengths. A hinged rod adds moments and a different constraint. |
| MC-Q11 | O 7.1B Q14 | Derive mass rate from density × outlet area × speed. Then apply S54. Double the radius at fixed speed and head to quadruple ideal power. Assume uniform flow, negligible inlet speed and equal endpoint pressure. |
| MC-Q12 | O 7.1B Q28 | Estimate work from force samples by trapezia. Use only the requested prefix when deriving speed at an intermediate point. Subtract resistance and height gain, then use local drive force for instantaneous power. Check exactness on linear data. |

For MC-Q3 with nonzero initial momentum (O 7.2B Q11), use conservation of momentum at maximum extension when the masses share a velocity. Remove the centre-of-mass kinetic energy before equating the remaining energy to the store. Both masses can still be moving.
