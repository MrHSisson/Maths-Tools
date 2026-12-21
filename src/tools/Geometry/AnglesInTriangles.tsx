import {TriangleDiagram} from "../../shared/geometry/TriangleDiagram";
import {placeTriangle,interiorAngleDeg,labelPos,type Pt,type AngleLabel,type AngleDrawing} from "../../shared/geometry/angles";
import {
  ToolShell, handleDiagramPrint,
  type ToolConfig, type DifficultyLevel, type AnyQuestion, type WorkingStep,
  mStep, tStep,
  withDiagramSteps, diagramStepVisual, diagramSplitQuestion,
  extras,
} from "../../shared";
import { applyAbout } from "../../shared";
import { ABOUT } from "./AnglesInTriangles.about";

// ─── TOOL CONFIG ──────────────────────────────────────────────────────────────
const TOOL_CONFIG: ToolConfig = {
  pageTitle: "Angles in a Triangle",
  tools: {
    anglesInTriangle: {
      name: "Angles in a Triangle",
      variables: [], dropdown: null,
      difficultySettings: {
        level1: {
          dropdown: {
            key: "rightAngle", tab: "numbers", label: "Right Angle",
            options: [
              { value: "none",       label: "No 90°",     },
              { value: "chance",     label: "Sometimes 90°", },
              { value: "guaranteed", label: "Always 90°", },
            ],
            defaultValue: "chance",
          },
          variables: [
            { key: "noMinAngle", tab: "numbers", label: "Allow angles below 20° ⚠ may reduce visibility", defaultValue: false },
          ],
        },
        level2: {
          dropdown: {
            key: "isoGiven", tab: "questions", label: "Given",
            options: [
              { value: "mixed", label: "Mixed" },
              { value: "apex",  label: "Give Apex" },
              { value: "base",  label: "Give Base" },
            ],
            defaultValue: "mixed",
          },
          variables: [
            { key: "noMinAngle", tab: "numbers", label: "Allow angles below 20° ⚠ may reduce visibility", defaultValue: false },
          ],
        },
        level3: {
          dropdown: {
            key: "type", tab: "questions", label: "Question Type",
            options: [
              { value: "mixed",         label: "Mixed" },
              { value: "splitTriangle", label: "Split Triangle" },
              { value: "exteriorAngle", label: "Exterior Angle" },
            ],
            defaultValue: "mixed",
          },
          variables: [
            { key: "noMinAngle", tab: "numbers", label: "Allow angles below 20° ⚠ may reduce visibility", defaultValue: false },
          ],
        },
      },
    },
  },
};

// ── Constants ─────────────────────────────────────────────────────────────────
function rnd(a: number, b: number) { return Math.floor(Math.random() * (b - a + 1)) + a; }

// ── Working, authored as entries ──────────────────────────────────────────────
// An entry is one labelled line (a reason + its centred equation) or a block of technique steps (the solving),
// with the angles it is about (`focus`, indices into `angles`) and an optional `id` other things can point at
// (a derived angle appears at the entry that finds it). `expandWorking` turns entries into WorkingSteps.
const DEG = "^\\circ";
/** Solve a·v + b = c in degrees: subtract / add on both sides, then divide both sides (the Techniques guide's linear equation). */
const solve = (a: number, b: number, c: number, v = "x"): WorkingStep[] => {
  const rhs = c - b, co = a === 1 ? "" : a === -1 ? "-" : `${a}`;
  const steps: WorkingStep[] = [];
  if (b !== 0) steps.push(mStep(b < 0 ? `Add ${-b}° to both sides` : `Subtract ${b}° from both sides`, [`${co}${v} = ${c}${DEG} ${b < 0 ? "+" : "-"} ${Math.abs(b)}${DEG}`, `= ${rhs}${DEG}`]));
  if (a !== 1) steps.push(mStep(`Divide both sides by ${a}`, [`${v} = \\dfrac{${rhs}${DEG}}{${a}}`, `= ${rhs / a}${DEG}`]));
  return steps;
};
type WorkEntry =
  | { label: string; math?: string | string[]; focus?: number[]; id?: string }
  | { steps: WorkingStep[]; focus?: number[]; id?: string };

