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
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every endpoint, degree and total in 3,000 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "note", text: "A different network every time (300 of 300 at each level). The wording and the village setting never change: one sentence per level." },
    { check: "Flag", state: "note", text: "Thin. Level 1 only names an arc’s ends and weight. DB1 also means node and weight in other settings, and directed networks and loops, which appear on papers; none is asked." },
  ],
  "network-fundamentals/matrix": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on the network and its table in 3,900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level). Draws both ways, table to network and network to table." },
    { check: "Coverage", state: "note", text: "The table is always symmetrical with a dash for a missing arc. Papers also use part-filled tables, From/To tables and asterisks." },
  ],
  "network-fundamentals/least": [
    { check: "Maths accuracy", state: "pass", text: "A separate calculation agreed on every least distance and route in 900 questions across every level and option (options changed one at a time)." },
    { check: "Question variation", state: "pass", text: "A different network every time (300 of 300 at each level)." },
    { check: "Flag", state: "note", text: "Overlaps “Practical tours” and the first step of the travelling salesperson questions, which also complete a table of least distances." },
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
};
