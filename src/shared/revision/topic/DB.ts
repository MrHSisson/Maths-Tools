// Networks (Decision DB). Sources: specs/knowledge/reruns/DB. Draft: not yet audited.
import type { Topic } from "./types";

const topic: Topic = {
  title: "Networks",
  areas: [
    {
      id: "words", title: "The words", subtitle: "Network, degree, cycle, tree",
      points: ["Arcs carry weights", "Degree: arcs at a node", "Tree: connected, no cycle"],
      cols: [
`. Network – nodes joined by arcs; each arc has a weight (distance, time, cost)
. Degree – number of arcs meeting at a node
. Odd node – odd degree. There is always an even number of them
. Cycle – a route back to its start, repeating no other node
. Tree – connected, with no cycles
. Complete network – every pair of nodes joined
. In a table, a dash means no arc
! The shortest path between two nodes may not be the direct arc`,
      ],
    },
    {
      id: "which-job", title: "Which job is it?", subtitle: "Link, travel every road, or visit every place",
      points: ["Link every node: tree", "Every road: inspection", "Every place: salesperson"],
      cols: [],
      table: [
        ["", "Spanning tree", "Route inspection", "Travelling salesperson"],
        ["You must", "link every node", "travel every arc", "visit every node and return"],
        ["Clue", "cables, pipes", "gritting, checking roads", "deliveries, visits"],
        ["Method", "Kruskal or Prim", "pair the odd nodes", "upper and lower bounds"],
        ["Answer", "a set of arcs", "a closed or open route", "a tour"],
      ],
      ask: "do the places only need linking, must every road be travelled, or must every place be visited?",
    },
    {
      id: "spanning-trees", title: "Spanning trees", subtitle: "Kruskal, Prim, Prim on a table",
      points: ["Smallest arcs, no cycles", "Or grow from one node", "n − 1 arcs"],
      cols: [
`. Minimum spanning tree: links all $n$ nodes with least total weight, using $n-1$ arcs
# Kruskal
= 1. List arcs, smallest first
= 2. Add the next arc unless it makes a cycle
= 3. Stop at $n-1$ arcs
# Prim
= 1. Choose a start node
= 2. Add the smallest arc from the tree to a new node
= 3. Repeat until every node is in`,
`# Prim on a table
= 1. Cross out the start row; number its column
= 2. Circle the smallest value in numbered columns
= 3. Cross out that row; number its column; repeat
# Maximum spanning tree
. Same methods, taking the largest arcs
+ List the arcs in the order you add them`,
      ],
    },
    {
      id: "changes", title: "When things change", subtitle: "Arcs removed, added or forced",
      points: ["Only part of the tree moves", "Rejoin with the smallest arc", "Forced arcs go in first"],
      cols: [
`. Remove an arc not in the tree
> same tree, same total
. Remove an arc in the tree
> rejoin the two parts with the smallest arc between them
. Add a new arc
> add it, then delete the largest arc in the cycle made`,
`. An arc must be used
> add it first, then carry on as normal
. A node may have only one arc
> tree without it, then add its smallest arc
. Most length you can remove and stay connected
> $\\text{total of all arcs}-\\text{minimum spanning tree}$`,
      ],
    },
    {
      id: "route-inspection", title: "Route inspection", subtitle: "Closed, free or given start and finish",
      points: ["Find the odd nodes", "Pair them by shortest paths", "Add the best pairing"],
      cols: [
`. Shortest route using every arc
# Closed route (start = finish)
= 1. List the odd nodes
= 2. Write every pairing
= 3. Total each, by shortest paths
= 4. $\\text{Length}=\\text{all arcs}+\\text{best pairing}$
. Pairings: 4 odd give 3, 6 odd give 15
. Visits to a node $=\\dfrac{\\text{degree}+\\text{repeats}}{2}$`,
`# No odd nodes
. $\\text{Length}=\\text{total of arcs}$
# Start and finish may differ
. 2 odd: start at one, end at the other; no repeats
. 4 odd: repeat the shortest path between two of them; start and end at the other two
# Start and finish given
. In the odd list, add each if missing, remove it if there; then pair`,
      ],
    },
    {
      id: "salesperson", title: "Travelling salesperson", subtitle: "Tours and shortest distances",
      points: ["Visit all and return", "Use shortest distances", "Lower ≤ best ≤ upper"],
      cols: [
`. Shortest route visiting every node and returning
. Classical: each node once
. Practical: nodes may be revisited
# Practical problem
= 1. Make a table of shortest distances
= 2. Find the tour on the table
= 3. Replace each step with the real path
# Number of tours (complete network)
. $\\dfrac{(n-1)!}{2}$ on $n$ nodes
. $(n-1)!$ if direction changes the length`,
      ],
    },
    {
      id: "upper-bound", title: "Upper bound", subtitle: "Nearest neighbour, doubling the tree",
      points: ["Any real tour", "Go to the nearest unvisited", "Keep the smallest"],
      cols: [
`. The length of any tour is an upper bound
# Nearest neighbour
= 1. Go to the nearest unvisited node
= 2. Repeat until all are visited
= 3. Return to the start
. Try other start nodes
# Doubling the tree
. $2\\times\\text{minimum spanning tree}$ (nodes revisited)
+ Best upper bound = the smallest`,
      ],
    },
    {
      id: "lower-bound", title: "Lower bound", subtitle: "Delete a node",
      points: ["Tree without one node", "Add its two smallest arcs", "Keep the largest"],
      cols: [
`# Delete a node
= 1. Remove one node and its arcs
= 2. Find the minimum spanning tree of the rest
= 3. Add the two smallest arcs from the removed node
. Repeat, removing other nodes
. If revisits are allowed, use the shortest distance table
+ Best lower bound = the largest
! The tree alone is not the bound: add both arcs`,
      ],
    },
    {
      id: "bounds", title: "Using the bounds", subtitle: "What the two numbers prove",
      points: ["Equal bounds: optimal", "Below lower: impossible", "Between: not proved"],
      cols: [
`. Write: $\\text{lower}\\le\\text{best}\\le\\text{upper}$
. $\\text{Upper}=\\text{lower}$: that tour is optimal
. Lower-bound arcs form a tour: it is optimal
. A length below the lower bound: impossible
. A length between the bounds: may or may not exist`,
      ],
    },
  ],
};

export default topic;
