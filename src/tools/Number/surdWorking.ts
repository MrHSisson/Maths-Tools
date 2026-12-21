// Surd working steps — moved out of the shared techniques library into the tool that uses them.
import { step, mStep, dropRepeatedAnswer } from "../../shared/helpers";
import type { WorkingStep } from "../../shared/types";
import {
  type SurdTerm,
  simplifySurd,
  collectLikeSurds,
  sortSurdTerms,
  multiplyTermsRaw,
  multiplyExpressions,
  conjugateOf,
  differenceOfSquaresValue,
  isConjugatePair,
  rationaliseDenominator,
  surdTermToLatex,
  surdExpressionToLatex,
  bracketedLatex,
  rawFractionToLatex,
  fractionToLatex,
} from "../../shared/surds";
export type Grain = "brief" | "standard" | "full";
function simplifySurdStepsRaw(radicand: number, coeff: number = 1, grain: Grain = "standard", writeFinalAnswer: boolean = true): WorkingStep[] {
  const s = simplifySurd(radicand);
  const finalLatex = surdTermToLatex({ coeff: coeff * s.coeff, radicand: s.radicand }, true);
  const writeAnswer: WorkingStep[] = writeFinalAnswer ? [mStep("Write the final answer:", finalLatex)] : [];

  if (s.coeff === 1) {
    // Nothing to extract — a deliberate case worth stating, not skipping.
    if (grain === "brief") return [step(coeff === 1 ? `\\sqrt{${radicand}}` : `${coeff}\\sqrt{${radicand}}`)];
    return [
      mStep("Already in simplest form — no square number divides it:", coeff === 1 ? `\\sqrt{${radicand}}` : `${coeff}\\sqrt{${radicand}}`),
      ...writeAnswer,
    ];
  }

  if (s.radicand === 1) {
    // The radicand IS a perfect square — the root disappears entirely, not
    // just partially. Genuinely distinct from the general case below: the
    // answer is a plain integer, never "…\sqrt{1}" — a case worth its own
    // branch, since students who are fine at extracting a partial factor
    // often still don't expect the root to vanish completely.
    const finalCoeff = coeff * s.coeff;
    if (grain === "brief") {
      return [step([coeff === 1 ? `\\sqrt{${radicand}}` : `${coeff}\\sqrt{${radicand}}`, `= ${finalCoeff}`])];
    }
    const recognise = mStep("This is a perfect square — the root disappears completely:", [
      `\\sqrt{${radicand}}`,
      `= ${s.coeff}`,
    ]);
    if (coeff === 1) return [recognise, ...writeAnswer];
    if (grain === "standard") {
      return [
        mStep("This is a perfect square — the root disappears completely:", [
          `${coeff}\\sqrt{${radicand}}`,
          `= ${coeff} \\times ${s.coeff}`,
          `= ${finalCoeff}`,
        ]),
        ...writeAnswer,
      ];
    }
    return [recognise, mStep("Multiply by the coefficient:", [`${coeff} \\times ${s.coeff}`, `= ${finalCoeff}`]), ...writeAnswer];
  }

  const sqFactor = s.coeff * s.coeff;

  if (grain === "brief") {
    const finalCoeff = coeff * s.coeff;
    return [step([
      coeff === 1 ? `\\sqrt{${radicand}}` : `${coeff}\\sqrt{${radicand}}`,
      `= ${finalCoeff}\\sqrt{${s.radicand}}`,
    ])];
  }

  if (coeff === 1) {
    return [
      mStep("Find the largest square factor and split the root:", [
        `\\sqrt{${radicand}}`,
        `= \\sqrt{${sqFactor} \\times ${s.radicand}}`,
        `= \\sqrt{${sqFactor}} \\times \\sqrt{${s.radicand}}`,
        `= ${s.coeff}\\sqrt{${s.radicand}}`,
      ]),
      ...writeAnswer,
    ];
  }

  if (grain === "standard") {
    return [
      mStep("Find the largest square factor and split the root:", [
        `${coeff}\\sqrt{${radicand}}`,
        `= ${coeff}\\sqrt{${sqFactor} \\times ${s.radicand}}`,
        `= ${coeff} \\times \\sqrt{${sqFactor}} \\times \\sqrt{${s.radicand}}`,
        `= ${coeff} \\times ${s.coeff}\\sqrt{${s.radicand}}`,
        `= ${coeff * s.coeff}\\sqrt{${s.radicand}}`,
      ]),
      ...writeAnswer,
    ];
  }

  // full — coefficient multiply gets its own taught step.
  return [
    mStep("Find the largest square factor and split the root:", [
      `\\sqrt{${radicand}}`,
      `= \\sqrt{${sqFactor} \\times ${s.radicand}}`,
      `= \\sqrt{${sqFactor}} \\times \\sqrt{${s.radicand}}`,
      `= ${s.coeff}\\sqrt{${s.radicand}}`,
    ]),
    mStep("Multiply by the coefficient:", [
      `${coeff} \\times ${s.coeff}\\sqrt{${s.radicand}}`,
      `= ${coeff * s.coeff}\\sqrt{${s.radicand}}`,
    ]),
    ...writeAnswer,
  ];
}