const expandWorking = (entries: WorkEntry[]) => {
  const working: WorkingStep[] = [];
  const focus: (number[] | undefined)[] = [];
  const firstStep: Record<string, number> = {};
  for (const e of entries) {
    if (e.id) firstStep[e.id] = working.length;
    const steps = "steps" in e ? e.steps : [e.math !== undefined ? mStep(e.label, e.math) : tStep(e.label)];
    for (const s of steps) { working.push(s); focus.push(e.focus); }
  }
  return { working, focus, firstStep };
};

interface TriQuestion extends AngleDrawing {
  level: string;
  working: WorkEntry[];
  id: number;
  questionType?: "splitTriangle" | "exteriorAngle";
}

// ─── QUESTION GENERATION ──────────────────────────────────────────────────────
const CX = 200, CY = 195, SCALE = 230;

function buildLevel1(vars: Record<string, unknown>): TriQuestion {
  const rightAngle = (vars.rightAngle as string) ?? "chance";
  const minAngle = vars.noMinAngle === true ? 5 : 20;
  let a0: number, a1: number, a2: number;
  do {
    if (rightAngle === "guaranteed") {
      // One angle is always 90 — pick which vertex randomly
      const idx = rnd(0, 2);
      const others = [rnd(minAngle, 89 - minAngle), 0];
      others[1] = 90 - others[0];
      if (others[1] < minAngle) { a0 = 0; a1 = 0; a2 = 0; continue; }
      const trio = [90, others[0], others[1]];
      a0 = trio[idx % 3]; a1 = trio[(idx + 1) % 3]; a2 = trio[(idx + 2) % 3];
    } else {
      const includeRight = rightAngle === "chance" && rnd(0, 5) === 0;
      a0 = includeRight ? 90 : rnd(minAngle, 110);
      a1 = rnd(minAngle, 170 - a0 - minAngle);
      a2 = 180 - a0 - a1;
    }
  } while (a2 < minAngle || a2 > 140);
  const rot = rnd(0, 359);
  const [v0, v1, v2] = placeTriangle(a0, a1, a2, CX, CY, SCALE, rot);
  const vals = [a0, a1, a2], verts = [v0, v1, v2];
  // Never ask for the right angle — pick unknown from non-90 angles only
  const eligible = [0, 1, 2].filter(i => vals[i] !== 90);
  const unknownIdx = eligible[rnd(0, eligible.length - 1)];
  const angles: AngleLabel[] = [0, 1, 2].map(i => {
    const va = verts[(i + 2) % 3], vb = verts[i], vc = verts[(i + 1) % 3];
    return { label: i === unknownIdx ? "x" : `${vals[i]}°`, isUnknown: i === unknownIdx, value: vals[i], pos: labelPos(va, vb, vc, 40), arcVertex: vb, arcFrom: va, arcTo: vc, showRightAngleSquare: vals[i] === 90 };
  });
  const given = vals.filter((_, i) => i !== unknownIdx);
  const givenIdx = [0, 1, 2].filter(i => i !== unknownIdx);
  const knownSum = given.reduce((s, v) => s + v, 0);
  return {
    level: "level1", edges: [[v0, v1], [v1, v2], [v2, v0]], angles,
    answer: `x = ${vals[unknownIdx]}°`,
    working: [
      { label: "Angles in a triangle add up to 180°", math: `${given.join(`${DEG} + `)}${DEG} + x = 180${DEG}`, focus: [0, 1, 2] },
      { label: "Add the known angles", math: `${knownSum}${DEG} + x = 180${DEG}`, focus: givenIdx },
      { steps: solve(1, knownSum, 180), focus: [unknownIdx] },
    ],
    id: Math.floor(Math.random() * 1_000_000),
  };
}

