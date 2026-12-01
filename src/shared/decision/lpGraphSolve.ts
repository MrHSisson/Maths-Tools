// The working of a Graphical LP "Draw the region" question: write the constraints (from a situation), draw each line from two points, test a point to see which
// side to shade, label the region R, then find every corner by solving the two lines that meet there. Every number comes from the exact maths of lpGraph.ts.
import { type Fr, fadd, fdiv, fmul, fsub, feq, fr } from "./dim";
import { frTex } from "./dimTex";
import { type GLine, type Objective, type Pt, greatestYTable, leastYTable, nearestWhole, objValue, surroundingPoints, testPoint, toNum } from "./lpGraph";
import { term, texEq, texLine } from "./lpGraphGen";
import { objLhs, objTex } from "./lpGraphSolveGen";
import type { DecisionProblem, LpRow, SolveStep } from "./types";

const NAME = "ABCDEF";
const coef = (k: number): string => (k === 1 ? "" : String(k));
const ptTex = (v: Pt): string => `(${frTex(v[0])},\\,${frTex(v[1])})`;
const wholeTex = (x: number, y: number): string => `(${x},\\,${y})`;

/** `diagram`: the region is given already drawn, so the working starts at the corners */
function buildRegion(p: DecisionProblem, diagram = false): SolveStep[] {
  const d = p.gx;
  if (!d) return [];
  const { lines } = d;
  const steps: SolveStep[] = [];
  const rows: LpRow[] = [];
  let drawn = diagram ? lines.length : 0, shaded = diagram ? lines.length : 0, region = diagram, vertices = 0;
  let skip = diagram;
  const push = (caption: string, add: LpRow[], tag?: "corners"): void => {
    if (skip) return;
    rows.push(...add);
    steps.push({ caption, edgeStates: {}, gxView: { drawn, shaded, region, vertices, rows: [...rows], fresh: add.length, ...(tag ? { tag } : {}) } });
  };
  const strictNote = (l: GLine): LpRow[] => (l.op === "<" || l.op === ">" ? [{ k: "note", t: "The inequality is strict, so the boundary is not part of the region: draw the line dotted." }] : []);

  // 1. the constraints as inequalities, when they came from a situation
  if (d.start === "situation") {
    push(`Write each limit as an inequality${d.obj ? ", and the aim as an objective" : ""}. The numbers of items cannot be negative, so $x \\ge 0$ and $y \\ge 0$ as well.`, [
      { k: "head", t: "The constraints" },
      ...lines.map((l, i): LpRow => ({ k: "tex", t: `${NAME[i]}:\\; ${texLine(l)}` })),
      { k: "tex", t: "x\\ge 0,\\; y\\ge 0" },
      ...(d.obj ? [{ k: "head", t: "The objective" } as LpRow, { k: "tex", t: objTex(d.obj) } as LpRow] : []),
    ]);
  }

  // 2. each line: draw it, then shade
  lines.forEach((l, i) => {
    if (diagram) return;
    const eq = texEq(l);
    const add: LpRow[] = [{ k: "head", t: `Line ${NAME[i]}` }, { k: "tex", t: eq }];
    const style = d.styles[i];
    if (style === "slope" || style === "supply") {
      const ix = l.c / l.a, iy = l.c / l.b;
      // with a coefficient of 1 the equation already says the answer: no arrow
      add.push({ k: "tex", t: l.b === 1 ? `x=0:\\;y=${iy}` : `x=0:\\;${coef(l.b)}y=${l.c}\\Rightarrow y=${iy}` }, { k: "tex", t: l.a === 1 ? `y=0:\\;x=${ix}` : `y=0:\\;${coef(l.a)}x=${l.c}\\Rightarrow x=${ix}` });
      add.push({ k: "words", t: `Join $${wholeTex(0, iy)}$ and $${wholeTex(ix, 0)}$.` });
    } else if (style === "vbound") add.push({ k: "words", t: `A vertical line through $${wholeTex(l.c, 0)}$.` });
    else if (style === "hbound") add.push({ k: "words", t: `A horizontal line through $${wholeTex(0, l.c)}$.` });
    else {
      const m = Math.abs(l.a === 1 ? l.b : l.a);
      const k = Math.max(1, Math.floor((0.7 * Math.min(d.win.xMax, d.win.yMax)) / m));
      const [x0, y0] = l.a === 1 ? [m * k, k] : [k, m * k];
      add.push({ k: "words", t: `It passes through the origin. When $${l.a === 1 ? `y=${k}` : `x=${k}`}$, $${l.a === 1 ? `x=${x0}` : `y=${y0}`}$, so it also passes through $${wholeTex(x0, y0)}$.` });
    }
    add.push(...strictNote(l));
    if (i === 0) add.push({ k: "note", t: "The axes are the lines $x=0$ and $y=0$; only the first quadrant is needed." });
    drawn = i + 1;
    push(`Draw line ${NAME[i]}: change the sign to $=$ and plot two points.`, add);

    const t = testPoint(l);
    const tx = t.at[0][0], ty = t.at[1][0];
    const v = l.a * tx + l.b * ty;
    const parts = [[l.a, tx], [l.b, ty]].filter(([k]) => k !== 0);
    const sub = parts.map(([k, v], n) => {
      const body = k === 1 || k === -1 ? String(v) : `${Math.abs(k)}(${v})`;
      return n === 0 ? (k < 0 ? `-${body}` : body) : k < 0 ? `-${body}` : `+${body}`;
    }).join("");
    const out = d.shading === "out";
    const words =
      (tx === 0 && ty === 0 ? "" : "The line passes through the origin, so test a point that is not on it. ") +
      (out
        ? t.holds ? `This is true, so $${wholeTex(tx, ty)}$ is on the wanted side: shade the other side.` : `This is false, so $${wholeTex(tx, ty)}$ is on the unwanted side: shade it.`
        : t.holds ? `This is true, so the region is on the same side as $${wholeTex(tx, ty)}$.` : `This is false, so the region is on the other side from $${wholeTex(tx, ty)}$.`);
    shaded = i + 1;
    push(`Test the point $${wholeTex(tx, ty)}$ in $${texLine(l)}$.`, [
      { k: "tex", t: `${sub}=${v}\\;${l.op === "≤" ? "\\le" : l.op === "≥" ? "\\ge" : l.op}\\;${l.c}\\ ?` },
      { k: "words", t: words },
    ]);
  });

  // 3. the region
  region = true;
  push(d.enclosed ? (d.shading === "out" ? "The part left unshaded is the feasible region. Label it $R$." : "The tinted part is the feasible region. Label it $R$.") : "The region is not enclosed: it goes on without limit, so there is no closed region to label.", [
    { k: "words", t: d.enclosed ? "The feasible region is the part that satisfies every constraint. Write $R$ in it." : "The feasible region satisfies every constraint but is open on one side." },
  ]);

  // 4. the corners
  const all: Array<{ name: string; a: number; b: number; c: number; tex: string }> = [
    ...lines.map((l, i) => ({ name: `line ${NAME[i]}`, a: l.a, b: l.b, c: l.c, tex: texEq(l) })),
    { name: "the $y$-axis", a: 1, b: 0, c: 0, tex: "x=0" },
    { name: "the $x$-axis", a: 0, b: 1, c: 0, tex: "y=0" },
  ];
  skip = false;
  if (d.noCorners) return steps; // the corners are not asked for: the working ends with the region
  d.vertices.forEach((vt, j) => {
    const on = all.filter((l) => feq(fadd(fmul(fr(l.a), vt[0]), fmul(fr(l.b), vt[1])), fr(l.c)));
    const first = on[0];
    const second = on.find((l) => l.a * first.b - l.b * first.a !== 0) ?? on[1];
    vertices = j + 1;
    push(`Find corner ${j + 1} by solving the equations of ${first.name} and ${second.name}.`, [
      { k: "head", t: `Corner ${j + 1}` },
      { k: "tex", t: first.tex },
      { k: "tex", t: second.tex },
      { k: "result", t: ptTex(vt) },
    ]);
  });

  push(`The vertices of ${d.enclosed ? "$R$" : "the region"} are ${d.vertices.map((v) => `$${ptTex(v)}$`).join(", ")}.`, [
    { k: "words", t: `The corners are ${d.vertices.map((v) => `$${ptTex(v)}$`).join(", ")}.` },
  ], "corners");
  return steps;
}

