import StudioSkill from "../../shared/studio/StudioSkill";
import { networkModellingProps } from "../Decision/NetworkModelling";

// Studio Network Modelling — Network Modelling shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/network-modelling) switches over by changing one component name.
export default function StudioNetworkModelling() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...networkModellingProps} />;
}
