import StudioSkill from "../../shared/studio/StudioSkill";
import { gamePlaySafeProps } from "../Decision/GamePlaySafe";

// Studio Game PlaySafe — Play-Safe and Stability shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/game-playsafe) switches over by changing one component name.
export default function StudioGamePlaySafe() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...gamePlaySafeProps} />;
}