const fracTex = (f: Fr): string => frTex(f);
/** an objective line p·x + q·y = k: the crossing with each axis, as the working writes it */
const crossings = (o: Objective, k: Fr): LpRow[] => [
  { k: "tex", t: `${objLhs(o)}=${fracTex(k)}` },
  { k: "tex", t: `x=0:\\;y=${fracTex(fdiv(k, fr(o.q)))}` },
  { k: "tex", t: `y=0:\\;x=${fracTex(fdiv(k, fr(o.p)))}` },
];

/** Solve: the region (unless it is given), then the objective by the sliding line and/or the vertex table, then the statement of the answer */
function buildOptimise(p: DecisionProblem): SolveStep[] {
  const d = p.gx;
  if (!d || !d.obj || !d.best || !d.value) return [];
  const o = d.obj, maxim = o.sense === "max", L = maxim ? "P" : "C";
  const steps = buildRegion(p, d.start === "diagram");
  const last = steps[steps.length - 1].gxView!;
  const rows: LpRow[] = [...last.rows];
  const base = { drawn: d.lines.length, shaded: d.lines.length, region: true, vertices: d.vertices.length };
  // the objective lines stay on the graph once drawn
  let current: { ks: Fr[]; arrow: boolean } | undefined;
  let curLattice: { pts: boolean; around: boolean; best: boolean } | undefined;
  const push = (caption: string, add: LpRow[], extra: { objective?: { ks: Fr[]; arrow: boolean }; mark?: boolean; lattice?: { pts: boolean; around: boolean; best: boolean } } = {}): void => {
    rows.push(...add);
    if (extra.objective) current = extra.objective;
    if (extra.lattice) curLattice = extra.lattice;
    steps.push({ caption, edgeStates: {}, gxView: { ...base, rows: [...rows], fresh: add.length, ...extra, objective: current, lattice: curLattice } });
  };
  const [k1, k2] = d.ks ?? [fr(0), fr(0)]; // the objective lines are only drawn when the sliding line is the method, and a solve question always has them
  const bestTex = ptTex(d.best), valueTex = fracTex(d.value);
  const methods = d.methods ?? ["line"];
  const better = maxim ? "larger" : "smaller";

  if (methods.includes("line")) {
    push(`Draw two parallel objective lines, $${L}=${fracTex(k1)}$ and $${L}=${fracTex(k2)}$.`, [
      { k: "head", t: "Objective lines" },
      ...crossings(o, k1), ...crossings(o, k2),
      { k: "note", t: `Every line $${objLhs(o)}=k$ has the same slope, so these are parallel; choose values of $k$ that give whole intercepts.` },
    ], { objective: { ks: [k1, k2], arrow: false } });
    push(`Slide the ruler parallel to them, towards ${better} values of $${L}$, until the last point of ${d.enclosed ? "$R$" : "the region"} it touches.`, [
      { k: "words", t: `$${L}$ gets ${better} in the direction of the arrow. The last corner the line touches before it leaves the region is $${bestTex}$.` },
      { k: "tex", t: `${L}=${objLhs(o)}=${valueTex}` },
    ], { objective: { ks: [k1, k2, d.value], arrow: true }, mark: true });
  }
  if (methods.includes("table")) {
    const body = d.vertices.map((v) => `${ptTex(v)} & ${fracTex(objValue(o, v))}`).join(" \\\\ \\hline ");
    push(`Work out $${L}$ at every vertex.`, [
      { k: "head", t: "Vertex table" },
      { k: "tex", t: `\\begin{array}{|c|c|}\\hline \\mathrm{Vertex} & ${L} \\\\ \\hline ${body} \\\\ \\hline \\end{array}` },
    ]);
    push(`Pick the ${maxim ? "largest" : "smallest"} value of $${L}$.`, [{ k: "words", t: `The ${maxim ? "largest" : "smallest"} value is $${valueTex}$, at the vertex $${bestTex}$.` }], { mark: true });
  }
  const noun = d.nouns;
  if (d.integer) {
    // the items are whole: the best whole point is one of the four around the optimum
    const imethods = d.imethods ?? ["grid"];
    const around = surroundingPoints(d.lines, d.best);
    const near = nearestWhole(d.lines, d.best);
    const wb = d.integer.best, wbTex = ptTex(wb), wvTex = fracTex(d.integer.value);
    const nearTex = ptTex(near.at);
    push(`The optimum $${bestTex}$ is not a whole-number point, but $x$ and $y$ must be whole numbers.`, [
      { k: "head", t: "Whole numbers" },
      { k: "words", t: `No whole-number point can give ${maxim ? "more" : "less"} than $${L}=${valueTex}$. Look at the whole-number points close to $${bestTex}$.` },
    ], { mark: true, lattice: { pts: true, around: false, best: false } });
    if (imethods.includes("grid")) {
      const body = around.map((s) => `${ptTex(s.at)} & ${s.feasible ? "\\mathrm{yes}" : "\\mathrm{no}"} & ${s.feasible ? fracTex(objValue(o, s.at)) : "-"}`).join(" \\\\ \\hline ");
      const slip = d.integer.trap
        ? near.feasible
          ? `Rounding $${bestTex}$ to the nearest whole point gives $${nearTex}$, which is in $R$ but does not give the ${maxim ? "greatest" : "least"} ${L}.`
          : `Rounding $${bestTex}$ to the nearest whole point gives $${nearTex}$, which is not in $R$.`
        : `Here the nearest whole point, $${nearTex}$, is also the best.`;
      push("Test the four whole-number points around the optimum.", [
        { k: "head", t: "The four points" },
        { k: "tex", t: `\\begin{array}{|c|c|c|}\\hline (x,\\,y) & \\mathrm{In}\\ R? & ${L} \\\\ \\hline ${body} \\\\ \\hline \\end{array}` },
        { k: "words", t: slip },
      ], { mark: true, lattice: { pts: true, around: true, best: false } });
    }
    if (imethods.includes("table")) {
      const lo = Math.floor(toNum(d.best[0])) - 1, hi = Math.ceil(toNum(d.best[0])) + 1;
      const tab = (maxim ? greatestYTable : leastYTable)(d.lines, o).filter((r) => r.x >= lo && r.x <= hi);
      const body = tab.map((r) => `${r.x} & ${r.y} & ${fracTex(r.value)}`).join(" \\\\ \\hline ");
      push(`For each whole value of $x$ near the optimum, find the ${maxim ? "greatest" : "least"} whole value of $y$.`, [
        { k: "head", t: maxim ? "Greatest y for each x" : "Least y for each x" },
        { k: "tex", t: `\\begin{array}{|c|c|c|}\\hline x & y_{\\${maxim ? "max" : "min"}} & ${L} \\\\ \\hline ${body} \\\\ \\hline \\end{array}` },
        { k: "words", t: `The ${maxim ? "greatest" : "least"} value in the table is $${wvTex}$, at $${wbTex}$.` },
      ], { mark: true, lattice: { pts: true, around: false, best: false } });
    }
    push(`The best whole-number point is $${wbTex}$.`, [
      { k: "result", t: `${L}=${wvTex}\\quad\\mathrm{at}\\quad${wbTex}` },
      ...(d.start === "situation" && noun ? [{ k: "words", t: `Make $${wb[0][0]}$ ${noun[0].plural} and $${wb[1][0]}$ ${noun[1].plural}.` } as LpRow] : []),
      { k: "note", t: maxim ? `This is less than $${valueTex}$, the best value when $x$ and $y$ need not be whole: the real value can be lower than the model's.` : `This is more than $${valueTex}$, the best value when $x$ and $y$ need not be whole: the real cost can be higher than the model's.` },
    ], { mark: false, lattice: { pts: true, around: false, best: true } });
    return steps;
  }
  const unit = d.start === "situation" && noun && o.p > 0 && o.q > 0 ? (maxim ? "maximum profit" : "minimum cost") : undefined;
  push(unit ? `So the ${unit} is £${fracTex(d.value)}.` : `State the ${maxim ? "maximum" : "minimum"} value and where it occurs.`, [
    { k: "result", t: `${L}_{\\${maxim ? "max" : "min"}}=${valueTex}\\quad\\mathrm{at}\\quad${bestTex}` },
    ...(unit && noun ? [{ k: "words", t: `Make $${fracTex(d.best[0])}$ ${noun[0].plural} and $${fracTex(d.best[1])}$ ${noun[1].plural} for a ${unit} of £$${valueTex}$.` } as LpRow] : []),
  ], { mark: true });
  if (d.reason?.type === "binding") {
    // which limits are used up at the optimum, and how much of the others is left
    const lhs = (l: GLine): string => `${term(l.a, "x", true)}${term(l.b, "y", l.a === 0)}`;
    const rowsB = d.lines.map((l, i): LpRow => {
      const val = fadd(fmul(fr(l.a), d.best![0]), fmul(fr(l.b), d.best![1]));
      const slack = fsub(fr(l.c), val);
      return { k: "tex", t: `${NAME[i]}:\\;${lhs(l)}=${fracTex(val)}${slack[0] === 0 ? `=${l.c}\\quad\\mathrm{binding}` : `<${l.c}\\quad\\mathrm{slack}=${fracTex(slack)}`}` };
    });
    const binding = d.lines.map((l, i) => (feq(fadd(fmul(fr(l.a), d.best![0]), fmul(fr(l.b), d.best![1])), fr(l.c)) ? NAME[i] : "")).filter(Boolean);
    const loose = d.lines.map((_, i) => NAME[i]).filter((n) => !binding.includes(n));
    push("Put the optimum into each constraint: a binding constraint is an equality.", [
      { k: "head", t: "Binding constraints" },
      ...rowsB,
      { k: "words", t: `${binding.join(" and ")} ${binding.length === 1 ? "is" : "are"} binding${d.start === "situation" ? " (used up completely)" : ""}. ${loose.length ? `${loose.join(" and ")} ${loose.length === 1 ? "has" : "have"} slack: ${d.start === "situation" ? "some is left over" : "the constraint is not at its limit"}.` : ""}` },
    ], { mark: true });
  }
  return steps;
}

