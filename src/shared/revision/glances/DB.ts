// Networks (Decision DB). Sources: specs/knowledge/reruns/DB. The examples all use one network: AB 2, BC 3, CD 4, AD 6, AC 7.
import type { Glance } from "../GlancePage";

const glance: Glance = {
  title: "Networks",
  idea: "A network is a graph with a number (a weight) on each arc: a distance, a time or a cost. Almost every question asks for the cheapest way to do something, so first decide what must be done: connect every node, use every arc, or visit every node.",
  words: [
    ["Weight", "The value on an arc. A walk pays it each time it uses the arc."],
    ["Spanning tree", "Arcs joining every node with no cycle."],
    ["Degree", "The number of arc ends at a node. A node is odd or even by this count."],
    ["Eulerian", "Connected with no odd node: a closed trail can use every arc once."],
    ["Semi-Eulerian", "Connected with two odd nodes: a trail runs from one to the other."],
    ["Tour", "A closed walk visiting every node."],
    ["Bound", "A limit on the best answer, from above (upper) or below (lower)."],
  ],
  know: { title: "Choose the method by the job", rows: [
    ["connect every node", "minimum spanning tree"],
    ["use every arc", "route inspection"],
    ["visit every node and return", "travelling salesperson"],
    ["spanning tree on n nodes", "n − 1 arcs"],
    ["number of odd nodes", "always even"],
    ["the optimal tour", "lower bound ≤ it ≤ upper bound"],
  ], note: "A direct arc need not be the shortest way between its ends." },
  jobsTitle: "Four jobs",
  jobs: [
    {
      name: "Minimum spanning tree",
      steps: ["Kruskal: take arcs in order of weight, rejecting any that makes a cycle.", "Prim: grow one tree, always adding the cheapest arc to a new node.", "Stop at n − 1 arcs. List them in order and add the weights."],
      example: ["Arcs: AB 2, BC 3, CD 4, AD 6, AC 7.", "Kruskal takes AB, BC, CD", "Prim from C takes CB, BA, CD", "Total 9"],
    },
    {
      name: "Route inspection",
      steps: ["List the odd nodes.", "Try every way of pairing them, using shortest paths.", "Add the cheapest pairing to the total of all the arcs."],
      example: ["The same network: the arcs total 22.", "A and C are odd", "Repeat A to B to C (5), not AC (7)", "Shortest closed route 27"],
    },
    {
      name: "Upper bound: nearest neighbour",
      steps: ["Use the table of shortest distances.", "From the start, go to the nearest node not yet visited.", "Return to the start and add. Keep the smallest of your upper bounds."],
      example: ["The same network, starting at A.", "A B C D A", "2 + 3 + 4 + 6", "Upper bound 15"],
    },
    {
      name: "Lower bound: delete a node",
      steps: ["Delete one node and its arcs.", "Find the minimum spanning tree of the rest.", "Add the two cheapest arcs from the deleted node. Keep the largest of your lower bounds."],
      example: ["The same network, deleting D.", "tree AB, BC costs 5", "two cheapest from D: 4 and 6", "Lower bound 15, so the tour of 15 is optimal"],
    },
  ],
  signals: [
    ["laying cable or pipes", "Each link is paid for once: a minimum spanning tree."],
    ["gritting or inspecting every road", "Every arc at least once: route inspection."],
    ["deliveries that return to base", "Every node, back to the start: travelling salesperson."],
    ["“start and finish at different points”", "Leave those two nodes odd and pair the others."],
    ["“this link must be used”", "Put it in the tree first, then carry on with Kruskal."],
    ["traffic, closures or one-way roads", "Change the weights, remove arcs or add directions, and say what that alters."],
  ],
  takeaways: [
    "Show the order arcs are chosen: the total alone does not show the method.",
    "Compare whole pairings, not just the cheapest pair.",
    "Nearest neighbour looks from the current node only. Prim looks from the whole tree.",
    "If the bounds are equal, that tour is optimal.",
  ],
};

export default glance;
