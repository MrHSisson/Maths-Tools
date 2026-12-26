import ExamCanvas from "../../shared/examCanvas/ExamCanvas";
import type { ExamBuilds } from "../../shared/examCanvas/types";

// Exam questions for DA. A chain is built by adding its component here under its key (see shared/examCanvas/families.ts).
const builds: ExamBuilds = {};

export default function GraphsExam() {
  return <ExamCanvas topic="DA" title="Graphs Exam Questions" back="/decision-overview#DA" builds={builds} />;
}