function buildLevel2(vars: Record<string, unknown>): TriQuestion {
  const isoGiven = (vars.isoGiven as string) ?? "mixed";
  const minAngle = vars.noMinAngle === true ? 5 : 20;
  let apex: number, base: number;
  do { apex = rnd(minAngle, 180 - minAngle * 2); base = (180 - apex) / 2; } while (!Number.isInteger(base) || base < minAngle);
  const rot = rnd(0, 359);
  const [v0, v1, v2] = placeTriangle(base, base, apex, CX, CY, SCALE, rot);
  let giveApex: boolean;
  if (isoGiven === "apex") giveApex = true;
  else if (isoGiven === "base") giveApex = false;
  else giveApex = rnd(0, 1) === 0;
  const angles: AngleLabel[] = [
    { label: giveApex ? "x" : `${base}°`, isUnknown: giveApex,  hideLabel: !giveApex, showAtId: giveApex ? undefined : "otherBase", value: base, pos: labelPos(v2, v0, v1, 40), arcVertex: v0, arcFrom: v2, arcTo: v1 },
    { label: giveApex ? "x" : `${base}°`, isUnknown: giveApex,  hideLabel: giveApex,  showAtStep: giveApex ? 0 : undefined, value: base, pos: labelPos(v2, v1, v0, 40), arcVertex: v1, arcFrom: v0, arcTo: v2 },
    { label: giveApex ? `${apex}°` : "x", isUnknown: !giveApex, value: apex, pos: labelPos(v0, v2, v1, 40), arcVertex: v2, arcFrom: v0, arcTo: v1 },
  ];
  const working: WorkEntry[] = giveApex ? [
    { label: "Isosceles triangle: the two base angles are equal, and the angles add up to 180°", math: `x + x + ${apex}${DEG} = 180${DEG}`, focus: [0, 1, 2] },
    { label: "Collect the x terms", math: `2x + ${apex}${DEG} = 180${DEG}`, focus: [0, 1] },
    { steps: solve(2, apex, 180), focus: [0, 1] },
  ] : [
    { label: `Isosceles triangle: the two base angles are equal, so the other base angle is also ${base}°`, focus: [0, 1], id: "otherBase" },
    { label: "Angles in a triangle add up to 180°", math: `x + ${base}${DEG} + ${base}${DEG} = 180${DEG}`, focus: [0, 1, 2] },
    { label: "Add the known angles", math: `x + ${2 * base}${DEG} = 180${DEG}`, focus: [0, 1] },
    { steps: solve(1, 2 * base, 180), focus: [2] },
  ];
  return { level: "level2", edges: [[v0, v1], [v1, v2], [v2, v0]], isoTickEdges: [[v0, v2], [v1, v2]], angles, answer: giveApex ? `x = ${base}°` : `x = ${apex}°`, working, id: Math.floor(Math.random() * 1_000_000) };
}

