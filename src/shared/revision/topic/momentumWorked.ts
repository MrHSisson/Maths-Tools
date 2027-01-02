// The worked pages for Momentum and collisions, by area id. Every number is checked in src/tests/momentumTopic.test.ts.
import { bounce, bouncing, energy, forceTime, line, triangle } from "./momentumScenes";
import type { Scene } from "../../mechanics";
import type { Case as AnyCase } from "./workedTypes";

export type MomentumPic = Scene;
type Case = AnyCase<MomentumPic>;

const A = "2 kg", B = "3 kg";
const start = (title = "Before"): [string, [string, string, 1 | -1 | 0, string][]] => [title, [[A, "5 m s⁻¹", 1, "A"], [B, "at rest", 0, "B"]]];
const pair = (v1: string, w1: 1 | -1 | 0, v2: string, w2: 1 | -1 | 0, title = "After"): [string, [string, string, 1 | -1 | 0, string][]] =>
  [title, [[A, v1, w1, "A"], [B, v2, w2, "B"]]];
const unknown = line([start(), pair("v₁", 1, "v₂", 1)]);
const solved = line([start(), pair("0.5 m s⁻¹", 1, "3 m s⁻¹", 1)]);

const words: Case[] = [
  { tab: "Momentum", question: "A 2 kg sphere moves along a smooth table at 5 m s⁻¹.", steps: [
    { title: "Momentum", text: ["Mass × velocity. It has a size and a direction."], big: "2 × 5 = 10 N s", picture: line([["", [[A, "5 m s⁻¹", 1]]]]) },
    { title: "Direction", text: ["Choose which way is positive. Moving the other way, the momentum is negative."], big: "2 × (−5) = −10 N s", picture: line([["", [[A, "5 m s⁻¹", -1]]]]) },
    { title: "Impulse", text: ["The change in momentum. The sphere hits something and comes back at 3 m s⁻¹."], big: "2(−3) − 2(5) = −16", note: "An impulse of 16 N s, against the original motion.", picture: line([["Before", [[A, "5 m s⁻¹", 1]]], ["After", [[A, "3 m s⁻¹", -1]]]]) },
  ] },
  { tab: "Restitution", question: "How bouncy is a collision? Sphere A hits sphere B, which is at rest.", steps: [
    { title: "Speed of approach", text: ["How fast the gap closes before they meet."], big: "5 m s⁻¹", picture: line([start()]) },
    { title: "Speed of separation", text: ["How fast the gap opens afterwards."], big: "3 − 0.5 = 2.5 m s⁻¹", picture: solved },
    { title: "Coefficient of restitution", text: ["e = speed of separation ÷ speed of approach. It is between 0 and 1."], big: "e = 2.5 ÷ 5 = 0.5", picture: solved },
    { title: "The two extremes", text: ["Choose a collision."], choices: [
      { name: "Perfectly elastic, e = 1", value: "separate at 5", picture: line([start(), pair("1 m s⁻¹", -1, "4 m s⁻¹", 1)]) },
      { name: "Perfectly inelastic, e = 0", value: "move together", picture: line([start(), pair("2 m s⁻¹", 1, "2 m s⁻¹", 1)]) },
    ] },
  ] },
];

const meet: [string, [string, string, 1 | -1 | 0][]] = ["Before", [["3 kg", "4 m s⁻¹", 1], ["2 kg", "1 m s⁻¹", -1]]];

