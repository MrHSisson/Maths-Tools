import { CpaTool } from "../../shared/decision/CpaTool";
import StudioSkill from "../../shared/studio/StudioSkill";
import { CPA_SKILL_TOOLS } from "../../shared/decision/cpaHomes";

// Studio Changes and Reasoning — Changes and Reasoning shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/cpa-changes) switches over by changing one component name.
export default function StudioCpaChanges() {
  return <CpaTool home={CPA_SKILL_TOOLS[2]} shell={(p) => <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...p} />} />;
}