function buildSplitTriangle(vars: Record<string, unknown>): TriQuestion {
  const minAngle = vars.noMinAngle === true ? 5 : 20;
  let angB: number, angC: number, angA: number;
  do { angB = rnd(minAngle, 85); angC = rnd(minAngle, 85); angA = 180 - angB - angC; } while (angA < minAngle || angA > 110);
  const rot = rnd(-15, 15);
  const [B, C, A] = placeTriangle(angB, angC, angA, CX, CY, SCALE * 0.88, rot);
  const t = 0.3 + Math.random() * 0.4;
  const D: Pt = { x: B.x + t * (C.x - B.x), y: B.y + t * (C.y - B.y) };
  const angABD = Math.round(interiorAngleDeg(A, B, D));
  const angBDA = Math.round(interiorAngleDeg(B, D, A));
  const angDAB = 180 - angABD - angBDA;
  const angACD = Math.round(interiorAngleDeg(A, C, D));
  const angCDA = 180 - angBDA;
  const angDAC = 180 - angACD - angCDA;
  const bx = C.x - B.x, by = C.y - B.y;
  const blen = Math.sqrt(bx * bx + by * by);
  const extB: Pt = { x: B.x - (bx / blen) * 40, y: B.y - (by / blen) * 40 };
  const extC: Pt = { x: C.x + (bx / blen) * 40, y: C.y + (by / blen) * 40 };
  const variant = rnd(0, 1);
  if (variant === 0) {
    const xInLeft = rnd(0, 1) === 0;
    const leftCandidates = [0, 2, 4], rightCandidates = [1, 3, 5];
    type SA = { val: number; vertex: Pt; from: Pt; to: Pt };
    const subAngles: SA[] = [
      { val: angABD, vertex: B, from: A, to: D }, { val: angACD, vertex: C, from: D, to: A },
      { val: angDAB, vertex: A, from: B, to: D }, { val: angDAC, vertex: A, from: D, to: C },
      { val: angBDA, vertex: D, from: A, to: B }, { val: angCDA, vertex: D, from: C, to: A },
    ];
    const xTri = xInLeft ? leftCandidates : rightCandidates;
    const helperTri = xInLeft ? rightCandidates : leftCandidates;
    const dInXTri = xInLeft ? 4 : 5;
    const helperNonD = helperTri.filter(i => i !== (xInLeft ? 5 : 4));
    const hK1Idx = helperNonD[0], hK2Idx = helperNonD[1];
    const hK1 = subAngles[hK1Idx].val, hK2 = subAngles[hK2Idx].val;
    const xTriNonD = xTri.filter(i => i !== dInXTri);
    const xIdx = xTriNonD[rnd(0, 1)];
    const thirdXTriIdx = xTriNonD.find(i => i !== xIdx)!;
    const thirdXTriVal = subAngles[thirdXTriIdx].val;
    const xVal = subAngles[xIdx].val;
    const shownIndices = new Set([hK1Idx, hK2Idx, thirdXTriIdx]);
    const angles: AngleLabel[] = subAngles.map((sa, i) => {
      const isX = i === xIdx, isShown = shownIndices.has(i) || isX;
      if (!isShown) return null as any;
      return { label: isX ? "x" : `${sa.val}°`, isUnknown: isX, value: sa.val, pos: labelPos(sa.from, sa.vertex, sa.to, 40), arcVertex: sa.vertex, arcFrom: sa.from, arcTo: sa.to };
    }).filter(Boolean);
    const shownSorted = subAngles.map((_, i) => i).filter(i => shownIndices.has(i) || i === xIdx);
    const ai = (sub: number) => shownSorted.indexOf(sub);   // index of a sub-angle within `angles`
    const dHelperSub = subAngles[xInLeft ? 5 : 4], dBridgeSub = subAngles[xInLeft ? 4 : 5];   // ∠D in the helper triangle / in x's triangle
    const nShown = angles.length;
    const helperFocus = [ai(hK1Idx), ai(hK2Idx)];
    const dHelperIdx = nShown, dBridgeIdx = nShown + 1;
    const xFocus = [ai(thirdXTriIdx), dBridgeIdx, ai(xIdx)];
    const dFoundVal = 180 - hK1 - hK2, dBridgeVal = 180 - dFoundVal;
    const derived: AngleLabel[] = [
      { label: `${dFoundVal}°`, isUnknown: false, value: dFoundVal, appearsAtId: "d1", pos: labelPos(dHelperSub.from, dHelperSub.vertex, dHelperSub.to, 40), arcVertex: dHelperSub.vertex, arcFrom: dHelperSub.from, arcTo: dHelperSub.to },
      { label: `${dBridgeVal}°`, isUnknown: false, value: dBridgeVal, appearsAtId: "d2", pos: labelPos(dBridgeSub.from, dBridgeSub.vertex, dBridgeSub.to, 40), arcVertex: dBridgeSub.vertex, arcFrom: dBridgeSub.from, arcTo: dBridgeSub.to },
    ];
    return {
      level: "level3", questionType: "splitTriangle", edges: [[B, A], [A, C], [B, D], [D, C], [A, D]], angles: [...angles, ...derived], answer: `x = ${xVal}°`,
      working: [
        { label: "Angles in a triangle add up to 180°", math: `${hK1}${DEG} + ${hK2}${DEG} + \\angle D_1 = 180${DEG}`, focus: helperFocus },
        { label: "Add the known angles", math: `${hK1 + hK2}${DEG} + \\angle D_1 = 180${DEG}`, focus: helperFocus },
        { steps: solve(1, hK1 + hK2, 180, "\\angle D_1"), focus: [...helperFocus, dHelperIdx], id: "d1" },
        { label: "Angles on a straight line add up to 180°", math: `${dFoundVal}${DEG} + \\angle D_2 = 180${DEG}`, focus: [dHelperIdx, dBridgeIdx] },
        { steps: solve(1, dFoundVal, 180, "\\angle D_2"), focus: [dHelperIdx, dBridgeIdx], id: "d2" },
        { label: "Angles in a triangle add up to 180°", math: `${thirdXTriVal}${DEG} + ${dBridgeVal}${DEG} + x = 180${DEG}`, focus: xFocus },
        { label: "Add the known angles", math: `${thirdXTriVal + dBridgeVal}${DEG} + x = 180${DEG}`, focus: xFocus },
        { steps: solve(1, thirdXTriVal + dBridgeVal, 180), focus: [ai(xIdx)] },
      ],
      id: Math.floor(Math.random() * 1_000_000),
    };
  }
  const useLeft = rnd(0, 1) === 0;
  const k1 = useLeft ? angABD : angACD, k2 = useLeft ? angDAB : angDAC;
  const dInterior = useLeft ? angBDA : angCDA, xVal = 180 - dInterior;
  const xArcFrom = useLeft ? A : extB, xArcTo = useLeft ? extC : A;
  const k1Vertex = useLeft ? B : C, k1From = useLeft ? A : D, k1To = useLeft ? D : A;
  const k2From = useLeft ? B : D, k2To = useLeft ? D : C;
  const angles: AngleLabel[] = [
    { label: `${k1}°`, isUnknown: false, value: k1, pos: labelPos(k1From, k1Vertex, k1To, 40), arcVertex: k1Vertex, arcFrom: k1From, arcTo: k1To },
    { label: `${k2}°`, isUnknown: false, value: k2, pos: labelPos(k2From, A, k2To, 40), arcVertex: A, arcFrom: k2From, arcTo: k2To },
    { label: "x", isUnknown: true, value: xVal, pos: labelPos(xArcFrom, D, xArcTo, 40), arcVertex: D, arcFrom: xArcFrom, arcTo: xArcTo },
    // the interior angle at D, found at the third step (it and x make a straight line)
    { label: `${dInterior}°`, isUnknown: false, value: dInterior, appearsAtId: "dInt", pos: labelPos(A, D, useLeft ? B : C, 40), arcVertex: D, arcFrom: A, arcTo: useLeft ? B : C },
  ];
  return {
    level: "level3", questionType: "splitTriangle", edges: [[B, A], [A, C], [B, D], [D, C], [A, D]], straightLineExt: { from: extB, to: extC }, angles, answer: `x = ${xVal}°`,
    working: [
      { label: "Angles in a triangle add up to 180°", math: `${k1}${DEG} + ${k2}${DEG} + \\angle D = 180${DEG}`, focus: [0, 1] },
      { label: "Add the known angles", math: `${k1 + k2}${DEG} + \\angle D = 180${DEG}`, focus: [0, 1] },
      { steps: solve(1, k1 + k2, 180, "\\angle D"), focus: [0, 1, 3], id: "dInt" },
      { label: "Angles on a straight line add up to 180°", math: `x + ${dInterior}${DEG} = 180${DEG}`, focus: [2, 3] },
      { steps: solve(1, dInterior, 180), focus: [2] },
    ],
    id: Math.floor(Math.random() * 1_000_000),
  };
}

