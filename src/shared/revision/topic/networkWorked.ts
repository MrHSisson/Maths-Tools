// The worked pages for Networks, by area id. Every number is checked in src/tests/networksTopic.test.ts.
import type { NetworkCase as Case, NetworkChoice as Choice } from "./networkTypes";

const ODD = ["A", "B", "D", "E"];
const TREE = ["BC", "AC", "DE", "BD"];          // the minimum spanning tree, in Kruskal's order
const TOUR = ["AC", "BC", "BD", "DE", "AE"];    // the shortest tour
const DEGREES = { A: "3", B: "3", C: "4", D: "3", E: "3" };

const repeat = (name: string, value: string, copies: string[]): Choice => ({ name, value, picture: { current: ODD, copies } });

const words: Case[] = [
  { tab: "Nodes and arcs", question: "Five villages and the roads between them, with distances in km.", steps: [
    { title: "Network", text: ["The villages are nodes. The roads are arcs. The number on an arc is its weight: here a distance, elsewhere a time or a cost."], picture: {} },
    { title: "Degree", text: ["The number of arcs meeting at a node. The number on each node is its degree."], note: "Every arc has two ends, so the degrees add to twice the number of arcs: 16 = 2 × 8.", picture: { labels: DEGREES } },
    { title: "Odd node", text: ["A node with an odd degree: A, B, D and E."], note: "There is always an even number of odd nodes.", picture: { current: ODD, labels: DEGREES } },
    { title: "Complete network", text: ["Every pair of nodes is joined by an arc. This one is not complete: A to D and B to E are missing."], note: "In a distance table, a missing arc is shown by a dash or a blank.", picture: { table: {} } },
  ] },
  { tab: "Routes and trees", question: "Which roads make a cycle, and which make a tree?", steps: [
    { title: "Path", text: ["A route that repeats no node: A, B, D."], big: "4 + 5 = 9", picture: { chosen: ["AB", "BD"], current: ["A", "D"] } },
    { title: "Cycle", text: ["A route back to its start, repeating no other node: A, B, C, A."], picture: { chosen: ["AB", "BC", "AC"] } },
    { title: "Tree", text: ["Arcs that are connected and contain no cycle."], picture: { chosen: TREE } },
    { title: "Spanning tree", text: ["A tree that reaches every node. On 5 nodes it has 4 arcs."], big: "n − 1 = 4 arcs", picture: { chosen: TREE, done: ["A", "B", "C", "D", "E"] } },
  ] },
];

const whichJob: Case[] = [
  { tab: "Link every place", question: "Cable must connect all five villages using as little cable as possible. It can run along any road.", steps: [
    { title: "Read the clue", text: ["The places only need linking. Nobody has to travel round."], picture: {} },
    { title: "Name the job", text: ["Minimum spanning tree, by Kruskal or Prim."], picture: {} },
    { title: "What you give", text: ["A set of arcs and their total."], big: "BC, AC, DE, BD = 14 km", picture: { chosen: TREE } },
  ] },
  { tab: "Travel every road", question: "A gritter must salt every road and return to A.", steps: [
    { title: "Read the clue", text: ["Every road must be travelled."], picture: {} },
    { title: "Name the job", text: ["Route inspection: pair the odd nodes."], picture: { current: ODD } },
    { title: "What you give", text: ["A route and its length. Some roads are travelled twice."], big: "47 km", picture: { chosen: ["AB", "AC", "BC", "BD", "CD", "CE", "DE", "AE"], copies: ["AB", "DE"] } },
  ] },
  { tab: "Visit every place", question: "A driver leaves A, delivers to all four other villages and returns.", steps: [
    { title: "Read the clue", text: ["Every place must be visited, but not every road."], picture: {} },
    { title: "Name the job", text: ["Travelling salesperson: find upper and lower bounds."], picture: {} },
    { title: "What you give", text: ["A tour and its length."], big: "A C B D E A = 22 km", picture: { chosen: TOUR } },
  ] },
];

const prim = "Add the smallest arc from the tree to a new node.";