// ── Full-grain helpers, shared by collectLikeSurdsSteps and
// expandSurdBracketsSteps — the two places "full" needs to name each term's
// simplification and each radicand-group's coefficient-add as its own move,
// rather than folding a whole expression's worth of tidying into one step. ──

// One step PER term that actually changes under simplifySurd — terms already
// in simplest form are skipped rather than stated (matches the existing
// standard-grain convention of only showing a simplify pass when it does
// something). Order matches the input array, not radicand order. Label stays
// generic prose ("Simplify:") rather than naming the term inline — a label
// is plain text, never raw LaTeX source, and the step's own KaTeX content
// already shows unambiguously which term is being simplified.
function individualSimplifySteps(terms: SurdTerm[]): WorkingStep[] {
  const steps: WorkingStep[] = [];
  for (const t of terms) {
    const s = simplifySurd(t.radicand);
    if (s.coeff === 1) continue;
    const before = surdTermToLatex(t, true);
    const after = surdTermToLatex({ coeff: t.coeff * s.coeff, radicand: s.radicand }, true);
    steps.push(mStep("Simplify:", [before, `= ${after}`]));
  }
  return steps;
}

// One step PER radicand shared by 2+ of the given (already-simplified) terms —
// the coefficient-add "5√2 + 3√2 -> (5+3)√2 -> 8√2" a folded "Collect the
// like surds" step currently skips past. Radicand===1 groups (plain numbers)
// get "Add the numbers" instead, with no bracketed-coefficient middle
// fragment (there's no surd part to carry). Singleton groups (nothing to
// add) are skipped — same convention as individualSimplifySteps.
function collectGroupSteps(terms: SurdTerm[]): WorkingStep[] {
  const order: number[] = [];
  const groups = new Map<number, SurdTerm[]>();
  for (const t of terms) {
    if (!groups.has(t.radicand)) { groups.set(t.radicand, []); order.push(t.radicand); }
    groups.get(t.radicand)!.push(t);
  }
  const steps: WorkingStep[] = [];
  for (const radicand of order) {
    const group = groups.get(radicand)!;
    if (group.length < 2) continue;
    const sum = group.reduce((acc, t) => acc + t.coeff, 0);
    const isRational = radicand === 1;
    const before = surdExpressionToLatex(group);
    const after = surdTermToLatex({ coeff: sum, radicand }, true);
    if (isRational) {
      steps.push(mStep("Add the numbers:", [before, `= ${after}`]));
      continue;
    }
    const coeffChain = group.map((t, i) => (i === 0 ? `${t.coeff}` : t.coeff < 0 ? ` - ${-t.coeff}` : ` + ${t.coeff}`)).join("");
    steps.push(mStep("Add the coefficients of like surds:", [before, `= (${coeffChain})\\sqrt{${radicand}}`, `= ${after}`]));
  }
  return steps;
}

