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
