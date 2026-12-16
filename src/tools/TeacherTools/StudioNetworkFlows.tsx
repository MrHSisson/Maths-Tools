import StudioSkill from "../../shared/studio/StudioSkill";
import { useDevMode } from "../../devMode";
import { networkFlowsProps } from "../Decision/NetworkFlows";

// Studio Network Flows — Network Flows shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/network-flows) switches over by changing one component name.
export default function StudioNetworkFlows() {
  const dev = useDevMode();
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...networkFlowsProps(dev)} />;
}
