import StudioSkill from "../../shared/studio/StudioSkill";
import { routeInspectionProps } from "../Decision/RouteInspection";

// Studio Route Inspection — Route Inspection shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/route-inspection) switches over by changing one component name.
export default function StudioRouteInspection() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...routeInspectionProps} />;
}
