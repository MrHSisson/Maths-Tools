import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DC. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function FlowExamFamilies() {
  return <ExamCanvas topic="DC" title="Network Flows Exam Questions" back="/decision-overview#DC" builds={builds} />;
}
