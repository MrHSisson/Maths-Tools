import StudioSkill from "../../shared/studio/StudioSkill";
import { gamePayoffsProps } from "../Decision/GamePayoffs";

// Studio Game Payoffs — Pay-off Matrices shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/game-payoffs) switches over by changing one component name.
export default function StudioGamePayoffs() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...gamePayoffsProps} />;
}
