import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DE. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function CpaExamFamilies() {
  return <ExamCanvas topic="DE" title="Critical Path Exam Questions" back="/decision-overview#DE" builds={builds} />;
}
