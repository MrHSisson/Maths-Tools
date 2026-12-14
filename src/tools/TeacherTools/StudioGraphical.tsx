import StudioSkill from "../../shared/studio/StudioSkill";
import { condenseLpWorking } from "../../shared/decision/lpCondense";
import { graphicalProps } from "../Decision/GraphicalLP";

// Studio Graphical LP — Graphical Linear Programming shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/lp-graphical) switches over by changing one component name.
export default function StudioGraphical() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...graphicalProps} condense={(steps) => condenseLpWorking(steps)} />;
}