const spanningTrees: Case[] = [
  { tab: "Kruskal", question: "Find the minimum spanning tree using Kruskal's algorithm.", steps: [
    { title: "List the arcs, smallest first", text: ["BC 2, AC 3, AB 4, DE 4, BD 5, CD 6, CE 7, AE 8"], picture: {} },
    { title: "Take BC, then AC", text: ["Neither makes a cycle."], picture: { chosen: ["BC", "AC"], order: { BC: "1", AC: "2" } } },
    { title: "Reject AB", text: ["AB would make the cycle A, B, C."], picture: { chosen: ["BC", "AC"], out: ["AB"], order: { BC: "1", AC: "2" } } },
    { title: "Take DE, then BD", text: ["Neither makes a cycle."], picture: { chosen: TREE, out: ["AB"], order: { BC: "1", AC: "2", DE: "3", BD: "4" } } },
    { title: "Stop at 4 arcs", text: ["5 nodes need 4 arcs. Give the arcs in the order you added them."], big: "2 + 3 + 4 + 5 = 14", picture: { chosen: TREE, order: { BC: "1", AC: "2", DE: "3", BD: "4" } } },
  ] },
  { tab: "Prim", question: "Find the minimum spanning tree using Prim's algorithm, starting at A.", steps: [
    { title: "Start at A", text: [`${prim} From A: AB 4, AC 3, AE 8.`], picture: { done: ["A"], looking: ["AB", "AC", "AE"] } },
    { title: "Take AC", text: ["From A and C, the smallest arc to a new node is BC, 2."], picture: { done: ["A", "C"], chosen: ["AC"], looking: ["BC"], order: { AC: "1" } } },
    { title: "Take CB", text: ["From A, C and B the smallest is BD, 5. AB 4 joins two nodes already in."], picture: { done: ["A", "B", "C"], chosen: ["AC", "BC"], looking: ["BD"], out: ["AB"], order: { AC: "1", BC: "2" } } },
    { title: "Take BD, then DE", text: ["Every node is now in."], picture: { done: ["A", "B", "C", "D", "E"], chosen: TREE, order: { AC: "1", BC: "2", BD: "3", DE: "4" } } },
    { title: "Write the tree", text: ["The order is not the same as Kruskal's, but the total is."], big: "AC, CB, BD, DE = 14", picture: { chosen: TREE, order: { AC: "1", BC: "2", BD: "3", DE: "4" } } },
  ] },
  { tab: "Prim on a table", question: "Apply Prim's algorithm to the distance table, starting at A.", steps: [
    { title: "Cross out row A, number column A", text: ["Look down column A. The smallest value is 3, in row C."], picture: { table: { crossed: ["A"], order: { A: "1" }, cells: [["C", "A", "highlight"]] } } },
    { title: "Cross out row C, number column C", text: ["Look down both numbered columns. The smallest is 2, in row B."], picture: { table: { crossed: ["A", "C"], order: { A: "1", C: "2" }, cells: [["C", "A", "highlight"], ["B", "C", "highlight"]] } } },
    { title: "Cross out row B, number column B", text: ["The smallest is now 5, in row D, column B."], picture: { table: { crossed: ["A", "B", "C"], order: { A: "1", C: "2", B: "3" }, cells: [["C", "A", "highlight"], ["B", "C", "highlight"], ["D", "B", "highlight"]] } } },
    { title: "Cross out row D, number column D", text: ["The smallest is 4, in row E, column D."], picture: { table: { crossed: ["A", "B", "C", "D"], order: { A: "1", C: "2", B: "3", D: "4" }, cells: [["C", "A", "highlight"], ["B", "C", "highlight"], ["D", "B", "highlight"], ["E", "D", "highlight"]] } } },
    { title: "Read off the arcs", text: ["Each circled value is an arc from its column to its row."], big: "AC, CB, BD, DE = 14", picture: { table: { crossed: ["A", "B", "C", "D", "E"], order: { A: "1", C: "2", B: "3", D: "4", E: "5" }, cells: [["C", "A", "highlight"], ["B", "C", "highlight"], ["D", "B", "highlight"], ["E", "D", "highlight"]] } } },
  ] },
];

