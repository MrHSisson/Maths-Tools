import StudioSkill from "../../shared/studio/StudioSkill";
import { networkFundamentalsProps } from "../Decision/NetworkFundamentals";

// Studio Network Fundamentals — Network Fundamentals shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/network-fundamentals) switches over by changing one component name.
export default function StudioNetworkFundamentals() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...networkFundamentalsProps} />;
}
