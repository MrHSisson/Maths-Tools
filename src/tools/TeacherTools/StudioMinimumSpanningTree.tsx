import StudioSkill from "../../shared/studio/StudioSkill";
import { minimumSpanningTreeProps } from "../Decision/MinimumSpanningTree";

// Studio Minimum Spanning Tree — Minimum Spanning Tree shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/minimum-spanning-tree) switches over by changing one component name.
export default function StudioMinimumSpanningTree() {
  return <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...minimumSpanningTreeProps} />;
}