/** Reasoning, redundant constraint: the region as usual, then test the corners in the extra line, then say why it follows from the others */
function buildReason(p: DecisionProblem): SolveStep[] {
  const d = p.gx;
  if (!d || d.reason?.type !== "redundant") return [];
  const { index, proof } = d.reason;
  const l = d.lines[index], name = NAME[index];
  const steps = buildRegion(p, d.start === "diagram");
  const rows: LpRow[] = [...steps[steps.length - 1].gxView!.rows];
  const base = { drawn: d.lines.length, shaded: d.lines.length, region: true, vertices: d.vertices.length };
  const push = (caption: string, add: LpRow[]): void => {
    rows.push(...add);
    steps.push({ caption, edgeStates: {}, gxView: { ...base, rows: [...rows], fresh: add.length } });
  };
  const lhs = (x: GLine): string => `${term(x.a, "x", true)}${term(x.b, "y", x.a === 0)}`;
  const at = (x: GLine, v: Pt): Fr => fadd(fmul(fr(x.a), v[0]), fmul(fr(x.b), v[1]));
  const body = d.vertices.map((v) => `${ptTex(v)} & ${fracTex(at(l, v))} & <${l.c}`).join(" \\\\ \\hline ");
  push(`Line ${name} does not touch $R$: test the corners of $R$ in $${texLine(l)}$.`, [
    { k: "head", t: `Corners in ${name}` },
    { k: "tex", t: `\\begin{array}{|c|c|c|}\\hline \\mathrm{Corner} & ${lhs(l)} & \\mathrm{Limit} \\\\ \\hline ${body} \\\\ \\hline \\end{array}` },
    { k: "words", t: `Every corner is strictly inside line ${name}, so the whole of $R$ is: ${name} cuts nothing off.` },
  ]);
  const why: LpRow[] = [{ k: "head", t: `Why ${name} follows from the others` }];
  if (proof.how === "bound") {
    const v = d.lines[proof.via], k = proof.axis === "x" ? v.a : v.b, other = proof.axis === "x" ? v.b : v.a, o = proof.axis === "x" ? "y" : "x", me = proof.axis;
    why.push(
      { k: "tex", t: texLine(v) },
      { k: "tex", t: `${k === 1 ? "" : k}${me}\\le ${v.c}-${other === 1 ? "" : other}${o}\\le ${v.c}` },
      { k: "tex", t: `${me}\\le ${fracTex(fr(v.c, k))}<${l.c}` },
      { k: "words", t: `Since $${o}\\ge 0$, the term in $${o}$ can only reduce the left side, so $${me}$ is already at most $${fracTex(fr(v.c, k))}$, which is less than $${l.c}$.` },
    );
  } else if (proof.how === "sum") {
    const [[m1, i], [m2, j]] = proof.parts, A = d.lines[i], B = d.lines[j];
    const mult = (m: number, s: string): string => (m === 1 ? `(${s})` : `${m}(${s})`);
    why.push(
      { k: "tex", t: `${mult(m1, lhs(A))}+${mult(m2, lhs(B))}\\le ${m1 === 1 ? "" : `${m1}\\times `}${A.c}+${m2 === 1 ? "" : `${m2}\\times `}${B.c}` },
      { k: "tex", t: `${lhs({ a: proof.sum.a, b: proof.sum.b, op: "≤", c: 0 })}\\le ${proof.sum.c}<${l.c}` },
      { k: "words", t: `Adding ${m1 === 1 ? "" : `${m1} times `}${NAME[i]} to ${m2 === 1 ? "" : `${m2} times `}${NAME[j]} gives a constraint that is always true on $R$, and its limit $${proof.sum.c}$ is less than $${l.c}$.` },
    );
  } else {
    const v = d.lines[proof.of];
    why.push(
      { k: "tex", t: `${lhs(v)}\\le ${v.c}<${l.c}` },
      { k: "words", t: `${NAME[proof.of]} already says $${lhs(v)}\\le ${v.c}$, which is less than $${l.c}$, so ${name} says nothing new.` },
    );
  }
  push(`Explain why ${name} is redundant: it follows from the other constraints.`, why);
  push(`So constraint ${name} is redundant.`, [
    { k: "result", t: texLine(l) },
    { k: "words", t: `Removing ${name} leaves $R$ unchanged, so ${name} is redundant.` },
  ]);
  return steps;
}

