Strand: Maths

## 2026-12-08 — Standard Form 3 deck (decimal coefficients)

- Built a deck that extends multiplying and dividing in standard form to decimal coefficients such as (2.4 × 10⁵) × (3.2 × 10³). The method: scale each decimal to a whole number (coefficient × 10 per place, exponent − 1 per place), calculate the whole numbers and the powers of ten separately, then convert back to standard form.
- Division does not scale the standard form numbers (Harry, 2026-12-08): divide the coefficients and subtract the exponents. A decimal divisor is scaled with its dividend (4.2 ÷ 1.5 = 42 ÷ 15) before bus stop.
- Sections: a starter on last lesson, scaling to whole numbers (model, practice), multiplying (three step slides, a discussion on scaling only one number, and the practice sets), dividing (decimal-divisor model and practice, standard form model and one set), one pinned A4 worksheet (multiply, divide, mixed) and a summary.
- Layout (Harry, 2026-12-08): the multiply and divide models were too dense, so each is now one step per slide, in the style of Standard Form 2: short equations on the left, a plain-words label on the right. A "The method" slide names the three steps first. "Show working" lists are four lines or fewer.
- Negative powers throughout (Harry, 2026-12-08): a scaling model (3.2 × 10⁻³ = 32 × 10⁻⁴, with the trap of −3 becoming −2), a two-slide multiply model with mixed powers ((2.4 × 10⁴)(3.2 × 10⁻³) = 7.68 × 10¹), a divide model that subtracts a negative exponent, and a practice set for each of multiplying and dividing. The deck is 32 slides.
- Dividing uses fractions in the models and the working (3.6×10⁷ over 4.8×10², then the coefficients over each other and the powers of ten over each other); the decimal-divisor slide is a fraction scaled top and bottom (4.2/1.5 = 42/15). Questions are still written with ÷. Multiplying and scaling lines such as 2.4 × 10⁵ = 24 × 10⁴ are one line with the right-hand side revealed on a click. The parts of a line are separate elements placed side by side using widths measured in the browser (the build script measures them with Playwright), so the layout check sees no overlaps.
- One teaching cycle per operation, with negative powers woven in rather than taught separately (Harry, 2026-12-08): worked example 1 (no negative powers), worked example 2 (with one), then a single whiteboard set of eight that mixes them. The same shape for multiplying and dividing; the deck is now 29 slides.
- Every authored answer (54 questions in all) was recomputed independently with rational arithmetic. The ladder and traps are in `specs/decks/standard-form-decimals.md`; they were proposed from the lesson description and not yet reviewed by Harry.
- `verify` passes: layout at rest, working open and answers shown, and both worksheet pages fit one page.

Agent: Claude Code
Notes: none yet (planner Build Log not updated this session)