const changes: Case[] = [
  { tab: "Arc removed", question: "The minimum spanning tree has length 14. What if a road closes?", steps: [
    { title: "An arc not in the tree", text: ["AB closes. The tree never used it."], big: "Still 14", picture: { chosen: TREE, out: ["AB"] } },
    { title: "An arc in the tree", text: ["BD closes. The tree falls into two parts: A, B, C and D, E."], picture: { chosen: ["BC", "AC", "DE"], out: ["BD"], done: ["D", "E"] } },
    { title: "Rejoin the two parts", text: ["Compare the arcs that join them: CD 6, CE 7, AE 8."], picture: { chosen: ["BC", "AC", "DE"], out: ["BD"], looking: ["CD", "CE", "AE"], done: ["D", "E"] } },
    { title: "Take the smallest", text: ["CD replaces BD."], big: "14 − 5 + 6 = 15", picture: { chosen: ["BC", "AC", "DE", "CD"], out: ["BD"] } },
  ] },
  { tab: "Arc added", question: "A new road BE of length 3 is built. Does the tree change?", steps: [
    { title: "Add the new arc to the tree", text: ["This makes one cycle: B, E, D."], picture: { extra: { BE: 3 }, chosen: TREE, looking: ["BE"] } },
    { title: "Find the largest arc in the cycle", text: ["BE 3, DE 4, BD 5."], picture: { extra: { BE: 3 }, chosen: ["BC", "AC"], looking: ["BE", "DE", "BD"] } },
    { title: "Delete it", text: ["BD goes."], big: "14 + 3 − 5 = 12", picture: { extra: { BE: 3 }, chosen: ["BC", "AC", "DE", "BE"], out: ["BD"] } },
  ] },
  { tab: "Forced arcs", question: "The tree must satisfy an extra condition.", steps: [
    { title: "CE must be used", text: ["Put CE in first, then carry on with Kruskal: BC, AC, DE. Now every node is linked."], big: "7 + 2 + 3 + 4 = 16", picture: { added: ["CE"], chosen: ["BC", "AC", "DE"] } },
    { title: "D may have only one arc", text: ["Find the tree without D: BC, AC, CE = 12."], picture: { gone: "D", chosen: ["BC", "AC", "CE"] } },
    { title: "Then join D by its smallest arc", text: ["D's arcs are BD 5, CD 6 and DE 4."], big: "12 + 4 = 16", picture: { chosen: ["BC", "AC", "CE"], added: ["DE"] } },
    { title: "Most length you can remove", text: ["Keep a minimum spanning tree and remove everything else."], big: "39 − 14 = 25", picture: { chosen: TREE, out: ["AB", "CD", "CE", "AE"] } },
  ] },
];

const PAIRINGS = [
  repeat("AB + DE", "4 + 4 = 8", ["AB", "DE"]),
  repeat("AD + BE", "9 + 9 = 18", ["AB", "BD", "BC", "CE"]),
  repeat("AE + BD", "8 + 5 = 13", ["AE", "BD"]),
];

const SINGLE_PAIRS = [
  repeat("A to B", "4", ["AB"]),
  repeat("D to E", "4", ["DE"]),
  repeat("B to D", "5", ["BD"]),
  repeat("A to E", "8", ["AE"]),
  repeat("A to D", "9", ["AB", "BD"]),
  repeat("B to E", "9", ["BC", "CE"]),
];

