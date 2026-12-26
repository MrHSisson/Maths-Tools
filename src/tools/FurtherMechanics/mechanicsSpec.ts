import { canvasPlan } from "../../shared/examCanvas/plan";
// AQA Further Mathematics Mechanics (MA–ME): the specification as data, for the Further Mechanics space.
// Source of truth for the wording: specs/exam/spec/aqa-mechanics.md (AQA 7367 v1.1 and AS 7366 v1.2).
// This file adds the AS/A2 split, the link back to the legacy AQA M1–M5 papers, and the resources found for each chapter.

import type { SpecChapter, SpecResource } from "../../shared/components/SpecLanding";

import { EXAM_CATEGORIES } from "../../shared/decision/dimExamBank";
import type { ExamPlan } from "../../shared/components/ExamPlanTab";

const P = "https://pmt.physicsandmathstutor.com/download/Maths/A-level/";
const enc = (path: string) => P + path.split("/").map(encodeURIComponent).join("/");
const aqaFm = (name: string): SpecResource => ({ label: name, from: "AQA Further", url: enc(`Further/Mechanics/AQA/Cheat-Sheets/${name}.pdf`) });
const m1 = (name: string): SpecResource => ({ label: name, from: "AQA legacy", url: enc(`M1/Topic-Qs/AQA/${name}.pdf`) });
const m2 = (name: string): SpecResource => ({ label: name, from: "AQA legacy", url: enc(`M2/Topic-Qs/AQA/${name}.pdf`) });
const edx = (mod: "M1" | "M3" | "M4", name: string): SpecResource => ({ label: name, from: "Edexcel legacy", url: enc(`${mod}/Topic-Qs/Edexcel-Set-1/${name}.pdf`) });

