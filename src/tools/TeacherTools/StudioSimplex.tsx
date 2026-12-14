import StudioSkill from "../../shared/studio/StudioSkill";
import { condenseSimplexWorking } from "../../shared/decision/sxCondense";
import { simplexProps } from "../Decision/SimplexAlgorithm";

// Studio Simplex — The Simplex Algorithm shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/lp-simplex) switches over by changing one component name.
export default function StudioSimplex() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...simplexProps} condense={(steps) => condenseSimplexWorking(steps)} />;
}