type GxView = NonNullable<SolveStep["gxView"]>;
/** Reasoning, change: the original optimum (given), the change, whether the old optimum is still allowed, the changed problem solved by the same working as Solve (corners, table, answer), then the comparison */
function buildChange(p: DecisionProblem): SolveStep[] {
  const d = p.gx;
  if (!d || d.reason?.type !== "change" || !d.obj || !d.best || !d.value) return [];
  const { how, index, was, before } = d.reason;
  const n0 = before.lines.length, n1 = d.lines.length;
  const steps: SolveStep[] = [];
  const rows: LpRow[] = [];
  const push = (caption: string, add: LpRow[], view: Partial<GxView>): void => {
    rows.push(...add);
    steps.push({ caption, edgeStates: {}, gxView: { drawn: n1, shaded: n1, region: true, vertices: 0, ...view, rows: [...rows], fresh: add.length } });
  };
  const lhs = (x: GLine): string => `${term(x.a, "x", true)}${term(x.b, "y", x.a === 0)}`;
  const line = index !== undefined ? d.lines[index] : undefined;
  const ghost = how === "limit";

  push(`The original problem has its optimum at $${ptTex(before.best)}$.`, [
    { k: "head", t: "Before the change" },
    { k: "words", t: `$P=${objLhs(before.obj)}$ is greatest at $${ptTex(before.best)}$, where $P=${fracTex(before.value)}$.` },
  ], { version: "before", drawn: n0, shaded: n0, mark: true });

  // the change
  if (how === "objective") {
    push("The objective changes. The region stays the same.", [
      { k: "head", t: "The change" },
      { k: "tex", t: `P=${objLhs(before.obj)}\\;\\to\\;P=${objLhs(d.obj)}` },
      { k: "words", t: "The constraints have not changed, so the region and its corners are the same: only the value of the objective at each corner changes." },
    ], { version: "after" });
  } else if (how === "limit" && line && was) {
    push(`Constraint ${NAME[index!]} changes: the new line is parallel to the old one.`, [
      { k: "head", t: "The change" },
      { k: "tex", t: `${texLine(was)}\\;\\to\\;${texLine(line)}` },
      { k: "words", t: `The new line crosses the axes at $${wholeTex(line.c / line.a, 0)}$ and $${wholeTex(0, line.c / line.b)}$; the old one is shown dashed.` },
    ], { version: "after", ghost: true });
  } else if (line) {
    push("A new constraint is added.", [
      { k: "head", t: "The change" },
      { k: "tex", t: texLine(line) },
      { k: "words", t: line.b === 0 ? `A vertical line through $${wholeTex(line.c, 0)}$.` : line.a === 0 ? `A horizontal line through $${wholeTex(0, line.c)}$.` : `It crosses the axes at $${wholeTex(line.c / line.a, 0)}$ and $${wholeTex(0, line.c / line.b)}$.` },
    ], { version: "after" });
  }

  // is the old optimum still allowed?
  let allowed = true;
  if (how === "objective") {
    push("The old optimum is still in the region, but it may no longer be the best point.", [
      { k: "words", t: `$${ptTex(before.best)}$ is still allowed, because the region has not changed. Test every corner with the new objective.` },
    ], { version: "after" });
  } else if (line) {
    const val = fadd(fmul(fr(line.a), before.best[0]), fmul(fr(line.b), before.best[1]));
    allowed = toNum(val) <= line.c; // a changed or added limit is always a ≤ line
    push(`Is the old optimum $${ptTex(before.best)}$ still allowed?`, [
      { k: "tex", t: `${lhs(line)}=${fracTex(val)}\\;${allowed ? "\\le" : ">"}\\;${line.c}` },
      { k: "words", t: allowed ? "It still satisfies the constraint, so it is still in the region." : "It breaks the constraint, so it is no longer in the region: the optimum must move." },
    ], { version: "after", ghost });
  }

  // the changed problem, solved as in Solve (the region is known, so it starts at the corners)
  const changed: DecisionProblem = { ...p, gx: { ...d, kind: "solve", start: "diagram", methods: ["table"], show: "full", reason: undefined } };
  for (const st of buildOptimise(changed)) {
    const v = st.gxView!;
    rows.push(...v.rows.slice(v.rows.length - v.fresh)); // each step of the changed problem's working is the page so far, so only the rows it added are new here
    steps.push({ ...st, gxView: { ...v, rows: [...rows], version: "after", ghost } });
  }

  // the comparison
  const moved = `The optimal point moves from $${ptTex(before.best)}$ to $${ptTex(d.best)}$.`;
  const value = toNum(d.value) > toNum(before.value) ? "rises" : "falls";
  push("Compare the new optimum with the old one.", [
    { k: "head", t: "Comparison" },
    { k: "words", t: how === "objective" ? `${moved} The maximum of the new objective is $P=${fracTex(d.value)}$.` : `${moved} The maximum ${value} from $P=${fracTex(before.value)}$ to $P=${fracTex(d.value)}$.` },
    { k: "words", t: how === "objective" ? "The old optimum is still allowed, but it is no longer the best point." : allowed ? "The old optimum is still allowed, but it is no longer the best point." : "The old optimum is no longer allowed." },
  ], { version: "after", ghost, vertices: d.vertices.length, mark: true });
  return steps;
}