// Collect like surds: simplify every term first, then group and sum matching
// radicands. Explicitly handles the "these don't combine" case rather than
// leaving it to fall out silently — recognising when NOT to act is its own
// taught outcome.
//   brief    — jump straight to the collected result.
//   standard — show the pre-simplify pass (only if genuinely needed, one
//              combined step) then the collect pass as its own titled step.
//   full     — the same two moves, but each as its own taught step: one
//              "Simplify X" step per term that needs it, then one
//              "Add the coefficients"/"Add the numbers" step per radicand
//              group that has more than one term, ending with an explicit
//              "Write the collected expression" statement.
function collectLikeSurdsStepsRaw(terms: SurdTerm[], grain: Grain = "standard"): WorkingStep[] {
  const simplified = terms.map((t) => {
    const s = simplifySurd(t.radicand);
    return { coeff: t.coeff * s.coeff, radicand: s.radicand };
  });
  const neededPreSimplify = simplified.some((t, i) => t.radicand !== terms[i].radicand);
  const distinctRadicands = new Set(simplified.map((t) => t.radicand)).size;
  const collected = collectLikeSurds(terms);
  // Canonical order for every "tidied" display below — sorting never merges,
  // so it's safe whether or not a further collecting pass follows.
  const simplifiedSorted = sortSurdTerms(simplified);

  const steps: WorkingStep[] = [];
  if (grain === "full" && neededPreSimplify) {
    steps.push(...individualSimplifySteps(terms));
  } else if (neededPreSimplify && grain !== "brief") {
    steps.push(mStep("Simplify each surd first:", [
      surdExpressionToLatex(terms),
      `= ${surdExpressionToLatex(simplifiedSorted)}`,
    ]));
  }

  if (distinctRadicands === simplified.length) {
    // No two terms share a radicand — genuinely nothing to combine.
    steps.push(
      grain === "brief"
        ? step(surdExpressionToLatex(simplifiedSorted))
        : mStep("These are not like surds — they cannot be combined:", surdExpressionToLatex(simplifiedSorted)),
    );
    return steps;
  }

  if (grain === "full") {
    steps.push(...collectGroupSteps(simplifiedSorted));
    steps.push(mStep("Write the collected expression:", surdExpressionToLatex(collected)));
    return steps;
  }

  steps.push(
    grain === "brief"
      ? step([surdExpressionToLatex(simplifiedSorted), `= ${surdExpressionToLatex(collected)}`])
      : mStep("Collect the like surds:", [surdExpressionToLatex(simplifiedSorted), `= ${surdExpressionToLatex(collected)}`]),
  );
  return steps;
}