export const CHAPTERS: SpecChapter[] = [
  {
    id: "MA",
    name: "Dimensional analysis",
    tools: [],
    statements: [
      { ref: "MA1", text: "Finding dimensions of quantities; checking for dimensional consistency.", as: true, legacy: ["M3"], status: "supported", note: "AQA M3 papers open with dimensions questions." },
      { ref: "MA2", text: "Prediction of formulae; finding powers in potential formulae.", as: true, legacy: ["M3"], status: "supported", note: "e.g. the period of a pendulum predicted from its dimensions." },
    ],
    resources: [aqaFm("Dimensional Analysis")],
  },
  {
    id: "MB",
    name: "Momentum and collisions",
    tools: [],
    statements: [
      { ref: "MB1", text: "Conservation of momentum for linear motion and cases where velocities are given as one or two dimensional vectors (problems which require resolving).", as: true, a2Adds: "problems which require resolving", legacy: ["M1", "M3"], status: "supported", note: "M1 for straight-line collisions; M3 for two dimensions." },
      { ref: "MB2", text: "Coefficient of restitution and Newton's Experimental Law. Use in direct collisions and impacts with a fixed smooth surface. Problems which require resolving.", as: true, a2Adds: "problems which require resolving", legacy: ["M3"], status: "supported" },
      { ref: "MB3", text: "Impulse and its relation to momentum. Problems which require resolving.", formula: "Ft = mv − mu", as: true, a2Adds: "problems which require resolving (in one or two dimensions)", legacy: ["M3"], status: "revised", was: "M1 / M3", note: "Impulse questions are in the M3 papers; the M1 papers have none." },
      { ref: "MB4", text: "Impulse for variable forces. One dimension only.", formula: "I = ∫ F dt", as: true, legacy: ["M3"], status: "revised", was: "M2 / M4", note: "Found once, as a force on a ball during contact with a bat (M3). Thin evidence." },
    ],
    resources: [
      aqaFm("Momentum and Collisions I"), aqaFm("Momentum and Collisions II"),
      m1("M1 Momentum"),
      edx("M1", "M1 Collisions - Direct impact"), edx("M1", "M1 Collisions"),
    ],
  },
  {
    id: "MC",
    name: "Work, energy and power",
    tools: [],
    statements: [
      { ref: "MC1", text: "Work done by a force acting in the direction of motion or directly opposing the motion.", formula: "WD = Fd cos θ", as: true, a2Adds: "work done by a force at an angle, Fd cos θ", legacy: ["M2"], status: "supported" },
      { ref: "MC2", text: "Gravitational potential energy. Use in conservation of energy problems.", as: true, legacy: ["M2"], status: "supported" },
      { ref: "MC3", text: "Kinetic energy. Use in conservation of energy problems.", as: true, legacy: ["M2"], status: "supported" },
      { ref: "MC4", text: "Hooke's Law including using modulus of elasticity.", formula: "T = kx  or  T = (λ/l)x", as: true, legacy: ["M2"], status: "supported", note: "The most common legacy M2 topic." },
      { ref: "MC5", text: "Work done by a variable force. Use in conservation of energy problems.", formula: "WD = ∫ F dx", as: true, legacy: ["M2"], status: "revised", was: "M3 / M4", note: "M2 has 'show, by integration, that the work done in stretching the string is …'." },
      { ref: "MC6", text: "Elastic potential energy using modulus of elasticity. Use in conservation of energy problems.", formula: "EPE = kx²/2  and  EPE = λx²/2l", as: true, legacy: ["M2"], status: "revised", was: "M2 / M3" },
      { ref: "MC7", text: "Power.", formula: "P = Fv", as: true, a2Adds: "problems which require resolving", legacy: ["M2"], status: "supported", note: "Missing from the first map." },
    ],
    resources: [
      aqaFm("Work, Energy and Power I"), aqaFm("Work, Energy and Power II"),
      m2("M2 Energy, Work and Power"), m2("M2 Energy, Work and Power MS"),
      edx("M3", "M3 Work and energy - Elastic strings and springs"), edx("M3", "M3 Work and energy - Work done"),
      edx("M3", "M3 Work and energy - Conservation of energy"), edx("M3", "M3 Dynamics - Variable forces"),
    ],
  },
  {
    id: "MD",
    name: "Circular motion",
    tools: [],
    statements: [
      { ref: "MD1", text: "Motion of a particle moving in a circle with constant speed (knowledge of radians assumed).", as: true, legacy: ["M2"], status: "supported" },
      { ref: "MD2", text: "Understand the definition of angular speed. Use both radians and revolutions per unit time.", as: true, legacy: ["M2"], status: "supported" },
      { ref: "MD3", text: "Relationships between speed, angular speed, radius and acceleration.", formula: "v = rω,  a = rω²,  a = v²/r", as: true, legacy: ["M2"], status: "supported" },
      { ref: "MD4", text: "Use position, velocity and acceleration as vectors in the context of circular motion.", as: false, legacy: [], status: "unverified", note: "No legacy AQA paper was found using vectors for circular motion. New to this spec." },
      { ref: "MD5", text: "Conical pendulum, with one or two strings.", as: false, legacy: ["M2"], status: "supported" },
      { ref: "MD6", text: "Circular motion in a vertical plane. Includes conditions to complete vertical circles. Use of conservation of energy in this context.", as: false, legacy: ["M2"], status: "revised", was: "M4", note: "AQA M2 has particles moving in vertical circles." },
    ],
    resources: [
      aqaFm("Circular Motion I"), aqaFm("Circular Motion II"),
      m2("M2 Circular Motion"), m2("M2 Circular Motion MS"),
      edx("M3", "M3 Circular motion - Horizontal circles"), edx("M3", "M3 Circular motion - Vertical circles"), edx("M4", "M4 Circular motion - Vertical circles"),
    ],
  },
  {
    id: "ME",
    name: "Centres of mass and moments",
    tools: [],
    statements: [
      { ref: "ME1", text: "Centre of mass for a system of particles.", as: false, legacy: ["M2"], status: "supported" },
      { ref: "ME2", text: "Centre of mass for a composite body.", as: false, legacy: ["M2"], status: "supported" },
      { ref: "ME3", text: "Centre of mass of a lamina by integration.", as: false, legacy: ["M2"], status: "revised", was: "M4", note: "M2 has many solids and laminas (hemispheres, cones). That they are done by integration is not confirmed." },
      { ref: "ME4", text: "Centres of mass of bodies formed by rotating a region about the x-axis.", as: false, legacy: ["M2"], status: "revised", was: "M4", note: "As ME3." },
      { ref: "ME5", text: "Conditions for sliding and toppling. Problems including suspension and on an inclined plane.", as: false, legacy: ["M2"], status: "supported" },
      { ref: "ME6", text: "Determine the forces acting on a rigid body in equilibrium. Use of moments and couples.", as: false, legacy: ["M2"], status: "supported", note: "Ladders, hinged and suspended bodies." },
    ],
    resources: [
      aqaFm("Centre of Mass and Moments I"), aqaFm("Centre of Mass and Moments II"), aqaFm("Centre of Mass and Moments III"),
      aqaFm("Centre of Mass and Moments IV"), aqaFm("Centre of Mass and Moments V"), aqaFm("Centre of Mass and Moments VI"),
      m2("M2 Centre of Mass"), m2("M2 Centre of Mass MS"), m2("M2 Moments and Equilibrium"), m2("M2 Moments and Equilibrium MS"),
      edx("M3", "M3 Centres of Mass - Planar bodies"), edx("M3", "M3 Centres of Mass - Rigid bodies and composites"), edx("M3", "M3 Centres of Mass - Equilibrium problems"),
    ],
  },
];

