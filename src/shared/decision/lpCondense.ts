import type { SolveStep } from "./types";

// Linear Programming working, folded to its key steps. The solvers write the working the way a lesson wants it (draw the line, then test a point, then shade; for a constraint, work out each
// item's amount, add them up, put the line in lowest terms…). An exam question wants the same working in fewer, bigger steps, so this merges the runs that belong together into one step
// that shows the page as it stands at the end of the run. The merged step keeps the run behind it in `more`; the unmerged working is still there to be played step by step.

interface Run { key: string; caption: (parts: SolveStep[]) => string; phase?: string }

/** which run a step belongs to (steps with no run stay as they are) */
function runOf(st: SolveStep): Run | null {
  const c = st.caption;
  const n = c.match(/^Constraint (\d+)\./)?.[1];
  if (n) return { key: `c${n}`, phase: `Constraint ${n}`, caption: () => `Constraint ${n}. Work out what each kind of item uses, add it up, and write the constraint in its lowest terms.` };
  if (st.phase === "Non-negativity" || st.phase === "Integers") return { key: "sign", phase: "Non-negativity", caption: (ps) => (ps.some((p) => p.phase === "Integers") ? "The variables cannot be negative, and only whole numbers are possible, so they must be integers." : c) };
  const L = c.match(/^Draw line (\w+):/)?.[1];
  if (L) return { key: `line${L}`, phase: `Line ${L}`, caption: (ps) => `Line ${L}: plot two points${ps.some((p) => /^Test the point/.test(p.caption)) ? ", test a point and shade the unwanted side" : ""}.` };
  if (/^Test the point/.test(c)) return { key: "test", caption: (ps) => ps[0].caption };   // joined to the line before it below
  if (/^Find corner \d+/.test(c) || /^The vertices of/.test(c)) return { key: "corners", phase: "Corners", caption: () => "Find each corner of the feasible region by solving the two lines that meet there, then list the vertices." };
  if (/^Draw two parallel objective lines/.test(c) || /^Slide the ruler/.test(c)) return { key: "objective", phase: "Objective line", caption: () => "Draw two parallel objective lines, then slide the ruler to the last point of the region." };
  return null;
}

/** a run as ONE step: the page at the end of the run, with everything the run added marked as new */
function oneStep(parts: SolveStep[], caption: string, phase?: string): SolveStep {
  const first = parts[0], last = parts[parts.length - 1];
  const view = (st: SolveStep) => st.lpView ?? st.gxView;
  const f = view(first), l = view(last);
  const fresh = f && l ? Math.max(0, l.rows.length - (f.rows.length - (f.fresh ?? 0))) : undefined;
  const merged: SolveStep = { ...last, caption, phase: phase ?? last.phase, more: parts };
  if (fresh !== undefined) {
    if (last.lpView) merged.lpView = { ...last.lpView, fresh };
    if (last.gxView) merged.gxView = { ...last.gxView, fresh };
  }
  return merged;
}

// The skill tool (no "Constraint n." in the captions) ends each constraint on a step whose phase is "The constraint"; what comes before it, back to the last heading, is that constraint's working.
const IN_CONSTRAINT = new Set(["One kind at a time", "Add them up", "Whole numbers", "Check", "Translate", "Cross-multiply", "Expand", "Collect", "Amounts", "Tidy", "Lowest terms", "Move to the left", "The constraint"]);
function runsOf(steps: SolveStep[]): (Run | null)[] {
  const runs = steps.map(runOf);
  if (steps.some((st) => /^Constraint \d+\./.test(st.caption)) || !steps.some((st) => st.phase === "The constraint")) return runs;
  let n = 0, from = -1;
  steps.forEach((st, i) => {
    if (!st.phase || !IN_CONSTRAINT.has(st.phase)) { from = -1; return; }
    if (from < 0) from = i;
    if (st.phase !== "The constraint") return;
    n++;
    const run: Run = { key: `k${n}`, phase: `Constraint ${n}`, caption: () => `Constraint ${n}. Build the line from the situation and write it in its lowest terms.` };
    for (let j = from; j <= i; j++) runs[j] = run;
    from = -1;
  });
  return runs;
}

export function condenseLpWorking(steps: SolveStep[]): SolveStep[] {
  const out: SolveStep[] = [];
  const runs = runsOf(steps);
  let run: SolveStep[] = [], cur: Run | null = null;
  const flush = () => {
    if (run.length === 1) out.push(run[0]);
    else if (run.length > 1 && cur) out.push(oneStep(run, cur.caption(run), cur.phase));
    run = []; cur = null;
  };
  for (const [i, st] of steps.entries()) {
    const r = runs[i];
    // a "Test the point" step belongs to the line it follows
    if (r && r.key === "test" && cur && cur.key.startsWith("line")) { run.push(st); continue; }
    if (r && cur && r.key === cur.key) { run.push(st); continue; }
    flush();
    if (r && r.key !== "test") { cur = r; run = [st]; } else out.push(st);
  }
  flush();
  return out;
}