function buildExteriorAngle(vars: Record<string, unknown>): TriQuestion {
  const minAngle = vars.noMinAngle === true ? 5 : 20;
  let a0: number, a1: number, a2: number;
  do { a0 = rnd(minAngle, 95); a1 = rnd(minAngle, 95); a2 = 180 - a0 - a1; } while (a2 < minAngle || a2 > 115);
  const rot = rnd(-10, 10);
  const [v0, v1, v2] = placeTriangle(a0, a1, a2, CX, CY, SCALE * 0.82, rot);
  const extendRight = rnd(0, 1) === 0;
  const dx = v1.x - v0.x, dy = v1.y - v0.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  const perpX = -dy / len, perpY = dx / len;
  const askExterior = rnd(0, 1) === 0;
  if (extendRight) {
    const extPt: Pt  = { x: v1.x + (dx / len) * 80, y: v1.y + (dy / len) * 80 };
    const leftPt: Pt = { x: v0.x - (dx / len) * 25, y: v0.y - (dy / len) * 25 };
    const extAngle = 180 - a1;
    if (askExterior) {
      return {
        level: "level3", questionType: "exteriorAngle", edges: [[v0, v1], [v1, v2], [v2, v0]], straightLineExt: { from: leftPt, to: extPt },
        angles: [
          { label: `${a0}°`, isUnknown: false, value: a0, pos: labelPos(v2, v0, v1, 40), arcVertex: v0, arcFrom: v2, arcTo: v1 },
          { label: `${a2}°`, isUnknown: false, value: a2, pos: labelPos(v0, v2, v1, 40), arcVertex: v2, arcFrom: v0, arcTo: v1 },
          { label: "x", isUnknown: true, value: extAngle, pos: labelPos(v2, v1, extPt, 40), arcVertex: v1, arcFrom: v2, arcTo: extPt },
        ],
        answer: `x = ${extAngle}°`,
        working: [{ label: "The exterior angle equals the sum of the two non-adjacent interior angles", math: [`x = ${a0}${DEG} + ${a2}${DEG}`, `= ${extAngle}${DEG}`], focus: [0, 1, 2] }],
        id: Math.floor(Math.random() * 1_000_000),
      };
    }
    const extLabelPos: Pt = { x: v1.x + (dx / len) * 42 + perpX * 22, y: v1.y + (dy / len) * 42 + perpY * 22 };
    const intB = 180 - extAngle;
    return {
      level: "level3", questionType: "exteriorAngle", edges: [[v0, v1], [v1, v2], [v2, v0]], straightLineExt: { from: leftPt, to: extPt },
      angles: [
        { label: `${a0}°`, isUnknown: false, value: a0, pos: labelPos(v2, v0, v1, 40), arcVertex: v0, arcFrom: v2, arcTo: v1 },
        { label: `${extAngle}°`, isUnknown: false, value: extAngle, pos: extLabelPos, arcVertex: v1, arcFrom: extPt, arcTo: v2 },
        { label: "x", isUnknown: true, value: a2, pos: labelPos(v0, v2, v1, 40), arcVertex: v2, arcFrom: v0, arcTo: v1 },
        { label: `${intB}°`, isUnknown: false, value: intB, appearsAtId: "interior", pos: labelPos(v0, v1, v2, 40), arcVertex: v1, arcFrom: v0, arcTo: v2 },   // the interior angle, once found
      ],
      answer: `x = ${a2}°`,
      working: [
        { label: "Angles on a straight line add up to 180° — call the interior angle y", math: `y + ${extAngle}${DEG} = 180${DEG}`, focus: [1] },
        { steps: solve(1, extAngle, 180, "y"), focus: [1, 3], id: "interior" },
        { label: "Angles in a triangle add up to 180°", math: `${a0}${DEG} + ${intB}${DEG} + x = 180${DEG}`, focus: [0, 3, 2] },
        { label: "Add the known angles", math: `${a0 + intB}${DEG} + x = 180${DEG}`, focus: [0, 3] },
        { steps: solve(1, a0 + intB, 180), focus: [2] },
      ],
      id: Math.floor(Math.random() * 1_000_000),
    };
  }
  const extPt: Pt  = { x: v0.x - (dx / len) * 80, y: v0.y - (dy / len) * 80 };
  const leftPt: Pt = { x: v1.x + (dx / len) * 25, y: v1.y + (dy / len) * 25 };
  const extAngle = 180 - a0;
  if (askExterior) {
    return {
      level: "level3", questionType: "exteriorAngle", edges: [[v0, v1], [v1, v2], [v2, v0]], straightLineExt: { from: extPt, to: leftPt },
      angles: [
        { label: `${a1}°`, isUnknown: false, value: a1, pos: labelPos(v2, v1, v0, 40), arcVertex: v1, arcFrom: v2, arcTo: v0 },
        { label: `${a2}°`, isUnknown: false, value: a2, pos: labelPos(v0, v2, v1, 40), arcVertex: v2, arcFrom: v0, arcTo: v1 },
        { label: "x", isUnknown: true, value: extAngle, pos: labelPos(extPt, v0, v2, 40), arcVertex: v0, arcFrom: extPt, arcTo: v2 },
      ],
      answer: `x = ${extAngle}°`,
      working: [{ label: "The exterior angle equals the sum of the two non-adjacent interior angles", math: [`x = ${a1}${DEG} + ${a2}${DEG}`, `= ${extAngle}${DEG}`], focus: [0, 1, 2] }],
      id: Math.floor(Math.random() * 1_000_000),
    };
  }
  const extLabelPos: Pt = { x: v0.x - (dx / len) * 42 + perpX * 22, y: v0.y - (dy / len) * 42 + perpY * 22 };
  const intA = 180 - extAngle;
  return {
    level: "level3", questionType: "exteriorAngle", edges: [[v0, v1], [v1, v2], [v2, v0]], straightLineExt: { from: extPt, to: leftPt },
    angles: [
      { label: `${a1}°`, isUnknown: false, value: a1, pos: labelPos(v2, v1, v0, 40), arcVertex: v1, arcFrom: v2, arcTo: v0 },
      { label: `${extAngle}°`, isUnknown: false, value: extAngle, pos: extLabelPos, arcVertex: v0, arcFrom: extPt, arcTo: v2 },
      { label: "x", isUnknown: true, value: a2, pos: labelPos(v0, v2, v1, 40), arcVertex: v2, arcFrom: v0, arcTo: v1 },
      { label: `${intA}°`, isUnknown: false, value: intA, appearsAtId: "interior", pos: labelPos(v1, v0, v2, 40), arcVertex: v0, arcFrom: v1, arcTo: v2 },   // the interior angle, once found
    ],
    answer: `x = ${a2}°`,
    working: [
      { label: "Angles on a straight line add up to 180° — call the interior angle y", math: `y + ${extAngle}${DEG} = 180${DEG}`, focus: [1] },
      { steps: solve(1, extAngle, 180, "y"), focus: [1, 3], id: "interior" },
      { label: "Angles in a triangle add up to 180°", math: `${a1}${DEG} + ${intA}${DEG} + x = 180${DEG}`, focus: [0, 3, 2] },
      { label: "Add the known angles", math: `${a1 + intA}${DEG} + x = 180${DEG}`, focus: [0, 3] },
      { steps: solve(1, a1 + intA, 180), focus: [2] },
    ],
    id: Math.floor(Math.random() * 1_000_000),
  };
}