const routeInspection: Case[] = [
  { tab: "Closed route", question: "A gritter must travel every road and return to its start. How far must it go?", steps: [
    { title: "Find the odd nodes", text: ["Count the roads at each node. A, B, D and E have 3: they are odd."], note: "With no odd nodes, nothing is repeated: the length is just the total.", picture: { current: ODD, labels: DEGREES } },
    { title: "Write every pairing", text: ["Four odd nodes give 3 pairings. Each pair will be joined by repeated roads.", "AB + DE,  AD + BE,  AE + BD"], picture: { current: ODD } },
    { title: "Total each one, by shortest paths", text: ["Choose a pairing to see the roads it repeats."], choices: PAIRINGS, note: "A to D has no direct road: the shortest way is 9, through B." },
    { title: "Add the smallest to the total", text: ["All roads total 39. The smallest pairing is 8."], big: "39 + 8 = 47", picture: { copies: ["AB", "DE"] } },
    { title: "Write a route", text: ["Every node now has 4 road ends, so each is passed through 4 ÷ 2 = 2 times."], route: "ABACBDEDCEA" },
  ] },
  { tab: "Free start and finish", question: "The gritter may start and finish anywhere. Where should it, and how far does it go?", steps: [
    { title: "Find the odd nodes", text: ["A, B, D and E are odd. Two of them can be the start and finish, so only the other two need a repeat."], picture: { current: ODD, labels: DEGREES } },
    { title: "Find the cheapest pair to repeat", text: ["Choose a pair to see its path."], choices: SINGLE_PAIRS },
    { title: "Start and end at the other two", text: ["Repeat A–B (4). Start at D and finish at E."], big: "39 + 4 = 43", note: "Repeating D–E instead ties: then start at A, finish at B.", picture: { copies: ["AB"], current: ["D", "E"] } },
    { title: "Write a route", text: ["It starts at one odd node and ends at the other."], route: "DBABCAECDE" },
  ] },
  { tab: "Given start and finish", question: "The gritter starts at A and must finish at E. How far does it go?", steps: [
    { title: "Find the odd nodes", text: ["A, B, D and E are odd."], picture: { current: ODD, labels: DEGREES } },
    { title: "Flip the start and finish", text: ["A is in the list, so cross it out. E is in the list, so cross it out."], big: "Left to pair: B and D", picture: { current: ["B", "D"] } },
    { title: "Pair what is left", text: ["Only B and D need pairing: repeat B–D, 5."], big: "39 + 5 = 44", picture: { copies: ["BD"], current: ["B", "D"] } },
    { title: "Write a route", text: ["It starts at A and ends at E."], route: "ABDBCAEDCE" },
  ] },
];

const salesperson: Case[] = [
  { tab: "A practical problem", question: "The driver may pass through a village more than once. Find a short round trip from A.", steps: [
    { title: "Make the shortest distance table", text: ["A to D and B to E have no road: both are 9 through another village."], picture: { table: { shortest: true, title: "Shortest distances" } } },
    { title: "Choose a tour on the table", text: ["Any order that visits every node and returns: A, B, E, D, C, A."], big: "4 + 9 + 4 + 6 + 3 = 26", picture: { table: { shortest: true, title: "Shortest distances", cells: [["A", "B", "highlight"], ["B", "E", "highlight"], ["E", "D", "highlight"], ["D", "C", "highlight"], ["C", "A", "highlight"]] } } },
    { title: "Replace each step with the real path", text: ["B to E is really B, C, E. The walk is A, B, C, E, D, C, A: C is visited twice."], route: "ABCEDCA" },
  ] },
  { tab: "How many tours?", question: "Why not try them all?", steps: [
    { title: "Fix the start", text: ["On 5 nodes there are 4 choices next, then 3, then 2, then 1."], big: "4! = 24 orders", picture: { current: ["A"] } },
    { title: "Each tour has been counted twice", text: ["A tour and its reverse have the same length."], big: "24 ÷ 2 = 12 tours", picture: { chosen: TOUR, current: ["A"] } },
    { title: "It grows too fast", text: ["On 10 nodes there are 181 440 tours. So we trap the answer between two bounds."], picture: { table: { shortest: true, title: "Shortest distances" } } },
  ] },
];