// Expand brackets (surd-flavoured): multiply every term in the first bracket
// by every term in the second (a single-term "bracket" covers plain
// distribution). Detects the difference-of-two-squares shape as a named
// special case, and otherwise chains "expand -> simplify any surds produced
// -> collect like terms", emitting only the sub-steps a given pair of
// brackets actually needs.
//   brief    — jump straight to the fully expanded, collected result.
//   standard — the expand / simplify / collect chain, each phase folded into
//              one step, only showing the phases a given question needs.
//   full     — the same chain, but simplify and collect are broken into one
//              step per term/group (see individualSimplifySteps/
//              collectGroupSteps above) rather than one folded step per
//              phase; a monomial×monomial multiply additionally separates
//              "multiply the coefficients" from "multiply under the root";
//              the difference-of-two-squares case separates "evaluate each
//              square" from "subtract".
// `writeFinalAnswer` forwards to the monomial×monomial branch's nested
// simplifySurdSteps call (see that function's own doc) — leave it true for a
// standalone call (e.g. Multiply/Divide), pass false when this itself is a
// sub-step inside a larger chain (rationaliseDenominatorSteps passes false at
// both its call sites) so its own inner "Write the final answer:" doesn't
// collide with the outer chain's real one.
function expandSurdBracketsStepsRaw(a: SurdTerm[], b: SurdTerm[], grain: Grain = "standard", writeFinalAnswer: boolean = true): WorkingStep[] {
  const bracketA = bracketedLatex(a);
  const bracketB = bracketedLatex(b);
  const label = a.length === 1 ? "Multiply each term in the bracket by the term outside:" : "Multiply each term in the first bracket by each term in the second:";
  // Two bare terms (no bracket on either side) need an explicit "\times" —
  // juxtaposition only reads as multiplication once at least one side is
  // itself a bracket (a coefficient against a bracket, or bracket×bracket).
  const joined = a.length === 1 && b.length === 1 ? `${bracketA} \\times ${bracketB}` : `${bracketA}${bracketB}`;

  if (a.length === 2 && b.length === 2 && isConjugatePair(a as [SurdTerm, SurdTerm], b as [SurdTerm, SurdTerm])) {
    const [p, q] = a;
    const pSqLatex = p.radicand === 1 ? `${Math.abs(p.coeff)}^2` : `(\\sqrt{${p.radicand}})^2`;
    const qSqLatex = q.radicand === 1 ? `${Math.abs(q.coeff)}^2` : `(\\sqrt{${q.radicand}})^2`;
    const pVal = p.coeff * p.coeff * p.radicand;
    const qVal = q.coeff * q.coeff * q.radicand;
    const chain = [joined, `= ${pSqLatex} - ${qSqLatex}`, `= ${pVal} - ${qVal}`, `= ${pVal - qVal}`];
    if (grain === "brief") return [step([chain[0], chain[chain.length - 1]])];
    if (grain === "full") {
      return [
        mStep("Multiply using the difference of two squares:", [joined, `= ${pSqLatex} - ${qSqLatex}`]),
        mStep("Evaluate each square:", [`${pSqLatex} - ${qSqLatex}`, `= ${pVal} - ${qVal}`]),
        mStep("Subtract:", [`${pVal} - ${qVal}`, `= ${pVal - qVal}`]),
      ];
    }
    return [mStep("Multiply using the difference of two squares:", chain)];
  }

  // Monomial × monomial, full grain: the one shape a folded FOIL line has no
  // real "expand" move to show (there's only ever one cross product) — the
  // genuinely separate moves here are multiplying the coefficients and
  // multiplying the radicands, THEN simplifying if the result needs it.
  // Delegates the simplify to simplifySurdSteps rather than re-deriving it.
  if (a.length === 1 && b.length === 1 && grain === "full") {
    const ta = a[0], tb = b[0];
    const coeffProduct = ta.coeff * tb.coeff;
    const radicandProduct = ta.radicand * tb.radicand;
    const steps: WorkingStep[] = [];
    if (Math.abs(ta.coeff) !== 1 || Math.abs(tb.coeff) !== 1) {
      steps.push(mStep("Multiply the coefficients:", [`${ta.coeff} \\times ${tb.coeff}`, `= ${coeffProduct}`]));
    }
    steps.push(mStep("Multiply the numbers under the root:", [`${ta.radicand} \\times ${tb.radicand}`, `= ${radicandProduct}`]));
    const s = simplifySurd(radicandProduct);
    if (s.coeff === 1) {
      steps.push(mStep("Combine:", surdTermToLatex({ coeff: coeffProduct, radicand: radicandProduct }, true)));
    } else {
      steps.push(...simplifySurdSteps(radicandProduct, coeffProduct, "full", writeFinalAnswer));
    }
    return steps;
  }

  // Raw (UNsimplified) products — the "simplify any surds produced" step
  // below is only meaningful if this line hasn't already extracted square
  // factors out from under it.
  const rawProducts: SurdTerm[] = [];
  for (const ta of a) for (const tb of b) rawProducts.push(multiplyTermsRaw(ta, tb));
  const finalCollected = collectLikeSurds(rawProducts);

  if (grain === "brief") {
    return [step([joined, `= ${surdExpressionToLatex(finalCollected)}`])];
  }

  // Decide up front whether the raw FOIL line will be the TERMINAL state
  // (nothing left to simplify or collect) — if so it must already be in
  // canonical order, since it then has to read exactly as the final answer
  // does. Otherwise keep genuine FOIL order: seeing cross terms in the order
  // they were produced, not yet tidied, is what makes the next step's
  // simplifying/collecting legible as an action rather than a fait accompli.
  const simplifiedCurrent = rawProducts.map((t) => {
    const s = simplifySurd(t.radicand);
    return { coeff: t.coeff * s.coeff, radicand: s.radicand };
  });
  const neededSimplify = simplifiedCurrent.some((t, i) => t.radicand !== rawProducts[i].radicand);
  const neededCollect = collectLikeSurds(neededSimplify ? simplifiedCurrent : rawProducts).length < rawProducts.length;
  const isTerminal = !neededSimplify && !neededCollect;

  // Show each product as a multiplication first, so the answer line is never a jump.
  const absTerm = (t: SurdTerm) => surdTermToLatex({ coeff: Math.abs(t.coeff), radicand: t.radicand }, true);
  const multiplications = a.flatMap((ta) => b.map((tb) => ({ neg: ta.coeff * tb.coeff < 0, text: `${absTerm(ta)} \\times ${absTerm(tb)}` })))
    .map((m, i) => (i === 0 ? (m.neg ? `-${m.text}` : m.text) : `${m.neg ? " - " : " + "}${m.text}`)).join("");
  const steps: WorkingStep[] = [mStep(label, [
    joined,
    `= ${multiplications}`,
    `= ${surdExpressionToLatex(isTerminal ? sortSurdTerms(rawProducts) : rawProducts)}`,
  ])];

  if (grain === "full") {
    const individualSteps = individualSimplifySteps(rawProducts);
    steps.push(...individualSteps);
    const current = neededSimplify ? sortSurdTerms(simplifiedCurrent) : rawProducts;
    const groupSteps = collectGroupSteps(current);
    steps.push(...groupSteps);
    if (individualSteps.length > 0 || groupSteps.length > 0) {
      steps.push(mStep("Write the expanded and collected expression:", surdExpressionToLatex(finalCollected)));
    }
    return steps;
  }

  let current = rawProducts;
  if (neededSimplify) {
    // Canonical order for the "tidied" side — matters most when this is the
    // LAST step (no collect step follows), since it must then read exactly
    // as the final answer does.
    const simplifiedSorted = sortSurdTerms(simplifiedCurrent);
    steps.push(mStep("Simplify any surds produced:", [surdExpressionToLatex(current), `= ${surdExpressionToLatex(simplifiedSorted)}`]));
    current = simplifiedSorted;
  }

  const collected = collectLikeSurds(current);
  if (collected.length < current.length) {
    steps.push(mStep("Collect like terms:", [surdExpressionToLatex(current), `= ${surdExpressionToLatex(collected)}`]));
  }

  return steps;
}

