import { CpaTool } from "../../shared/decision/CpaTool";
import StudioSkill from "../../shared/studio/StudioSkill";
import { CPA_EXAM } from "../../shared/decision/cpaHomes";

// Studio Critical Path Exam Questions — Critical Path Exam Questions shown in the Studio design instead of DecisionShell. Same generator, working and Question Options; only the page around them changes.
// Developing-tools mode only. When this is liked the real route (/cpa-exam) switches over by changing one component name.
export default function StudioCpaExam() {
  return <CpaTool home={CPA_EXAM} shell={(p) => <StudioSkill backHref="/decision-overview" backLabel="Decision Maths" {...p} />} />;
}