const whichMethod: Case[] = [
  { tab: "A force and a time", question: "A 4 kg block moving at 3 m s⁻¹ is pushed forward by 6 N for 2 seconds. Find its speed.", steps: [
    { title: "Read what you are given", text: ["A force and the time it acts. One body."], picture: line([["Before", [["4 kg", "3 m s⁻¹", 1]]]]) },
    { title: "Use impulse", text: ["Ft = mv − mu"], big: "6 × 2 = 4v − 4 × 3", picture: line([["Before", [["4 kg", "3 m s⁻¹", 1]]]]) },
    { title: "Solve", text: ["12 = 4v − 12"], big: "v = 6 m s⁻¹", picture: line([["Before", [["4 kg", "3 m s⁻¹", 1]]], ["After", [["4 kg", "6 m s⁻¹", 1]]]]) },
  ] },
  { tab: "Bodies that join", question: "3 kg at 4 m s⁻¹ meets 2 kg at 1 m s⁻¹ head on. They coalesce. Find the speed.", steps: [
    { title: "Read what you are given", text: ["Two bodies meet. No force, time or e."], picture: line([meet]) },
    { title: "Conserve momentum", text: ["Right is positive, so the 2 kg has velocity −1."], big: "3(4) + 2(−1) = 5v", picture: line([meet, ["After", [["5 kg", "v", 1]]]]) },
    { title: "Solve", text: ["10 = 5v. It is positive, so they move the way the 3 kg was going."], big: "v = 2 m s⁻¹", picture: line([meet, ["After", [["5 kg", "2 m s⁻¹", 1]]]]) },
  ] },
  { tab: "A collision with e", question: "2 kg at 5 m s⁻¹ hits 3 kg at rest. e = 0.5. Find both speeds.", steps: [
    { title: "Read what you are given", text: ["Two bodies and e. Two unknown speeds, so two equations are needed."], picture: unknown },
    { title: "Momentum and restitution", text: ["10 = 2v₁ + 3v₂", "v₂ − v₁ = 0.5 × 5"], picture: unknown },
    { title: "Solve", text: ["The full working is under Direct collisions."], big: "v₁ = 0.5, v₂ = 3", picture: solved },
  ] },
];

const impulse: Case[] = [
  { tab: "One body", question: "A 4 kg block moving at 3 m s⁻¹ is pushed back by a 10 N force for 2 seconds.", steps: [
    { title: "Choose a positive direction", text: ["Take the way it is moving as positive. The force is then −10 N."], picture: line([["Before", [["4 kg", "3 m s⁻¹", 1]]]]) },
    { title: "Find the impulse", text: ["I = Ft"], big: "−10 × 2 = −20 N s", picture: line([["Before", [["4 kg", "3 m s⁻¹", 1]]]]) },
    { title: "Change in momentum", text: ["I = mv − mu", "−20 = 4v − 12"], big: "v = −2 m s⁻¹", note: "Negative: it has turned round, and moves at 2 m s⁻¹.", picture: line([["Before", [["4 kg", "3 m s⁻¹", 1]]], ["After", [["4 kg", "2 m s⁻¹", -1]]]]) },
  ] },
  { tab: "Two bodies", question: "2 kg at 5 m s⁻¹ hits 3 kg at rest. Afterwards the 3 kg moves at 3 m s⁻¹.", steps: [
    { title: "Total momentum before", text: ["Nothing outside pushes along the line, so the total is kept."], big: "2(5) + 3(0) = 10", picture: line([start(), pair("v", 1, "3 m s⁻¹", 1)]) },
    { title: "Total momentum after", text: ["10 = 2v + 3(3)"], big: "v = 0.5 m s⁻¹", picture: solved },
    { title: "Equal and opposite impulses", text: ["On B: 3(3) − 0 = 9 N s, forwards.", "On A: 2(0.5) − 2(5) = −9 N s, backwards."], picture: solved },
  ] },
  { tab: "Vectors", question: "A 0.5 kg ball has velocity (4i − 2j) m s⁻¹. It receives an impulse (−3i + 5j) N s.", steps: [
    { title: "Momentum before", text: ["mu = 0.5(4i − 2j)"], big: "2i − j", picture: triangle([2, -1], [-3, 5], ["mu", "I", "mv"]) },
    { title: "Add the impulse", text: ["mv = mu + I", "= (2i − j) + (−3i + 5j)"], big: "mv = −i + 4j", picture: triangle([2, -1], [-3, 5], ["2i − j", "−3i + 5j", "−i + 4j"]) },
    { title: "Velocity, then speed", text: ["Divide by the mass: v = −2i + 8j.", "Speed is the magnitude, found last."], big: "√68 = 8.25 m s⁻¹", picture: triangle([2, -1], [-3, 5], ["2i − j", "−3i + 5j", "−i + 4j"]) },
  ] },
];

const curved = forceTime(Array.from({ length: 21 }, (_, i) => [i / 10, 6 * (i / 10) ** 2] as [number, number]), 2.5, 28, "16 N s", [1, 2], [6, 24]);
const trapezium = forceTime([[0, 0], [2, 8], [5, 8], [6, 0]], 7, 10, "36 N s", [2, 5, 6], [8]);
const slope = (k: string) => forceTime([[0, 0], [4, 6]], 5, 8, k, [4], [6]);

