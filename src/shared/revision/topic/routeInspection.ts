// The worked Route inspection page: one network, three versions of the question.

export type Arc = string;   // two node letters in order, e.g. "AB"

export const NODES: Record<string, [number, number]> = { A: [90, 300], B: [370, 80], C: [430, 290], D: [820, 110], E: [780, 470] };
export const WEIGHTS: Record<Arc, number> = { AB: 4, AC: 3, BC: 2, BD: 5, CD: 6, CE: 7, DE: 4, AE: 8 };
export const ARCS: Arc[] = Object.keys(WEIGHTS);
export const arcOf = (a: string, b: string): Arc => [a, b].sort().join("");

export interface Choice { name: string; value: string; repeats: Arc[] }

export interface Step {
  title: string;
  text: string[];                    // paragraphs
  big?: string;                      // the result line
  note?: string;
  choices?: Choice[];                // pick one to see the roads it repeats
  picture?: { nodes?: string[]; degrees?: boolean; repeats?: Arc[]; allUsed?: boolean };
  route?: string;                    // trace this walk; the repeats are the arcs it uses twice
}

export interface Case { tab: string; question: string; steps: Step[] }

const ODD = ["A", "B", "D", "E"];

const PAIRINGS: Choice[] = [
  { name: "AB + DE", value: "4 + 4 = 8", repeats: ["AB", "DE"] },
  { name: "AD + BE", value: "9 + 9 = 18", repeats: ["AB", "BD", "BC", "CE"] },
  { name: "AE + BD", value: "8 + 5 = 13", repeats: ["AE", "BD"] },
];

const SINGLE_PAIRS: Choice[] = [
  { name: "A to B", value: "4", repeats: ["AB"] },
  { name: "D to E", value: "4", repeats: ["DE"] },
  { name: "B to D", value: "5", repeats: ["BD"] },
  { name: "A to E", value: "8", repeats: ["AE"] },
  { name: "A to D", value: "9", repeats: ["AB", "BD"] },
  { name: "B to E", value: "9", repeats: ["BC", "CE"] },
];

export const CASES: Case[] = [
  { tab: "Closed route", question: "A gritter must travel every road and return to its start. How far must it go?", steps: [
    { title: "Find the odd nodes", text: ["Count the roads at each node. A, B, D and E have 3: they are odd."], note: "With no odd nodes, nothing is repeated: the length is just the total.", picture: { nodes: ODD, degrees: true } },
    { title: "Write every pairing", text: ["Four odd nodes give 3 pairings. Each pair will be joined by repeated roads.", "AB + DE,  AD + BE,  AE + BD"], picture: { nodes: ODD } },
    { title: "Total each one, by shortest paths", text: ["Choose a pairing to see the roads it repeats."], choices: PAIRINGS, note: "A to D has no direct road: use A–B–D.", picture: { nodes: ODD } },
    { title: "Add the smallest to the total", text: ["All roads total 39. The smallest pairing is 8."], big: "39 + 8 = 47", picture: { repeats: ["AB", "DE"], allUsed: true } },
    { title: "Write a route", text: ["Every node now has 4 road ends, so each is passed through 4 ÷ 2 = 2 times."], route: "ABACBDEDCEA" },
  ] },
  { tab: "Free start and finish", question: "The gritter may start and finish anywhere. Where should it, and how far does it go?", steps: [
    { title: "Find the odd nodes", text: ["A, B, D and E are odd. Two of them can be the start and finish, so only the other two need a repeat."], picture: { nodes: ODD, degrees: true } },
    { title: "Find the cheapest pair to repeat", text: ["Choose a pair to see its path."], choices: SINGLE_PAIRS, picture: { nodes: ODD } },
    { title: "Start and end at the other two", text: ["Repeat A–B (4). Start at D and finish at E."], big: "39 + 4 = 43", note: "Repeating D–E instead ties: then start at A, finish at B.", picture: { repeats: ["AB"], allUsed: true, nodes: ["D", "E"] } },
    { title: "Write a route", text: ["It starts at one odd node and ends at the other."], route: "DBABCAECDE" },
  ] },
  { tab: "Given start and finish", question: "The gritter starts at A and must finish at E. How far does it go?", steps: [
    { title: "Find the odd nodes", text: ["A, B, D and E are odd."], picture: { nodes: ODD, degrees: true } },
    { title: "Flip the start and finish", text: ["A is in the list, so cross it out. E is in the list, so cross it out."], big: "Left to pair: B and D", picture: { nodes: ["B", "D"] } },
    { title: "Pair what is left", text: ["Only B and D need pairing: repeat B–D, 5."], big: "39 + 5 = 44", picture: { repeats: ["BD"], allUsed: true, nodes: ["B", "D"] } },
    { title: "Write a route", text: ["It starts at A and ends at E."], route: "ABDBCAEDCE" },
  ] },
];
