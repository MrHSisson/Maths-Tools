import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { ListCard } from "../decision/DecisionShell";
import type { DecisionProblem, SolveStep } from "../decision/types";
import { Prose } from "../decision/LpWorking";
import StepContent, { PAGE, captionHead, tableauAt, withoutTableaus, type StepSize } from "./StepContent";
import { SxBlocksOnly } from "../decision/SxWorking";
import { GxGraphOnly } from "../decision/GxWorking";
import { MechPinned, buildChosen } from "../mechanics/MechWorking";
import { InlineMath } from "../components/MathRenderer";
import { ExpandButton } from "./Expandable";
import { BigPicture, type PicturePart } from "./PicturePair";
import PanelStrip from "./PanelStrip";

// The working on a phone: no split and no big canvas. The graph (when there is one) stays pinned at a modest size at the top; below it the steps come down the page in small
// type. By default each finished step folds to one line (tap to open it again) so only the step you are on is open, with the lines it adds in blue.
// `open` (the phone's own pop-up) keeps every step so far open at reading size, like one page written down the screen, and scrolls to the newest step.

export default function PhoneWorking({ problem, steps, idx, answer, shown, parts, pinGraph = true, sxPicture, roomy = false, open: allOpen = false, scale = 1 }: { /** two pictures that belong together at a step (a network and its matrix), pinned as pages to swipe between */ parts?: (st: SolveStep | undefined) => PicturePart[] | null; /** the tool's own picture at a step (a network, a flow, the critical-path boxes): pinned at the top as the developing picture, as the graph is */ shown?: (st: SolveStep | undefined) => ReactNode; problem: DecisionProblem; steps: SolveStep[]; idx: number; answer: string[] | null; pinGraph?: boolean; /** a simplex tableau is the picture (pinned here, or the laptop's Picture card): the steps hold only the words and lines */ sxPicture?: boolean; roomy?: boolean; open?: boolean; /** projection: the open page enlarged (laptop pop-up) */ scale?: number }) {
  const [opened, setOpened] = useState<Record<number, boolean>>({});
  const endRef = useRef<HTMLDivElement>(null);
  const newest = useRef<HTMLLIElement>(null);
  useEffect(() => {
    // an open page brings the top of the newest step into view (a little of the step before above it); folded steps just follow the end
    if (allOpen && newest.current) newest.current.scrollIntoView({ block: "start", behavior: "smooth" });
    else endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [idx, answer, allOpen]);
  const cur = steps[Math.min(idx, steps.length - 1)];
  const mech = problem.mech && buildChosen(problem.mech) ? { ...problem.mech, display: "build" as const } : problem.mech;   // a blurred diagram the teacher chose to Build keeps building
  // a network, a flow, a pay-off table or a critical-path picture that develops with the working (the graph and mechanics diagrams have their own pins above)
  const developing = !problem.gx && !problem.mech?.scene && !!(problem.network || problem.flow || problem.cpa || problem.game || steps.some((x) => x.flowView || x.cpaView || Object.keys(x.edgeStates ?? {}).length > 0));
  const pair = developing && parts && cur ? parts(cur) : null;
  const tab = (sxPicture ?? pinGraph) && cur && steps.some((x) => x.sxView) ? tableauAt(problem, steps, Math.min(idx, steps.length - 1)) : null;   // the Simplex tableau: the developing picture
  const size: StepSize = allOpen ? "page" : roomy ? "roomy" : "small";
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {problem.gx && pinGraph && (
        <div className="relative h-[220px] shrink-0 border-b border-slate-100 bg-slate-50/60"><GxGraphOnly p={problem} step={cur} /><ExpandButton render={() => <GxGraphOnly p={problem} step={cur} />} /></div>
      )}
      {developing && shown && pinGraph && cur && (
        <div className="relative shrink-0 border-b border-slate-100 bg-slate-50/60" data-developing-picture="">
          {pair
            ? <>
                <div className="relative h-[46vh] min-h-[260px]"><PanelStrip active={pair.find((x) => x.current)?.key} activeToken={`${idx}|${cur.caption}`} panels={pair.map((x) => ({ key: x.key, title: x.title, body: <div className="relative h-full w-full"><BigPicture part={x} /><ExpandButton render={() => x.node} /></div> }))} /></div>
              </>
            : <>
                <div className="relative h-[40vh] min-h-[230px] overflow-auto p-1"><div className="relative h-full min-w-[340px]">{shown(cur)}</div></div>
                <ExpandButton render={() => shown(cur)} />
              </>}
        </div>
      )}
      {tab && pinGraph && (
        <div className="relative h-[200px] shrink-0 border-b border-slate-100 bg-slate-50/60" data-developing-picture=""><SxBlocksOnly blocks={[tab]} grow /><ExpandButton render={() => <SxBlocksOnly blocks={[tab]} grow />} /></div>
      )}
      {mech?.scene && mech.display !== "hidden" && pinGraph && (
        <div className="relative shrink-0 border-b border-slate-100 bg-slate-50/60"><div className="flex h-[200px] items-center justify-center p-2 [&_svg]:h-full [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:max-w-full"><MechPinned data={mech} view={cur?.mechView} /></div><ExpandButton render={() => <div className="flex h-full items-center justify-center [&_svg]:h-full [&_svg]:max-h-full [&_svg]:w-auto [&_svg]:max-w-full"><MechPinned data={mech} view={cur?.mechView} /></div>} /></div>
      )}
      <div className={`min-h-0 flex-1 overflow-y-auto px-3 ${roomy ? "py-3" : "py-2"}`}>
        <ol style={scale !== 1 ? { zoom: scale } : undefined} className={`flex flex-col ${allOpen ? "pb-6 pl-3" : roomy ? "gap-2.5" : "gap-1.5"}`}>
          {steps.slice(0, idx + 1).map((st, i) => {
            const now = i === idx && !answer;
            const open = allOpen || now || opened[i];
            return (
              <li key={i} ref={i === idx && !answer ? newest : undefined} className={`${allOpen ? `relative scroll-mt-12 border-l-2 pb-6 pl-5 ${now ? "border-transparent" : "border-slate-200"}` : "scroll-mt-2"} ${allOpen ? "" : `rounded-lg ${now ? "bg-indigo-50/70 ring-1 ring-indigo-200" : "bg-white ring-1 ring-slate-100"}`}`}>
                {allOpen && <span aria-hidden className={`absolute -left-[11px] top-0 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ring-4 ring-white ${now ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"}`}>{i + 1}</span>}
                <button disabled={now || allOpen} onClick={() => setOpened((o) => ({ ...o, [i]: !o[i] }))} className={`flex w-full items-start gap-2 text-left ${allOpen ? "cursor-default px-0.5 pb-1.5" : "px-2.5 py-1.5"}`}>
                  {!allOpen && <span className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${now ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"}`}>{now ? i + 1 : <Check size={10} />}</span>}
                  <span style={allOpen ? { fontSize: PAGE.caption } : undefined} className={`min-w-0 flex-1 ${roomy ? "text-[16px]" : allOpen ? "" : "text-[13px]"} leading-snug ${now && !allOpen ? "font-medium text-slate-900" : allOpen ? "text-slate-600" : `text-slate-500 ${open ? "" : "truncate"}`}`}><Prose text={captionHead(st)} /></span>
                </button>
                {open && <div className={allOpen ? "" : st.sxView ? "px-2.5 pb-2" : "px-2.5 pb-2 pl-8"}><StepContent st={tab ? withoutTableaus(st) : st} size={size} fresh={now} />{now && st.list?.phoneInStep && st.list.items.length > 0 && <div className="mt-1.5"><ListCard list={st.list} compact /></div>}</div>}
              </li>
            );
          })}
          {answer && (
            <li data-closing-answer="" className={allOpen ? "relative pl-5 text-[17px] font-semibold text-slate-900" : "rounded-lg bg-green-50 px-3 py-2 text-[15px] font-semibold text-green-800 ring-1 ring-green-600/35"}>
              {allOpen && <span aria-hidden className="absolute -left-[11px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white ring-4 ring-white">A</span>}
              {answer.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}
            </li>
          )}
        </ol>
        <div ref={endRef} />
      </div>
    </div>
  );
}