const changingForce: Case[] = [
  { tab: "Integrate", question: "F = 6t² N acts for 0 ≤ t ≤ 2 on a 2 kg body moving at 1 m s⁻¹.", steps: [
    { title: "The force changes", text: ["So Ft cannot be used. The impulse is the area under the force–time graph."], picture: curved },
    { title: "Integrate", text: ["I = ∫ 6t² dt from 0 to 2", "= [2t³] from 0 to 2"], big: "I = 16 N s", picture: curved },
    { title: "Change in momentum", text: ["16 = 2v − 2 × 1"], big: "v = 9 m s⁻¹", picture: curved },
  ] },
  { tab: "From a graph", question: "The graph shows the force on a 3 kg body starting from rest.", steps: [
    { title: "Find the area", text: ["Triangle 8, rectangle 24, triangle 4."], big: "I = 36 N s", picture: trapezium },
    { title: "Find the speed", text: ["36 = 3v − 0"], big: "v = 12 m s⁻¹", picture: trapezium },
    { title: "Average force", text: ["Impulse ÷ time, over the whole 6 seconds."], big: "36 ÷ 6 = 6 N", picture: trapezium },
  ] },
  { tab: "Unknown constant", question: "F = kt for 0 ≤ t ≤ 4. A 0.5 kg body starting from rest reaches 24 m s⁻¹. Find k.", steps: [
    { title: "Impulse from the motion", text: ["I = mv − mu = 0.5 × 24"], big: "I = 12 N s", picture: slope("12 N s") },
    { title: "Impulse from the force", text: ["∫ kt dt from 0 to 4"], big: "8k", picture: slope("8k") },
    { title: "Set them equal", text: ["8k = 12"], big: "k = 1.5", picture: slope("12 N s") },
  ] },
];

const headOn: [string, [string, string, 1 | -1 | 0, string][]] = ["Before", [["2 kg", "4 m s⁻¹", 1, "A"], ["1 kg", "5 m s⁻¹", -1, "B"]]];

const direct: Case[] = [
  { tab: "One at rest", question: "2 kg at 5 m s⁻¹ hits 3 kg at rest, e = 0.5. Find both speeds.", steps: [
    { title: "Draw before and after", text: ["Put both unknowns forwards. A negative answer will mean the other way."], picture: unknown },
    { title: "Conserve momentum", text: ["2(5) + 3(0) = 2v₁ + 3v₂"], big: "10 = 2v₁ + 3v₂", picture: unknown },
    { title: "Use restitution", text: ["v₂ − v₁ = e(u₁ − u₂) = 0.5(5 − 0)"], big: "v₂ − v₁ = 2.5", picture: unknown },
    { title: "Solve together", text: ["v₂ = v₁ + 2.5, so 10 = 5v₁ + 7.5"], big: "v₁ = 0.5, v₂ = 3", picture: solved },
    { title: "Check", text: ["Momentum after: 2(0.5) + 3(3) = 10. A is slower than B, so it does not pass through."], picture: solved },
  ] },
  { tab: "Head on", question: "2 kg at 4 m s⁻¹ and 1 kg at 5 m s⁻¹ move towards each other, e = ⅓.", steps: [
    { title: "Signs first", text: ["Right is positive, so u₁ = 4 and u₂ = −5."], picture: line([headOn, ["After", [["2 kg", "v₁", 1, "A"], ["1 kg", "v₂", 1, "B"]]]]) },
    { title: "Conserve momentum", text: ["2(4) + 1(−5) = 2v₁ + v₂"], big: "3 = 2v₁ + v₂", picture: line([headOn, ["After", [["2 kg", "v₁", 1, "A"], ["1 kg", "v₂", 1, "B"]]]]) },
    { title: "Use restitution", text: ["v₂ − v₁ = ⅓(4 − (−5))"], big: "v₂ − v₁ = 3", picture: line([headOn, ["After", [["2 kg", "v₁", 1, "A"], ["1 kg", "v₂", 1, "B"]]]]) },
    { title: "Solve together", text: ["v₁ = 0 and v₂ = 3: A stops, B goes back the way it came."], big: "0 and 3 m s⁻¹", picture: line([headOn, ["After", [["2 kg", "at rest", 0, "A"], ["1 kg", "3 m s⁻¹", 1, "B"]]]]) },
  ] },
];

const one = "1 kg", four = "4 kg";
const ab = (v1: string, w1: 1 | -1 | 0, v2: string): [string, [string, string, 1 | -1 | 0, string][]] => ["After", [[one, v1, w1, "A"], [four, v2, 1, "B"]]];
const first: [string, [string, string, 1 | -1 | 0, string][]] = ["Before", [[one, "6 m s⁻¹", 1, "A"], [four, "at rest", 0, "B"]]];
const general = line([first, ab("v₁", 1, "v₂")]);
const halfAfter = line([first, ab("1.2 m s⁻¹", -1, "1.8 m s⁻¹")], true);

