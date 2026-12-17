import StudioSkill from "../../shared/studio/StudioSkill";
import { travellingSalespersonProps } from "../Decision/TravellingSalesperson";

// Studio Travelling Salesperson — Travelling Salesperson shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/travelling-salesperson) switches over by changing one component name.
export default function StudioTravellingSalesperson() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...travellingSalespersonProps} />;
}