function buildLevel3(vars: Record<string, unknown>): TriQuestion {
  const t = (vars.type as string) ?? "mixed";
  if (t === "splitTriangle") return buildSplitTriangle(vars);
  if (t === "exteriorAngle") return buildExteriorAngle(vars);
  return rnd(0, 1) === 0 ? buildSplitTriangle(vars) : buildExteriorAngle(vars);
}

function generateQuestion(
  _tool: string,
  level: DifficultyLevel,
  variables: Record<string, boolean>,
  dropdownValue: string,
  _multiSelectValues?: Record<string, boolean>,
): AnyQuestion {
  const dd = dropdownValue || undefined;
  let q: TriQuestion;
  if (level === "level1") q = buildLevel1({ ...variables, rightAngle: dd ?? "chance" });
  else if (level === "level2") q = buildLevel2({ ...variables, isoGiven: dd ?? "mixed" });
  else q = buildLevel3({ ...variables, type: dd ?? "mixed" });
  const { working, focus, firstStep } = expandWorking(q.working);
  // Resolve "appears at the entry with this id" to a step index now the entries are expanded.
  const diagram: TriQuestion = {
    ...q,
    angles: q.angles.map(a => ({
      ...a,
      appearsAt: a.appearsAtId ? firstStep[a.appearsAtId] : a.appearsAt,
      showAtStep: a.showAtId ? firstStep[a.showAtId] : a.showAtStep,
    })),
  };
  return {
    kind: "simple",
    display: "Find x",
    answer: q.answer,
    working,
    key: `anglesInTriangle-${level}-${q.id}`,
    difficulty: level,
    _diagram: diagram,
    _stepFocus: focus,   // which angles each step is about (Worked Example picture)
  } as unknown as AnyQuestion;
}

