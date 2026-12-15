import type { DecisionProblem, SolveStep } from "./types";
import { Prose } from "./LpWorking";
import { Page as GamePage } from "./GameWorking";
import { GxLead } from "./GxWorking";
import { DimLead } from "./DimWorking";
import { MechLead } from "../mechanics/MechWorking";
import StepContent, { PAGE } from "../studio/StepContent";

// The whole solution as one open page, the same for every tool: what the problem gives (a lead: the finished graph, the pay-off table, what is known), then each step as its
// words (small, grey) and the working it adds (StepContent: one set of sizes, plain ink). Used by the phone page of every tool that writes its working; a tool supplies only its content.
// The Studio pop-up draws the same step frame itself (PhoneWorking), one step at a time.

function Lead({ problem, steps }: { problem: DecisionProblem; steps: SolveStep[] }) {
  if (problem.game) return <div style={{ fontSize: 17 }}><GamePage p={problem} v={steps[steps.length - 1]?.gameView} /></div>;
  if (problem.gx) return <GxLead p={problem} />;
  if (problem.dim) return <DimLead steps={steps} />;
  if (problem.mech) return <MechLead p={problem} />;
  return null;
}

export default function OpenSolution({ problem, steps }: { problem: DecisionProblem; steps: SolveStep[] }) {
  if (steps.length === 0) return null;
  return (
    <div className="flex flex-col gap-6">
      <Lead problem={problem} steps={steps} />
      {steps.map((st, i) => (
        <div key={i}>
          <div style={{ fontSize: PAGE.caption, color: "#475569", lineHeight: 1.45, marginBottom: 6 }}><Prose text={st.caption} /></div>
          <StepContent st={st} size="page" fresh={false} />
        </div>
      ))}
    </div>
  );
}