/** Whole-qualification resources, not tied to one chapter. */
export const GENERAL_RESOURCES: SpecResource[] = [
  { label: "AQA M1 past papers, combined", from: "AQA legacy", url: enc("M1/Papers-AQA/Combined QP - M1 AQA.pdf") },
  { label: "AQA M2 past papers, combined", from: "AQA legacy", url: enc("M2/Papers-AQA/Combined QP - M2 AQA.pdf") },
  { label: "AQA M3 past papers, combined", from: "AQA legacy", url: enc("M3/Papers-AQA/Combined QP - M3 AQA.pdf") },
  { label: "Mechanics A-level formula sheet (AQA)", from: "AQA Further", url: enc("Further/Mechanics/AQA/Mechanics A-level Formula Sheet.pdf") },
  { label: "Mechanics AS formula sheet (AQA)", from: "AQA Further", url: enc("Further/Mechanics/AQA/Mechanics AS-level Formula Sheet.pdf") },
  { label: "PMT: Further Mechanics hub", from: "Other", url: "https://www.physicsandmathstutor.com/maths-revision/further-mechanics/" },
  { label: "PMT: M1 by topic", from: "Other", url: "https://www.physicsandmathstutor.com/a-level-maths-papers/m1-by-topic/" },
  { label: "PMT: M2 by topic", from: "Other", url: "https://www.physicsandmathstutor.com/a-level-maths-papers/m2-by-topic/" },
  { label: "PMT: M3 by topic (Edexcel)", from: "Other", url: "https://www.physicsandmathstutor.com/a-level-maths-papers/m3-by-topic/" },
  { label: "PMT: M4 by topic (Edexcel)", from: "Other", url: "https://www.physicsandmathstutor.com/a-level-maths-papers/m4-by-topic/" },
  { label: "Madasmaths: mechanics booklets", from: "Other", url: "https://madasmaths.com/archive_maths_booklets_mechanics.html" },
];

/** What the legacy check found, in plain words. Dated, because the evidence is what was on PMT that day. */
export const CHECK_NOTES = {
  date: "2026-11-06",
  method: "Read the AQA legacy M1, M2 and M3 combined past papers on PMT for the topics their questions use, and opened every link in the first (Gemini) map.",
  findings: [
    "M1, M2 and M3 are supported for most statements: MA in M3, straight-line momentum in M1, restitution and impulse in M3, and work, energy, power, Hooke's law, horizontal circles, centres of mass, toppling and equilibrium in M2.",
    "Moved from M4 to M2: vertical circles (MD6), work by a variable force (MC5) and centres of mass of laminas and solids (ME3, ME4). Moved to M3: impulse (MB3) and variable-force impulse (MB4).",
    "AQA M4 and M5 papers are not on PMT at the address used for M1–M3, so nothing assigned to M4 could be checked. PMT's M3 and M4 topic pages hold Edexcel questions only, so they are listed as Edexcel, not as AQA.",
    "Every topic-pack link in the first map was a dead address (they used 'Topic-QPs'; PMT's folder is 'Topic-Qs'), and PMT has no AQA M3 topic packs. The links here were each opened and work.",
    "MC7 (Power) was missing from the first map. MD1–MD4 were one card; MD4 (circular motion as vectors) has no legacy source found.",
    "The first map's weighting chart (10 / 55 / 20 / 15) was not derived from anything and is not reproduced.",
  ],
};

// ── The tools built for each chapter, and which of their sub-tools practise which statement ───────────────────────────────────────────────────
// The page reads each tool's name, address and whether it is live from the registry (FurtherMechanics.tsx), so none of that is typed here.
// Every sub-tool of a tool is placed at least once, and never twice under one statement (src/tests/mechanicsPairings.test.ts); one that serves two statements is listed under both.
export interface MechSubRef { tool: string; sub: string; label: string; /** a tool with a Skills / Exam style switch says which (Dimensional Analysis); others leave it out */ practice?: "skills" | "exam"; /** beyond AS: shown on the A2 row */ a2?: boolean }
const da = (sub: string, label: string, practice: "skills" | "exam" = "skills"): MechSubRef => ({ tool: "dimensional-analysis", sub, label, practice });
const wd = (sub: string, label: string, a2?: boolean): MechSubRef => ({ tool: "work-done", sub, label, ...(a2 ? { a2 } : {}) });
const en = (sub: string, label: string): MechSubRef => ({ tool: "energy", sub, label });
const el = (sub: string, label: string): MechSubRef => ({ tool: "elastic-strings", sub, label });
const pw = (sub: string, label: string, a2?: boolean): MechSubRef => ({ tool: "power", sub, label, ...(a2 ? { a2 } : {}) });

/** registry ids of the tools built for each chapter */
export const MECHANICS_TOOLS: Record<string, string[]> = { MA: ["dimensional-analysis"], MC: ["work-done", "energy", "power", "elastic-strings"] };

