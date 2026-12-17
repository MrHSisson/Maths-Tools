import StudioSkill from "../../shared/studio/StudioSkill";
import { dimensionalAnalysisProps } from "../FurtherMechanics/DimensionalAnalysis";

// Studio Dimensional Analysis — Dimensional Analysis shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/dimensional-analysis) switches over by changing one component name.
export default function StudioDimensionalAnalysis() {
  return <StudioSkill backHref="/further-mechanics" backLabel="Further Mechanics" {...dimensionalAnalysisProps} />;
}