const upperBound: Case[] = [
  { tab: "Nearest neighbour", question: "Find an upper bound by nearest neighbour.", steps: [
    { title: "Start at A", text: ["The nearest unvisited node is C, 3."], picture: { current: ["A"], looking: ["AB", "AC", "AE"] } },
    { title: "C, then B", text: ["From C the nearest is B, 2."], picture: { current: ["B"], done: ["A", "C"], chosen: ["AC", "BC"] } },
    { title: "Then D, then E", text: ["From B the nearest unvisited node is D, 5. Then E, 4."], picture: { current: ["E"], done: ["A", "B", "C", "D"], chosen: ["AC", "BC", "BD", "DE"] } },
    { title: "Return to the start", text: ["E back to A is 8. Do not choose it by nearness: you must go home."], big: "3 + 2 + 5 + 4 + 8 = 22", route: "ACBDEA" },
  ] },
  { tab: "Another start", question: "Can a different start give a better bound?", steps: [
    { title: "Start at D", text: ["D, E, C, B, A, then back to D."], picture: { current: ["D"], chosen: ["DE", "CE", "BC", "AB"] } },
    { title: "Close the tour", text: ["A to D is 9, by way of B."], big: "4 + 7 + 2 + 4 + 9 = 26", route: "DECBABD" },
    { title: "Keep the smallest", text: ["Every tour is an upper bound, so keep the best: 22 beats 26."], big: "Upper bound 22", picture: { chosen: TOUR } },
  ] },
  { tab: "Doubling the tree", question: "Find an upper bound from the minimum spanning tree.", steps: [
    { title: "Find the tree", text: ["Its length is 14."], picture: { chosen: TREE } },
    { title: "Go along every arc and back", text: ["This visits every node and returns."], big: "2 × 14 = 28", picture: { chosen: TREE, copies: TREE } },
    { title: "Compare", text: ["It is a valid upper bound, but a weak one. Nearest neighbour gave 22."], picture: { chosen: TOUR } },
  ] },
];

const lowerBound: Case[] = [
  { tab: "Delete A", question: "Find a lower bound by deleting A.", steps: [
    { title: "Remove A and its arcs", text: ["Any tour has two arcs at A and a path through the rest."], picture: { gone: "A", out: ["AB", "AC", "AE"] } },
    { title: "Tree for the rest", text: ["BC 2, DE 4, BD 5."], big: "11", picture: { gone: "A", out: ["AB", "AC", "AE"], chosen: ["BC", "DE", "BD"] } },
    { title: "Add A's two smallest arcs", text: ["AC 3 and AB 4."], big: "11 + 3 + 4 = 18", picture: { chosen: ["BC", "DE", "BD"], added: ["AC", "AB"] } },
  ] },
  { tab: "Delete D", question: "Can a different node give a better bound?", steps: [
    { title: "Remove D and its arcs", text: ["Find the tree on A, B, C and E."], picture: { gone: "D", out: ["BD", "CD", "DE"] } },
    { title: "Tree for the rest", text: ["BC 2, AC 3, CE 7."], big: "12", picture: { gone: "D", out: ["BD", "CD", "DE"], chosen: ["BC", "AC", "CE"] } },
    { title: "Add D's two smallest arcs", text: ["DE 4 and BD 5."], big: "12 + 4 + 5 = 21", picture: { chosen: ["BC", "AC", "CE"], added: ["DE", "BD"] } },
    { title: "Keep the largest", text: ["21 beats 18. The tree alone (12) is not the bound."], big: "Lower bound 21", picture: { chosen: ["BC", "AC", "CE"], added: ["DE", "BD"] } },
  ] },
];

const bounds: Case[] = [
  { tab: "What we know", question: "The lower bound is 21 and the upper bound is 22. What does that tell us?", steps: [
    { title: "Write the interval", text: ["The best tour is trapped between the two."], big: "21 ≤ best ≤ 22", picture: { chosen: TOUR } },
    { title: "Is the lower bound a tour?", text: ["No. Its arcs give C three connections and A only one."], picture: { chosen: ["BC", "AC", "CE"], added: ["DE", "BD"], current: ["A", "C"] } },
    { title: "So 21 is not proved", text: ["The bounds alone do not say whether a 21 tour exists. Checking all 12 tours shows that the shortest is 22."], big: "Best tour 22", picture: { chosen: TOUR } },
  ] },
  { tab: "Judge a claim", question: "Someone quotes a length for the best tour. Could it be right?", steps: [
    { title: "Below the lower bound", text: ["A claim of 20."], big: "Impossible", picture: {} },
    { title: "Between the bounds", text: ["A claim of 21."], big: "May or may not exist", picture: {} },
    { title: "When the bounds meet", text: ["If the upper bound equals the lower bound, that tour is optimal. The same is true if the lower bound arcs form a tour."], picture: { chosen: TOUR } },
  ] },
];

export const WORKED: Record<string, Case[]> = {
  words,
  "which-job": whichJob,
  "spanning-trees": spanningTrees,
  changes,
  "route-inspection": routeInspection,
  salesperson,
  "upper-bound": upperBound,
  "lower-bound": lowerBound,
  bounds,
};
