import { CpaTool } from "../../shared/decision/CpaTool";
import StudioSkill from "../../shared/studio/StudioSkill";
import { CPA_SKILL_TOOLS } from "../../shared/decision/cpaHomes";

// Studio Cascade Charts and Resources — Cascade Charts and Resources shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/cpa-charts) switches over by changing one component name.
export default function StudioCpaCharts() {
  return <CpaTool home={CPA_SKILL_TOOLS[3]} shell={(p) => <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...p} />} />;
}
