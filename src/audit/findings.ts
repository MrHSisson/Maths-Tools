// What Claude has checked for a sub-tool before it reaches the teacher, shown above their three calls. Key: "<tool id>/<sub-tool key>".

interface Finding { check: "Maths accuracy" | "Question variation" | "Coverage" | "Flag"; state: "pass" | "note"; text: string }

export const FINDINGS: Record<string, Finding[]> = {
  "cpa-times/forward": [
    { check: "Maths accuracy", state: "pass", text: "A separate forward pass agreed on every earliest start and minimum time in 6,000 questions (2,000 at each level, default options)." },
    { check: "Question variation", state: "pass", text: "There were only 4 project settings; there are now 12. Level 1 has about 80 different network shapes, Level 3 over 1,000." },
    { check: "Coverage", state: "note", text: "Exam networks have 10 to 13 activities, as at Level 3. They usually have no Start and End boxes; this tool always draws both, as some textbooks do. Keep them?" },
  ],
  "cpa-networks/network": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the times and critical paths behind the question in 400 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 35 at Level 1, over 140 at Level 2." },
  ],
  "cpa-networks/table": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the times and critical paths behind the question in 400 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 35 at Level 1, over 125 at Level 2." },
    { check: "Coverage", state: "note", text: "No current exam question asks for a whole table read off a network; only older papers do." },
  ],
  "cpa-times/backward": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every latest finish and earliest start in 900 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 38 at Level 1, over 280 at Level 3 in 300 sampled." },
  ],
  "cpa-times/full": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every time and every critical path in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 59 at Level 1, over 550 at Level 3 in 600 sampled." },
  ],
  "cpa-times/floatPaths": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every float, critical path and “starts first” answer in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 60 at Level 1, over 300 at Level 2." },
    { check: "Coverage", state: "note", text: "Exam questions never ask for float alone: it is one part of a longer question." },
  ],
  "cpa-times/unknown": [
    { check: "Maths accuracy", state: "pass", text: "In 1,200 questions, trying every possible value left only the stated answer. The working read “A, which finish” and “1 days”; both fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 38 at Level 1, over 190 at Level 2." },
    { check: "Coverage", state: "note", text: "Exams ask this for one mark: a missing box value or a duration on the critical path." },
  ],
  "cpa-changes/change": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the new completion time in 1,800 questions (answers giving a range were not re-derived). Wording faults (“1 weeks”, “A, which finish”) fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 220 at each level in 600 sampled." },
    { check: "Coverage", state: "note", text: "This is the biggest exam family: 5 of 16 current questions." },
  ],
  "cpa-changes/reason": [
    { check: "Maths accuracy", state: "note", text: "Times and sums checked in 1,600 questions and two wording faults fixed. The written reasons cannot be checked by script: read a few yourself." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 270 at each level in 800 sampled." },
  ],
  "cpa-changes/reasonA": [
    { check: "Maths accuracy", state: "note", text: "The answer is a written limitation, so there is no number to check: read a few yourself." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: 150 in 200 sampled." },
  ],
  "cpa-changes/shorten": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on which single activity to reduce and the new time, with no ties, in 600 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: about 150 at Level 1, about 190 at Level 3 in 200 sampled." },
  ],
  "cpa-charts/cascade": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the position of every bar in 720 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 95 at Level 1, about 170 at Level 3 in 240 sampled." },
    { check: "Coverage", state: "note", text: "Exam charts are early-start Gantt charts worth 3 marks (C-2, C-7). A level only." },
  ],
  "cpa-charts/histogram": [
    { check: "Maths accuracy", state: "pass", text: "Every histogram matched its schedule in 1,080 questions, and where workers can be reduced a search found no way to use fewer. “1 workers” fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 100 at each level in 360 sampled." },
    { check: "Coverage", state: "note", text: "Exam histograms: one or more workers per activity, no gaps under a block (C-4, C-14). A level only." },
  ],
  "cpa-charts/level": [
    { check: "Maths accuracy", state: "pass", text: "In 1,440 questions every levelled schedule kept the order and the limit, and a search found no shorter one." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: over 80 at Level 1, over 200 at Level 3 in 480 sampled." },
    { check: "Coverage", state: "note", text: "Only 6 current marks are levelling itself (C-4, C-8, C-14). A level only." },
  ],
  "cpa-charts/alloc": [
    { check: "Maths accuracy", state: "pass", text: "In 540 questions no worker was double booked, and a search found no smaller team and no quicker finish. “1 workers” fixed." },
    { check: "Question variation", state: "pass", text: "Different network shapes seen: about 75 at Levels 1 and 2, 65 at Level 3 in 180 sampled." },
    { check: "Coverage", state: "note", text: "Marked legacy: no current exam question asks who does which activity. Keep it, or hide it?" },
  ],
  "network-fundamentals/terms": [
    { check: "Maths accuracy", state: "pass", text: "A separate check agreed on the totals, degrees, route type, spanning tree and traversability in 180 seeded questions." },
    { check: "Question variation", state: "pass", text: "Level 1 has three settings (roads, rail times, cable costs) and uses both node/arc and vertex/edge. Level 3 answers come up about equally." },
    { check: "Coverage", state: "note", text: "Rebuilt on 7-node networks. No directed networks or loops, which appear on some papers." },
  ],
  "network-fundamentals/matrix": [
    { check: "Maths accuracy", state: "pass", text: "A separate check agreed on the network and its table in 240 seeded questions across every level and size." },
    { check: "Question variation", state: "pass", text: "Level 1 converts either way, Level 2 completes a part-drawn network and a part-filled table, Level 3 is directed with a From / To table. Small (3–5) or large (6–8 nodes)." },
    { check: "Coverage", state: "note", text: "A dash marks a missing arc; some papers use a blank or an asterisk. Level 3 has pairs joined both ways, with a different distance each way." },
  ],
  "network-fundamentals/least": [
    { check: "Maths accuracy", state: "pass", text: "A separate shortest-path check agreed on every blank and its route in 60 seeded tables; each shortest route is the only one." },
    { check: "Question variation", state: "pass", text: "Level 1 is one journey where the direct arc or the route with fewest arcs loses. Level 2 fills four (sometimes three) blank pairs, at least one joined directly and beaten by a detour." },
    { check: "Coverage", state: "pass", text: "Level 1 works by inspection: a route to beat, then the shortest arcs out first, stopping a path once it is no longer shorter. Level 2 is practice and states each shortest route." },
  ],
  "minimum-spanning-tree/kruskal": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the minimum tree, its total and the order of choosing in 4,200 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "A different network every time (300 of 300 at each level). One wording." },
    { check: "Flag", state: "note", text: "No maximum spanning tree anywhere in this tool. 2 of the 21 current networks questions are maximum spanning tree chains." },
    { check: "Coverage", state: "note", text: "No current question names Kruskal or Prim; they ask for the tree or its total, often with a changed link or why the real cost differs. Neither follow-up is asked here." },
  ],
  "minimum-spanning-tree/primNetwork": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the minimum tree, its total and every Prim step in 4,200 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "A different network every time (300 of 300 at each level). One wording." },
    { check: "Flag", state: "note", text: "Same question as Kruskal with a different method. Named algorithms appear only in older papers." },
  ],
  "minimum-spanning-tree/primMatrix": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the minimum tree, its total and every Prim step in 3,600 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Coverage", state: "pass", text: "The drawing of the vertices was shrunk to specks beside the table; fixed in this audit." },
  ],
  "minimum-spanning-tree/trees": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every verdict, tree and saving in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
  ],
  "minimum-spanning-tree/constraints": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the restricted minimum tree; the restriction always changes it in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "A different network every time (300 of 300 at each level). One wording, with no setting." },
    { check: "Flag", state: "note", text: "Exam questions ask for the effect of a banned or free link on a tree already found, in context. This asks for a new tree from scratch. It overlaps “Changing a network”." },
  ],
  "route-inspection/classify": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every degree and network type in 1,800 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Flag", state: "note", text: "This is graph theory (DA2, Eulerian and semi-Eulerian), and DA has no tool of its own. Move or share it?" },
  ],
  "route-inspection/closed": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every shortest length, with one best pairing in 4,500 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Coverage", state: "note", text: "Exam chains go on to judge fuel, time or a regulation, or say why the real time differs. Those follow-ups are not asked." },
  ],
  "route-inspection/open": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every shortest length and best finish in 4,500 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Coverage", state: "note", text: "One exam chain asks why the closed route might still be preferred. Not asked." },
  ],
  "route-inspection/walk": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on that each walk covers every arc, returns and is shortest in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Flag", state: "note", text: "Papers rarely ask for the walk itself; they ask for its length. Keep it as a skill practice only?" },
  ],
  "travelling-salesperson/cycles": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every verdict, route and length in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Flag", state: "note", text: "Hamiltonian cycles are graph theory (DA2), with no DA tool to hold them. Checking a written walk is much easier than the other topics here." },
  ],
  "travelling-salesperson/upper": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every nearest neighbour tour and length, with no ties in 3,600 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
  ],
  "travelling-salesperson/lower": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every deleted-vertex bound, never above the best tour in 3,000 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
  ],
  "travelling-salesperson/bounds": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on both bounds, with the best tour always between them in 3,000 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Coverage", state: "note", text: "Most bounds chains go on to judge a claim or a target time. This stops at the interval." },
  ],
  "travelling-salesperson/table": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every drive, its time and the service bounds in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Flag", state: "note", text: "Level 3 is very long (a full bounds question plus a trace and service time)." },
  ],
  "network-modelling/select": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every minimum and limit verdict at Levels 2 and 3 in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "Level 1 has only 3 tasks with 3 fixed answers; the network drawn makes no difference." },
    { check: "Flag", state: "note", text: "Lacks depth at Level 1. Levels 2 and 3 repeat spanning tree and route inspection questions with “choose a method” added." },
  ],
  "network-modelling/modify": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every new minimum cost and change in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "A different network every time (300 of 300 at each level). At Level 1 the cost is always unchanged, which pupils will spot; one cable setting." },
    { check: "Flag", state: "note", text: "Close to exam chains 3 and 4 (a banned link), but overlaps “Constrained trees”." },
  ],
  "network-modelling/evaluate": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every prediction error and deadline verdict at Levels 2 and 3 in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "Level 1 is one fixed answer (a steep road). Levels 2 and 3 have one wording each." },
    { check: "Flag", state: "note", text: "The one-mark parts on papers (why the real value differs, a limitation, an assumption) vary by context; this offers one. The weakest sub-tool in Networks." },
  ],
  "network-flows/initialFind": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on that the given flow is feasible and has the asked value in 2,400 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/missingFlow": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every missing flow, each with only one possible value in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/potentials": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on the flow and its value in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Coverage", state: "note", text: "No exam question gives the potentials and asks for the flow; it is the reverse of what papers ask. Keep as a warm-up?" },
  ],
  "network-flows/augment": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every augmenting path, its extra flow and the final value in 2,100 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/cutValue": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every cut value in 2,100 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Coverage", state: "note", text: "3 current one-mark questions are exactly this (circle or tick). No multiple-choice form." },
  ],
  "network-flows/cutTable": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every value in the table and what it shows in 1,500 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/maxInspect": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on that the flow shown is maximal, with its cut in 1,500 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "Close to “Max flow = min cut (AS)”: both are the AS maximum flow with a cut, one finding the flow and one the cut." },
  ],
  "network-flows/maxCut": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on the maximum flow and the cut in 1,500 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "On the site this is the AS version of “Max flow & min cut”; the audit lists it separately. See the flag on “Max flow by inspection”." },
  ],
  "network-flows/maxFlow": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every maximum flow in 2,100 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/nodeCap": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every restricted maximum flow, and that the restriction matters in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/superAS": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every added arc’s capacity in 1,500 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Coverage", state: "pass", text: "There was no “Reveal answer”; the added arcs are now given as the answer." },
    { check: "Flag", state: "note", text: "Thin: one step of adding totals. On papers it is one mark inside a longer question." },
  ],
  "network-flows/superST": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every added arc and maximum flow in 2,400 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examAny": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every part of the styles it draws from (listed below) in 5,000 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "Picks one of the exam styles at random." },
  ],
  "network-flows/examCut": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on each cut value and bound in 450 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examFlow": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on each missing flow and the proof in 450 questions across every level and option. Wording faults (“1 litres”) fixed." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examSuper": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on sources, sinks, added arcs, cut and bound in 450 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examTable": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every table value, maximum and drawn flow in 450 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "Developing-tools only, and one size (Level 1). It matches one current chain: release it?" },
  ],
  "network-flows/examAug": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on potentials, each augmenting path, the proof and the claim in 900 questions across every level and option. Wording faults (“1 litres”) fixed." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examAugSuper": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on added arcs, augmentation, proof and claim in 900 questions across every level and option. Wording faults (“1 litres”) fixed." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examLower": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on the cut, both claims and the one pipe worth upgrading in 450 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
  ],
  "network-flows/examForced": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on that the named arc really is forced, the impossible flow and the augmentation in 450 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "Developing-tools only, and long (two figures, about 14 minutes). The one current chain like it is 11 marks. Release it?" },
    { check: "Coverage", state: "note", text: "Some “impossible flow” model answers use a cut that is not the one giving the largest least flow. Still a valid proof." },
  ],
  "network-flows/reasonCuts": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every cut and bound in 450 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Coverage", state: "note", text: "Only one idea (what one cut tells you) unless the older ideas are switched on." },
    { check: "Flag", state: "note", text: "Developing-tools only." },
  ],
  "network-flows/reasonMax": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every claim, cut and conclusion in 1,350 questions across every level and option. Wording faults (“1 litres”) fixed. A garbled bracket in one supersource answer removed." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "Developing-tools only." },
  ],
  "network-flows/reasonAug": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every claim about a bigger or closed pipe in 900 questions across every level and option. Wording faults (“1 litres”) fixed." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "Developing-tools only." },
  ],
  "network-flows/reasonRefine": [
    { check: "Maths accuracy", state: "pass", text: "A separate maximum flow and cut calculation agreed on every upgrade, forced arc, impossible flow and restriction in 1,800 questions across every level and option." },
    { check: "Question variation", state: "pass", text: "A different network every time; one or two wordings, as on papers." },
    { check: "Flag", state: "note", text: "Developing-tools only. Four ideas in one topic; one-mark circle or tick forms, the commonest on papers, are not offered." },
  ],
  "lp-formulate/constraint": [
    { check: "Maths accuracy", state: "pass", text: "Sample constraints of every style read by hand and agree; the automatic wording tests pass. Fixed: “1 litres”, and “at least 25% less than” (marked the opposite way to its natural reading; now “exactly”)." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Flag", state: "note", text: "Not a paper question on its own: the current formulate questions ask for the whole model." },
  ],
  "lp-formulate/problem": [
    { check: "Maths accuracy", state: "pass", text: "Sample problems read by hand agree. The same two wording faults were fixed here." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "“Make as many as possible” (2 of the 18 current questions) is switched off by default, under Single Aim." },
    { check: "Coverage", state: "note", text: "No “state an assumption or a limitation” follow-up." },
  ],
  "lp-graphical/region": [
    { check: "Maths accuracy", state: "pass", text: "A separate brute-force solver agreed on every region and corner in 1,800 questions. Corners such as 3.3333 are now written as fractions." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
  ],
  "lp-graphical/solve": [
    { check: "Maths accuracy", state: "pass", text: "A separate brute-force solver agreed on every optimum and point in 1,950 questions. Fractions in place of rounded decimals." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "No range-of-the-objective question (“for which values is only this vertex optimal?”, a current 5-mark question) and no one-mark “circle the optimal vertex”." },
  ],
  "lp-graphical/integer": [
    { check: "Maths accuracy", state: "pass", text: "A separate brute-force solver agreed on every whole-number optimum in 2,250 questions." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
  ],
  "lp-graphical/reason": [
    { check: "Maths accuracy", state: "pass", text: "A separate brute-force solver agreed on every new optimum, binding and slack value and redundant line in 2,550 questions." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "Reasons about the model (assumptions, why a solution may not be usable) are not asked." },
  ],
  "lp-simplex/setup": [
    { check: "Maths accuracy", state: "pass", text: "The tableau comes from the same exact engine checked below; no separate re-reading of the tableau itself." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
  ],
  "lp-simplex/interpret": [
    { check: "Maths accuracy", state: "pass", text: "Tableaux come from runs whose final answers a separate solver confirmed; each reading was not re-checked on its own." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "No “for which values of k is this optimal?” (a current 4-mark question)." },
  ],
  "lp-simplex/practical": [
    { check: "Maths accuracy", state: "pass", text: "A separate brute-force solver agreed on the optimum and the best whole-number plan in 582 questions." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
  ],
  "lp-simplex/solve": [
    { check: "Maths accuracy", state: "pass", text: "A separate brute-force solver agreed on every final answer in 1,086 questions." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "pass", text: "The laptop page showed an empty box where the data table should be; fixed, and the phone button no longer covers the table." },
  ],
  "lp-simplex/forms": [
    { check: "Maths accuracy", state: "pass", text: "Fixed a real error: with a lower bound substituted out, “Reveal answer” gave the substituted values (y = 2, P = 18 instead of y = 5, P = 42). The working was right. A separate solver now agrees on 1,170 questions." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
  ],
  "lp-exam/lpAny": [
    { check: "Maths accuracy", state: "pass", text: "Draws from the three styles below." },
    { check: "Question variation", state: "pass", text: "A fresh question each time." },
    { check: "Flag", state: "note", text: "Lacks depth: 3 exam styles against 18 current questions in 5 families." },
  ],
  "lp-exam/lpF": [
    { check: "Maths accuracy", state: "pass", text: "Same generator and engine as “Formulate a problem”; samples read by hand." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "Always maximises profit from a table. No “as many as possible” and no longer 10-mark chain." },
  ],
  "lp-exam/lpG1": [
    { check: "Maths accuracy", state: "pass", text: "Sample questions checked by hand; built on the graphical generator checked above." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "Only draw then solve. Papers also finish a part-drawn graph, ask for the integer optimum and give a reason or assumption (6 to 11 marks)." },
  ],
  "lp-exam/lpS2": [
    { check: "Maths accuracy", state: "pass", text: "Built on the simplex engine checked above; samples read by hand." },
    { check: "Question variation", state: "pass", text: "A fresh question nearly every time across every level and option." },
    { check: "Coverage", state: "note", text: "One of three current simplex styles. No three-variable solve-and-modify (11 marks) or unknown-constant question." },
  ],
  "cpa-exam/exAsAny": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults. Fixed “1 minutes”." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exBuild": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exClaim": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exChange": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults. Fixed “1 minutes”." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exClock": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
    { check: "Flag", state: "note", text: "Network boxes are very small on a phone until the picture is enlarged." },
  ],
  "cpa-exam/exAlAny": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults. Fixed “1 minutes”." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exCascade": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults. Fixed “1 minutes”." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exTable": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
    { check: "Coverage", state: "pass", text: "The phone expand button no longer covers the table." },
  ],
  "cpa-exam/exHist": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exShorten": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
  ],
  "cpa-exam/exAlloc": [
    { check: "Maths accuracy", state: "pass", text: "The project tests check every answer against a separate critical-path calculation; 240 more questions gave no errors or text faults." },
    { check: "Question variation", state: "pass", text: "A fresh question every time (120 of 120 at each level)." },
    { check: "Flag", state: "note", text: "Redundant for the current course: worker allocation is from the earlier specification (the question says so). Left out of “Any”. Keep?" },
  ],
  "game-payoffs/gtRead": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every pay-off, best reply and guarantee in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-payoffs/gtBuild": [
    { check: "Maths accuracy", state: "pass", text: "“The other player’s table” answers agreed with a separate calculation; number-game, shared-total and cycle tables were not re-derived (the project tests cover them)." },
    { check: "Question variation", state: "pass", text: "About 330 distinct in 400 at each level: number games repeat sooner." },
    { check: "Flag", state: "note", text: "On a phone the widest (4×4, named players) tables are slightly clipped at the sides." },
  ],
  "game-playsafe/gtPlaySafe": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every maximin, minimax and play-safe strategy in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
    { check: "Coverage", state: "note", text: "No “circle the play-safe strategy” one-marker, and no follow-up that exploits a play-safe opponent (current papers ask it)." },
  ],
  "game-playsafe/gtStable": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on stability, saddle point and value in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
    { check: "Coverage", state: "note", text: "No “which value of x gives a stable solution” (a current 7-mark question): the only letter questions are about dominance." },
  ],
  "game-dominance/gtFind": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every dominated row and column in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-dominance/gtReduce": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every reduction and the stability of what is left in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-dominance/gtRange": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every range of x in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
    { check: "Flag", state: "note", text: "No current AQA question asks for a dominance range (the letter questions are about stability). Legacy or textbook depth?" },
  ],
  "game-mixed/gtMix2": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every strategy and value in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
    { check: "Coverage", state: "note", text: "Never asks for the expected number of plays or an assumption (current papers do)." },
  ],
  "game-mixed/gtMixGraph": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every strategy and value in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-mixed/gtMixReduce": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every reduction, strategy and value in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-lp/gtLpShift": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the constant, the new table and the value in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-lp/gtLpFormulate": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every constraint of the linear programme in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-lp/gtLpTableau": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every constraint and initial tableau row in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
  ],
  "game-lp/gtLpRead": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every strategy and value read from the tableau in 1,200 questions." },
    { check: "Question variation", state: "pass", text: "A new table nearly every time (400 sampled at each level)." },
    { check: "Coverage", state: "note", text: "Nothing asks to explain the conditions or rebuild the matrix from the programme (a current 5-mark question)." },
  ],
  "work-done/fd": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
  ],
  "work-done/grav": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Flag", state: "note", text: "Fixed in this audit: a crane was the object being lifted (now “a load”)." },
  ],
  "work-done/angle": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Flag", state: "note", text: "Fixed in this audit: “work done and average power” showed only the power as the answer." },
  ],
  "work-done/several": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Flag", state: "note", text: "The “particle” version can have a 1,200 kg particle pushed by 40 N: unrealistic." },
  ],
  "work-done/variable": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "About 350 distinct in 450." },
    { check: "Coverage", state: "note", text: "No work done from a force–distance graph (a current one-marker)." },
  ],
  "energy/kepe": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on all but the vector-velocity answers (the project tests cover those) in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
  ],
  "energy/workenergy": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Coverage", state: "note", text: "No “energy lost, does it reach the end?” or judge-a-claim part, which current questions use." },
  ],
  "energy/conserve": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the greatest-height question never said what to find, and on a slope a speed question could give a distance." },
  ],
  "power/avgpower": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
  ],
  "power/forcespeed": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Flag", state: "note", text: "Fixed in this audit: a crane was driven along roads with a resistance of a few newtons." },
  ],
  "power/powerslope": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
  ],
  "power/motion": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Flag", state: "note", text: "Speed–time graph and brake power questions match no current family in the record (textbook depth?). Fixed in this audit: 1t² was written instead of t²." },
  ],
  "elastic-strings/hooke": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
  ],
  "elastic-strings/epe": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
  ],
  "elastic-strings/elastic": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation, working from the wording alone, agreed on every answer in at least 900 questions." },
    { check: "Question variation", state: "pass", text: "Almost every question is new (450 sampled across levels and options)." },
    { check: "Coverage", state: "note", text: "No “does it reach?” or “what happens next” judgement, which most current elastic questions end with." },
  ],
  "dimensional-analysis/dims": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers in sampled questions at both levels." },
    { check: "Question variation", state: "pass", text: "Over 200 different questions in 600 at each level." },
  ],
  "dimensional-analysis/consistent": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on every sampled show, odd-term, missing-power and circle question." },
    { check: "Question variation", state: "pass", text: "Over 300 different questions in 600." },
    { check: "Coverage", state: "note", text: "Odd term out and missing power are textbook styles; the one current exam question is “show it is consistent”." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the four formulae to circle ran together with no gap between them." },
  ],
  "dimensional-analysis/powers": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on every set of powers in about 1,400 questions. The “no values work” answers were not re-derived." },
    { check: "Question variation", state: "note", text: "Level 3 repeats more: about 155 different questions in 600, with the same few situations (satellite, planet) coming back." },
  ],
  "dimensional-analysis/exAny": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
  ],
  "dimensional-analysis/exCircle": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
  ],
  "dimensional-analysis/exFind": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
  ],
  "dimensional-analysis/exConstant": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
  ],
  "dimensional-analysis/exConsistent": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
  ],
  "dimensional-analysis/exModels": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
  ],
  "dimensional-analysis/exZero": [
    { check: "Maths accuracy", state: "note", text: "Same generators as the skill tools, which were checked; these chains’ own answers were not re-derived one by one." },
    { check: "Flag", state: "note", text: "Possibly redundant: this older set of exam-style chains sits beside the separate exam tool, which covers all 13 exam chains in the record. Keep both?" },
    { check: "Coverage", state: "note", text: "“Show this power is zero” matches no current chain in the record." },
  ],
  "dimensional-analysis-exam/circleDim": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the choices ran together with no gap, and the header said “1 marks”." },
  ],
  "dimensional-analysis-exam/circleFormula": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the choices ran together with no gap, and the header said “1 marks”." },
  ],
  "dimensional-analysis-exam/consistent": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/constant": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/constantWhat": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/quantity": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/powers": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/showFirst": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the same letter could mean two quantities, or the model answer used a different letter from the question." },
  ],
  "dimensional-analysis-exam/dimensionless": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/explainK": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/stateForce": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/recall": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the same letter could mean two quantities, or the model answer used a different letter from the question." },
  ],
  "dimensional-analysis-exam/reject": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/catCircle": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the choices ran together with no gap, and the header said “1 marks”." },
  ],
  "dimensional-analysis-exam/catConsistent": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/catDims": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
  ],
  "dimensional-analysis-exam/catPredict": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the same letter could mean two quantities, or the model answer used a different letter from the question." },
  ],
  "dimensional-analysis-exam/any": [
    { check: "Maths accuracy", state: "pass", text: "A separate dimension calculation, reading each question’s wording, agreed on the answers it could read from 200 sampled questions; the written reasons were read by sample." },
    { check: "Question variation", state: "pass", text: "Plenty of different questions." },
    { check: "Coverage", state: "pass", text: "Matches its family and chain in the record." },
    { check: "Flag", state: "note", text: "Fixed in this audit: the same letter could mean two quantities, or the model answer used a different letter from the question." },
  ],
};