/** Working Shown: every step; the step that lists the corners and the answer; or the answer alone. A kept step shows only the rows it adds (the page so far is the work of the steps left out), on the graph as it stands then. */
function shown(steps: SolveStep[], show: "full" | "vertices" | "answer" | undefined): SolveStep[] {
  if (!show || show === "full" || steps.length <= 1) return steps;
  const keep = new Set<number>([steps.length - 1]);
  if (show === "vertices") steps.forEach((s, i) => { if (s.gxView?.tag === "corners") keep.add(i); });
  return [...keep].sort((a, b) => a - b).map((i) => {
    const v = steps[i].gxView!;
    const rows = v.rows.slice(v.rows.length - v.fresh);
    return { ...steps[i], gxView: { ...v, rows, fresh: rows.length } };
  });
}
export const solveRegion = (p: DecisionProblem): SolveStep[] => shown(buildRegion(p), p.gx?.show);
export const solveOptimise = (p: DecisionProblem): SolveStep[] => shown(buildOptimise(p), p.gx?.show);
export const solveReason = (p: DecisionProblem): SolveStep[] => shown(p.gx?.reason?.type === "redundant" ? buildReason(p) : p.gx?.reason?.type === "change" ? buildChange(p) : buildOptimise(p), p.gx?.show);
