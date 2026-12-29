import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for MA. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function DimensionalAnalysisFamilies() {
  return <ExamCanvas topic="MA" title="Dimensional Analysis Exam Questions" back="/further-mechanics#MA" builds={builds} />;
}