/** the sub-tools that practise each statement */
export const MECHANICS_PAIRINGS: Record<string, MechSubRef[]> = {
  MA1: [da("dims", "Find the dimensions"), da("consistent", "Check consistency")],
  MA2: [da("powers", "Find the powers")],
  MC1: [wd("fd", "Force and distance"), wd("grav", "Work and gravity"), wd("several", "Several forces"), wd("angle", "Force at an angle", true)],
  // MC2 is gravitational potential energy and MC3 kinetic energy: kinetic and potential energy and conservation of energy practise both, so they are listed under both
  MC2: [en("kepe", "Kinetic and potential energy"), en("conserve", "Conservation of energy")],
  MC3: [en("kepe", "Kinetic and potential energy"), en("conserve", "Conservation of energy"), en("workenergy", "Work-energy principle")],
  MC4: [el("hooke", "Hooke's law")],
  MC5: [wd("variable", "Variable force")],
  MC6: [el("epe", "Elastic potential energy"), el("elastic", "Elastic energy problems")],
  MC7: [pw("avgpower", "Average power"), pw("forcespeed", "Force and speed"), pw("powerslope", "Power on a slope", true), pw("motion", "Power from motion data")],
};

/** sub-tools that belong to a chapter but to no one statement, shown in Developing-tools mode only */
export const MECHANICS_GROUPS: Record<string, Array<{ heading: string; devOnly?: boolean; /** placed here so every sub-tool has one home, but not shown on the hub page */ hidden?: boolean; links: MechSubRef[] }>> = {
  MA: [{
    heading: "Particular kinds of exam question",
    devOnly: true,
    hidden: true,
    links: [da("exCircle", "Circle your answer", "exam"), da("exFind", "State the dimensions, then find the powers", "exam"), da("exConstant", "Dimensions of a constant, then predict", "exam"),
      da("exConsistent", "Show it is consistent", "exam"), da("exModels", "Two models, reject one", "exam"), da("exZero", "Show a quantity does not matter", "exam")],
  }],
};

/** Sub-tools planned for each statement but not built: shown greyed out on the hub so a teacher can see what is coming (the plan is specs/further-mechanics-mc.md for MC and
 *  docs/playbooks/further-mechanics.md for the other chapters). `a2` marks one that exists only at A2. Chapter MA is built, so it has none. */
export const MECHANICS_PLANNED: Record<string, { label: string; a2?: boolean }[]> = {
  MB1: [{ label: "Conservation of momentum" }],
  MB2: [{ label: "Restitution and impacts" }],
  MB3: [{ label: "Impulse and momentum" }],
  MB4: [{ label: "Impulse of a variable force" }],
  MD1: [{ label: "Angular speed, speed and acceleration" }],
  MD2: [{ label: "Angular speed, speed and acceleration" }],
  MD3: [{ label: "Angular speed, speed and acceleration" }],
  MD4: [{ label: "Vectors in circular motion", a2: true }],
  MD5: [{ label: "Conical pendulum", a2: true }],
  MD6: [{ label: "Vertical circles", a2: true }],
  ME1: [{ label: "Particles and composite bodies", a2: true }],
  ME2: [{ label: "Particles and composite bodies", a2: true }],
  ME3: [{ label: "Centres of mass by integration", a2: true }],
  ME4: [{ label: "Centres of mass by integration", a2: true }],
  ME5: [{ label: "Sliding and toppling", a2: true }],
  ME6: [{ label: "Equilibrium, moments and couples", a2: true }],
};

/** a chapter's exam-style practice: the one mixed question its page opens from the exam card */
export const MECHANICS_EXAM: Record<string, { text: string; ref: MechSubRef }> = {
  MA: { text: "A short multi-part question in the style of the paper: state or show dimensions, check a formula, or find the powers in a model.", ref: da("exAny", "Exam-style questions", "exam") },
};

/** the Exam Questions tab in Developing-tools mode: the categories and types of the exam bank, which DimensionalAnalysisExam opens */
const CATEGORY_TEXT: Record<string, string> = {
  catCircle: "One mark, one choice from four.",
  catConsistent: "Argue that a formula works dimensionally.",
  catDims: "Find or show dimensions using a given formula.",
  catPredict: "Find the powers in a model, often after an opening part.",
};
export const MECHANICS_EXAM_PLAN: Record<string, ExamPlan> = {
  MA: {
    path: "/dimensional-analysis-exam",
    categories: EXAM_CATEGORIES.map((c) => ({ key: c.key, name: c.label, text: CATEGORY_TEXT[c.key], types: c.types.map(([key, name]) => ({ key, name })) })),
  },
  MB: canvasPlan("MB", "/momentum-exam"),
  MC: canvasPlan("MC", "/work-energy-exam"),
  MD: canvasPlan("MD", "/circular-motion-exam"),
  ME: canvasPlan("ME", "/centres-of-mass-exam"),
};
