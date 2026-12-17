import StudioSkill from "../../shared/studio/StudioSkill";
import { gameLpProps } from "../Decision/GameLp";

// Studio Game Lp — Games as Linear Programmes shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/game-lp) switches over by changing one component name.
export default function StudioGameLp() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...gameLpProps} />;
}
