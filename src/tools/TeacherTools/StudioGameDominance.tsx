import StudioSkill from "../../shared/studio/StudioSkill";
import { gameDominanceProps } from "../Decision/GameDominance";

// Studio Game Dominance — Dominance shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/game-dominance) switches over by changing one component name.
export default function StudioGameDominance() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...gameDominanceProps} />;
}