const conditions: Case[] = [
  { tab: "A reverses", question: "1 kg at 6 m s⁻¹ hits 4 kg at rest. Find the values of e for which A reverses.", steps: [
    { title: "Find the speeds in terms of e", text: ["6 = v₁ + 4v₂ and v₂ − v₁ = 6e"], big: "v₁ = 6(1 − 4e) ÷ 5", note: "v₂ = 6(1 + e) ÷ 5, which is always forwards.", picture: general },
    { title: "Write the condition", text: ["A reverses when v₁ < 0.", "1 − 4e < 0"], big: "¼ < e ≤ 1", picture: general },
    { title: "See it happen", text: ["Choose a value of e."], choices: [
      { name: "e = 0", value: "A goes on at 1.2", picture: line([first, ab("1.2 m s⁻¹", 1, "1.2 m s⁻¹")]) },
      { name: "e = ¼", value: "A stops", picture: line([first, ab("at rest", 0, "1.5 m s⁻¹")]) },
      { name: "e = ½", value: "A returns at 1.2", picture: line([first, ab("1.2 m s⁻¹", -1, "1.8 m s⁻¹")]) },
      { name: "e = 1", value: "A returns at 3.6", picture: line([first, ab("3.6 m s⁻¹", -1, "2.4 m s⁻¹")]) },
    ] },
  ] },
  { tab: "A second collision", question: "With e = ½, B then hits a wall, where the coefficient of restitution is f. When does B hit A again?", steps: [
    { title: "Where they are", text: ["A is moving back at 1.2. B is heading for the wall at 1.8."], picture: halfAfter },
    { title: "B rebounds", text: ["It comes back at 1.8f, in the same direction as A."], picture: line([["After the wall", [[one, "1.2 m s⁻¹", -1, "A"], [four, "1.8f", -1, "B"]]]], true) },
    { title: "Catching up", text: ["They meet again only if B is faster than A.", "1.8f > 1.2"], big: "⅔ < f ≤ 1", picture: line([["After the wall", [[one, "1.2 m s⁻¹", -1, "A"], [four, "1.8f", -1, "B"]]]], true) },
  ] },
  { tab: "Limits", question: "For the same spheres, between what limits is the impulse on B?", steps: [
    { title: "Write it in terms of e", text: ["I = 4v₂ − 0"], big: "I = 24(1 + e) ÷ 5", picture: general },
    { title: "Use the ends of the range", text: ["e = 0 gives 4.8. e = 1 gives 9.6."], big: "4.8 ≤ I ≤ 9.6 N s", note: "Keep a strict limit strict if e cannot reach that end.", picture: general },
  ] },
];

const wallBefore: [string, [string, string, 1 | -1 | 0][]] = ["Before", [["2 kg", "6 m s⁻¹", 1]]];
const dropped = bouncing(0.6, ["2 m", "0.72 m", "0.26 m"]);

const walls: Case[] = [
  { tab: "Hit a wall", question: "A 2 kg ball hits a fixed wall head on at 6 m s⁻¹, e = 0.5.", steps: [
    { title: "Rebound speed", text: ["speed after = e × speed before"], big: "0.5 × 6 = 3 m s⁻¹", picture: line([wallBefore, ["After", [["2 kg", "3 m s⁻¹", -1]]]], true) },
    { title: "Impulse", text: ["Away from the wall is positive.", "I = 2(3) − 2(−6)"], big: "18 N s", note: "Momentum of the ball is not conserved: the wall is fixed.", picture: line([wallBefore, ["After", [["2 kg", "3 m s⁻¹", -1]]]], true) },
  ] },
  { tab: "Bouncing", question: "A ball is dropped from 2 m onto a floor, e = 0.6. How far does it travel altogether?", steps: [
    { title: "First rebound", text: ["The speed is multiplied by e, so the height is multiplied by e²."], big: "0.36 × 2 = 0.72 m", picture: dropped },
    { title: "Every rebound", text: ["2, 0.72, 0.2592, … a geometric series with ratio 0.36."], picture: dropped },
    { title: "Total distance", text: ["Down 2, then up and down for each rebound.", "2 + 2 × 0.72 ÷ (1 − 0.36)"], big: "4.25 m", picture: dropped },
  ] },
];

