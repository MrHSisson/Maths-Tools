import StudioSkill from "../../shared/studio/StudioSkill";
import { gameMixedProps } from "../Decision/GameMixed";

// Studio Game Mixed — Mixed Strategies shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/game-mixed) switches over by changing one component name.
export default function StudioGameMixed() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...gameMixedProps} />;
}