// ─── RENDERER ─────────────────────────────────────────────────────────────────
const questionRenderer = (q: AnyQuestion, showAnswer: boolean, compact?: boolean, idx?: number): JSX.Element | null => {
  const d = extras(q)._diagram as TriQuestion | undefined;
  if (!d) return null;
  if (compact === true) {
    // Worksheet cell: a slightly landscape box keeps rows short so more fit on a
    // page; the square SVG letterboxes by height within it.
    return (
      <div style={{ width: "100%", aspectRatio: "1.4", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <TriangleDiagram q={d} showAnswer={showAnswer} small dataIndex={idx} fillBox />
      </div>
    );
  }
  const maxW = compact === undefined ? 340 : 500;
  const focus = extras(q)._focus as number[] | undefined;   // set per step by the split worked example
  const step = extras(q)._step as number | undefined;
  return (
    <div style={{ width: "100%", maxWidth: maxW, margin: "0 auto" }}>
      <TriangleDiagram q={d} showAnswer={showAnswer} small={false} dataIndex={idx} focus={focus} step={step} />
    </div>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
// Two-view Worked Example: the diagram moves into the picture slot beside the steps (see src/shared/diagramSplit.tsx).
const splitGenerate = withDiagramSteps(generateQuestion);
const splitQuestion = diagramSplitQuestion(questionRenderer);
const splitVisual = diagramStepVisual(questionRenderer);

export default function App() {
  return (
    <ToolShell
      config={TOOL_CONFIG}
      generateQuestion={splitGenerate}
      questionRenderer={splitQuestion}
      stepVisualRenderer={splitVisual}
      stepVisualKeepsWorking
      customPrintHandler={handleDiagramPrint}
      defaults={{ numColumns: 3, maxColumns: 4, hideFontControls: true, hideAnswerStep: true }}
    />
  );
}

applyAbout(TOOL_CONFIG, ABOUT);

export const __test = { TOOL_CONFIG, generateQuestion, levels: ["level1", "level2", "level3"] };
