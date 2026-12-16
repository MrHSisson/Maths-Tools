import StudioSkill from "../../shared/studio/StudioSkill";
import { useDevMode } from "../../devMode";
import { networkFlowsProps } from "../Decision/NetworkFlows";
import { FLOW_SCOPES } from "../Decision/flowScopes";

// Studio Refining flow models — one of the six Network flows pages (a page for each part of the specification, plus the exam), in the Studio design.
// Same generators and working as Network Flows; only the questions on offer and the page around them change. Developing-tools mode only.
export default function StudioFlowRefine() {
  const dev = useDevMode();
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...networkFlowsProps(dev, FLOW_SCOPES.find((s) => s.id === "refine"))} />;
}
