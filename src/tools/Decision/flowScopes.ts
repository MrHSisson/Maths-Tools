// The six Studio pages Network flows is split into (one for each part of the specification, plus the exam): data only, so the Decision hub can link to them without loading the tool.
export interface FlowScope { id: string; title: string; path: string; purpose: string; blurb: string; subs: string[]; groups: Array<{ title: string; keys: string[] }>; /** keep the AS / A-level switch */ course: boolean; /** a "Reason about it" topic: short reasoning questions on the ideas that belong to this page (Explain and justify, split by specification point) */ reason?: { key: string; label: string; blurb: string; /** the specification statement it sits under on the hub */ ref: string; ideas: string[] } }
export const FLOW_SCOPES: FlowScope[] = [
  { id: "flows", title: "Flows", path: "/studio-flows", blurb: "DC1 · Find a flow and a missing flow", course: true, subs: ["initialFind", "missingFlow"], groups: [{ title: "Flows through a network", keys: ["initialFind", "missingFlow"] }],
    purpose: "Read a network of directed arcs and its flow: find a valid flow, and find a missing flow where flow in equals flow out." },
  { id: "cuts", title: "Cuts", path: "/studio-flow-cuts", blurb: "DC2 · The value of a cut", course: true, subs: ["cutValue", "cutTable"], reason: { key: "reasonCuts", label: "Reason about cuts", ref: "DC2", blurb: "What a cut tells you about a flow", ideas: ["deduce"] }, groups: [{ title: "Cuts", keys: ["cutValue", "cutTable"] }],
    purpose: "Find the capacity of a cut, and list the value of every cut in a network." },
  { id: "maxflow", title: "Max flow, min cut", path: "/studio-flow-max", blurb: "DC3 and DC4 · The theorem and supersources", course: true, subs: ["maxInspect", "maxFlow", "superST"], reason: { key: "reasonMax", label: "Reason about max flow", ref: "DC3", blurb: "Is this the maximum flow? What do a flow and a cut tell you together?", ideas: ["flowCut", "superWords", "claimMax"] },
    groups: [{ title: "Maximum flow and minimum cut", keys: ["maxInspect", "maxFlow"] }, { title: "Several sources or sinks", keys: ["superST"] }],
    purpose: "Find a maximum flow and show it is maximal with a minimum cut, including networks with several sources or sinks that need a supersource or supersink." },
  { id: "augment", title: "Augmenting flows", path: "/studio-flow-augment", blurb: "DC5 · Potentials and augmenting paths (A2)", course: false, subs: ["potentials", "augment"], reason: { key: "reasonAug", label: "Reason about augmenting", ref: "DC5", blurb: "Increasing a pipe, or switching one off", ideas: ["capacity", "pipeOff"] }, groups: [{ title: "Improving a flow", keys: ["potentials", "augment"] }],
    purpose: "Label the potentials on a flow and use them to find a flow-augmenting path." },
  { id: "refine", title: "Refining flow models", path: "/studio-flow-refine", blurb: "DC6 and DC7 · Restricted nodes and lower capacities (A2)", course: false, subs: ["nodeCap", "examLower"], reason: { key: "reasonRefine", label: "Reason about a refined model", ref: "DC6", blurb: "Which pipe to upgrade, forced arcs, an impossible flow, a restricted vertex", ideas: ["upgrade", "forced", "impossible", "restriction"] }, groups: [{ title: "Refining a model", keys: ["nodeCap", "examLower"] }],
    purpose: "Refine a flow problem: a vertex with a limit on the flow through it, and arcs with minimum as well as maximum capacities." },
  { id: "exam", title: "Network flows exam", path: "/studio-flow-exam", blurb: "Multi-part exam-style questions", course: true, subs: ["examAny", "examCut", "examFlow", "examSuper", "examTable", "examAug", "examAugSuper", "examForced"],
    groups: [{ title: "Exam style questions", keys: ["examAny", "examCut", "examFlow", "examSuper", "examTable", "examAug", "examAugSuper", "examForced"] }],
    purpose: "Multi-part questions in the style of the paper, mixing flows, cuts, supersources and augmenting." },
];


/** On the Studio the AS and A-level versions of two topics are ONE topic each (the course switch picks the version): old sub-tool → the sub-tool that now holds it */
export const FLOW_MERGED: Record<string, string> = { maxCut: "maxFlow", superAS: "superST" };