const speeds = bounce([8, 6], [8, 3], 18, { in: "10", inAlong: "8", inInto: "6", outAlong: "8", outInto: "3", a: "α", b: "β" });
const vectors = (out: string) => bounce([6, 4], [6, 3], 24, { inAlong: "6i", inInto: "−4j", outAlong: "6i", outInto: out });
const angles = bounce([1, Math.sqrt(3)], [1, 1 / Math.sqrt(3)], 112, { inAlong: "u cos 60°", inInto: "u sin 60°", outAlong: "", outInto: "eu sin 60°", a: "60°", b: "30°" });

const angled: Case[] = [
  { tab: "Speed and angle", question: "A 0.2 kg ball moving at 10 m s⁻¹ hits a smooth wall: 8 along it and 6 into it. e = 0.5.", steps: [
    { title: "Split the velocity", text: ["Along the wall and into the wall. tan α = 6 ÷ 8."], big: "α = 36.9°", picture: speeds },
    { title: "Along the wall", text: ["The wall is smooth, so this part does not change."], big: "8 m s⁻¹", picture: speeds },
    { title: "Into the wall", text: ["Reversed and multiplied by e."], big: "0.5 × 6 = 3 m s⁻¹", picture: speeds },
    { title: "Recombine", text: ["Speed √(8² + 3²) = √73 = 8.54 m s⁻¹.", "tan β = 3 ÷ 8, so β = 20.6°."], note: "tan β = e tan α", picture: speeds },
    { title: "Impulse", text: ["Only the part into the wall changed.", "0.2(3) − 0.2(−6)"], big: "1.8 N s, away from the wall", picture: speeds },
  ] },
  { tab: "Vectors", question: "A ball with velocity (6i − 4j) m s⁻¹ hits a smooth wall along the i direction, e = ¾.", steps: [
    { title: "i is along the wall", text: ["It does not change."], big: "6i", picture: vectors("?") },
    { title: "j is into the wall", text: ["Reversed and multiplied by ¾."], big: "−¾(−4) = 3", picture: vectors("3j") },
    { title: "Velocity after", text: ["Speed √45 = 6.71 m s⁻¹."], big: "(6i + 3j) m s⁻¹", picture: vectors("3j") },
  ] },
  { tab: "Find e", question: "A ball approaches a smooth wall at 60° to it and leaves at 30° to it. Find e.", steps: [
    { title: "Along the wall", text: ["v cos 30° = u cos 60°"], picture: angles },
    { title: "Into the wall", text: ["v sin 30° = eu sin 60°"], picture: angles },
    { title: "Divide", text: ["tan 30° = e tan 60°"], big: "e = ⅓", picture: angles },
  ] },
];

const kinetic = energy([["before: 25 J", 25], ["after: 13.75 J", 13.75]]);

const energyCases: Case[] = [
  { tab: "Energy lost", question: "2 kg at 5 m s⁻¹ hits 3 kg at rest, e = 0.5. How much kinetic energy is lost?", steps: [
    { title: "Before", text: ["½ × 2 × 5²"], big: "25 J", picture: energy([["before: 25 J", 25]]) },
    { title: "After", text: ["½ × 2 × 0.5² + ½ × 3 × 3²"], big: "13.75 J", picture: kinetic },
    { title: "Lost", text: ["Before − after"], big: "11.25 J", picture: kinetic },
    { title: "Change e", text: ["Choose a collision."], choices: [
      { name: "e = 1", value: "0 J lost", picture: energy([["before: 25 J", 25], ["after: 25 J", 25]]) },
      { name: "e = 0.5", value: "11.25 J lost", picture: kinetic },
      { name: "e = 0", value: "15 J lost", picture: energy([["before: 25 J", 25], ["after: 10 J", 10]]) },
    ] },
  ] },
  { tab: "Check your answer", question: "After solving a collision, what should be true?", steps: [
    { title: "Momentum", text: ["The total is the same: 10 before and 10 after."], picture: solved },
    { title: "No passing through", text: ["The one behind is not faster than the one in front: 0.5 < 3."], picture: solved },
    { title: "Restitution", text: ["0 ≤ e ≤ 1."], big: "2.5 ÷ 5 = 0.5", picture: solved },
    { title: "Energy", text: ["It cannot go up: 13.75 ≤ 25."], picture: kinetic },
  ] },
];

export const WORKED: Record<string, Case[]> = {
  words, "which-method": whichMethod, impulse, "changing-force": changingForce, direct, conditions, walls, angled, energy: energyCases,
};