// Rationalise the denominator: multiply top and bottom by whatever makes the
// denominator rational (the surd itself for a monomial denominator, its
// conjugate for a binomial one), then simplify. Composes the other three
// techniques rather than re-deriving them: the denominator's simplify-first
// pass calls simplifySurdSteps, and both "the denominator becomes rational"
// and "multiply out the numerator" call expandSurdBracketsSteps (the former
// always hits its difference-of-squares branch for a binomial denominator,
// since the multiplier is constructed as the exact conjugate; a monomial
// denominator hits its monomial×monomial branch instead).
//   brief    — jump straight to the final rationalised fraction.
//   standard — simplify the denominator first only if it needs it, multiply
//              top & bottom, show the denominator becoming rational as one
//              folded step, expand the numerator (if not a single term) as
//              one folded step.
//   full     — the same shape, but the denominator-becomes-rational and
//              numerator-multiply steps are each expanded via
//              expandSurdBracketsSteps("full") instead of folded into one
//              step — see that technique's own full-grain behaviour.
function rationaliseDenominatorStepsRaw(numerator: SurdTerm[], denominator: SurdTerm[], grain: Grain = "standard"): WorkingStep[] {
  let denom = denominator;
  const steps: WorkingStep[] = [];

  if (denom.length === 1 && denom[0].coeff === 1) {
    const s = simplifySurd(denom[0].radicand);
    if (s.coeff !== 1) {
      if (grain !== "brief") {
        steps.push(...simplifySurdSteps(denom[0].radicand, 1, "brief"));
      }
      denom = [{ coeff: s.coeff, radicand: s.radicand }];
      if (grain !== "brief") {
        steps.push(mStep("Rewrite the fraction:", rawFractionToLatex(numerator, denom)));
      }
    }
  }

  const isBinomial = denom.length === 2;
  const multiplier: SurdTerm[] = isBinomial ? [denom[0], conjugateOf(denom[1])] : denom;
  const multiplierLatex = bracketedLatex(multiplier);

  const newNumerator = multiplyExpressions(numerator, multiplier);
  const denomValue = isBinomial
    ? differenceOfSquaresValue(denom[0], denom[1])
    : denom[0].coeff * denom[0].coeff * denom[0].radicand;
  // The single source of truth for the answer — computed the same way
  // regardless of grain, so the shown working always lands on it exactly.
  const finalFraction = rationaliseDenominator(numerator, denom);

  if (grain === "brief") {
    steps.push(step([rawFractionToLatex(numerator, denom), `= ${fractionToLatex(finalFraction)}`]));
    return steps;
  }

  steps.push(mStep(
    isBinomial ? "Multiply top and bottom by the conjugate:" : "Multiply top and bottom by the surd in the denominator:",
    `${rawFractionToLatex(numerator, denom)} \\times \\dfrac{${multiplierLatex}}{${multiplierLatex}}`,
  ));

  // The denominator becoming rational is exactly `expandSurdBracketsSteps(denom,
  // multiplier)` for a binomial — always the conjugate/difference-of-squares
  // branch, since `multiplier` IS denom's conjugate by construction. A
  // monomial "multiplies by itself" instead — standard keeps that folded
  // into one step (unchanged); full delegates to expandSurdBracketsSteps too,
  // which for a×a hits the monomial×monomial branch.
  if (isBinomial) {
    steps.push(...expandSurdBracketsSteps(denom, multiplier, grain, false));
  } else if (grain === "full") {
    steps.push(...expandSurdBracketsSteps(denom, multiplier, "full", false));
  } else {
    steps.push(mStep("The denominator becomes rational:", [
      `${multiplierLatex} \\times ${multiplierLatex}`,
      `= ${denomValue}`,
    ]));
  }

  // Skip only when the numerator is a bare, literal "1" over a monomial
  // denominator — multiplying by 1 has nothing worth showing. Any other
  // numerator (a coefficient, a binomial, or both) gets its own step so the
  // chain doesn't jump straight from "denominator becomes rational" to an
  // answer that assumes an unshown multiplication. Full grain delegates this
  // multiply to expandSurdBracketsSteps too, for the same per-term/per-group
  // breakdown as everywhere else; standard keeps its single folded step.
  const numeratorIsBareOne = numerator.length === 1 && numerator[0].coeff === 1 && numerator[0].radicand === 1;
  if (!numeratorIsBareOne) {
    if (grain === "full") {
      steps.push(...expandSurdBracketsSteps(numerator, multiplier, "full", false));
    } else {
      steps.push(mStep("Multiply out the numerator:", [
        `${bracketedLatex(numerator)} \\times ${multiplierLatex}`,
        `= ${surdExpressionToLatex(newNumerator)}`,
      ]));
    }
  }

  // House style: the denominator is always left positive. A binomial
  // conjugate can easily land negative (e.g. 5^2 - (2\sqrt{7})^2 = -3) —
  // flip both signs rather than ship an answer with a negative denominator.
  let signedNumerator = newNumerator;
  let signedDenomValue = denomValue;
  if (denomValue < 0) {
    signedNumerator = newNumerator.map((t) => ({ ...t, coeff: -t.coeff }));
    signedDenomValue = -denomValue;
    steps.push(mStep("Make the denominator positive:", [
      `\\dfrac{${surdExpressionToLatex(newNumerator)}}{${denomValue}}`,
      `= \\dfrac{${surdExpressionToLatex(signedNumerator)}}{${signedDenomValue}}`,
    ]));
  }

  // The fraction may still share a common factor (e.g. 6/√3 rationalises to
  // 6√3/3, which reduces to 2√3) — show that reduction rather than jumping
  // straight to an already-simplified final answer with no step to justify it.
  const preReduceLatex = fractionToLatex({ numerator: signedNumerator, denominator: signedDenomValue });
  const finalLatex = fractionToLatex(finalFraction);
  if (preReduceLatex !== finalLatex) {
    steps.push(mStep("Simplify the fraction:", [preReduceLatex, `= ${finalLatex}`]));
  }

  steps.push(mStep("Write the final answer:", finalLatex));
  return steps;
}

// Closing "Write the …" steps are dropped when the step before them already reached that value (the shell shows the answer).
export const simplifySurdSteps = (...a: Parameters<typeof simplifySurdStepsRaw>) => dropRepeatedAnswer(simplifySurdStepsRaw(...a));
export const collectLikeSurdsSteps = (...a: Parameters<typeof collectLikeSurdsStepsRaw>) => dropRepeatedAnswer(collectLikeSurdsStepsRaw(...a));
export const rationaliseDenominatorSteps = (...a: Parameters<typeof rationaliseDenominatorStepsRaw>) => dropRepeatedAnswer(rationaliseDenominatorStepsRaw(...a));
export const expandSurdBracketsSteps = (...a: Parameters<typeof expandSurdBracketsStepsRaw>) => dropRepeatedAnswer(expandSurdBracketsStepsRaw(...a));
