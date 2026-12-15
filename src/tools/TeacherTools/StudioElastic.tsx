import StudioSkill from "../../shared/studio/StudioSkill";
import { elasticProps } from "../FurtherMechanics/Elastic";

// Studio Elastic Strings and Springs — Elastic Strings and Springs shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route switches over by changing one component name.
export default function StudioElastic() {
  return <StudioSkill backHref="/further-mechanics" backLabel="Further Mechanics" {...elasticProps} />;
}
